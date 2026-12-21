# mamac

**Model-Agnostic Multi-Agentic Coding environment.** One agent team, one set of rules and one memory for Claude Code
and OpenCode, with a Notion brain. Set it up once, then type `/mamac` in any folder.

> Status: in development toward 1.0, design final. `init`, `build` and `doctor` work; the Notion brain is stage 2 of
> five. See `docs/08-roadmap.md`.

## What it does

- **One blueprint, every tool.** 12 agents, skills, rules and permissions are written once in `mamac/` and generated
  into `.claude/` and `.opencode/` on every build. Switch tools any day; nothing to redo.
- **Models by traits, not names.** Agents declare what they need (reasoning, context, speed, cost). `models.yaml`
  describes what each tool offers. The resolver picks per tool, so the same team runs on Claude or on a $10 OpenCode
  Go plan.
- **An enforced pipeline.** One plan, one approval, then contracts per task, a scope guard hook that blocks edits
  outside a task's files, a git worktree per task, deterministic verification and a clean-room QA pass.
- **A brain that learns.** Identity, projects, sessions and lessons live in your Notion. Lessons are proposed,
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
| `mamac init [dir]` | working |
| `mamac build [dir] [--explain]` | working |
| `mamac doctor [dir]` | working |
| `mamac setup` | installs the global `/mamac` skill; Notion registration in stage 2 |
| `mamac models`, `mamac sync` | stage 3 |
| `mamac upgrade`, `mamac pause` | stage 4 |

## How it compares

rulesync and Ruler sync rules across tools; BMAD ships an agent team; Spec Kit and OpenSpec drive specs; Notion's Lore
keeps memory in Notion. mamac's bet is the whole loop in one place, set up once. Details: `docs/07-landscape.md`.

## Docs

Start with `START-HERE.md`, then `docs/01-vision.md` through `docs/11-open-questions.md`.

MIT licensed.
