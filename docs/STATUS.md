# Status

_Rewrite this file, don't add to it. Under 40 lines. Whoever reads it next knows nothing else._

**Updated:** 2026-12-29, by the planning chat (claude.ai)

## Now

The v1 design is approved and the folder is ready. No live session has happened yet. `npx mamac-env` itself isn't built: the
CLI only answers "not built yet".

What works, with passing tests: the kit drafts in `kit/`, and the code that turns a project's `mamac/` settings into the
files Claude Code and OpenCode need. This repo's own environment is generated that way (`npm run env`).

## Just done

- Cut the old multi-agent design down to v1; the old work is in `archive/`
- Wrote the spec, plan, roadmap, decisions and checked facts
- Drafted five skills, four agents, safety levels, presets and the model list

## Next

- Milestone 1 in `docs/PLAN.md`: check in a live session that both tools load this folder's skills, agents, rules and
  permissions. Fix the adapters where reality differs from the docs.
- Then milestone 2, the safe writer.

## Watch out for

- The skills are first drafts. Milestone 5 is about making them good.
- `scripts/env.mjs` overwrites files without asking, so it is only for this repo. Changes made here by `/mamac-rules` or by
  hand in `mamac/safety.json` would be overwritten: change `kit/` instead.
- On Windows, a tool may run commands through PowerShell instead of Bash, and then the command rules may not match.
- `kit/models.json` has no OpenCode models yet, so OpenCode agents use the session's model.
- Claude Code and OpenCode take turns in this folder. Don't let both edit at the same time.
