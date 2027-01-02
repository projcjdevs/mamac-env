# Plan: mamac-env v1

Built in order, one milestone at a time. The design is settled in `SPEC.md`; trials find fixes, they don't reopen scope.
A task is done when its tests pass, it is ticked here, and `STATUS.md` is current.

**After milestone 5, Charles uses mamac-env on a real project before anything else is built.** That is the first usable version, and the
moment to find out what feels wrong.

## 0. Foundation (done)

- [x] v1 spec, decisions, roadmap, checked facts
- [x] Kit drafts: templates, six skills, six agents, safety levels, presets
- [x] Adapters for Claude Code and OpenCode, with tests
- [x] This repo runs on its own environment (`npm run env` regenerates it from `kit/`)
- [x] Design reviewed with Charles, step by step (V1-39 to V1-70)

## 1. See it work in both tools (done)

**Done when:** rules, skills, agents and blocking are checked live in each tool, and we know how the two scripts can work.

The formats match the docs, but almost nothing has been tried live. Everything depends on this.

- [x] Update Vitest (approved; removes three security warnings in a tool only we use). Run all tests
- [x] Claude Code: a skill runs, an agent runs, reading a made-up `.env` is blocked, `git push` asks. Loading was already seen
- [x] OpenCode: loading, then the same four checks
- [x] Windows: which terminal each tool uses, and whether the command rules match there
- [x] Try the **status script** in each tool: can it send the AI back once?
- [x] Try the **guard script** in each tool: can it block an action, and what happens when the script fails?
- [x] Run two agents at once in each tool
- [x] Record results in `FACTS.md`
- [x] Adjust the spec where reality differs (V1-74 to V1-77)

## 2. Starting from you

**Done when:** all four ways to start feel like `FLOW.md`, in both tools.

Skills and agents are text files, so this can be tried before setup exists, in a scratch folder. Use handwritten context files; no
connections yet.

- [x] Rename to `mamac/IDENTITY.md` and `mamac/EXPERIENCE.md` in `kit/`, the skills and the code; run `npm run env`
- [x] Bring the kit in line with the spec: `AGENTS.md` block (map, start by the chosen way, older rules win, app creation), `STATUS.md`
      for existing code, "done when" and files per task in `PLAN.md`, `(saved: …)`
- [x] Update the skills and agents: outside files, one step from idea to plan, settling an existing `AGENTS.md`, the team rules
- [x] Charles gets his two private files, drafted from his materials
- [ ] Try **no idea**: does it feel like `FLOW.md`? _(tried with a made-up person in both tools; Charles still to try)_
- [ ] Try **a document** from outside the folder, including one written by someone else _(same)_
- [ ] Try **existing code**, with and without an `AGENTS.md` that disagrees _(same)_
- [ ] Try **"I know what I'm building"**, and once with no profile at all _(same)_
- [ ] Test an idea with the researcher and critic at once; check that they work from `docs/IDEA.md` alone
      _(done in Claude Code. In OpenCode the critic finished, the researcher hit the free limit)_
- [x] Two builders at once on tasks with different files; check that they stay in them
- [ ] Create an app in a folder that already has mamac-env's files, with Vite and with Next.js _(done: Next.js in both, Vite in
      OpenCode. Left: Vite in Claude Code with someone there to approve the install)_
- [x] Stop halfway, say "continue" in the other tool, and see what is lost
      _(both ways: nothing lost)_
- [ ] Improve the skills after each try; note what changed and why

## 3. The safe writer

**Done when:** tests prove that no file is lost or changed by surprise.

- [ ] Plan of actions: create, add block, merge, leave, each with a reason
- [ ] Marked blocks in `AGENTS.md`, `CLAUDE.md`, `.gitignore`, recognised by how the marker begins
- [ ] JSON merge that keeps comments and existing values (`jsonc-parser`)
- [ ] `mamac/lock.json` with fingerprints that ignore line endings; replace only what the user hasn't edited
- [ ] Prepare in a temporary folder, then swap; clean up after a crash
- [ ] Switch off code in file headers when reading agents and skills
- [ ] Unusual `CLAUDE.md` setups; stop in the home folder and at the top of a drive
- [ ] Before/after tests on folders with existing files, including a broken JSON file and a stop halfway

