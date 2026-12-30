# {{name}}

<!-- mamac:start (managed by mamac-env; edits in this block are replaced on update) -->
## Where the context lives

Read `docs/STATUS.md` at the start of every session. Open the others when the task needs them. Some may not exist.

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

1. **Keep the plan and status current.** A task is finished when `docs/PLAN.md` is ticked and `docs/STATUS.md` is rewritten. Do it
   before you stop, too. The next session may be a different AI tool that knows nothing but these files.
2. **When `docs/PROJECT.md` isn't filled in,** begin the way `start` in `mamac/config.json` says: `idea`: use the `mamac-ideate` skill.
   `document`: ask where it is, then use `mamac-project`. `code`: use `mamac-project` on this code. `described`: let the user describe
   it, then use `mamac-project`. If they ask for something else, do that instead.
3. **Older rules win.** If this file has rules from before mamac-env that disagree with this block, follow those until the user settles
   it with `mamac-project`.
4. Check before you claim: run the commands listed in this file and say what you ran.
5. Never read, print or commit secrets such as `.env` files and keys. Keep what the private files say out of git.
6. Ask before installing dependencies, deleting things you didn't create, or pushing.
7. **Creating an app in this folder:** tools such as `create-vite` want an empty folder and may delete what is here. Offer a first git
   commit, run the tool in a new temporary folder, then move the result in without replacing existing files. Merge `.gitignore` and
   `README.md` by hand.
8. **Agents, if there are any:** do small tasks yourself. Agents that only look can work at the same time. Agents that write can
   too, when their tasks name different files; otherwise they take turns. You alone update `docs/STATUS.md` and `docs/IDEA.md`. Run the
   full tests after all of them finish.
9. If two of these files disagree, or a request conflicts with them, say so instead of guessing.
10. `.claude/agents/`, `.opencode/agents/` and `.opencode/commands/` are generated. Change agents in `mamac/agents/`.
<!-- mamac:end -->

## Commands

{{commands}}

## Conventions

{{conventions}}

## Project rules

Add rules with `/mamac-rules <rule>`, or write them here.
