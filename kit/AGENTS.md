# {{name}}

<!-- mamac:start (managed by mamac-env; edits in this block are replaced on update) -->
## Where the context lives

Read `docs/STATUS.md` at the start of every session. Open the others when the task needs them.

| File | What it tells you |
|---|---|
| `docs/STATUS.md` | Where things stand, what's next, notes from the last session |
| `docs/PLAN.md` | Milestones and tasks |
| `docs/PROJECT.md` | What is being built, for whom and why |
| `docs/context/` | Raw materials: notes, research, references |
| `mamac/identity.md` | Who the user is and how they like to work (may not exist) |

## Working rules

1. **Keep the plan and status current.** When you finish a piece of work, or before you stop, tick `docs/PLAN.md` and
   rewrite `docs/STATUS.md`. The next session may be a different AI tool that knows nothing but these files.
2. Check before you claim: run the commands below and say what you ran.
3. Never read, print or commit secrets such as `.env` files and keys.
4. Ask before installing dependencies, deleting things you didn't create, or pushing.
5. If two of these files disagree, or a request conflicts with them, say so instead of guessing.
6. Don't edit files in `.opencode/agents/`, `.opencode/commands/` or `.claude/agents/` by hand when they come from
   `mamac/`; change the source there.
<!-- mamac:end -->

## Commands

{{commands}}

## Conventions

{{conventions}}

## Project rules

Add rules with `/mamac-rules <rule>`, or write them here.
