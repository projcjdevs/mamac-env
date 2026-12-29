// Claude Code adapter: a project's settings in, files and JSON fragments out. Formats: docs/FACTS.md.
import matter from 'gray-matter';

const TOOLS = {
  read: ['Read'],
  search: ['Grep', 'Glob'],
  edit: ['Edit'],
  write: ['Write'],
  run: ['Bash'],
  web: ['WebFetch', 'WebSearch'],
};

// Tools an agent isn't given include every MCP tool, so agents never write to Notion.
export const toolList = (tools = []) => tools.flatMap((t) => TOOLS[t] ?? []).join(', ');

/** "git push" → "Bash(git push *)", which also matches the bare command; "*" → every command */
export const runRule = (command) => (command === '*' ? 'Bash' : `Bash(${command} *)`);

/** A bare name matches at any depth (gitignore rules); a pattern with a folder needs a leading ** for that. */
export const pathRule = (tool, pattern) => {
  if (pattern === '*') return tool;
  const anyDepth = pattern.includes('/') && !pattern.startsWith('**/') ? `**/${pattern}` : pattern;
  return `${tool}(${anyDepth})`;
};

export const permissions = (safety) => {
  const { allow = {}, ask = {}, deny = {} } = safety;
  const list = (group) => [
    ...(group.run ?? []).map(runRule),
    ...(group.read ?? []).map((p) => pathRule('Read', p)),
    ...(group.edit ?? []).map((p) => pathRule('Edit', p)),
  ];
  // a setup tool never pre-approves edits (V1-21), so allow only carries commands and reads
  return { allow: list({ run: allow.run, read: allow.read }), ask: list(ask), deny: list(deny) };
};

export const claudeCode = ({ config, agents, resolved, safety }) => {
  const files = agents.map((a) => ({
    path: `.claude/agents/${a.id}.md`,
    content: matter.stringify(`\n${a.body}\n`, {
      name: a.id,
      description: a.description,
      tools: toolList(a.tools),
      model: resolved[a.id]?.['claude-code']?.id ?? 'inherit',
      ...(a.max_steps ? { maxTurns: a.max_steps } : {}),
    }),
  }));

  const settings = [];
  if (safety) settings.push({ path: '.claude/settings.json', json: { permissions: permissions(safety) } });
  if (config.notion?.enabled)
    settings.push({ path: '.mcp.json', json: { mcpServers: { notion: { type: 'http', url: 'https://mcp.notion.com/mcp' } } } });

  return { files, settings };
};
