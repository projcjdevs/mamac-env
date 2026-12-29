# mamac-env

One command that prepares any project folder for Claude Code and OpenCode, without overwriting the user's files. This
repository builds it, and uses its own environment while doing so.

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

More for this repository:

| File or folder | What it holds |
|---|---|
| `docs/SPEC.md` | What v1 does, exactly. **The spec wins over any other file** |
| `docs/DECISIONS.md` | What was decided and why; append only |
| `docs/FACTS.md` | Checked facts about Claude Code and OpenCode formats |
| `docs/ROADMAP.md` | v2 to v4. Not to be built now |
| `kit/` | What mamac-env puts into users' projects: templates, skills, agents, safety levels, presets, models |
| `src/core/` | Reading a project, one adapter per tool, the trait resolver |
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
- Keep v1 small. An idea that isn't in the spec goes under Later in `docs/PLAN.md` or into `docs/ROADMAP.md`.
- Changing the spec needs Charles's yes and a new line in `docs/DECISIONS.md`.
- Tool formats change often: check the official docs before relying on one, and record it in `docs/FACTS.md` with the
  date.
- Skills, agents and generated files come from `kit/`: change them there, then run `npm run env`.
- Ask before adding a dependency or writing outside this folder. Charles types every password, key and code himself.
