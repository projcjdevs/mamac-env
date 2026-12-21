# Start here (for Charles)

This folder is the official home of **mamac**. The design is final: every decision is in `docs/09-decisions.md`,
and `docs/11-open-questions.md` has none left. The build plan is `docs/08-roadmap.md` (five stages to 1.0).

## Open it

```powershell
cd $HOME\Documents\mamac
claude            # then paste the prompt from KICKOFF.md
```

Both tools read `AGENTS.md` automatically (Claude Code through `CLAUDE.md`, which imports it).

## What you need to have or do

| Item | When | Notes |
|---|---|---|
| Node 22+, git | now | `node --version`; install from nodejs.org if older |
| Claude Code, on your OpenCode Go key | now | `npx @opencode/console setup claude-code --go` |
| OpenCode (optional but recommended) | now | to check the OpenCode side in stage 1 |
| GitHub account, an empty private repo `mamac` | stage 1 | Claude Code pushes once you've created it |
| npm account with 2FA | stage 1 | you run the first `npm publish --tag next` yourself; after that GitHub Actions publishes with no token |
| Your Notion workspace | stage 2 | you sign in through Claude Code's own Notion window; mamac never sees a token |
| Your full name for the license | stage 1 | for `LICENSE` and `package.json` |
| One real small project | stage 5 | the acceptance run |
| Time | throughout | about eight to ten weeks part-time |

## What to read yourself (20 minutes)

1. `docs/01-vision.md`: what mamac is and the principles.
2. `docs/02-how-it-works.md`: set up once, then `/mamac` in any folder.
3. `docs/07-landscape.md`: what already exists and mamac's edge.
4. `docs/09-decisions.md`, the final review at the end: what was settled and why.
5. `docs/13-deployment.md`: how it ships (npm, GitHub Actions, nothing hosted).

## Try what already works

```powershell
npm install
npm test
node cli/index.mjs init ..\mamac-playground
node cli/index.mjs build ..\mamac-playground --explain
node cli/index.mjs doctor ..\mamac-playground
```

## Related

- The explainer video: `Videos\mamac-explainer.mp4`.
- charter-space (the agentic handshake) is a separate project with its own kickoff prompt. Keep it out of this repo.
