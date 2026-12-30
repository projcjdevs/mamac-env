# Similar tools

Checked December 2026. Re-check before launch; this space moves monthly.

## Config sync across harnesses

- **rulesync** (dyoshikawa, MIT, npm). One `.rulesync/` source generates rules, ignore files, MCP, commands,
  subagents, skills, hooks and permissions for 20+ tools. Claude Code: rules, ignore, MCP, commands, subagents, skills,
  hooks, permissions. OpenCode: rules, MCP, models, commands, subagents, skills, hooks, permissions. No documented
  cross-tool model mapping per subagent. https://rulesync.dyoshikawa.com/reference/supported-tools
- **Ruler** (intellectronica). `.ruler/` source; rules, MCP, skills; subagents experimental.
- **ai-rules-sync** (lbb00), **agent-rules-sync** (bidirectional, real-time daemon), **agentsync** (Python, rules only).

## Agent memory in Notion

- **Lore** by Notion (MIT, `@notionhq/lore`). A vault page with Projects, Topics, Memories, Entities, Facts; MCP tools
  plus wake-up and autosave hooks for Claude Code and Codex; Cursor via MCP only; OpenCode not listed. Memory only: no
  rules, blueprints or agent teams. https://github.com/makenotion/lore

## Multi-agent and spec-driven workflows

- **BMAD Method v6**: a virtual agile team of role agents (analyst, PM, architect, PO, dev, QA) with workflows and
  templates; cross-platform agent team across Claude Code, Cursor, Codex, OpenCode.
- **GitHub Spec Kit**, **OpenSpec**, **GSD (Get Shit Done)**, **Kiro**: spec-first workflows.
- Claude Code's own subagents, agent teams and worktrees; OpenCode's agents and commands.

## Closest so far (found 30 December 2026; docs read, not tried)

- **create-ai-native-project** (GeekyAnts, MIT, npm, since July 2026). An interactive command for Claude Code, Codex, OpenCode
  and Cline that works in new and existing projects without overwriting. Adds instructions, skills, agents, MCP servers, and
  also code boilerplate, Docker and CI. Its README mentions no profile, ideation, plan or status handoff.
  https://www.npmjs.com/package/create-ai-native-project
- **SpecWeave**. `handoff` and `pickup` commands move a task between Claude Code, OpenCode and Codex. Installed globally, with
  its own task-based way of working. https://spec-weave.com/docs/guides/switch-claude-code-to-opencode/
- **ai-memory** (akitaonrails, MIT). Shared memory and handoffs for 20+ tools through a background service and hooks. Windows
  is experimental. https://ohmyopencodeslim.com/guides/ai-memory-coding-agents

- **groundstack** (renzv-compsci, MIT, npm, v1.0.0). A skill pack for OpenCode first; Claude Code is best effort. It has project starters,
  review agents, profiles that pick a small set of skills, and skills that question and research an idea. It calls itself "not a
  framework". The docs we read mention no user profile, no Notion and no switching between tools.
  https://github.com/renzv-compsci/groundstack

## What research says about context files

- ETH Zurich (arXiv 2602.11988): AI-written context files made no significant difference to success and raised cost by 20% or
  more. Developer-written ones did better than AI-written ones. Repository overviews didn't help agents find files. Advice:
  write only what isn't documented elsewhere. Python only.
- SMU, Heidelberg and others (arXiv 2601.20404): in 124 pull requests, `AGENTS.md` went with about 29% less median runtime and
  17% fewer output tokens.
- Nothing found on ideation with personal context, or on switching tools without re-explaining. Our trials have to show that.

So: don't promise better code. Promise not starting over.

## What mamac-env does differently

- **It starts from the person.** None of the tools above describes bringing in who you are and what you've built.
- **It feels the same in both tools.** One source, and work continues in the other tool.
- **Notion is the home of the user**, and it grows as they work.
- **It keeps the reasoning.** Idea, tests, decisions and plan are files. Helping with ideas alone isn't special: groundstack does it too.
- **It is the whole environment, and light.** Both tools' setup from one source, no background service, no boilerplate.

Honest risks: one-command setup alone is not new, and both tools keep adding features. If ideation and handoff aren't
clearly better than a plain chat, mamac-env is only a template. It stays thin and drops a piece when a tool does it better.
