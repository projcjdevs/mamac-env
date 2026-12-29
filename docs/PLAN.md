# Plan: mamac-env v1

Built in order, one milestone at a time. The design is settled in `SPEC.md`; trials find fixes, they don't reopen scope.
A task is done when its tests pass and it is ticked here.

## 0. Foundation (done before the first session)

- [x] v1 spec, decisions, roadmap, checked facts
- [x] Kit drafts: templates, five skills, four agents, safety levels, presets, model list
- [x] Adapters for Claude Code and OpenCode, trait resolver, provider detection, with tests
- [x] This repo runs on its own environment (`npm run env` regenerates it from `kit/`)

## 1. See it work in both tools

The formats match the docs, but nothing has been loaded in a live session yet. Do this first: everything depends on it.

- [ ] Claude Code: `/mamac-plan` and the other skills appear, the four agents show up, reading a `.env` is blocked,
      `git push` asks, rules from `AGENTS.md` are loaded
- [ ] OpenCode: the same five checks
- [ ] Windows: which shell tool each harness uses, and whether the command rules match there
- [ ] Record results in `FACTS.md`; fix the adapters where reality differs

## 2. The safe writer

The heart of the promise "never lose the user's work" (`SPEC.md` section 4).

- [ ] Plan of actions: create, add block, merge, skip, each with a reason
- [ ] Marked blocks in `AGENTS.md`, `CLAUDE.md`, `.gitignore`
- [ ] JSON merge that keeps comments and existing values (`jsonc-parser`)
- [ ] `mamac/lock.json` with hashes; replace only what the user hasn't edited
- [ ] Before/after tests on folders with existing files, including a broken JSON file

## 3. Knowing the project

- [ ] Detect stacks from files, including one level down; never run project code
- [ ] Apply presets: commands, gitignore lines, rules
- [ ] Spot a folder of notes to suggest to `/mamac-project`
- [ ] Test folders: empty, Node, Python with venv, Jupyter, frontend + backend

## 4. `npx mamac-env`

- [ ] The questions, the summary, one confirmation, next steps
- [ ] `--dry-run` and `--yes`
- [ ] Running it again: change a choice, update, turn something off
- [ ] Ctrl+C leaves the folder untouched

## 5. Skills that are genuinely good

- [ ] `/mamac-project` from a folder of materials, and from an ideation chat
- [ ] `/mamac-plan`, the same two ways
- [ ] `/mamac-rules`, including rules that change permissions in both tools
- [ ] `/mamac-identity`; the file stays out of git
- [ ] `/mamac-notion`: find or create the Projects database, one row per project
- [ ] Each tried in both tools on a real example

## 6. Agents

- [ ] Starter team generated for both tools through the safe writer
- [ ] Import existing agents from either tool
- [ ] Fill the OpenCode model list from `opencode models`; confirm the traits for OpenCode Go

## 7. `doctor` and `guide`

- [ ] `doctor` with the checks in `SPEC.md` section 10
- [ ] `guide`: short enough to read in one screen

## 8. Trials

- [ ] **Switching:** stop halfway in Claude Code, continue in OpenCode, then the reverse. Count what had to be
      re-explained. Goal: zero.
- [ ] **One AI or the team:** the same task on two branches. Note time, usage and fixes needed.
- [ ] **Another language:** set up a Python or Jupyter project from scratch.
- [ ] **A folder with history:** run it on an existing repo and diff before and after.
- [ ] Write the results in `context/trials.md`; fix what they find

## 9. Release

- [x] GitHub repo created (Charles)
- [ ] Tests in GitHub Actions on Windows, macOS and Linux, Node 22 and 24
- [ ] README with a short demo
- [ ] Charles publishes the first version to npm himself; after that, releases come from GitHub Actions without a stored
      token
- [ ] v1.0.0
