# mamac-env

An environment framework for the user and their AI agents: it brings who they are, their ideas and their setup into every project, and
feels the same in Claude Code and OpenCode. This repository builds it, and uses its own environment while doing so.

<!-- mamac:start (managed by mamac-env; edits in this block are replaced on update) -->
## Where the context lives

Read `docs/STATUS.md` before your first answer in every session, even to a short or casual message. Open the others when the task needs them. Some may not exist.

| File | What it tells you |
|---|---|
| `docs/STATUS.md` | Where things stand, what's next, notes from the last session |
| `docs/IDEA.md` | The idea while it is being worked out; afterwards, how it came about |
| `docs/PROJECT.md` | What it is, why, and how it will be made. Wins over `IDEA.md` |
| `docs/PLAN.md` | Milestones and tasks |
| `docs/SETUP.md` | Longer setup steps, when the project needs them |
| `docs/context/` | Raw materials: notes, research, references |
| `mamac/IDENTITY.md` | Who the user is and how they like to work. Private |
| `mamac/EXPERIENCE.md` | What the user has built, one line per project. Private |

## Working rules

1. **Brief, ask, then act.** Before you change anything, say in a few plain lines what you will do and why. If a choice is the user's to
   make, ask, suggest an answer, and wait. Don't assume they already know something. For a tiny change they asked for, one line is enough.
2. **Keep the plan and status current.** A task is finished when `docs/PLAN.md` is ticked and `docs/STATUS.md` is rewritten. Do it
   before you stop, too. The next session may be a different AI tool that knows nothing but these files. When the user chooses, changes
   or drops an idea, even in passing, save it with `mamac-ideate`.
3. **When `docs/PROJECT.md` isn't filled in,** begin the way `start` in `mamac/config.json` says: `idea`: use the `mamac-ideate` skill.
   `document`: ask where it is, then use `mamac-project`. `code`: use `mamac-project` on this code. `described`: let the user describe
   it, then use `mamac-project`. If they ask for something else, do that instead.
4. **Older rules win.** If this file has rules from before mamac-env that disagree with this block, follow those until the user settles
   it with `mamac-project`. Don't create new files for either side before that.
5. Check before you claim: run the commands listed in this file and say what you ran.
6. Never read, print or commit secrets such as `.env` files and keys. Keep what the private files say out of git.
7. Ask before installing dependencies, deleting things you didn't create, committing, or pushing. A yes to a plan is not a yes to
   build it.
8. **Creating an app in this folder:** tools such as `create-vite` want an empty folder and may delete what is here. Offer a first git
   commit, run the tool in a new temporary folder inside this one, then move the result in without replacing existing files. Merge `.gitignore` and
   `README.md` by hand, keeping what was there. Check that the starter runs, remove the temporary folder, and stop: features come later.
9. **Agents, if there are any:** do small tasks yourself. Agents that only look can work at the same time. Agents that write can
   too, when their tasks name different files; otherwise they take turns. You alone update `docs/STATUS.md` and `docs/IDEA.md`. Run the
   full tests after all of them finish.
10. If two of these files disagree, or a request conflicts with them, say so instead of guessing.
11. `.claude/agents/`, `.opencode/agents/` and `.opencode/commands/` are generated. Change agents in `mamac/agents/`.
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
