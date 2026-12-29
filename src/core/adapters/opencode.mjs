// OpenCode adapter: a project's settings in, files and JSON fragments out. Formats: docs/FACTS.md.
import matter from 'gray-matter';

const rule = (action, resource, effect) => ({ action, resource, effect });

/** "git push" → "git push *", which also matches the bare command */
export const shellPattern = (command) => (command === '*' ? '*' : `${command} *`);

/** In OpenCode * also spans folders. Both forms are given: from the project root, and at any depth. */
export const pathPatterns = (pattern) => {
  if (pattern === '*') return ['*'];
  const flat = pattern.replace(/^\*\*\//, '').replace(/\*\*/g, '*');
  return [flat, `*/${flat}`];
};

/** The last matching rule wins, so allow, ask, deny gives the same result as Claude Code: deny beats ask beats allow. */
export const permissions = (safety) => {
  const rules = [];
  for (const effect of ['allow', 'ask', 'deny']) {
    const group = safety[effect] ?? {};
    for (const c of group.run ?? []) rules.push(rule('shell', shellPattern(c), effect));
    for (const p of group.read ?? []) for (const r of pathPatterns(p)) rules.push(rule('read', r, effect));
    if (effect === 'allow') continue; // never pre-approve edits (V1-21)
    for (const p of group.edit ?? []) for (const r of pathPatterns(p)) rules.push(rule('edit', r, effect));
  }
  return rules;
};

/** What an agent may not do, from the tools it doesn't list. */
export const agentLimits = (tools = [], notion = false) => [
  ...(tools.includes('edit') || tools.includes('write') ? [] : [rule('edit', '*', 'deny')]),
  ...(tools.includes('run') ? [] : [rule('shell', '*', 'deny')]),
  ...(tools.includes('web') ? [] : [rule('webfetch', '*', 'deny'), rule('websearch', '*', 'deny')]),
  ...(notion ? [rule('notion_*', '*', 'deny')] : []),
];

export const opencode = ({ config, agents, resolved, safety, skills }) => {
  const notion = Boolean(config.notion?.enabled);

  const files = [
    ...agents.map((a) => {
      const model = resolved[a.id]?.opencode?.id; // left out, a subagent uses the session's model
      const limits = agentLimits(a.tools, notion);
      return {
        path: `.opencode/agents/${a.id}.md`,
        content: matter.stringify(`\n${a.body}\n`, {
          description: a.description,
          mode: 'subagent',
          ...(model ? { model } : {}),
          ...(a.max_steps ? { steps: a.max_steps } : {}),
          ...(limits.length ? { permissions: limits } : {}),
        }),
      };
    }),
    ...skills.map((s) => ({
      path: `.opencode/commands/${s.name}.md`,
      content: matter.stringify(`\nLoad the ${s.name} skill and follow it.\n\nWhat the user gave with the command: $ARGUMENTS\n`, {
        description: s.description,
      }),
    })),
  ];

  const json = {
    ...(safety ? { permissions: permissions(safety) } : {}),
    ...(notion ? { mcp: { servers: { notion: { type: 'remote', url: 'https://mcp.notion.com/mcp' } } } } : {}),
  };
  const settings = Object.keys(json).length
    ? [{ path: 'opencode.jsonc', json: { $schema: 'https://opencode.ai/config.json', ...json } }]
    : [];

  return { files, settings };
};
