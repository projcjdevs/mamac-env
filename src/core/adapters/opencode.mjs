// OpenCode adapter: data in, files out. Targets OpenCode's V2 config (checked 2026-12, docs/10-facts-checked.md):
// - `permissions` is an ordered array of { action, resource, effect }; the LAST matching rule wins; no match = ask
// - actions include edit, shell, read, webfetch, websearch; `*` matches any characters including `/`
// - remote MCP servers live under mcp.servers.<name> with type "remote"; OAuth is on by default
import matter from 'gray-matter';
import { GENERATED } from '../kit.mjs';

const rule = (action, resource, effect) => ({ action, resource, effect });

/** "npm test*" or "npm run *" → "npm test *": a trailing " *" also matches the bare command */
export const shellPattern = (p) => `${p.replace(/\*+$/, '').trim()} *`;

/** "secrets/**" → ["secrets/*", "*\/secrets/*"]: relative and any-depth forms, since * spans folders */
export const pathPatterns = (p) => {
  const flat = p.replace(/^\*\*\//, '').replace(/\*\*/g, '*');
  return [flat, `*/${flat}`];
};

/** An agent's own limits, from its tool list (everything it lacks is denied). */
export const agentRules = (tools = []) => {
  const rules = [];
  if (!tools.includes('edit') && !tools.includes('write')) rules.push(rule('edit', '*', 'deny'));
  if (!tools.includes('bash')) rules.push(rule('shell', '*', 'deny'));
  if (!tools.includes('web')) rules.push(rule('webfetch', '*', 'deny'), rule('websearch', '*', 'deny'));
  // only the Lead talks to Notion (D-009); actions accept wildcards, so this catches the Notion MCP tools whatever
  // their exact names (D-040)
  if (!tools.includes('notion')) rules.push(rule('*notion*', '*', 'deny'));
  return rules;
};

/** permissions.yaml → the project's ordered rule list: broad defaults first, exceptions after (last match wins). */
export const projectRules = (perm = {}) => {
  const rules = [rule('edit', '*', 'allow'), rule('shell', '*', 'ask')];
  for (const p of perm.allow?.bash ?? []) rules.push(rule('shell', shellPattern(p), 'allow'));
  for (const p of perm.ask?.bash ?? []) rules.push(rule('shell', shellPattern(p), 'ask'));
  for (const p of perm.deny?.bash ?? []) rules.push(rule('shell', shellPattern(p), 'deny'));
  for (const p of perm.ask?.edit ?? []) for (const r of pathPatterns(p)) rules.push(rule('edit', r, 'ask'));
  for (const p of perm.deny?.read ?? []) for (const r of pathPatterns(p)) rules.push(rule('read', r, 'deny'));
  const web = perm.allow?.web ? 'allow' : 'ask';
  rules.push(rule('webfetch', '*', web), rule('websearch', '*', web));
  return rules;
};

// Dependency-free V2 plugin object (Plugin.define only wraps this shape). UNVERIFIED against a live OpenCode: first
// task of v0.1 is to load it and watch a blocked edit (docs/08-roadmap.md).
const PLUGIN = (header) => `// ${header}
// Denies edits outside the active task's Write scope by asking scripts/check-scope.mjs, the same guard Claude Code uses.
import { spawnSync } from 'node:child_process';

export default {
  id: 'mamac-scope',
  async setup(ctx) {
    const directory = ctx.directory ?? ctx.app?.directory ?? process.cwd();
    await ctx.permission.hook('evaluate', async (event) => {
      if (event.action !== 'edit') return;
      for (const file of event.resources ?? []) {
        const r = spawnSync(process.execPath, ['scripts/check-scope.mjs', String(file)], { cwd: directory, encoding: 'utf8' });
        if (r.status === 2) {
          event.effect = 'deny';
          event.message = (r.stderr || 'mamac: edit outside the task scope').trim();
          return;
        }
      }
    });
  },
};
`;

export const opencode = ({ agents, resolved, permissions, skills }) => {
  const files = [];
  for (const a of agents) {
    const model = resolved[a.id]?.opencode?.id;
    const fm = { description: a.description, mode: a.mode === 'primary' ? 'primary' : 'subagent' };
    if (model) fm.model = model;
    if (a.max_steps) fm.steps = a.max_steps;
    const rules = agentRules(a.tools);
    if (rules.length) fm.permissions = rules;
    files.push({
      path: `.opencode/agents/${a.id}.md`,
      content: matter.stringify(`<!-- ${GENERATED(a.source)} -->\n\n${a.body}\n`, fm),
    });
  }

  for (const s of skills) {
    files.push({
      path: `.opencode/commands/${s.name}.md`,
      content: matter.stringify(
        `<!-- ${GENERATED(`.claude/skills/${s.name}/SKILL.md`)} -->\nLoad the ${s.name} skill and follow it exactly.\n\nArguments from the user: $ARGUMENTS\n`,
        { description: s.description },
      ),
    });
  }

  files.push({ path: '.opencode/plugins/mamac-scope.js', content: PLUGIN(GENERATED('src/core/adapters/opencode.mjs')) });

  const config = {
    $schema: 'https://opencode.ai/config.json',
    permissions: projectRules(permissions),
    mcp: { servers: { notion: { type: 'remote', url: 'https://mcp.notion.com/mcp' } } },
  };
  files.push({
    path: 'opencode.jsonc',
    content: `// ${GENERATED('mamac/permissions.yaml')}\n${JSON.stringify(config, null, 2)}\n`,
  });
  return files;
};
