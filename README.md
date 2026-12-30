# mamac-env

**An environment framework for you and your AI agents.** It brings who you are, your ideas and your setup into every
project, and feels the same in Claude Code and OpenCode. Works best with Notion.

![Status](https://img.shields.io/badge/status-in%20development-ff4a1c)
![Node](https://img.shields.io/badge/node-22%2B-339933?logo=node.js&logoColor=white)
[![License](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

> **Not usable yet.** The design is settled and building starts now. `npx mamac-env` only answers "not built yet".
> What works today is in [docs/STATUS.md](docs/STATUS.md).

mamac stands for **M**odel-**A**gnostic, **M**ulti-**A**gent **C**oding.

## Why

Every new project makes you repeat the same three things:

| You repeat | mamac-env gives you |
|---|---|
| **Explaining yourself** to every AI, in every project | A short private profile and a list of what you've built, brought in from your Notion |
| **Working out the idea** in a chat that forgets it | A conversation that knows your background and saves what you decide, with agents that research and challenge it |
| **Rebuilding the setup**: rules, skills, agents, safety | All of it ready for both tools, written once |

## How it will work

This is the agreed design, not a recording.

```text
$ npx mamac-env

How are you starting?
> No idea yet
  I have a document
  I have existing code
  I know what I'm building

Where does your profile live?     > Notion
How strict should safety be?      > Basic
Do you want agents?               > Starter team

Ready. Open Claude Code or OpenCode and type: hey, let's find an idea
```

Then you work with your AI as usual. When you switch tools, say **"continue"** and it picks up where you left off.

## What you get

```text
AGENTS.md              short rules, and where to find everything else
docs/                  the idea, the project, the plan and the status
mamac/                 your choices, your agents and your private profile
.claude/  .opencode/   the same setup, written the way each tool needs it
```

- **Four equal ways to start.** No idea, your own document, existing code, or a clear plan in your head.
- **Your Notion is your second brain.** The full version of you lives there. Projects get a short private copy.
- **A team of six agents.** Researcher, critic, planner, builder, reviewer and tester. You pick their models.
- **Safety you control.** Choose allow, ask or deny for each kind of risky action.
- **Your files are safe.** Nothing you already had is replaced without asking.
- **Any language.** It never installs anything into your project.

## What it is not

It isn't an AI, a coding tool or a platform, and it isn't only a package or a command. Claude Code and OpenCode do the work;
mamac-env is the environment they do it in.

## Documentation

| Read | To find out |
|---|---|
| [PROJECT](docs/PROJECT.md) | What it is, who it is for and why |
| [FLOW](docs/FLOW.md) | What using it feels like, step by step |
| [SPEC](docs/SPEC.md) | Exactly what version 1 does |
| [CLI](docs/CLI.md) | The commands and every question setup asks |
| [NOTION](docs/NOTION.md) | How your profile gets in, and what stays private |
| [TEAM](docs/TEAM.md) | The six agents and how they work together |
| [SAFETY](docs/SAFETY.md) | Rules, scripts, and what they can't stop |
| [ARCHITECTURE](docs/ARCHITECTURE.md) | How the code is put together |
| [PLAN](docs/PLAN.md) and [ROADMAP](docs/ROADMAP.md) | What gets built now, and later |
| [DECISIONS](docs/DECISIONS.md) and [FACTS](docs/FACTS.md) | What was decided and why, and what was checked |

## Working on mamac-env

```bash
git clone https://github.com/projcjdevs/mamac-env.git
cd mamac-env
npm install
npm test
```

See [CONTRIBUTING.md](CONTRIBUTING.md). Found a security problem? See [SECURITY.md](SECURITY.md).

MIT licensed. See [LICENSE](LICENSE).
