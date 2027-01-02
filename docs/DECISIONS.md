# Decisions for v1

Append only. To change one, add a new entry that names the old one. The 43 decisions of the earlier, heavier design are in
`archive/design/09-decisions.md` and no longer apply unless repeated here.

## Agreed with Charles, 23 to 29 December 2026

| ID | Decision | Why |
|---|---|---|
| V1-01 | v1 is an environment, not an agent tool. Per project only, no global setup | Simple and usable first; the core idea |
| V1-02 | `npx mamac` runs and leaves; it never adds a `package.json` or `node_modules` | Must fit Python, notebooks, anything |
| V1-03 | Existing folders and files are never overwritten | Trust; people run it in real projects |
| V1-04 | mamac doesn't create the code project (no create-vite, no venv) | Frameworks do that better and change often |
| V1-05 | `docs/PROJECT.md`, `docs/PLAN.md`, `docs/STATUS.md`; status is its own file | One clear place each |
| V1-06 | Updating plan and status is a rule in `AGENTS.md`, not a start or end skill | Seamless; nothing to remember |
| V1-07 | `AGENTS.md` maps every piece of context and holds rules and conventions; it doesn't contain everything | It loads in every session |
| V1-08 | Skills: project, plan, rules; optional identity and notion | The context layer is the heart of v1 |
| V1-09 | Identity comes from materials the user provides, not an interview; per project and gitignored | Low effort, stays private |
| V1-10 | Notion is optional: one row per project; repo to Notion, one way | Notion's role is the overview of all projects |
| V1-11 | Agents default to none; a starter team of four or the user's own are options | Many people want one AI for everything |
| V1-12 | Model traits are in v1, falling back to the session's model | Built and tested already; can't break anything |
| V1-13 | Safety is optional: off, basic, strict, and customizable | Guardrails caused most problems in the old design |
| V1-14 | A visible `mamac/` folder for mamac's settings | Easy to find |
| V1-15 | Kit = shipped defaults; blueprint = a user's customized kit, in v2 | Shared words |
| V1-16 | mamac is built using mamac's own environment, then tried on other projects | The best test of whether it works |
| V1-17 | In v1 the two tools take turns in a folder; parallel work comes in v3 | Both editing at once can overwrite work |

## Made while writing the spec (Charles can overrule any of these)

| ID | Decision | Why |
|---|---|---|
| V1-18 | `CLAUDE.md` with `@AGENTS.md` stays, although newer Claude Code reads `AGENTS.md` itself | Older versions and some sessions don't; and a `CLAUDE.md` without the import hides `AGENTS.md` |
| V1-19 | mamac's text sits in a marked block; commands, conventions and rules sit outside it | Updates never touch the user's part |
| V1-20 | `mamac/lock.json` remembers what mamac wrote | The only way to update safely |
| V1-21 | Safety adds exceptions only; it never pre-approves edits or loosens a tool's defaults | A setup tool shouldn't lower someone's guard |
| V1-22 | Settings are JSON; only agent files keep a YAML header | One format, one dependency fewer |
| V1-23 | Common `.env` files are listed one by one instead of `.env.*` | `.env.example` must stay readable, and Claude Code's deny rules allow no exceptions |

## 29 December 2026

| ID | Decision | Why |
|---|---|---|
| V1-24 | The project, npm package and command are called **mamac-env** (`npx mamac-env`). The skills stay `/mamac-…` and the settings folder stays `mamac/`. Replaces the command name in V1-02 | Charles's choice; matches the GitHub repo, and says what it is: an environment |

## 30 December 2026

Agreed with Charles:

| ID | Decision | Why |
|---|---|---|
| V1-25 | mamac-env stays an agentic coding environment. What it must solve is the repetition at the start of every project: context, ideation, and rebuilding the setup. One command prepares all three | The original problem; setup alone already exists elsewhere |
| V1-26 | Starting without an idea is a main flow, described in `docs/FLOW.md` | Charles often starts that way |
| V1-27 | `/mamac-ideate` and `docs/IDEA.md` are part of v1. Adds to V1-08. It isn't the start skill V1-06 rejected: it is never needed to resume | Ideas and their reasons survive the chat, and agents can read them |
| V1-28 | The user's profile and project list come in; this project's status goes out. Changes V1-10. Each fact still has one home | Notion is the home of the person, the repo of the project |
| V1-29 | The starter team is six: researcher and critic join planner, builder, reviewer and tester. Changes V1-11; the default is still none | Testing an idea needs evidence and opposition |
| V1-30 | Research and critique can overlap; planning comes after | Planning a changing idea wastes work |
| V1-31 | `AGENTS.md` holds only what can't be worked out from the code. Sharpens V1-07 | Research: extra context costs more and doesn't help |
| V1-32 | The trials include a run without mamac-env | Otherwise nobody knows whether it helps |
| V1-33 | The flow comes before connections; research services come in v2 | It has to feel right first |

