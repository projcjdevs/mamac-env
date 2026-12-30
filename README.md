# mamac-env

**One command sets up a coding environment for Claude Code and OpenCode that already knows you and your past work.**

> In development. `npx mamac-env` doesn't work yet; see `docs/STATUS.md`.

Every new project starts with the same three chores: explaining yourself to the AI, working out the idea in a chat that
forgets it, and rebuilding your rules, skills and agents. mamac-env (Model-Agnostic, Multi-Agent Coding environment) takes
care of all three:

- **Your context**: a short private profile and a list of your projects, kept out of git
- **Ideation**: start talking without an idea; what you decide is saved, and agents can research and challenge it
- **The environment**: rules, skills, agents and safety settings for both tools, from one source
- **The handoff**: stop in one tool, say "continue" in the other

It works with any language, leaves your existing files alone, and never installs anything into your project. Agents, profile,
Notion and safety rules are optional.

## Working on mamac-env

```bash
npm install
npm test
npm run env     # refresh this repo's own environment after changing kit/
```

Start with `docs/PROJECT.md`, `docs/FLOW.md` and `docs/SPEC.md`. MIT licensed.
