# mamac-env

An environment framework for the user and their AI agents: it brings who they are, their ideas and their setup into every project, and
feels the same in Claude Code and OpenCode. This repository builds it, and uses its own environment while doing so.

<!-- mamac:start (managed by mamac-env; edits in this block are replaced on update) -->
## Where the context lives

Read `docs/STATUS.md` at the start of every session. Open the others when the task needs them. Some may not exist.

| File | What it tells you |
|---|---|
| `docs/STATUS.md` | Where things stand, what's next, notes from the last session |
| `docs/IDEA.md` | The idea while it is being worked out; afterwards, how it came about |
| `docs/PROJECT.md` | What is being built, for whom and why. Wins over `IDEA.md` |
| `docs/PLAN.md` | Milestones and tasks |
| `docs/context/` | Raw materials: notes, research, references |
| `mamac/identity.md` | Who the user is and how they like to work. Private |
| `mamac/projects.md` | The user's other projects, one line each. Private |

## Working rules

1. **Keep the plan and status current.** When you finish a piece of work, or before you stop, tick `docs/PLAN.md` and
   rewrite `docs/STATUS.md`. The next session may be a different AI tool that knows nothing but these files.
2. **No project yet?** If `docs/PROJECT.md` isn't filled in and the user wants to think or build something new, use the
   `mamac-ideate` skill.
3. Check before you claim: run the commands below and say what you ran.
4. Never read, print or commit secrets such as `.env` files and keys. Keep what the private files say out of git.
5. Ask before installing dependencies, deleting things you didn't create, or pushing.
6. If two of these files disagree, or a request conflicts with them, say so instead of guessing.
7. Don't edit files in `.opencode/agents/`, `.opencode/commands/` or `.claude/agents/` by hand when they come from
   `mamac/`; change the source there.
<!-- mamac:end -->

More for this repository:

| File or folder | What it holds |
|---|---|
| `docs/SPEC.md` | What v1 does, exactly. **The spec wins over any other file.** Its parts: `docs/CLI.md`, `docs/NOTION.md`, `docs/TEAM.md`, `docs/SAFETY.md` |
| `docs/ARCHITECTURE.md` | How the code is put together, and what state each part is in |
| `docs/FLOW.md` | What the user types, sees and gets. Read it before changing a skill or a message |
| `docs/DECISIONS.md` | What was decided and why; append only |
| `docs/FACTS.md` | Checked facts about Claude Code and OpenCode formats |
| `docs/ROADMAP.md` | v2 to v4. Not to be built now |
| `kit/` | What mamac-env puts into users' projects: templates, skills, agents, safety levels, presets, models |
| `src/core/` | Reading a project, and one adapter per tool |
| `archive/` | The earlier, heavier design. Ignore it unless you are asked about v3 |

## Commands

- Install: `npm install`
- Test: `npm test`
- Refresh this repo's own environment after changing `kit/`: `npm run env`
- Try the CLI: `node cli/index.mjs --help`

## Conventions

- Node 22+, plain JavaScript modules (`.mjs`), no build step. Must work on Windows, macOS and Linux: use `node:path`, and
  no shell-only tricks.
- Small pure functions: detect, plan and render return data; only the safe writer touches the user's files.
- Every behaviour in the spec that can lose or change a user's file has a test that compares the folder before and after.
- Tests run in temporary folders, never in a real project.
- Plain words in everything users read. No jargon without a short explanation.

## Project rules

- The most important promise is to never lose the user's work. If a change puts that at risk, stop and say so.
- The spec is ahead of the kit and the code until milestone 5. `docs/STATUS.md` says what is still missing.
- This repository is public: keep personal details and private project names out of it.
- Keep v1 small. An idea that isn't in the spec goes under Later in `docs/PLAN.md` or into `docs/ROADMAP.md`.
- Changing the spec needs Charles's yes and a new line in `docs/DECISIONS.md`.
- Tool formats change often: check the official docs before relying on one, and record it in `docs/FACTS.md` with the
  date.
- Skills, agents and generated files come from `kit/`: change them there, then run `npm run env`.
- Another Claude (Charles's planning chat) may edit the docs between sessions. At the start, run `git status` and
  `git log -5`. If something changed that you didn't do, read the diff and tell Charles; don't undo it.
- Ask before adding a dependency or writing outside this folder. Charles types every password, key and code himself.
