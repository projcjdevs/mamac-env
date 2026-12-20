# 2. How it works (the user's journey)

## Once per computer: `npx mamac setup` (about five minutes)

1. The browser opens to sign in to Notion (OAuth through Notion's MCP server: no API key, no app registration).
2. mamac creates **mamac-brain** in the user's Notion: Identity, Global rules, Blueprint (agents, skills, templates),
   Projects, Tasks, Sessions, Lessons. If it already exists, it is found and reused.
3. Onboarding interview (`/mamac-onboard`): who you are, how you work, what you are building. Your answers fill the
   Identity page and the Projects database. You approve every page before it is written.
   - **If you already have working sessions or projects**, mamac indexes them instead of asking you to describe them:
     it reads existing repos (README, AGENTS.md/CLAUDE.md, recent commits) and past session notes you point it at,
     drafts the project descriptions, and you approve.
4. It installs a **global** `/mamac` skill that both Claude Code and OpenCode can see (`~/.claude/skills/mamac`, which
   OpenCode also reads, plus an OpenCode command wrapper in `~/.config/opencode/commands/`).
5. It writes the Notion MCP server into both tools' configs, so each tool asks you to sign in to Notion once.

## Per project: nothing to set up

Open any folder in Claude Code or OpenCode and type `/mamac`.

- **New folder:** "New project?" The blueprint is pulled from your Notion brain into the folder (AGENTS.md, agents,
  skills, scripts, templates), configs are generated for every tool, a Projects row is added in Notion, and planning
  starts.
- **Existing mamac project:** it reads the handoff and your Notion project row and resumes where you left off.

## Every session

```
/mamac                                  → resume: handoff + Notion state, a suggested team mode
"help me plan this out"                 → Lead + Architect write ONE overall plan: spec, architecture, milestones
approve                                 → the only routine gate
(autonomous)                            → Lead splits milestones into task contracts, worktrees per task,
                                          agents in parallel, verify, review, clean-room QA, merge, update Notion
/mamac-end (or automatic at checkpoint) → handoff, current state, session summary and proposed lessons to Notion
```

It stops for you only at: the plan, actions on the ask list (dependency installs, migrations, CI changes, pushes to
protected branches), a task that is BLOCKED after its attempts, and a report at the end of each milestone. How often it
checks in is a setting (`autonomy: plan-only | per-milestone | per-task`).

Honest limits: it runs while the coding tool's session is open and within the provider's usage limits; longer work
continues in the next session from the handoff. Both tools have headless modes (`claude -p`, `opencode run`) a script
can drive for unattended runs.

## Changing things without editing files

| You say | What happens |
|---|---|
| `/mamac-rules always use pnpm, never use any` | Decides whether it is a global rule (Notion) or this project's (AGENTS.md), shows the change, writes it on your yes, rebuilds |
| `/mamac-agent add a mobile engineer for Expo` | Drafts a master agent with traits, shows it, adds it, rebuilds |
| `/mamac-models` | Shows which model each agent resolves to in each tool and why; lets you adjust the catalog |
| `/mamac-onboard` | Re-runs or updates the identity interview |

## Team modes (like an effort setting)

All agents are always installed. The Lead suggests a mode per task and you can override it (`/mamac full`):

- **lite** (quick fixes): Lead, Architect, Builder, Reviewer, QA
- **standard** (features): adds Backend, Database, UI/UX, Test engineer
- **full** (big or risky work): adds Security reviewer, Docs writer, Integrator
