# Roadmap

Approved by Charles on 2026-12-29, updated 2026-12-30. Each version builds on the one before; nothing from a later version sneaks into
an earlier one.

| Version | Theme | In one line |
|---|---|---|
| **v1** | The environment, starting from you | One command prepares any project, and it feels the same in both tools |
| **v2** | Your blueprint | Your customized kit and skills follow you into every project |
| **v3** | Cooperation | Agents work side by side on anything, each in its own copy |
| **v4** | Growth | It learns from your projects and is easy to share |

## v2: your blueprint

- Global setup, once per computer, for the kit and the skills only. The kit becomes a **blueprint** when customized, and new projects
  start from it.
- **Identity never moves into the global setup.** Its home is Notion. The global setup may remember the name of the page.
- Global skills need care: in Claude Code a personal skill beats a project skill with the same name, so an old global copy could hide a
  newer one.
- Optional research connections, such as Perplexity or a deep research service, for the researcher.
- More coding tools, starting with those that already read `AGENTS.md` and skills.
- Other agents, such as Charles's Rakazo agents, read project summaries in Notion and update the profile there.
- Update every project when the blueprint changes, without touching edited files.

## v3: cooperation

- Optional lead agent that splits an approved plan into tasks.
- A separate copy of the repo per task (git worktrees), so even overlapping tasks and both tools can work at the same time. v1 already
  runs agents together when their files don't overlap.
- File limits per task that are enforced, not only written down.
- Review and QA as separate steps. More specialist agents.
- Most of this was designed and partly built already: see `archive/README.md`.

## v4: growth

- Lessons from sessions become proposed rules; nothing changes without approval.
- Shareable blueprints.

## The final look

You run one command in a new folder. It has your blueprint, and knows who you are and what you've built. You start from whatever you
have, in either tool, and it feels like the same place. You work with one AI or a team, and Notion shows where every project stands.

## Separate projects

- **charter-space** (agent teams of different people working together): its own project.
- **Rakazo** setup: separate. It meets mamac-env only through Notion.
