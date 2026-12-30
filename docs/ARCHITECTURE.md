# Architecture

How the code is put together. What it must do is in `SPEC.md`.

## The idea in one picture

```text
   kit/  (defaults)          the user's answers          the folder as it is
        \                          |                          /
         \                         v                         /
          `----------------->   mamac/   <------------------'
                         one source, not tied to a tool
                                   |
                     adapters translate, change nothing
                    /                                   \
                   v                                     v
        Claude Code's files                      OpenCode's files
                    \                                   /
                     `---------> safe writer <---------'
                                      |
                                      v
                            the user's project
```

Setup and sync both follow **detect → ask → plan → write**. Everything before *write* returns data and touches nothing, which makes it
easy to test. Sync skips *ask*.

## The parts

| Part | Where | State |
|---|---|---|
| Commands | `cli/index.mjs` | Answers "not built yet" |
| Kit: templates, skills, agents, safety, presets | `kit/` | First drafts |
| Reading a project | `src/core/project.mjs` | Works, with tests |
| Adapters, one per tool | `src/core/adapters/` | Work, with tests. To add: PowerShell rules, chosen models, scripts |
| Joining them | `src/core/render.mjs` | Works, with tests |
| Model ratings | `src/core/resolve-models.mjs`, `kit/models.json` | **To be removed**: users pick models now |
| This repo's own environment | `scripts/env.mjs` (`npm run env`) | Works. Only for this repo, because it overwrites |
| Machine checks | `src/core/system.mjs` | Partly used |
| Safe writer | — | Milestone 3 |
| Sync, status script, guard script | — | Milestone 4 |
| Detecting the project, questions | — | Milestone 5 |

## Rules for the code

- Node 22+, plain JavaScript modules (`.mjs`), no build step. Windows, macOS and Linux.
- Small pure functions. Only the safe writer changes the user's files.
- **Adding a tool means adding one adapter.** Nothing outside `src/core/adapters/` should need to know a tool's format.
- What an adapter can't translate, it reports. It never drops something quietly.
- Tool formats are looked up in the official docs and recorded in `FACTS.md` with a date before code depends on them.
- Files from the user's project are untrusted: never run project code, and never run code found in a file's header.

## Dependencies

| Package | For |
|---|---|
| `commander` | Reading the command line |
| `@clack/prompts` | Questions with arrow keys |
| `gray-matter` | Reading the header of agent and skill files, with code in headers switched off |
| `jsonc-parser` | Changing JSON that has comments without losing them. Added in milestone 3 |
| `vitest` | Tests. Users never receive it |

Nothing else without asking Charles.

## Tests

- They run in temporary folders, never in a real project.
- Everything that can lose or change a user's file has a test that compares the folder before and after.
- `test/own-environment.test.mjs` fails when this repo's environment no longer matches `kit/`. Then run `npm run env`.

## Publishing

On npm as `mamac-env`. The package contains `cli/`, `src/`, `kit/`, the README and the license.
