# mamac-env v1 specification

What v1 does, exactly. `PROJECT.md` says why, `FLOW.md` shows how it feels to use, `PLAN.md` says in which order it gets built.

> **mamac-env is a model-agnostic, multi-agent coding environment that one command sets up, and it already knows you and
> your past work. You never start from scratch, whatever AI tool you use.**

## 1. Scope

In v1:

- per project only: nothing is installed or stored globally;
- an environment: structure, context files, skills, safety rules, agents, both tools' config files;
- a start that isn't empty: the user's profile and project list, and an ideation skill that uses them;
- everything beyond the core is optional: identity, Notion, agents, safety.

Not in v1 (see `ROADMAP.md`): global setup, reusable blueprints, task contracts, worktrees, a lead agent, scope hooks,
clean-room QA, start/end skills, unattended runs, ready-made connections to research services. mamac-env also never creates the code project itself: no create-vite, no
venv, no `package.json`.

## 2. Commands

| Command | What it does |
|---|---|
| `npx mamac-env` | Sets up the current folder. Run again to add something, change a choice or update. |
| `npx mamac-env doctor` | Checks the machine and the setup. Changes nothing. |
| `npx mamac-env guide` | Prints a short walkthrough: what was created, what to type next, how to switch tools. |

Options for the main command:

| Option | Effect |
|---|---|
| `--dry-run` | Shows the summary (create / add to / skip) and writes nothing |
| `--yes` | Takes the defaults without asking: detected type, basic safety, no agents, no identity, no Notion |

### First run

1. Look at the folder (section 6) and say what was found in one line.
2. Ask, with arrow keys, only what can't be detected:
   - Project name (default: folder name)
   - What are you building? (skipped when detected with confidence; "I don't have an idea yet" is always there and is a
     normal answer)
   - Safety: basic (default) / strict / off
   - Agents: none (default) / starter team / import mine (offered when `.claude/agents` or `.opencode/agents` has files)
   - Bring your profile and projects along? From Notion / from another project's `mamac/` folder / not now (default)
3. Show the summary, then ask once: write these files?
4. Write, then print one next step that fits:
   - no idea yet, or an empty folder: open the folder in Claude Code or OpenCode and start talking;
   - notes found: `/mamac-project notes/`; existing code: `/mamac-project`.

One command prepares everything. The only thing it can't do is read Notion, because mamac-env never holds a token: when
Notion was chosen, the first session signs in through the coding tool and loads the profile and projects then.

Pressing Ctrl+C at any point before step 4 leaves the folder untouched.

### Running it again

Reads `mamac/config.json`, shows the current choices, and offers: change a choice, update mamac-env's files, or quit.
Turning something off removes only what mamac-env added and the user hasn't edited.

## 3. What a project gets

```
AGENTS.md              rules, commands, conventions and a map of the project
CLAUDE.md              imports AGENTS.md
docs/
  IDEA.md              the idea while it is worked out         (created by /mamac-ideate)
  PROJECT.md           what is being built and why
  PLAN.md              milestones and tasks
  STATUS.md            where things stand; the handoff between sessions and tools
  context/             raw materials the user drops in
mamac/
  config.json          the user's choices
  safety.json          safety rules, written once
  models.json          models each tool offers, with traits   (only with agents)
  agents/*.md          agent masters                          (only with agents)
  identity.md          about the user, gitignored             (only with identity)
  projects.md          the user's projects, gitignored        (only with identity)
  lock.json            what mamac-env created, for safe updates
.claude/skills/        mamac-ideate, mamac-project, mamac-plan, mamac-rules (+ mamac-identity, mamac-notion)
.claude/agents/        generated from mamac/agents            (only with agents)
.claude/settings.json  permissions, merged                    (unless safety is off)
.opencode/commands/    one small command per skill
.opencode/agents/      generated from mamac/agents            (only with agents)
opencode.jsonc         permissions and Notion, merged
.mcp.json              Notion, merged                         (only with Notion)
.gitignore             a few lines added
```

`docs/` is the project's own content. `mamac/` is mamac-env's settings. `.claude/` and `.opencode/` keep the names the tools
require.

## 4. Never lose the user's work

This is the most important promise in v1. Every write goes through one module, and it follows this table:

| File | If it doesn't exist | If it exists |
|---|---|---|
| Folders mamac-env doesn't own (`venv/`, `src/`, `notes/`...) | — | Never touched |
| `docs/*.md`, `mamac/identity.md`, `mamac/projects.md` | Create | Skip |
| `AGENTS.md` | Create from the template | Add mamac-env's marked block at the end; if the block is there, replace only the block |
| `CLAUDE.md` | Create with `@AGENTS.md` | If it already imports AGENTS.md, skip; else add a marked block with the import |
| `.gitignore` | Create | Add a marked block with only the missing lines |
| `.claude/settings.json`, `.mcp.json`, `opencode.json(c)` | Create | Merge: add missing entries, keep every existing value and comment |
| Skills, agents and commands mamac-env generates | Create | Replace only if unchanged since mamac-env wrote it (hash in `lock.json`); otherwise skip and say so |

Rules:

- The marked block is `<!-- mamac:start -->` to `<!-- mamac:end -->` in Markdown and `# mamac:start` to `# mamac:end` in
  `.gitignore`. Text outside the block is never changed.
- If an existing JSON file can't be parsed, skip it, say so, and print what to add by hand.
- OpenCode's config can be `opencode.json` or `opencode.jsonc`. Use the one that exists; create `opencode.jsonc` if none.
- On a conflict (the user's setting disagrees with mamac-env's), the user's value stays and the summary mentions it.
- The CLAUDE.md case matters: when a `CLAUDE.md` exists without the import, Claude Code doesn't read `AGENTS.md` at all.
- Everything is planned first as a list of actions, then written. `--dry-run` prints the same list.

`mamac/lock.json` records, per file mamac-env wrote: path, hash of what was written, and for merged JSON the entries that
were added. It holds nothing secret and is committed.

## 5. AGENTS.md: a map, not a dump

Both tools load it in every session, so it stays short (aim for 60 lines, `doctor` warns at 150) and points to everything
else. It holds only what an AI can't work out from the code: commands, conventions, decisions. No project overview and no tour
of folders: research found that those raise cost without helping (`context/landscape.md`).

- **mamac-env's block** (updated by mamac-env): the map of context files, and the working rules: read the status first, keep the
  plan and status current, respect secrets, take turns between tools.
- **Outside the block** (belongs to the user, changed by `/mamac-rules`): commands, conventions, project rules.

### The status rule

"When you finish a piece of work, or before you stop, tick `docs/PLAN.md` and rewrite `docs/STATUS.md`." `STATUS.md` is
rewritten, not appended: what works now, what was just done, what's next, what to watch out for. Under 40 lines. This is
what makes switching tools seamless. It is an instruction, so a model can forget it; `doctor` warns when `STATUS.md` is
much older than the latest commit.

## 6. Any language or framework

Detection reads file names and `package.json` / `pyproject.toml` contents at the top level and one level down (for
`frontend/` + `backend/` layouts). It never runs project code. Data lives in `kit/presets.json`.

- **Stacks** (detected, can be several): Node, Python, Jupyter, Go, Rust. Each brings commands, gitignore lines and rules.
- **Kinds** (asked when unclear): full-stack web app, frontend, backend or API, CLI tool, Python project, data or
  notebooks, something else, no idea yet.

Commands in `AGENTS.md` come from the project when possible (`package.json` scripts), and from the preset otherwise.
Unknown commands are left out rather than guessed; `/mamac-project` fills them in later.

## 7. Skills

Each skill is one `SKILL.md` that works in both tools. In Claude Code it is `/name`. OpenCode reads the same folder and
gets a small command file so `/name` works there too.

| Skill | Input | Result |
|---|---|---|
| `/mamac-ideate` | Nothing, or a rough idea | `docs/IDEA.md`, kept current during the conversation. Starts by itself when there is no project yet |
| `/mamac-project` | `docs/IDEA.md`, a folder, files or links, or the current chat | `docs/PROJECT.md`, plus commands and conventions in `AGENTS.md` |
| `/mamac-plan` | The same, plus `docs/PROJECT.md` | `docs/PLAN.md` with milestones and tasks |
| `/mamac-rules` | A rule in plain words | The rule in `AGENTS.md`; both tools' permissions too when it is about permissions |
| `/mamac-identity` (optional) | Resume, portfolio, notes, links | `mamac/identity.md` |
| `/mamac-notion` (optional) | — | One row for this project in a Projects database in the user's Notion |

Shared behaviour: never interview the user at length. Use what is in the materials or the chat, write what is known, list
what is missing as open questions in the file, and ask at most three questions when something blocks. Show a short summary
before replacing existing content.

### The user's context: two files

The skills read only `mamac/identity.md` (who the user is) and `mamac/projects.md` (one line per project: name, status,
what it is, stack, repo). Both are optional, short and never in git. They can be written by hand, by `/mamac-identity`, by
`/mamac-notion`, or copied from another project. Any future source only has to fill these two files.

Load little, open more when needed: these two are read at the start of ideation; a past project's details or code are opened
from its own repository when the conversation reaches them.