Made while writing (Charles can overrule):

| ID | Decision | Why |
|---|---|---|
| V1-34 | Skills read the user's context only from `mamac/identity.md` and `mamac/projects.md`, both out of git | Any source can fill them; the flow doesn't depend on one |
| V1-35 | Ideation starts by itself when there is no project yet; the slash command is optional | "One command only" |
| V1-36 | An idea is saved when the user chooses, agrees, rejects or changes direction; unsure points are open questions | The AI's suggestion must not become the user's decision |
| V1-37 | Read-only agents report back; the main session writes | Two agents never write one file |
| V1-38 | Without Notion, a profile can be brought from another project's `mamac/` folder, until v2 shares it | Keeps V1-01: nothing global in v1 |

## 30 December 2026, second session: the design review

Agreed with Charles, one step at a time.

### What it is

| ID | Decision | Why |
|---|---|---|
| V1-39 | mamac-env is an **environment framework** for the user and their agents. Not a platform, not a harness, and more than a package or a command. Replaces the wording in V1-25 | Charles's definition |
| V1-40 | Feeling the same in both tools is a main promise, with its own trial | Charles: "whatever harness I use, it still feels the same environment" |
| V1-41 | Four equal ways to start: no idea, a document, existing code, in your head. Setup asks. Changes V1-26 | All of them happen; none is the exception |
| V1-42 | The three things it saves are one package. Only Notion, agents and safety are choices | That's what solves the problem |

### The user's profile and Notion

| ID | Decision | Why |
|---|---|---|
| V1-43 | Notion is always the home of the user. Projects get a short private copy. Global setup (v2) holds the kit and skills, never identity. Changes V1-28 and the roadmap | It is the user's second brain, and other agents can update it |
| V1-44 | The files are `mamac/IDENTITY.md` and `mamac/EXPERIENCE.md`. `docs/SETUP.md` is added for longer setup steps | Capitals like the other documents; `projects.md` was too close to `PROJECT.md` |
| V1-45 | The AI may add to Notion after the user's yes. The copy is refreshed on request, and offered after two weeks. Changes V1-10 | A profile should grow without being rewritten by accident |
| V1-46 | Setup opens the coding tool's own Notion sign-in. The AI makes the page in the first chat. mamac-env never holds access | Feels like one step, and the page starts with something in it |
| V1-47 | People can make their own page, with any name, from a recommended outline. No separate template to copy | A template would look like another product |
| V1-48 | The link to the page is kept in the private `IDENTITY.md`, not in `config.json` | `config.json` goes to GitHub |
| V1-49 | V1-34 approved with a change: the two files first, then the full Notion page or project when more is needed | One line per project isn't always enough |
| V1-50 | V1-38 approved with changes: copying a profile is simply how it works without Notion. It shows the date | "Until v2" no longer fits V1-43 |

### Setup and existing files

| ID | Decision | Why |
|---|---|---|
| V1-51 | Setup asks four questions, each with a normal answer. It ends with the exact words to type | Fewer questions, and the AI can't speak first |
| V1-52 | `--yes` is dropped. `--dry-run` stays, and still asks the questions | Nothing needs `--yes`; the answers change the rehearsal |
| V1-53 | An existing `AGENTS.md`: setup asks before adding its block, and `/mamac-project` settles conflicts. Older rules win until then | A program can't judge meaning; the user decides |
| V1-54 | V1-19 and V1-20 confirmed. Markers are recognised by how they begin, and fingerprints ignore line endings | Tested: Git on Windows changes line endings, and every file looked edited |
| V1-55 | New versions are prepared in a temporary folder, then swapped in | A crash never leaves half a file. Charles's idea |
| V1-56 | Rules for the files the spec forgot: `config.json` changes only with an answer, `safety.json` is never replaced, agent masters only if unedited, `docs/context/README.md` is left alone | No file without a rule |
| V1-57 | No guessed test commands, no `.gitignore` line that hides an existing folder, unusual `CLAUDE.md` setups respected, setup stops in the home folder | Don't assume anything about someone's project |
| V1-58 | Apps are created in a temporary folder and moved in, after offering a first git version | Vite's tool offers to delete everything in the folder; Next.js's refuses to run |
| V1-59 | Files from elsewhere are read where they are; then a copy is offered once. In shared projects everything is shared except profiles | No moving or rewriting, and friends can still see the material |

