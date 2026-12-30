# Status

_Rewrite this file, don't add to it. Under 40 lines. Whoever reads it next knows nothing else._

**Updated:** 2026-12-30, by Claude Code with Charles

## Now

The design of v1 is settled and written down. **Nothing the user can run exists yet**: `npx mamac-env` answers "not built yet".

What works, with passing tests: the kit drafts, and the code that turns `mamac/` settings into the files Claude Code and OpenCode need.
This repo's own environment is made that way (`npm run env`).

## Just done

- Reviewed the whole design with Charles, one step at a time. Decisions V1-39 to V1-70
- Rewrote the README, project, flow, spec, plan and roadmap; added CLI, NOTION, TEAM, SAFETY and ARCHITECTURE
- Added CONTRIBUTING, SECURITY, CHANGELOG and the GitHub templates

## Next

- Milestone 1 in `docs/PLAN.md`, **after Charles says "start milestone 1"**. Its first task is the approved Vitest update.

## Watch out for

- **The kit and the code are behind the spec.** They still use `identity.md` and `projects.md`, rate models, and treat "no idea" as the
  main start. Milestones 2 and 4 fix that. Until then, the spec is the target, not a description of what exists.
- Seen loading live in Claude Code: `AGENTS.md`, six agents, the skills and the deny rules. Blocking wasn't tried. Nothing was tried in
  OpenCode.
- No Notion or other connections before milestone 6: the flow has to feel right first.
- `scripts/env.mjs` overwrites generated files, so it is only for this repo. Change `kit/`, then run `npm run env`.
- This repository is public. Private files stay out of git, and personal details out of `docs/`.
- One tool at a time in this folder.
