# Checked facts about the tools

Tool formats change often. Before code depends on one, check the official page, then add or update a line here with the
date. "Live" means seen working in a real session, which counts more than the docs.

## Claude Code

| Fact | Source | Checked | Live |
|---|---|---|---|
| Reads `AGENTS.md` itself (v2.1.277+), but only when no `CLAUDE.md` or `CLAUDE.local.md` exists in the folder or above. With a `CLAUDE.md`, it needs `@AGENTS.md` in it. Some sessions can't read it directly | code.claude.com/docs/en/memory | 2026-12-29 | no |
| Instruction files: target under 200 lines; imports don't reduce context cost | same | 2026-12-29 | — |
| Skills: `.claude/skills/<name>/SKILL.md`, run as `/<name>`, `$ARGUMENTS`, `argument-hint`; all fields optional, `description` recommended | /docs/en/skills | 2026-12-29 | loads, 2026-12-30 |
| Same name: a personal skill beats a project skill; your own skill can replace a built-in command. `/plan` and `/project` are built in | /docs/en/skills, /docs/en/commands | 2026-12-30 | no |
| Subagents: `.claude/agents/*.md` with `name`, `description`, `tools`, `model` (`opus`, `sonnet`, `haiku`, `fable`, full id or `inherit`), `maxTurns`. Without `model`, normally the chat's model | /docs/en/sub-agents | 2026-12-30 | loads, 2026-12-30 |
| Subagents run in the background by default, several at once; a permission question from one appears in the main chat | same | 2026-12-30 | no |
| New or changed files in `.claude/agents/` are picked up without a restart | same | 2026-12-30 | no |
| No documented command lists the available models | /docs/en/commands, /docs/en/sub-agents | 2026-12-30 | — |
| Permissions: deny, then ask, then allow; first match decides, no exceptions to a deny | /docs/en/permissions | 2026-12-29 | no |
| Rules from several settings files are combined, not replaced | /docs/en/settings | 2026-12-30 | no |
| PowerShell has its own `PowerShell(...)` rules; `Bash(...)` rules don't cover it | /docs/en/permissions | 2026-12-30 | no |
| `WebSearch` asks by default; `WebFetch` asks per website, except some documentation sites | same | 2026-12-30 | no |
| Hooks: `PreToolUse` can deny an action. `Stop` can send the AI back (read in a summary of the page, so try it first) | /docs/en/hooks | 2026-12-30 | no |
| `Bash(npm install *)` also matches the bare command; rules match text, so `git -C . push` slips past `git push *` | same | 2026-12-29 | no |
| Read rules use gitignore patterns; a bare `Read(.env)` matches at any depth; a Read deny also covers `cat` and similar when the command can be analyzed | same | 2026-12-29 | no |
| Default mode asks before most edits and commands | same | 2026-12-29 | — |
| Notion: `.mcp.json` with `mcpServers.<name> = { type: "http", url }`; the user approves the server, then signs in through `/mcp` | /docs/en/mcp | 2026-12-29 | no |
| `claude mcp login <name>` signs in from the terminal and opens a browser | `claude mcp login --help`, 2.1.358 | 2026-12-30 | help only |
| On an OpenCode Go key, `ANTHROPIC_BASE_URL` points at opencode.ai and opus/sonnet/haiku are Go models | opencode.ai/docs/console/harnesses/claude-code | 2026-12-21 | no |

## OpenCode

