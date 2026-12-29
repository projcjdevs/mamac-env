# Checked facts about the tools

Tool formats change often. Before code depends on one, check the official page, then add or update a line here with the
date. "Live" means seen working in a real session, which counts more than the docs.

## Claude Code

| Fact | Source | Checked | Live |
|---|---|---|---|
| Reads `AGENTS.md` itself (v2.1.277+), but only when no `CLAUDE.md` or `CLAUDE.local.md` exists in the folder or above. With a `CLAUDE.md`, it needs `@AGENTS.md` in it. Some sessions can't read it directly | code.claude.com/docs/en/memory | 2026-12-29 | no |
| Instruction files: target under 200 lines; imports don't reduce context cost | same | 2026-12-29 | — |
| Skills: `.claude/skills/<name>/SKILL.md`, run as `/<name>`, `$ARGUMENTS`, `argument-hint`; all fields optional, `description` recommended | /docs/en/skills | 2026-12-29 | no |
| Subagents: `.claude/agents/*.md` with `name`, `description`, `tools`, `model` (alias, full id or `inherit`), `maxTurns` | /docs/en/sub-agents | 2026-12-20 | no |
| Permissions: deny, then ask, then allow; first match decides, no exceptions to a deny | /docs/en/permissions | 2026-12-29 | no |
| `Bash(npm install *)` also matches the bare command; rules match text, so `git -C . push` slips past `git push *` | same | 2026-12-29 | no |
| Read rules use gitignore patterns; a bare `Read(.env)` matches at any depth; a Read deny also covers `cat` and similar when the command can be analyzed | same | 2026-12-29 | no |
| Default mode asks before most edits and commands | same | 2026-12-29 | — |
| Notion: `.mcp.json` with `mcpServers.<name> = { type: "http", url }`; the user approves the server, then signs in through `/mcp` | /docs/en/mcp | 2026-12-29 | no |
| On an OpenCode Go key, `ANTHROPIC_BASE_URL` points at opencode.ai and opus/sonnet/haiku are Go models | opencode.ai/docs/console/harnesses/claude-code | 2026-12-21 | no |

## OpenCode

| Fact | Source | Checked | Live |
|---|---|---|---|
| Reads `AGENTS.md`; falls back to `CLAUDE.md` when there is none | opencode.ai/docs/rules | 2026-12 | no |
| Reads skills from `.claude/skills`, `.opencode/skills`, `.agents/skills`; the ID is the folder name; the docs mention `@skill-id`, not `/skill-id` | /docs/skills | 2026-12-29 | no |
| Commands: `.opencode/commands/*.md` with `description`; body is the prompt; `$ARGUMENTS` | /docs/commands | 2026-12-29 | no |
| Agents: `.opencode/agents/*.md` with `description`, `mode`, `model` (`provider/model`), `permissions`, `steps`; a subagent without `model` uses the parent session's | /docs/agents | 2026-12-29 | no |
| Permissions (V2): `permissions` array of `{ action, resource, effect }`; the **last** match wins; actions include `read`, `edit`, `shell`, `webfetch`, `websearch`, and `<server>_<tool>` for MCP | /docs/permissions | 2026-12-29 | no |
| `*` also matches `/`; a trailing ` *` also matches the bare command | same | 2026-12-29 | no |
| Agents start from "allow everything", with `.env` reads set to ask | same | 2026-12-29 | no |
| Notion: `mcp.servers.<name> = { type: "remote", url }`; sign in with `/mcps` or `opencode mcp auth <name>` | /docs/mcp-servers | 2026-12-29 | no |

## npm

| Fact | Checked |
|---|---|
| The name `mamac-env` is free | 2026-12-29 |
| GitHub Actions can publish without a stored token (trusted publishing); the package must exist first | 2026-12-21 |

## Unknown, to settle in milestone 1

- Which shell tool each harness uses on Windows, and whether the command rules match it.
- Whether the value OpenCode matches for `read` is relative or absolute. The adapter emits both forms.
