# Plan: mamac-env v1

Built in order, one milestone at a time. The design is settled in `SPEC.md`; trials find fixes, they don't reopen scope.
A task is done when its tests pass and it is ticked here.

## 0. Foundation (done before the first session)

- [x] v1 spec, decisions, roadmap, checked facts
- [x] Kit drafts: templates, six skills, six agents, safety levels, presets, model list
- [x] Adapters for Claude Code and OpenCode, trait resolver, provider detection, with tests
- [x] This repo runs on its own environment (`npm run env` regenerates it from `kit/`)

## 1. See it work in both tools

The formats match the docs, but nothing has been loaded in a live session yet. Do this first: everything depends on it.

- [ ] Claude Code: `/mamac-plan` and the other skills appear, the six agents show up, reading a `.env` is blocked,
      `git push` asks, rules from `AGENTS.md` are loaded
- [ ] OpenCode: the same five checks
- [ ] Windows: which shell tool each harness uses, and whether the command rules match there
- [ ] Record results in `FACTS.md`; fix the adapters where reality differs

## 2. Starting from you

The flow in `FLOW.md`: an empty folder, no idea, and an AI that already knows you. Skills and agents are text files, so this
can be tried here before the installer exists. Use hand-written `mamac/identity.md` and `mamac/projects.md`; no connections.

- [x] First drafts: `/mamac-ideate`, researcher, critic, `docs/FLOW.md`
- [ ] Charles writes his two private files (or `/mamac-identity` drafts them from his materials)
- [ ] Try it with no idea, in a scratch folder: does it start by itself, and does it feel like `FLOW.md`?
- [ ] Try it with a rough idea, and once with no profile at all
- [ ] Test an idea with both agents at once; check that they work from `docs/IDEA.md` alone
- [ ] Stop halfway, say "continue" in the other tool, and see what is lost
- [ ] Let one idea become `PROJECT.md` and `PLAN.md`; drop another one
- [ ] Improve the skill after each try; note what changed and why

## 3. The safe writer

The heart of the promise "never lose the user's work" (`SPEC.md` section 4).

- [ ] Plan of actions: create, add block, merge, skip, each with a reason
- [ ] Marked blocks in `AGENTS.md`, `CLAUDE.md`, `.gitignore`
- [ ] JSON merge that keeps comments and existing values (`jsonc-parser`)
- [ ] `mamac/lock.json` with hashes; replace only what the user hasn't edited
- [ ] Before/after tests on folders with existing files, including a broken JSON file

## 4. Knowing the project

- [ ] Detect stacks from files, including one level down; never run project code
- [ ] Apply presets: commands, gitignore lines, rules
- [ ] Spot a folder of notes to suggest to `/mamac-project`
- [ ] Test folders: empty, Node, Python with venv, Jupyter, frontend + backend

## 5. `npx mamac-env`

- [ ] The questions, the summary, one confirmation, one next step that fits
- [ ] "I don't have an idea yet"; bring a profile and projects from another folder
- [ ] `--dry-run` and `--yes`
- [ ] Running it again: change a choice, update, turn something off
- [ ] Ctrl+C leaves the folder untouched

## 6. Skills that are genuinely good

- [ ] `/mamac-ideate`: what milestone 2 taught, tried again with someone else's profile
- [ ] `/mamac-project` from a folder of materials, and from an ideation chat
- [ ] `/mamac-plan`, the same two ways
- [ ] `/mamac-rules`, including rules that change permissions in both tools
- [ ] `/mamac-identity`; the file stays out of git
- [ ] `/mamac-notion`: profile and project list in, this project's row out
- [ ] Each tried in both tools on a real example

## 7. Agents

- [ ] Starter team generated for both tools through the safe writer
- [ ] Import existing agents from either tool
- [ ] Fill the OpenCode model list from `opencode models`; confirm the traits for OpenCode Go

## 8. `doctor` and `guide`

- [ ] `doctor` with the checks in `SPEC.md` section 10
- [ ] `guide`: short enough to read in one screen

## 9. Trials

- [ ] **Switching:** stop halfway in Claude Code, continue in OpenCode, then the reverse. Count what had to be
      re-explained. Goal: zero.
- [ ] **No mamac, one AI, or the team:** the same task three times on separate branches. Note time, usage, fixes needed and
      how much had to be explained. This shows whether mamac-env really helps.
- [ ] **From nothing:** a new idea in an empty folder, with and without mamac-env.
- [ ] **Another language:** set up a Python or Jupyter project from scratch.
- [ ] **A folder with history:** run it on an existing repo and diff before and after.
- [ ] Write the results in `context/trials.md`; fix what they find

## 10. Release

- [x] GitHub repo created (Charles)
- [ ] Tests in GitHub Actions on Windows, macOS and Linux, Node 22 and 24
- [ ] README with a short demo
- [ ] Charles publishes the first version to npm himself; after that, releases come from GitHub Actions without a stored
      token
- [ ] v1.0.0