## 4. Same in both tools

**Done when:** an agent or a rule made once works in both.

- [ ] Remove the model ratings; use the models chosen in `mamac/config.json`, else the chat's model
- [ ] `npx mamac-env sync` through the safe writer; it reports what can't be carried over
- [ ] Agents made directly in one tool: the original stays, the other tool gets a copy
- [ ] Safety: PowerShell rules, other spellings, missing password files, the customize list
- [ ] Rules that clash: find them, keep mine / bring mine in / use mamac's with a backup
- [ ] The status script and the guard script, in the form milestone 1 showed to work; both catch their own errors
- [ ] `/mamac-rules` changes one place, then runs sync

## 5. `npx mamac-env`

**Done when:** setup works in an empty folder and in one with existing files.

- [ ] Detect stacks from files, one level down too; never run project code
- [ ] Presets: commands only with evidence, `.gitignore` lines that hide nothing
- [ ] The four questions and their follow-ups (`CLI.md`), the summary, one confirmation
- [ ] The last message: what to type, and what the tool may ask the first time
- [ ] `--dry-run`; Ctrl+C leaves the folder untouched
- [ ] Copy a profile from another project
- [ ] Running it again: change a choice, update, turn something off
- [ ] Test folders: empty, Node, Python with venv, Jupyter, frontend + backend, one with its own `AGENTS.md` and settings
- [ ] **Charles uses it on a real project.** Fix what feels wrong before milestone 6

## 6. Notion

**Done when:** you connect in the browser, get your page, and a second project can use it.

- [ ] Setup starts each tool's own sign-in; fall back to signing in inside the tool
- [ ] Compare our page with Notion's own memory feature, and choose
- [ ] Make the page with the user: find, or draft and create
- [ ] The outline for people who make their own; any page name; the link stays in `IDENTITY.md`
- [ ] Bring the short copies in; date them; offer a refresh after two weeks
- [ ] "Add this to your Notion?"
- [ ] This project's row out
- [ ] Open the full page when a conversation needs more

## 7. Skills that are genuinely good

**Done when:** each skill works well in both tools on a real example, also with someone else's profile.

- [ ] `/mamac-ideate`, `/mamac-project`, `/mamac-plan`, `/mamac-rules`, `/mamac-identity`, `/mamac-notion`
- [ ] Each started by saying it, and by typing it
- [ ] The private files stay out of git every time

## 8. `doctor` and `guide`

**Done when:** one command checks a setup, and one explains it.

- [ ] `doctor` with the checks in `SPEC.md`
- [ ] `guide`: short enough to read in one screen, honest about what safety can't do

## 9. Trials

**Done when:** `context/trials.md` has the results and the problems are fixed.

- [ ] **The same task in both tools.** Does it feel like the same place? Write down every difference
- [ ] **Switching:** stop halfway in Claude Code, continue in OpenCode, then the reverse. Count what had to be explained again. Goal: zero
- [ ] **Without mamac, one AI, or the team:** the same task three times on separate branches. Note time, usage, fixes and explaining
- [ ] **From nothing:** a new idea in an empty folder, with and without mamac-env
- [ ] **A shared project:** someone else continues from GitHub
- [ ] **Another language:** a Python or Jupyter project from scratch
- [ ] **A folder with history:** run it on an existing repo and compare before and after

## 10. Release

**Done when:** v1.0.0 is on npm.

- [x] GitHub repo created (Charles)
- [ ] Tests in GitHub Actions on Windows, macOS and Linux, Node 22 and 24
- [ ] README with a short demo
- [ ] Charles publishes the first version to npm himself; after that, releases come from GitHub Actions without a stored token
- [ ] v1.0.0

## Later

Ideas that aren't in the spec go here or into `ROADMAP.md`.

- A choice for how much the AI briefs before it acts, for people who want less of it. Now everyone gets "brief, ask, then act" (V1-79)
