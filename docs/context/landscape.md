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

## What mamac-env v1 does differently

- **rulesync and similar tools** keep rules you already wrote in sync, from their own source folder. mamac-env sets up the
  whole environment, including the parts you haven't written yet, and fits into folders that already have files.
- **BMAD, Spec Kit and similar** bring a way of working. mamac-env brings a place to work, and stays out of how you do it.
- **The context layer** is the part to be best at: an overview, a plan and a status that come from your materials or chat,
  and that every tool reads. If those skills aren't good, mamac-env is only a template.

Honest risk: both tools keep adding features of their own. Claude Code already reads `AGENTS.md` by itself in recent
versions. mamac-env stays thin and drops a piece when a tool does it better.
