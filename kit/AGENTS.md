# {{name}}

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

## Commands

{{commands}}

## Conventions

{{conventions}}

## Project rules

Add rules with `/mamac-rules <rule>`, or write them here.
