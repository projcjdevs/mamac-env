# 10. Facts checked (re-verify before code depends on them)

Format: fact · source · date checked · status.

| Fact | Source | Checked | Status |
|---|---|---|---|
| OpenCode reads `AGENTS.md` first; falls back to `CLAUDE.md` in a directory with no AGENTS.md; global `~/.config/opencode/AGENTS.md`, else `~/.claude/CLAUDE.md` | opencode.ai/docs/rules | 2026-12 | verified |
| OpenCode discovers skills in `.opencode/skills`, `.claude/skills`, `.agents/skills` (project) and `~/.claude/skills` (global) | opencode.ai/docs/skills, /docs/rules | 2026-12 | verified |
| OpenCode slash commands live in `.opencode/commands/*.md` (project) and `~/.config/opencode/commands/` (global); nested paths become `/a/b` | opencode.ai/docs/commands | 2026-12 | verified |
| OpenCode (V2) markdown agent fields: `name`?, `description`, `mode` (primary/subagent/all), `model` (`provider/model`, optional `#variant`), `permissions` (rule array), `steps`, `hidden`, `color`, `disabled`; legacy `permission`, `tools`, `temperature`, `maxSteps` should not be used | opencode.ai/docs/agents | 2026-12-20 | verified |
| OpenCode plugins: local `.js`/`.ts` files or package folders in `.opencode/plugins/`; V2 shape `Plugin.define({ id, setup(ctx) })` from `@opencode/plugin`; blocking is done with `ctx.permission.hook('evaluate', e => { e.effect = 'deny'; e.message = … })` where `e.action`, `e.resources[]`, `e.agent?`. Whether a dependency-free default-export object loads, and what `ctx` exposes as the project folder, is NOT documented | opencode.ai/docs/plugins, /docs/build/plugins/server | 2026-12-20 | partly verified: test live (roadmap v0.1, first task) |
| OpenCode (V2) config: top-level `permissions` = ordered array of `{action, resource, effect}`; actions include `edit`, `shell` (not bash), `read`, `webfetch`, `websearch`, `subagent`, `skill`; `*` matches anything incl. `/`; a trailing ` *` also matches the bare command; LAST matching rule wins; no match = ask. Remote MCP: `mcp.servers.<name> = { type: "remote", url }`, OAuth on by default (`opencode mcp auth <name>`), `disabled: true` to switch off | opencode.ai/docs/permissions, /docs/mcp-servers | 2026-12-20 | verified |
| OpenCode: how MCP tools appear as permission actions (needed to deny Notion tools to subagents) | opencode.ai/docs/permissions | — | unknown: until verified, only the Lead's prompt keeps Notion to the Lead in OpenCode |
| Claude Code skills run as `/skill-name` | code.claude.com/docs/en/skills | 2026-12 | verified |
| Claude Code subagent fields: required `name`, `description`; optional `tools` (comma string or list), `disallowedTools`, `model` (`sonnet`/`opus`/`haiku`/`fable`/full id/`inherit`), `permissionMode`, `maxTurns`, `skills`, `mcpServers`, `hooks`, `memory`, `background`, `omitClaudeMd`, `effort`, `isolation: worktree`, `color`, `initialPrompt`; unknown fields are silently ignored; hooks in agent frontmatter are ignored for plugin subagents | code.claude.com/docs/en/sub-agents | 2026-12-20 | verified |
| Claude Code subagents can spawn subagents up to three layers by default; agent teams cannot nest | code.claude.com/docs/en/sub-agents, /agent-teams | 2026-12 | verified |
| Claude Code `PreToolUse` hook: `hooks.PreToolUse[] = { matcher, hooks: [{ type: "command", command }] }`; stdin JSON has `cwd`, `tool_name`, `tool_input`; exit code 2 blocks and stderr goes to Claude; `$CLAUDE_PROJECT_DIR` is set (quote it); Edit/Write's path field is `file_path` | code.claude.com/docs/en/hooks, /permissions | 2026-12-20 | verified |
| Claude Code permission rules: `Bash(npm run *)` (a trailing ` *` also matches the bare command; `:*` is an equivalent older form), `Read(./.env)`, `Read(secrets/**)` (deny/ask match any depth), `Edit(path)` covers Write; put `*` after the subcommand | code.claude.com/docs/en/permissions | 2026-12-20 | verified |
| `.mcp.json` project MCP config with `type: http` | code.claude.com/docs/en/mcp | — | to verify |
| Notion MCP supports OAuth with dynamic client registration for custom clients | Notion MCP docs; Nango Notion MCP guide | 2026-12 | verified (third party) |
| Claude Code can run on an OpenCode Go key via `npx @opencode/console setup claude-code` (Node 22+) | opencode.ai/docs/console/harnesses | 2026-12 | verified |
| OpenCode Go: about $10/month, per-model monthly limits, Claude Haiku 5.5 and open models | opencode.ai | 2026-12 | verified |
| rulesync supports Claude Code and OpenCode subagents, skills, commands, hooks, permissions; OpenCode models | rulesync.dyoshikawa.com/reference/supported-tools | 2026-12 | verified |
| Notion Lore: MIT, Notion vault (Projects, Topics, Memories, Entities, Facts), hooks for Claude Code and Codex | github.com/makenotion/lore | 2026-12 | verified |
