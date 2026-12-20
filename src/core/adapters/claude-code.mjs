// Claude Code adapter: data in, files out. Formats to re-verify against code.claude.com docs (docs/10-facts-checked.md).
import matter from 'gray-matter';
import { GENERATED } from '../kit.mjs';

const TOOLS = {
  read: ['Read'],
  edit: ['Edit'],
  write: ['Write'],
  search: ['Grep', 'Glob'],
  bash: ['Bash'],
  web: ['WebFetch', 'WebSearch'],
  notion: [], // Notion MCP tools: only the main session (the Lead) has them, so subagents get an explicit list without them
};

const toolList = (tools = []) => [...new Set(tools.flatMap((t) => TOOLS[t] ?? []))].join(', ');

/** "npm run *" or "npm test*" → "Bash(npm run *)": a trailing " *" also matches the bare command */
export const prefix = (p) => p.replace(/\*+$/, '').trim();
const bashRule = (p) => `Bash(${prefix(p)} *)`;
const pathRule = (tool, p) => `${tool}(${p.startsWith('*') || p.startsWith('./') ? p : `./${p}`})`;

export const claudePermissions = (perm = {}) => {
  const allow = ['Read', 'Edit', 'Write', 'Grep', 'Glob'];
  for (const p of perm.allow?.bash ?? []) allow.push(bashRule(p));
  if (perm.allow?.web) allow.push('WebFetch', 'WebSearch');
  const ask = [...(perm.ask?.bash ?? []).map(bashRule), ...(perm.ask?.edit ?? []).map((p) => pathRule('Edit', p))];
  const deny = [...(perm.deny?.read ?? []).map((p) => pathRule('Read', p)), ...(perm.deny?.bash ?? []).map(bashRule)];
  return { allow, ask, deny };
};

/**
 * @param {{agents: any[], resolved: Record<string, Record<string, {id: string|null}>>, permissions: any}} input
 * @returns {{path: string, content: string}[]}
 */
export const claudeCode = ({ agents, resolved, permissions }) => {
  const files = [];
  for (const a of agents) {
    // the Lead is the main session (started by the /mamac skill), not a subagent
    if (a.mode === 'primary') continue;
    const model = resolved[a.id]?.['claude-code']?.id;
    const fm = { name: a.id, description: a.description, tools: toolList(a.tools) };
    if (model) fm.model = model;
    if (a.max_steps) fm.maxTurns = a.max_steps;
    files.push({
      path: `.claude/agents/${a.id}.md`,
      content: matter.stringify(`<!-- ${GENERATED(a.source)} -->\n\n${a.body}\n`, fm),
    });
  }

  const settings = {
    permissions: claudePermissions(permissions),
    hooks: {
      PreToolUse: [
        {
          matcher: 'Edit|Write|MultiEdit|NotebookEdit',
          hooks: [{ type: 'command', command: 'node "$CLAUDE_PROJECT_DIR/scripts/check-scope.mjs"' }],
        },
      ],
    },
  };
  files.push({ path: '.claude/settings.json', content: `${JSON.stringify(settings, null, 2)}\n` });

  files.push({
    path: '.mcp.json',
    content: `${JSON.stringify({ mcpServers: { notion: { type: 'http', url: 'https://mcp.notion.com/mcp' } } }, null, 2)}\n`,
  });
  return files;
};