### Notion in v1

- Optional. The connection is the coding tool's own Notion sign-in through `https://mcp.notion.com/mcp`. mamac-env's code
  never talks to Notion and never holds a token.
- One **Projects** database for all of the user's projects: Name, Status, Summary, Stack, Repo, Next, Updated. This
  project is one row. The skill finds the database or creates it, after asking where.
- Every fact has one home. Notion is the home of the user's profile and the list of all projects, so those come in. The repo
  is the home of this project, so its row is updated from here.
- Page and database IDs are stored in `mamac/config.json`.

## 8. Agents (optional)

Three choices: none (one AI does everything), the starter team, or the user's own.

| Starter agent | Job | Can edit files |
|---|---|---|
| researcher | Finds what exists and what the evidence says, with sources | No |
| critic | Argues against an idea or plan and says what would make it stronger | No |
| planner | Turns a goal into milestones and tasks in `docs/PLAN.md` | Yes (docs only, by instruction) |
| builder | Implements one task | Yes |
| reviewer | Reads a change and lists problems | No |
| tester | Writes and runs tests | Yes |

- Masters live in `mamac/agents/*.md`: `id`, `name`, `description`, `needs`, `tools`, `max_steps`, then instructions.
- mamac-env generates `.claude/agents/` and `.opencode/agents/` from them.
- They are ordinary subagents. The main session decides when to use them; there is no pipeline in v1.
- Agents can't rely on seeing the conversation, so what they need is saved to a file first. Read-only agents report back and
  the main session writes, so two agents never write the same file.
- The researcher and critic can run at the same time. The planner comes after them.
- **Import mine:** existing agents in `.claude/agents` or `.opencode/agents` become masters, and the other tool's version
  is generated. Fields mamac-env doesn't know are kept for the tool they came from. Originals are not changed.

### Model traits

- An agent's `needs`: reasoning (low/medium/high), context (short/medium/long), speed, cost.
- `mamac/models.json` rates each tool's models the same way. A list can be specific to a provider, written
  `claude-code@opencode-go`; mamac-env detects the provider behind Claude Code by itself.
- The resolver picks the cheapest model that meets the needs. If nothing fits or the list is empty, the agent uses the
  session's model. A missing or stale list never breaks anything.
- With agents off, none of this exists in the project.

## 9. Safety (optional)

`mamac/safety.json` is the one place; mamac-env translates it for both tools.

| Level | Secrets (`.env`, keys) | Risky commands (`rm -rf`, force-push, hard reset) | Installs, `git push` | Other edits and commands |
|---|---|---|---|---|
| off | tool's default | tool's default | tool's default | tool's default |
| basic | blocked | ask | ask | tool's default |
| strict | blocked | blocked | ask | ask |

Be honest about the limits in the guide and README: these rules match tool calls and command text. They stop accidents,
not a determined script. `.env.example` stays readable.

## 10. Doctor

Machine: Node 22+, git, Claude Code, OpenCode (missing tools are notes, not errors), provider behind Claude Code.
Project: config readable, expected files present, generated files unchanged and current, `CLAUDE.md` imports `AGENTS.md`,
`AGENTS.md` under 150 lines, `mamac/identity.md` and `mamac/projects.md` not tracked by git, `STATUS.md` not stale, which agents fall back to the
session model. Exit code 1 only for real problems.

## 11. Technical shape

- Node 22+, ES modules (`.mjs`), no build step. Works on Windows, macOS and Linux.
- Dependencies: `commander`, `@clack/prompts`, `gray-matter`, and `jsonc-parser` when the safe writer is built (it edits
  JSON with comments without losing them). Nothing else without asking Charles.
- Flow: `detect` → `ask` → `plan` (a list of actions) → `write`. Everything before `write` is pure and testable.
- Adapters (`src/core/adapters/`) take the project's settings and return files and JSON fragments. One adapter per tool.
- Published on npm as `mamac-env`; the package contains `cli/`, `src/`, `kit/`.

## 12. Definition of done for v1

1. `npx mamac-env` works in: an empty folder, a Node project, a Python project with a venv, a Jupyter folder, a
   `frontend/` + `backend/` repo, and a repo that already has `AGENTS.md`, `CLAUDE.md` and tool settings.
2. In each, no file the user had is lost or changed outside mamac-env's block, proven by tests that compare before and after.
3. Both tools load the rules, skills, agents and permissions, checked live.
4. Starting with no idea in an empty folder works as in `FLOW.md`, in both tools, with and without a profile.
5. The switching trial passes: work started in one tool continues in the other with nothing re-explained.
6. Someone who has never seen mamac-env can set up a project using only the README and `npx mamac-env guide`.
