# Roadmap

Approved by Charles on 2026-12-29. Each version builds on the one before; nothing from a later version sneaks into an
earlier one.

| Version | Theme | In one line |
|---|---|---|
| **v1** | The environment | One command prepares any project for both tools |
| **v2** | Your blueprint | Your customized setup and identity follow you into every project |
| **v3** | Cooperation | An optional team that works in parallel, safely |
| **v4** | Growth | It learns from your projects and is easy to share |

## v2: your blueprint

- Global setup, once per computer. The kit becomes a **blueprint** when customized, and new projects start from it.
- Shared identity: one About me for all projects instead of a copy per project.
- Notion as the source of truth for the user's identity and the status of **all** projects, with roadmap summaries that
  other agents (such as Charles's Rakazo agents) can read.
- Update every project when the blueprint changes, without touching edited files.

## v3: cooperation

- Optional lead agent that splits an approved plan into tasks.
- Parallel tasks in separate copies of the repo (git worktrees), so both tools can work at the same time.
- File limits per task, checked while editing and before merging.
- Review and QA as separate steps. More specialist agents.
- Most of this was designed and partly built already: see `archive/README.md`.

## v4: growth

- Lessons from sessions become proposed rules; nothing changes without approval.
- More coding tools, each as one more adapter.
- Shareable blueprints.

## The final look

You run one command in a new folder. It already has your blueprint and knows who you are. You brainstorm in either tool
and the plan gets saved. You work with one AI or switch on the team, and Notion shows where every project stands.

## Separate projects

- **charter-space** (agent teams of different people working together): its own project.
- **Rakazo** setup: separate; it only reads Notion.
