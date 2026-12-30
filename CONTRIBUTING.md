# Contributing

mamac-env is at the start of its first version, and its author is still settling the basics. **Open an issue before you write code**, so
your time isn't wasted. Reports, questions and ideas are welcome.

## Get it running

You need Node 22 or newer and git.

```bash
git clone https://github.com/projcjdevs/mamac-env.git
cd mamac-env
npm install
npm test
```

| Command | What it does |
|---|---|
| `npm test` | Runs all tests |
| `npm run env` | Makes this repo's own environment again from `kit/`. Run it after changing `kit/` |
| `node cli/index.mjs --help` | Tries the command |

## Find your way

1. `docs/STATUS.md`: where things stand.
2. `docs/SPEC.md`: what version 1 does. It wins over any other file.
3. `docs/ARCHITECTURE.md`: how the code is put together.
4. `docs/PLAN.md`: what gets built now.

Working with an AI tool? `AGENTS.md` tells it the same things.

## Making a change

- **Never risk the user's files.** Anything that can lose or change one needs a test that compares the folder before and after.
- Change skills, agents and templates in `kit/`, then run `npm run env`. Don't edit the generated copies.
- Check the official docs before you rely on a tool's format, and add it to `docs/FACTS.md` with the date.
- It must work on Windows, macOS and Linux: use `node:path`, and no tricks that need one kind of terminal.
- Use plain words in everything users read.
- Changing what version 1 does needs an agreed line in `docs/DECISIONS.md` first.
- New dependencies need a yes first.

Before you open a pull request, run `npm test` and update the docs your change touches.
