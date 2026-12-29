# mamac-env

**One command that prepares any project folder for Claude Code and OpenCode, without overwriting your files.**

> In development. `npx mamac-env` doesn't work yet; see `docs/STATUS.md`.

mamac-env (Model-Agnostic, Multi-Agent Coding environment) adds what AI coding tools need to understand your project, in one
place both tools share:

- **`AGENTS.md`**: rules, conventions, commands and a map of your project
- **`docs/PROJECT.md`, `PLAN.md`, `STATUS.md`**: what you're building, what's next, and where you left off
- **Skills**: `/mamac-project` and `/mamac-plan` turn your notes or a brainstorming chat into those files;
  `/mamac-rules` changes a rule by saying it
- **Optional**: a private profile of you, a Notion row per project, safety rules, and a small team of agents

It works with any language, leaves your existing files alone, and never installs anything into your project.

## Why

Stop halfway in one AI tool, open the folder in the other, and keep going without explaining anything again.

## Working on mamac-env

```bash
npm install
npm test
npm run env     # refresh this repo's own mamac-env environment after changing kit/
```

Start with `docs/PROJECT.md` and `docs/SPEC.md`. MIT licensed.
