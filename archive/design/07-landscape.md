# 7. Landscape: what already exists, and mamac's edge

Checked December 2026. Re-check before launch; this space moves monthly.

## Config sync across harnesses (overlaps `mamac build`)

- **rulesync** (dyoshikawa, MIT, npm). One `.rulesync/` source generates rules, ignore files, MCP, commands,
  subagents, skills, hooks and permissions for 20+ tools. Claude Code: rules, ignore, MCP, commands, subagents, skills,
  hooks, permissions. OpenCode: rules, MCP, models, commands, subagents, skills, hooks, permissions. No documented
  cross-tool model mapping per subagent. https://rulesync.dyoshikawa.com/reference/supported-tools
- **Ruler** (intellectronica). `.ruler/` source; rules, MCP, skills; subagents experimental.
- **ai-rules-sync** (lbb00), **agent-rules-sync** (bidirectional, real-time daemon), **agentsync** (Python, rules only).

## Agent memory in Notion (overlaps mamac-brain)

- **Lore** by Notion (MIT, `@notionhq/lore`). A vault page with Projects, Topics, Memories, Entities, Facts; MCP tools
  plus wake-up and autosave hooks for Claude Code and Codex; Cursor via MCP only; OpenCode not listed. Memory only: no
  rules, blueprints or agent teams. https://github.com/makenotion/lore

## Multi-agent and spec-driven workflows (overlaps the pipeline)

- **BMAD Method v6**: a virtual agile team of role agents (analyst, PM, architect, PO, dev, QA) with workflows and
  templates; cross-platform agent team across Claude Code, Cursor, Codex, OpenCode.
- **GitHub Spec Kit**, **OpenSpec**, **GSD (Get Shit Done)**, **Kiro**: spec-first workflows.
- Claude Code's own subagents, agent teams and worktrees; OpenCode's agents and commands.

## mamac's edge (honest)

No single piece is new. The edge is the **integrated, opinionated whole**, aimed at one person or a small team on a
budget:

1. **Set up once, zero setup per project.** A global `/mamac` that stamps the current blueprint into any folder from
   your Notion. Sync tools need a per-repo source; BMAD needs per-project install.
2. **The blueprint's master copy lives in Notion, next to your identity, projects, sessions and lessons.** Lore stores
   memory in Notion; rulesync stores config in the repo; nobody keeps the agent team itself in the brain.
3. **Trait-based model routing across tools.** Agents declare needs; a resolver picks per tool from what you actually
   have (OpenCode Go today, Claude tomorrow). Sync tools copy model names.
4. **Enforced pipeline, not just prompts.** Contracts with write scopes enforced by hooks in both tools, worktree per
   task, attempt and step limits, and a clean-room QA built from a separate folder.
5. **A governed learning loop.** Lessons are proposals until approved, then versioned into global rules.
6. **Budget-first defaults** that work on a $10 OpenCode Go plan.

## Strategy: thin, on open standards (decided in the final review)

- **Own small adapters, not rulesync** (D-026): rulesync can't route models per agent by traits, and mamac must fix
  format drift itself.
- **Own brain, not Lore** (D-027): Lore has no OpenCode hooks and no blueprint; database names stay close to Lore's.
- **Use open standards**: AGENTS.md, Agent Skills (`SKILL.md`), MCP.
- **Learn from BMAD's role prompts** for agent instructions, crediting it, without copying its workflow wholesale.
