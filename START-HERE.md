# Start here (for Charles)

This folder is the official home of **mamac**. Everything we designed in the planning chat is in `docs/`, the CLI
skeleton is in `cli/` and `src/`, and the kit every project receives is in `kit/`.

## Open it

```powershell
cd <this folder>   # e.g. cd $HOME\Downloads\mamac (move it anywhere you like first)
npm install
npm test
claude            # or: opencode
```

Both tools read `AGENTS.md` automatically (Claude Code through `CLAUDE.md`, which imports it).

## Your first prompt

> Read AGENTS.md, .agent-state/HANDOFF.md and docs/08-roadmap.md. Tell me in five lines what mamac is, what state the
> repo is in, and what the first task of milestone v0.1 is. Then propose a plan for that task and wait for my yes.

## What to read yourself (20 minutes)

1. `docs/01-vision.md`: what mamac is and the principles.
2. `docs/02-how-it-works.md`: the user's journey, set up once, then `/mamac` in any folder.
3. `docs/07-landscape.md`: what already exists (rulesync, Notion's Lore, BMAD) and mamac's edge.
4. `docs/08-roadmap.md`: what gets built, in order.
5. `docs/09-decisions.md`: every decision from the planning chat, with reasons.

## Try what already works

```powershell
node cli/index.mjs init ..\mamac-playground   # stamps the kit into a new folder and builds configs
node cli/index.mjs doctor ..\mamac-playground
```

Open that playground folder in Claude Code or OpenCode: the agents, skills and permissions are already generated for
both. Notion sign-in, `setup` and `sync` are stubs until milestone v0.2.

## Related

- The explainer video: `Videos\mamac-explainer.mp4`.
- charter-space (the agentic handshake) is a separate project with its own kickoff prompt. Keep it out of this repo.
