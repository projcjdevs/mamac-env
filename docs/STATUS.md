# Status

_Rewrite this file, don't add to it. Under 40 lines. Whoever reads it next knows nothing else._

**Updated:** 2027-01-02, by Claude Code with Charles

## Now

The design of v1 is settled and written down. **Nothing the user can run exists yet**: `npx mamac-env` answers "not built yet".

What works, with passing tests: the kit drafts, and the code that turns `mamac/` settings into the files Claude Code and OpenCode need.
This repo's own environment is made that way (`npm run env`).

## Just done

- **Milestone 2, the part without Charles.** All four starts tried in both tools with a made-up person, and the skills improved after each
  try. What we saw and changed: `docs/FACTS.md`, "Seen live in milestone 2". Open tasks are marked in `docs/PLAN.md`
- Decided: the AI asks before it commits (V1-78), and "brief, ask, then act" is the first working rule for everyone (V1-79). The rule is in
  the kit, this repo and the practice projects
- A practice folder outside this repo is ready, with one project per start. The existing-code one is a copy of a real project
- Charles's two private files are written, checked by him, and in this repo and every practice project, never in git

## Next

- Two trials are left: researcher and critic at once in OpenCode with a signed-in model, and a Vite app in Claude Code with Charles there to approve the install
- Charles is trying the four starts himself; fix what he says feels off
- His tries also show whether the briefing rule is right, too little or too much. Making it a choice is under Later in the plan

## Watch out for

- **The code is behind the spec:** it still rates models (milestone 4), and setup doesn't exist (milestone 5). The Notion skill is a first
  draft (milestone 6). Templates, the other skills and the agents match the spec since milestone 2.
- **Today's rules have gaps:** in OpenCode the AI can still read `.env` through the terminal, and PowerShell commands slip past in Claude
  Code. The guard script and the new rules in milestone 4 close them. This repo has the same gaps until then.
- No Notion or other connections before milestone 6: the flow has to feel right first.
- `scripts/env.mjs` overwrites generated files, so it is only for this repo. Change `kit/`, then run `npm run env`.
- This repository is public. Private files stay out of git, and personal details out of `docs/`.
- One tool at a time in this folder.
