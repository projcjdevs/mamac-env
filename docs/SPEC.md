# mamac-env v1 specification

What v1 does, exactly. **The spec wins over any other file.** It has four parts in their own files, and they count as spec too:

| Part | Covers |
|---|---|
| `CLI.md` | Commands, questions, running it again |
| `NOTION.md` | The user's profile, Notion, privacy |
| `TEAM.md` | Agents, models, working together |
| `SAFETY.md` | Rules, scripts, limits |

`PROJECT.md` says why, `FLOW.md` shows how it feels, `ARCHITECTURE.md` how the code is built, `PLAN.md` in which order.

> **mamac-env is an environment framework for you and your AI agents. It brings who you are, your ideas and your setup into
> every project, and feels the same in Claude Code and OpenCode.**

## 1. Scope

In v1:

- a full environment per project, for Claude Code and OpenCode: structure, context files, skills, agents, safety;
- four equal ways to start;
- the user's profile, from Notion or by hand;
- agents that work together when their tasks don't touch the same files;
- one command that keeps both tools the same.

Not in v1 (see `ROADMAP.md`): global setup, blueprints, each agent in its own copy of the project, a separate lead agent, clean-room
QA, unattended runs, connections to research services.

mamac-env never installs anything into a project and never creates the app itself: no create-vite, no venv, no `package.json`.
The AI does that with the user.

## 2. What a project gets

```text
AGENTS.md                short rules and commands, and where to find everything else
CLAUDE.md                imports AGENTS.md
docs/
  IDEA.md                the idea while it is worked out             (created by /mamac-ideate)
  PROJECT.md             what it is, why, and how it will be made
  PLAN.md                milestones and tasks: the project's roadmap
  STATUS.md              where things stand; the handoff between sessions and tools
  SETUP.md               longer setup steps                          (only when a project needs them)
  context/               raw materials: notes, briefs, research
mamac/
  config.json            the user's setup answers, including models
  safety.json            safety rules, written once
  agents/*.md            agent masters                               (only with agents)
  scripts/               the status script and the guard script      (unless safety is off)
  IDENTITY.md            about the user                              (private, never in git)
  EXPERIENCE.md          the user's projects, one line each          (private, never in git)
  lock.json              fingerprints of what mamac-env wrote
.claude/skills/          the skills, read by both tools
.claude/agents/          generated from mamac/agents                 (only with agents)
.claude/settings.json    permissions and scripts, merged
.opencode/commands/      one small command per skill
.opencode/agents/        generated from mamac/agents                 (only with agents)
.opencode/plugins/       mamac.js, which runs the two scripts        (unless safety is off)
opencode.jsonc           permissions and Notion, merged
.mcp.json                Notion, merged                              (only with Notion)
.gitignore               a few lines added
```

`docs/` is the project's own content. `mamac/` is mamac-env's settings. `.claude/` and `.opencode/` keep the names the tools
require.

**Tasks belong in `PLAN.md`, not in `PROJECT.md`.** Every task says when it counts as done, and updating `STATUS.md` is part of
finishing one.

## 3. Never lose the user's work

The most important promise. Every write goes through one module, the safe writer.

### What happens to each file

| File | If it doesn't exist | If it exists |
|---|---|---|
| Folders mamac-env doesn't own (`venv/`, `src/`, `notes/`...) | — | Never touched |
| `docs/*.md`, `docs/context/README.md`, `mamac/IDENTITY.md`, `mamac/EXPERIENCE.md` | Create | Leave alone. Skills change them later, in the open |
| `AGENTS.md` | Create from the template | Ask first, then add mamac-env's marked block at the end. On updates, replace only the block |
| `CLAUDE.md` | Create with `@AGENTS.md` | If it already imports AGENTS.md, skip; else add a marked block with the import |
| `.gitignore` | Create | Add a marked block with only the missing lines |
| `.claude/settings.json`, `.mcp.json`, `opencode.json(c)` | Create | Merge: add missing entries, keep every existing value and comment |
| `mamac/config.json` | Create | Changes only when the user changes an answer |
| `mamac/safety.json` | Create | Never replaced. New rules from an update are suggested |
| `mamac/agents/*.md`, `mamac/scripts/*`, generated skills, agents, commands and the plugin | Create | Replace only if the user hasn't edited it; otherwise keep theirs and say so |

### How it writes

1. **Plan first.** Everything is a list of actions, each with a reason, before anything is written. `--dry-run` prints that list.
2. **Prepare, then swap.** New versions are made in a temporary folder inside the project. When all of them are complete, they are
   swapped in one by one. A file is always fully old or fully new. After a crash, the next run cleans up and finishes.
3. **Remember.** `mamac/lock.json` keeps a fingerprint (hash) of each file mamac-env wrote, and which entries it added to merged
   files. The difference between Windows and other line endings is ignored. The file holds nothing secret and is committed.

### Rules

- The marked block runs from a line that begins with `<!-- mamac:start` to `<!-- mamac:end -->` in Markdown, and from
  `# mamac:start` to `# mamac:end` in `.gitignore`. Text outside it is never changed by setup or sync.
- If an existing JSON file can't be read, skip it, say so, and print what to add by hand.
- OpenCode's config can be `opencode.json` or `opencode.jsonc`. Use the one that exists; create `opencode.jsonc` if none.
- `CLAUDE.md` in `.claude/`, or joined with `AGENTS.md` in some other way, is recognised and respected.
- `.gitignore` lines for build output match only the top of the project, and a line that would hide an existing folder is left out.
- Setup refuses to run in the home folder or at the top of a drive, and says why.

### A project that already has `AGENTS.md`

Setup is a plain program and can't judge what rules mean, so this takes two steps:

