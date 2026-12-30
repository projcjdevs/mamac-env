# Status

_Rewrite this file, don't add to it. Under 40 lines. Whoever reads it next knows nothing else._

**Updated:** 2026-12-30, by Claude Code with Charles

## Now

The design of v1 is settled and written down. **Nothing the user can run exists yet**: `npx mamac-env` answers "not built yet".

What works, with passing tests: the kit drafts, and the code that turns `mamac/` settings into the files Claude Code and OpenCode need.
This repo's own environment is made that way (`npm run env`).

## Just done

- The design review with Charles: decisions V1-39 to V1-73, and all documents rewritten
- Milestone 1, tried live in both tools: skills, agents, rules, two agents at once, and test versions of both scripts. All work. Results in
  `docs/FACTS.md`, "Seen live in milestone 1"
- Vitest updated to 5.1.2

## Next

- Charles's yes to small spec changes that milestone 1 showed (SAFETY, TEAM, SPEC sections 2 and 10)
- Then milestone 2, "Starting from you". It needs a resume or a few sentences about Charles, a document, and some code to try

## Watch out for

- **The kit and the code are behind the spec.** They still use `identity.md` and `projects.md`, rate models, and treat "no idea" as the
  main start. Milestones 2 and 4 fix that. Until then, the spec is the target, not a description of what exists.
- **Today's rules have gaps:** in OpenCode the AI can still read `.env` through the terminal, and PowerShell commands slip past in Claude
  Code. The guard script and the new rules in milestone 4 close them. This repo has the same gaps until then.
- No Notion or other connections before milestone 6: the flow has to feel right first.
- `scripts/env.mjs` overwrites generated files, so it is only for this repo. Change `kit/`, then run `npm run env`.
- This repository is public. Private files stay out of git, and personal details out of `docs/`.
- One tool at a time in this folder.
