# Roadmap

Approved by Charles on 2026-12-29, updated 2026-12-30. Each version builds on the one before; nothing from a later version sneaks into an
earlier one.

| Version | Theme | In one line |
|---|---|---|
| **v1** | The environment, starting from you | One command prepares any project for both tools, with your context in it |
| **v2** | Your blueprint | Your customized setup and identity follow you into every project |
| **v3** | Cooperation | An optional team that works in parallel, safely |
| **v4** | Growth | It learns from your projects and is easy to share |

## v2: your blueprint

- Global setup, once per computer. The kit becomes a **blueprint** when customized, and new projects start from it.
- Shared context: one profile and project list on the computer, instead of a copy per project.
- A more reliable handoff: a reminder that doesn't depend on the AI remembering the status rule.
- Optional research connections, such as Perplexity or a deep research service, for the researcher.
- More coding tools, starting with those that already read `AGENTS.md` and skills.
- Roadmap summaries in Notion that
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
- Shareable blueprints.

## The final look

You run one command in a new folder. It has your blueprint, knows who you are and what you've built. You brainstorm in either
tool while agents research and challenge the idea, and the plan gets saved. You work with one AI or switch on the team, and Notion shows where every project stands.

## Separate projects

- **charter-space** (agent teams of different people working together): its own project.
- **Rakazo** setup: separate; it only reads Notion.
