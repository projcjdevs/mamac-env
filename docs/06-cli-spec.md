# 6. CLI specification

Package `mamac` on npm (check the name; fallbacks `create-mamac` or a scoped name). Node 22+. Run with
`npx mamac@latest <command>`; nothing is installed globally.

| Command | Status | Reads | Writes |
|---|---|---|---|
| `mamac setup` | v0.2 (v0.1: installs the global skill only) | the kit | `~/.claude/skills/mamac/`, `~/.config/opencode/commands/mamac.md`; then Notion sign-in, brain create/find, onboarding |
| `mamac init [dir]` | **v0.1 working** | `kit/` | the project folder, `mamac/mamac.lock`, then runs `build` |
| `mamac build [dir]` | **v0.1 working** | `mamac/agents`, `models.yaml`, `permissions.yaml`, `.claude/skills` | all GENERATED files for every adapter |
| `mamac doctor [dir]` | **v0.1 working** | the machine and the project | a checklist: node, git, claude, opencode, generated files in sync, unresolved models |
| `mamac connect` | v0.2 | browser OAuth to Notion | brain found or created, project row, IDs in `mamac.lock` |
| `mamac sync rules\|blueprint\|push` | v0.3 | Notion (pull) / repo (push) | managed AGENTS.md section, `~/.claude/CLAUDE.md` block, `mamac/` from Blueprint; Sessions, Tasks, Lessons rows |
| `mamac upgrade` | v0.4 | the newest kit | updated kit files, rebuilt configs, a diff of masters the user changed; never touches `docs/`, `tasks/`, `src/` |
| `mamac models` | v0.3 | `models.yaml`, `opencode models` | the resolution table; catalog refresh |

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
