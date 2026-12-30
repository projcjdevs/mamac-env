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
