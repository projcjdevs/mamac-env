# mamac: instructions for agents working on this repository

You are helping build **mamac** (Model-Agnostic Multi-Agent Coding): an npm CLI plus a kit of plain files plus a Notion
template, that gives Claude Code and OpenCode (and later other harnesses) one shared agent team, one rule set and one
memory, set up once per person and reused in every project.

Read this file fully before doing anything. Then read `docs/08-roadmap.md` to see what is being built right now.

## What this repository contains

| Path | What it is | Who edits it |
|---|---|---|
| `docs/` | The design: vision, how it works, architecture, agents and pipeline, Notion brain, CLI spec, landscape, roadmap, decisions, checked facts, open questions | Humans and agents, through review |
| `cli/`, `src/` | The mamac CLI (Node.js, ES modules, no build step) | Agents, within a task |
| `kit/` | The payload copied into every user project: master agents, skills, scripts, templates, AGENTS.md template | Agents, within a task; changes here change every user's projects |
| `brain/` | The Notion brain schema (`schema.json`) that the CLI builds after the user signs in | Agents, within a task |
| `test/` | Tests (`npm test`) | Agents |
| `.agent-state/` | Where this repo's own work stands: current state, handoff, proposed lessons | The lead agent of a session |

## Non-negotiables

1. **The docs are the spec.** If code and `docs/` disagree, stop and ask which one is right. Record every design
   change as a new entry in `docs/09-decisions.md` (never rewrite an old entry: supersede it).
2. **Tool facts change monthly.** Anything about Claude Code, OpenCode, Notion MCP or rulesync (file locations,
   frontmatter fields, flags) must be checked against the official docs before code depends on it. Record what you
   checked, with the date and the link, in `docs/10-facts-checked.md`.
3. **No hardcoded model names in agent definitions.** Agents declare traits (`needs:`); only `kit/mamac/models.yaml`
   names models, and only the resolver turns traits into a model id.
4. **Generated files are never edited by hand.** Anything `mamac build` writes carries a GENERATED header. Change the
   master and rebuild.
5. **Secrets never enter the repo or Notion.** No API keys, tokens or passwords in files, logs, tests or examples.
6. **Small, verified steps.** Run `npm test` before you say something works. Show the command and its output.
7. **Ask before**: adding a dependency, changing the public CLI surface (`docs/06-cli-spec.md`), changing the kit's
   file layout, or anything that writes outside this folder.

## How to work here

- Node 22+, plain JavaScript ES modules (`.mjs`), no TypeScript build step for now.
- Keep functions small and pure where possible: the adapters (`src/core/adapters/*`) take data and return files.
- Every CLI command has one file in `src/commands/`.
- Tests: `npm test` (vitest). Every adapter and the resolver have tests.
- When you finish a session, update `.agent-state/HANDOFF.md` (where we left off, what's next) and add anything you
  learned the hard way to `.agent-state/LESSONS-proposed.md`.

## Start of every session

1. Read `.agent-state/HANDOFF.md` and `.agent-state/CURRENT_STATE.md`.
2. Read the current milestone in `docs/08-roadmap.md`.
3. Say what you plan to do in this session and wait for a yes before large changes.