1. **Setup** says it found the file and asks before adding the block. The block says that older rules win until they are settled.
2. **`/mamac-project`** compares both, asks about real conflicts only, adds commands and conventions it learned from the code, and
   shows the changes before writing.

Rules in a tool's settings that clash with mamac-env's are handled in `SAFETY.md`.

## 4. AGENTS.md: a map, not a dump

Both tools load it in every session, so it stays short: aim for 60 lines, and `doctor` warns at 150. It holds what an AI can't work
out from the code (commands, conventions, rules) and says which file holds the rest. It names those files without importing them,
because imported files load every time and cost the same as one long file.

- **mamac-env's block:** the map and the working rules. The first rule is "brief, ask, then act": the AI says what it will do and why
  before it changes anything, and asks when a choice is the user's.
- **Outside the block:** commands, conventions and project rules. They belong to the user and are changed by `/mamac-rules`.

### The status rule

"When you finish a piece of work, or before you stop, tick `docs/PLAN.md` and rewrite `docs/STATUS.md`." The file is rewritten,
not added to: what works now, what was just done, what's next, what to watch out for. Under 40 lines. Switching tools depends on it,
so a script checks it too (`SAFETY.md`).

## 5. Any language or framework

Setup looks at file names and at the contents of `package.json` or `pyproject.toml`, at the top level and one level down (for
`frontend/` + `backend/`). It never runs project code. The data is in `kit/presets.json`.

- **Stacks** (several can apply): Node, Python, Jupyter, Go, Rust. Each brings `.gitignore` lines and rules.
- **Commands** are written to `AGENTS.md` only when the project shows that it uses them, such as `package.json` scripts or `pytest`
  in the dependencies. Unknown commands are left out, never guessed. `/mamac-project` fills them in later.

## 6. Skills

Each skill is one `SKILL.md` that both tools read from `.claude/skills/`. OpenCode also gets a small command file, so `/name` works
there. The `mamac-` in front keeps them apart from the tools' own commands, such as Claude Code's `/plan`.

| Skill | Input | Result |
|---|---|---|
| `/mamac-ideate` | Nothing, or a rough idea | `docs/IDEA.md`, kept current during the conversation |
| `/mamac-project` | `docs/IDEA.md`, a file, folder or link, the code, or the chat | `docs/PROJECT.md`, plus commands and conventions in `AGENTS.md` |
| `/mamac-plan` | The same, plus `docs/PROJECT.md` | `docs/PLAN.md`: milestones and tasks, each with "done when" and the files it touches |
| `/mamac-rules` | A rule in plain words | The rule in `AGENTS.md`; also in `mamac/safety.json`, then sync, when it is about what AI may do |
| `/mamac-identity` | Resume, portfolio, links, a few sentences | `mamac/IDENTITY.md` and `mamac/EXPERIENCE.md`, by hand or without Notion |
| `/mamac-notion` | — | The user's page in Notion, the short copies here, and this project's row there |

**The user rarely types them.** Saying what you want starts the right one. What the AI does first follows from the answer to "How are
you starting?", saved in `mamac/config.json`: brainstorm, read a document, read the code, or listen to a description.

Shared behaviour:

- Never interview at length. Use what is in the materials or the chat, and ask at most three questions when something blocks.
- Write what is known. What's missing becomes an open question in the file.
- Show a short summary before replacing existing content.
- A file outside the project is read where it is. Then offer once to keep a copy in `docs/context/`, and say that it goes to GitHub
  with the project.
- An idea is saved when the user chooses, agrees, rejects or changes direction. Anything unsure is an open question. The AI's
  suggestion is never written down as the user's decision. Each save is mentioned as `(saved: …)`.

### Creating the app

Tools that create the first app files expect an empty folder. Some offer to delete what is there, others refuse to run. So the AI runs
them in a temporary folder and moves the result in, without replacing existing files. Before that, it offers to save a first version in
git.

## 7. Shared projects

Rules, overview, plan, status, skills and agents are shared through git. Each person's `IDENTITY.md` and `EXPERIENCE.md` stay on their
own computer. A project without them works; the AI offers once to bring them in.

## 8. Doctor

- **Machine:** Node 22+, git, Claude Code, OpenCode (a missing tool is a note, not an error), and which provider is behind Claude Code.
- **Project:** config readable; expected files present; both tools' versions match the masters (else: run sync); agents that exist in
  only one tool; `CLAUDE.md` imports `AGENTS.md`; `AGENTS.md` under 150 lines; private files not tracked by git; `STATUS.md` not much
  older than the latest commit; chosen models known to the tool, where it can list them.

It changes nothing. Exit code 1 only for real problems.

## 9. Definition of done for v1

1. `npx mamac-env` works in: an empty folder, a Node project, a Python project with a venv, a Jupyter folder, a `frontend/` +
   `backend/` repo, and a repo that already has `AGENTS.md`, `CLAUDE.md` and tool settings.
2. In each, no file the user had is lost, or changed outside mamac-env's block, proven by tests that compare before and after.
3. Both tools load the rules, skills, agents and permissions, checked live.
4. **All four ways to start** work as in `FLOW.md`, in both tools, with and without a profile.
5. **The same task in each tool** feels like the same environment, and the differences are written down.
6. The switching trial passes: work started in one tool continues in the other with nothing re-explained.
7. An agent or a rule made once works in both tools after sync.
8. Notion: connect in the browser, get a page, and use it in a second project.
9. Someone who has never seen mamac-env can set up a project using only the README and `npx mamac-env guide`.

## 10. To settle while building

| Question | When |
|---|---|
| What happens when a friend's tool doesn't have the model chosen for an agent? | Milestone 4 |
| Do both tools' sign-in commands work right after setup adds Notion? | Milestone 6 |
| Does Notion's own memory feature with its "About" page fit better than a page of our own? | Milestone 6 |
