# 8. Roadmap

Each version is usable on a real project before the next starts. Tick items as they land.

## v0.1: the kit and the generator (current)

- [x] Repo, docs, decisions log, AGENTS.md for building mamac
- [x] Kit with default content: 12 master agents, 7 skills, templates, permissions, model catalog, scripts
- [x] `mamac init`, `mamac build` (Claude Code + OpenCode adapters, trait resolver), `mamac doctor`
- [x] Tests for the resolver and both adapters
- [x] Verify generated formats against the official docs (2026-12-20): Claude Code subagents, hooks, permission
      rules; OpenCode V2 agents, `permissions` rule arrays, `mcp.servers`. Adapters updated. See `docs/10-facts-checked.md`.
- [ ] **First live checks on the laptop** (docs alone can't settle these):
      - Claude Code: in a playground, set `.agent-state/ACTIVE_TASK` and a contract, ask an agent to edit outside the
        scope, confirm the hook blocks it; confirm `/mamac` and the 11 subagents show up (`/agents`).
      - OpenCode: confirm `.opencode/plugins/mamac-scope.js` loads (dependency-free object, no `@opencode/plugin`
        import) and its `evaluate` hook denies the same edit; confirm agents and commands load; find how MCP tools
        appear as permission actions so subagents can be denied Notion.
      - `.mcp.json` with `type: http` for Notion: confirm Claude Code offers the sign-in.
- [ ] Fill `kit/mamac/models.yaml` with the real OpenCode Go model ids (`opencode models`) and their traits
- [ ] **Spike: rulesync as the generator** (D-020): can `.rulesync/` express our agents, skills, commands, hooks and
      permissions for both tools, and can we still inject resolved models? Decide and record.
- [ ] Use mamac on one real small project end to end (lite mode) and write the lessons

## v0.2: the Notion brain

- [ ] `mamac connect`: OAuth to `mcp.notion.com` from the CLI (MCP TypeScript SDK client + browser OAuth with PKCE)
- [ ] Create or find mamac-brain from `brain/schema.json`; add a Projects row; IDs into `mamac.lock`
- [ ] `/mamac-onboard`: identity interview + project indexing from existing repos and session notes; approval before write
- [ ] `mamac setup`: global skill install + connect + onboard
- [ ] Spike: Lore as the memory layer (Q-03)

## v0.3: sync and the autonomous loop

- [ ] `mamac sync rules` (managed blocks), `sync blueprint` (Notion → `mamac/`), `sync push` (sessions, tasks, lessons)
- [ ] `/mamac` end to end: plan → contracts → worktrees → agents → verify → review → QA → merge → end
- [ ] Autonomy setting and gates; stop conditions wired
- [ ] `mamac models` with catalog refresh

## v0.4: polish and safety

- [ ] `mamac upgrade` with diffs of user-changed masters
- [ ] Scope guard hardening, permission presets, kill switch (`mamac pause`)
- [ ] HTML session and QA reports from markdown (deterministic script)

## v1.0: public

- [ ] npm publish, README with the explainer video, MIT license, contribution guide
- [ ] Public mamac-brain Notion template
- [ ] First outside users; docs site
