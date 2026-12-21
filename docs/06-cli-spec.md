# 6. CLI specification

Package `mamac` on npm (name free on 2026-12-21, D-033). Node 22+. Run with `npx mamac@next <command>` during the
alphas, `npx mamac` from 1.0, or install globally. Statuses below are build stages from docs/08.

| Command | Status | Reads | Writes |
|---|---|---|---|
| `mamac setup` | global skill working; Notion registration in stage 2 | the kit | `~/.claude/skills/mamac/`, `~/.config/opencode/commands/mamac.md`, the Notion MCP server in both tools (URL only, D-025); then tells you to run `/mamac-onboard` |
| `mamac init [dir]` | **working** | `kit/` | the project folder, `mamac/mamac.lock`, then runs `build` |
| `mamac build [dir] [--explain]` | **working** | `mamac/agents`, `models.yaml`, `permissions.yaml`, `.claude/skills` | all GENERATED files for every adapter |
| `mamac doctor [dir]` | **working**; more checks in stage 1 | the machine and the project | a checklist: node, git, claude, opencode, provider, generated files in sync, unresolved models, rule budget, test-runner exclude |
| `mamac sync rules\|blueprint\|push` | stage 3 | Notion (pull) / repo (push) | managed AGENTS.md section, `~/.claude/CLAUDE.md` block, `mamac/` from Blueprint; Sessions, Tasks, Lessons rows |
| `mamac upgrade` | stage 4 | the newest kit | updated kit files, rebuilt configs, a diff of masters the user changed; never touches `docs/`, `tasks/`, `src/` |
| `mamac models` | stage 3 | `models.yaml`, `opencode models` | the resolution table (same as `build --explain`) |
| `mamac pause [--off]` | stage 4 | | a pause flag that blocks dispatch and edits (kill switch) |

Rules for every command: idempotent; never deletes user files; prints what it wrote; exit code 0 on success, 1 on
failure, 2 on "needs the user" (for example an approval).

## Skills shipped in the kit (the slash commands)

| Skill | Purpose |
|---|---|
| `/mamac` | entry point: new project → pull blueprint, plan; existing → resume |
| `/mamac-plan` | (re)plan: one overall plan, milestones, then contracts |
| `/mamac-end` | handoff, state, session summary and lessons to Notion |
| `/mamac-onboard` | identity interview and project indexing |
| `/mamac-rules` | change rules by asking (global vs project), show diff, rebuild |
| `/mamac-agent` | add or tune an agent by asking, rebuild |
| `/mamac-models` | show and adjust trait-to-model resolution |

Claude Code runs a skill directly as `/name`. OpenCode keeps slash commands in `.opencode/commands/`, so `build`
writes a wrapper per skill there that tells the agent to load the skill.