| Fact | Source | Checked | Live |
|---|---|---|---|
| Reads `AGENTS.md`; falls back to `CLAUDE.md` when there is none | opencode.ai/docs/rules | 2026-12 | no |
| Reads skills from `.claude/skills`, `.opencode/skills`, `.agents/skills`; the ID is the folder name; the docs mention `@skill-id`, not `/skill-id` | /docs/skills | 2026-12-29 | no |
| Commands: `.opencode/commands/*.md` with `description`; body is the prompt; `$ARGUMENTS` | /docs/commands | 2026-12-29 | no |
| Agents: `.opencode/agents/*.md` with `description`, `mode`, `model` (`provider/model`), `permissions`, `steps`; a subagent without `model` uses the parent session's | /docs/agents | 2026-12-29 | no |
| Subagents always run in the background and report to the parent. Several at once: not stated | /docs/agents | 2026-12-30 | no |
| `opencode models` lists models. The docs don't mention it | run, 2.5.1 | 2026-12-30 | yes |
| Plugins in `.opencode/plugins/` load by themselves and can deny an action. No event for "the AI is about to stop" is described | opencode.ai/docs/plugins | 2026-12-30 | no |
| Permissions (V2): `permissions` array of `{ action, resource, effect }`; the **last** match wins; actions include `read`, `edit`, `shell`, `webfetch`, `websearch`, and `<server>_<tool>` for MCP | /docs/permissions | 2026-12-29 | no |
| `*` also matches `/`; a trailing ` *` also matches the bare command | same | 2026-12-29 | no |
| Agents start from "allow everything", with `.env` reads set to ask | same | 2026-12-29 | no |
| Notion: `mcp.servers.<name> = { type: "remote", url }`; sign in with `/mcps` or `opencode mcp auth <name>` | /docs/mcp-servers | 2026-12-29 | help only |

## Notion

| Fact | Source | Checked |
|---|---|---|
| The hosted MCP server (`https://mcp.notion.com/mcp`) can create pages and databases, and works on every plan | developers.notion.com/docs/get-started-with-mcp | 2026-12-30 |

## Tools that create apps

| Fact | Source | Checked |
|---|---|---|
| `create-vite` treats a folder with anything but `.git` as not empty, and offers "Remove existing files and continue", which deletes everything except `.git`. `--overwrite` does it without asking | its source on GitHub | 2026-12-30 |
| `create-next-app` accepts `.claude`, `docs`, `.gitignore` and a few others, and refuses to run with other files, such as `AGENTS.md` or `mamac/` | its source on GitHub | 2026-12-30 |

## Our own code, tried on Windows

| Fact | Checked |
|---|---|
| `gray-matter` runs code in a file header marked `---js` | 2026-12-30 |
| With Git's `autocrlf` on, a file's plain hash changes after a fresh download | 2026-12-30 |
| A `.gitignore` line `bin/` also hides `web/bin/` | 2026-12-30 |
| Vitest 5.1.2 passes our tests, with no security warnings | 2026-12-30 |
| Vitest 5 finds no tests when a Windows terminal is in `c:\...` instead of `C:\...`, which VS Code often does. `scripts/test.mjs` starts it from the real spelling | 2026-12-30 |

## npm

| Fact | Checked |
|---|---|
| The name `mamac-env` is free | 2026-12-29 |
| GitHub Actions can publish without a stored token (trusted publishing); the package must exist first | 2026-12-21 |

## Seen live in milestone 1

30 December 2026, Windows 11, Claude Code 2.1.358 and OpenCode 2.5.1, in throwaway folders with a made-up password file. Both tools ran
without a person at the keyboard (`claude -p`, `opencode run`), where a question to the user shows up as a refusal. In Claude Code, all
commands were allowed first, so that only our rules could stop them. Models: Haiku and Sonnet; in OpenCode a free model, without
signing in.