### Safety

| ID | Decision | Why |
|---|---|---|
| V1-60 | A level first, then an optional list with allow, ask or deny per action. Changes V1-21: never looser, unless the user picks allow | Interactive without asking about everything |
| V1-61 | Clashing rules: keep mine, bring mine into mamac, or use mamac's with a backup | The tools settle clashes differently, so adding ours quietly would override theirs |
| V1-62 | PowerShell rules, other spellings, `.env.test` and `.env.prod` are added. Extends V1-23 | Tested: other spellings weren't caught |
| V1-63 | Two scripts in v1: status and guard. Changes V1-06 and moves the reminder from v2 | Charles: hard rules belong in scripts. Switching depends on the status |

### Agents

| ID | Decision | Why |
|---|---|---|
| V1-64 | The user picks each agent's model; the normal choice is the chat's model. Ratings are removed. Replaces V1-12 | Everyone has other preferences and budgets |
| V1-65 | `npx mamac-env sync` makes both tools' versions from one master. Agents made in one tool stay the main copy | Whatever tool is used, nothing is left out |
| V1-66 | The starter team is the normal choice in setup. Changes V1-11 and V1-29 | Testing an idea is one of the best parts, and it was off |
| V1-67 | V1-37 rewritten: looking agents work at once and report back; writing agents work at once when their files don't overlap; shared documents have one writer; full tests at the end; small tasks stay with one AI | One at a time would defeat the point of a team |
| V1-68 | V1-36 approved, with a visible `(saved: …)`. V1-35 approved with a change: what starts follows the answer in setup | A missed save can be noticed; bringing code shouldn't start a brainstorm |
| V1-69 | Code in the header of an agent or skill file is never run | Tested: the library runs it, so a stranger's project could too |

### The plan

| ID | Decision | Why |
|---|---|---|
| V1-70 | Sync and agents move to milestone 4, Notion gets milestone 6, the two setup milestones become one. Charles uses mamac-env on a real project after milestone 5. Vitest is updated first | The main promise early; problems found before more is built on top |

Made while writing (Charles can overrule):

| ID | Decision | Why |
|---|---|---|
| V1-71 | `CLI.md`, `NOTION.md`, `TEAM.md` and `SAFETY.md` are parts of the spec | Detail without one very long file, and each fact in one place |
| V1-72 | The scripts live in `mamac/scripts/`. If one fails, it says so and the work continues | They must never lock the user out |
| V1-73 | Files that many tasks need, such as `package.json`, count as shared, so those tasks take turns | The most likely clash between two builders |

### After milestone 1, agreed with Charles

| ID | Decision | Why |
|---|---|---|
| V1-74 | The guard script is always on with Basic and Strict. Sharpens V1-63 | Seen: OpenCode's rules don't stop `cat .env` in the terminal |
| V1-75 | The scripts catch their own errors. Sharpens V1-72 | Seen: in OpenCode, an error inside the guard blocks the action |
| V1-76 | PowerShell rules are written for both tools. Extends V1-62 | Seen: OpenCode uses PowerShell on Windows too |
| V1-77 | OpenCode runs the scripts through `.opencode/plugins/mamac.js`; Claude Code runs them as hooks | Seen working in both |

### During milestone 2, agreed with Charles

| ID | Decision | Why |
|---|---|---|
| V1-78 | The AI asks before it commits. It is a working rule in `AGENTS.md`, not a permission setting | Seen: a model committed by itself during a trial. What goes into git is the user's choice |
| V1-79 | "Brief, ask, then act" is the first working rule for everyone: say what will be done and why before changing anything, ask when a choice is the user's, one line for tiny changes | Working with an AI should be a conversation. Most annoying in practice: AIs that assume the user knows, or act without asking |
