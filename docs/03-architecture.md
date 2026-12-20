# 3. Architecture

## Three layers

```
mamac-brain (Notion)      knows you and every project: identity, global rules, blueprint master copy,
                          projects, tasks mirror, sessions, lessons. Only the Lead reads/writes it.
        │  pull: blueprint, rules (versioned)        push: session summary, statuses, lessons
        ▼
mamac kit (npm + CLI)     the defaults and the engine: master agents, skills, scripts, templates,
                          model catalog, permissions; commands setup/init/build/doctor/connect/sync/upgrade
        │  init / build
        ▼
your project (git repo)   where agents work: AGENTS.md (+ CLAUDE.md → @AGENTS.md), docs/, tasks/,
                          .agent-state/, generated .claude/ and .opencode/ configs, src/, tests/
```

## Source-of-truth matrix

| Information | Lives in | Mirrored to |
|---|---|---|
| Identity, global rules, non-negotiables | Notion | managed section of `~/.claude/CLAUDE.md` (OpenCode reads it too when no global OpenCode AGENTS.md exists) |
| Blueprint (agents, skills, templates) | Notion (after first setup; npm defaults before) | `mamac/` in each project |
| Projects (status, roadmap, links) | Notion Projects DB | — |
| Specs, architecture, schema, contracts | Repo `docs/`, `tasks/` | Notion row: link + three-line summary |
| Task status | Repo (task file headers) during a session | Notion Tasks DB at checkpoints |
| Session log | Notion Sessions DB (one row per session) | `.agent-state/HANDOFF.md` |
| Lessons | `LESSONS-proposed.md` → Notion Lessons DB → approved → promoted into Global rules | — |

## Project layout (what `mamac init` produces)

```
AGENTS.md                  rules for both tools; a section between mamac markers is managed by sync
CLAUDE.md                  one line: @AGENTS.md
mamac/
  agents/*.md              master agents (neutral frontmatter: id, description, mode, modes, needs, tools, max_steps)
  models.yaml              catalog: the models each tool offers and their traits
  permissions.yaml         allow / ask / deny defaults
  templates/               plan.md, contract.md, result.md, ship-checklist.md
  mamac.lock               kit version, Notion IDs (never tokens)
.claude/agents/            GENERATED
.claude/skills/            the skills (both tools read this folder)
.claude/settings.json      GENERATED (permissions + scope hook)
.mcp.json                  GENERATED (Notion MCP for Claude Code)
.opencode/agents/          GENERATED
.opencode/commands/        GENERATED (one wrapper per skill: OpenCode keeps slash commands separate)
.opencode/plugins/         GENERATED (scope guard plugin)
opencode.jsonc             GENERATED (permissions + Notion MCP)
docs/                      PRODUCT_SPEC, SYSTEM_ARCHITECTURE, DATABASE_SCHEMA, API_SPEC, DECISIONS (Lead/Architect write)
tasks/T-xxx-*.md           one contract per task, status in the header; tasks/results/; BOARD.md GENERATED
.agent-state/              CURRENT_STATE, HANDOFF, LESSONS-proposed, ACTIVE_TASK (Lead writes; committed: audit trail)
scripts/*.mjs              verify, check-scope, worktree, qa-pack (Node, so they run on Windows, WSL, macOS, Linux)
```

## The CLI inside

```
cli/index.mjs → src/commands/<command>.mjs → src/core/
                                              read-kit.mjs        reads master agents, catalog, permissions
                                              resolve-models.mjs  traits → model id per tool (pure, tested)
                                              adapters/claude-code.mjs, adapters/opencode.mjs  data → files
                                              system.mjs          tool detection, git
                                              notion.mjs          (v0.2) OAuth to mcp.notion.com, brain create/find
```

`build` is the heart: for every master agent and every adapter, resolve the model, render the tool's file, add the
GENERATED header. Adding a harness later means adding one adapter.

### Build on rulesync? (decision pending a spike)

rulesync (MIT, npm) already generates rules, subagents, skills, commands, hooks and permissions for Claude Code and
OpenCode from one `.rulesync/` source. A v0.1 spike decides whether `mamac build` renders `.rulesync/` and calls it, or
keeps its own two adapters. See `docs/07-landscape.md` and D-020 in `docs/09-decisions.md`.

## Model resolution

1. Each master agent declares `needs` (reasoning, context, speed, cost as low/medium/high).
2. `mamac/models.yaml` lists, per tool, the models available and their traits.
3. The resolver scores every model: hard misses (needs high reasoning, model is low) are excluded; then the closest
   match wins, ties broken by lower cost.
4. The chosen id is written into the generated file. If nothing qualifies, the field is omitted and the tool uses the
   session's model (doctor warns).

Claude Code accepts aliases (`opus`, `sonnet`, `haiku`) that can be repointed by environment variables when Claude
Code runs on another provider (for example an OpenCode Go key through the OpenCode console gateway). OpenCode takes
`provider/model` ids, listed by `opencode models`.

## Enforcement

- **Permissions:** `permissions.yaml` → Claude Code `settings.json` (`allow`/`ask`/`deny`) and OpenCode `permission`.
- **Scope:** a pre-edit hook (Claude Code `PreToolUse` on Edit/Write) and an OpenCode plugin (`tool.execute.before`)
  both run `scripts/check-scope.mjs`, which reads `.agent-state/ACTIVE_TASK`, opens that contract and blocks any path
  outside its Write scope. It does not need to know which agent is editing.
- **Stop conditions:** attempts per task (contract header), steps per agent (`maxTurns` / `steps`), verify retries, and
  the provider's own usage caps as the hard budget.
- **The strongest guardrail is a missing credential:** no production keys on the development machine.