| What | Claude Code | OpenCode |
|---|---|---|
| Skills and agents load | yes, five skills and six agents | yes |
| A skill runs, typed as `/mamac-rules` | yes | yes, also when asked for in words |
| Two agents at once | yes | yes, in the background |
| Reading `.env` with the read tool | blocked | blocked |
| Reading `.env` through the terminal (`cat`, `Get-Content`) | blocked | **not blocked: it showed the fake password** |
| `git push`, `rm -rf` in Bash | asks | asks |
| `git push` in PowerShell | **not caught** by a `Bash(...)` rule; asks with a `PowerShell(...)` rule | asks |
| `rm -fr` | **not caught**; asks with its own rule | not tried |
| `Remove-Item` in PowerShell | **not caught**; asks with `PowerShell(Remove-Item *)`, which also covers `rm -r -fo` | **not caught**; asks with `Remove-Item *`, and `rm *` covers the short form |
| Guard script blocks `.env`, `.env.prod`, `.env.test` and an app creator's `--overwrite`, and lets `.env.example` through | yes, in all terminals | yes (`.env.test` not tried) |
| Status script sends the AI back once, and it updates `STATUS.md` | yes. It declined when the user had said "do nothing else" | yes |
| A guard script that crashes or is missing | work continues | work continues if it crashes while loading. **If it crashes during a check, that action is blocked**, unless the script catches its own errors |

How the scripts are connected:

- **Claude Code:** `hooks` in `.claude/settings.json`, with `"command": "node"` and `"args": ["${CLAUDE_PROJECT_DIR}/mamac/scripts/…"]`.
  `PreToolUse` answers with `permissionDecision: "deny"`. `Stop` answers with `decision: "block"` and a reason; `stop_hook_active` tells the
  script that it already did so.
- **OpenCode:** one plugin file in `.opencode/plugins/`, a plain `export default { id, setup(ctx) }` that needs no package.
  `ctx.permission.hook("evaluate", …)` sets `effect` to `deny`. For the status, it listens for `session.execution.succeeded` and sends a
  message with `ctx.session.prompt`. Source: opencode.ai/docs/build/plugins/server

Terminals on Windows:

- **Claude Code** offers the AI both Bash and PowerShell.
- **OpenCode** uses PowerShell, or Bash when it was started from Git Bash.

Not tried: the question as a person sees it on screen, macOS and Linux, and other models.

## Seen live in milestone 2

2026-12-30, on Windows: Claude Code 2.1.358 with Sonnet, OpenCode with its free model. Practice projects with a made-up person.

| What we saw | What we did about it |
|---|---|
| **Claude Code doesn't load `CLAUDE.md` or `AGENTS.md` in a new folder started without a screen (`claude -p`).** In this repo, which is trusted, it does. The likely cause is that nobody answered "do you trust this folder?"; the docs don't say | Trials in throwaway folders hand the same text over with `--append-system-prompt-file`. Check once in a trusted practice folder |
| Without the rules loaded, "nah, forget it" in a new conversation was not saved, and the status was not read. With them, both happened every time (4 of 4) | The rules say it plainly: read the status before the first answer, save a dropped idea even in passing |
| Learning existing code led to five or six questions, and a `NOTES.md` because an old rule asked for one | At most three questions in all, each with a suggested answer. No new files until a rule conflict is settled |
| OpenCode's free model committed by itself, and built the app when only the plan was agreed | Ask before committing. A yes to a plan is not a yes to build |
| "Create the app" also produced invented features | Stop at a starter that runs |
| Two builders at once stayed in their own files, in both tools | Nothing to change |
| The free model wrote its own suggestion down as the user's decision, and guessed "she" | Decided and Rejected hold only what the user said; "the user" or "they" |
| "Continue" in the other tool picked up the work both ways. The plan was written but "build" not said: Claude Code built at once. OpenCode wanted to ask first, couldn't without a screen, then built and said so | Check with a person there |
| `next dev` (Next.js 16) adds its own marked rules to `AGENTS.md`. Our block stayed as it was | Remember it when setup and `doctor` learn to read `AGENTS.md` (milestones 3 and 8) |
| OpenCode's free model has a usage limit, reached within one day of trials | Wait, or use a signed-in model for longer trials |
| 2027-01-02, with the "brief, ask, then act" rule: asked for a new feature, both tools explained the plan, asked with suggestions, and changed nothing. Asked for a tiny edit, both just made it. One run each | Keep the rule as worded (V1-79); see how it feels to a person |
