# {{name}}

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

## Commands

{{commands}}

## Conventions

{{conventions}}

## Project rules

Add rules with `/mamac-rules <rule>`, or write them here.
