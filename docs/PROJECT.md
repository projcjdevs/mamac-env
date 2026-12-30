# mamac-env

_Model-Agnostic, Multi-Agent Coding environment. Short name: mamac, as in the `/mamac-…` skills and the `mamac/` folder._

## What it is

> **mamac-env is an environment framework for you and your AI agents. It brings who you are, your ideas and your setup into
> every project, and feels the same in Claude Code and OpenCode.**

You run one command in a project folder. It prepares the context, the skills, the agents and the safety rules for both tools,
without replacing anything you had. Then you open either tool and start, from wherever you are: no idea, a document, existing
code, or a clear picture in your head.

It is an **environment framework**. It is not an agent, a platform or a harness (a tool like Claude Code that runs the AI), and
it is more than a package or a command.

## Who it is for

Developers who start projects often, use more than one AI coding tool or might switch, and are tired of beginning from zero.
It must work for any language: web apps, command line tools, Python, notebooks. It isn't tailored to its author.

Charles (the author) is the first user: a student developer and Notion Campus Leader, on Windows, using Claude Code and
OpenCode.

## The problem: the same three things, again, for every project

1. **Context.** You explain who you are, what you've built and what you like, in every project and every tool.
2. **The idea.** It gets worked out in a chat that knows nothing about you, and then the reasoning is lost.
3. **The setup.** Rules, skills, agents and settings are rebuilt each time, in two formats that drift apart.

You always get all three. The only choices are Notion, agents and how strict safety is.

## What makes it different

- **It knows you.** Your background and past work come along to every project, and agents use them when they help.
- **It feels the same in both tools.** Same context, rules, skills, agents, plan and status. Say "continue" in either one.
- **Notion is the home of you.** One place holds the full version, and it grows as you work. mamac works best with Notion, and
  works without it.
- **Every start is equal.** Having no idea and having everything written down are both normal.
- **Ideas survive.** What you decide and reject is saved as you talk, so agents can test it and any tool can continue.

Similar tools, and what research says about setups like this: `context/landscape.md`.

## Principles

1. Never lose the user's work.
2. The same environment, whichever tool is open. A feature that works in only one tool says so.
3. Ask, don't assume. When something of the user's is in the way, show it and let them choose.
4. Simple first. If a feature needs explaining twice, it belongs in a later version.
5. Write once, generate for each tool.
6. Every fact has one home. `AGENTS.md` points; it doesn't repeat.
7. Load little, open more when needed.
8. Any language, any framework.
9. Use open standards: AGENTS.md, Agent Skills, MCP.

## Words

| Word | Meaning |
|---|---|
| Kit | The defaults mamac-env ships (`kit/`) |
| Blueprint | A user's own version of the kit, reused across projects. Arrives in version 2 |
| Master | The one source file for something generated into both tools, such as an agent |
| Sync | Making both tools' versions from the masters again |
| Lead | The main chat, when it hands work to agents |
| Harness | The tool that runs the AI: Claude Code or OpenCode |
| Profile | `mamac/IDENTITY.md` and `mamac/EXPERIENCE.md` together |

## Where to go next

`FLOW.md` for how it feels, `SPEC.md` for what it does, `STATUS.md` for where things stand, `PLAN.md` for what's next.
