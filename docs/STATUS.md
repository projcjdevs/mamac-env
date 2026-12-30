# Status

_Rewrite this file, don't add to it. Under 40 lines. Whoever reads it next knows nothing else._

**Updated:** 2026-12-30, by the planning chat (claude.ai)

## Now

v1 is still the environment, now with a start that isn't empty: one command prepares context, ideation and the setup. The
user flow is in `docs/FLOW.md`. `npx mamac-env` itself isn't built: the CLI only answers "not built yet".

What works, with passing tests: the kit drafts, and the code that turns a project's `mamac/` settings into the files Claude
Code and OpenCode need. This repo's own environment is generated that way (`npm run env`).

## Just done

- Added the flow, `/mamac-ideate`, and the researcher and critic agents (first drafts, never tried live)
- Updated spec, plan, roadmap and decisions V1-25 to V1-38; the plan now has ten milestones
- Added similar tools and research to `docs/context/landscape.md`

## Next

- Milestone 1 in `docs/PLAN.md`: check that both tools really load the skills, agents, rules and permissions. The Claude Code
  session of 30 December left no commits, so nothing from it is recorded; ask Charles what was already checked.
- Then milestone 2, "Starting from you": try the ideation flow with hand-written context files.

## Watch out for

- The skills and agents are first drafts. Judge them against `docs/FLOW.md`.
- Leave connections alone for now: no Notion, Perplexity or MCP work before the flow feels right.
- `scripts/env.mjs` overwrites generated files, so it is only for this repo. Change `kit/`, then run `npm run env`.
- On Windows, a tool may run commands through PowerShell instead of Bash, and then the command rules may not match.
- `kit/models.json` has no OpenCode models yet, so OpenCode agents use the session's model.
- One tool at a time in this folder.
