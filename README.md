# mamac

**Model-Agnostic Multi-Agentic Coding environment.** One agent team, one set of rules and one memory for Claude Code
and OpenCode, with a Notion brain. Set it up once, then type `/mamac` in any folder.

> Status: v0.1, in development. `init`, `build` and `doctor` work; Notion arrives in v0.2. See `docs/08-roadmap.md`.

## What it does

- **One blueprint, every tool.** 12 agents, skills, rules and permissions are written once in `mamac/` and generated
  into `.claude/` and `.opencode/` on every build. Switch tools any day; nothing to redo.
- **Models by traits, not names.** Agents declare what they need (reasoning, context, speed, cost). `models.yaml`
  describes what each tool offers. The resolver picks per tool, so the same team runs on Claude or on a $10 OpenCode
  Go plan.
- **An enforced pipeline.** One plan, one approval, then contracts per task, a scope guard hook that blocks edits
  outside a task's files, a git worktree per task, deterministic verification and a clean-room QA pass.
- **A brain that learns.** Identity, projects, sessions and lessons live in your Notion (v0.2). Lessons are proposed,
  you approve, the rules improve.

## Try it (from this repo)

```bash
npm install
npm test
node cli/index.mjs init ../mamac-playground
node cli/index.mjs doctor ../mamac-playground
node cli/index.mjs build ../mamac-playground --explain
```

Then open `../mamac-playground` in Claude Code or OpenCode and type `/mamac`.

## Commands

| Command | Status |
|---|---|
| `mamac init [dir]` | v0.1 |
| `mamac build [dir] [--explain]` | v0.1 |
| `mamac doctor [dir]` | v0.1 |
| `mamac setup` | v0.1 installs the global `/mamac` skill; Notion in v0.2 |
| `mamac connect` | v0.2 |
| `mamac sync` | v0.3 |
| `mamac upgrade` | v0.4 |

## How it compares

rulesync and Ruler sync rules across tools; BMAD ships an agent team; Spec Kit and OpenSpec drive specs; Notion's Lore
keeps memory in Notion. mamac's bet is the whole loop in one place, set up once. Details: `docs/07-landscape.md`.

## Docs

Start with `START-HERE.md`, then `docs/01-vision.md` through `docs/11-open-questions.md`.

MIT licensed.
