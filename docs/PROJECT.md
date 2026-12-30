# mamac-env

_Model-Agnostic, Multi-Agent Coding environment. Short name: mamac, as in the `/mamac-…` skills and the `mamac/` folder._

## What it is

> **mamac-env is a model-agnostic, multi-agent coding environment that one command sets up, and it already knows you and
> your past work. You never start from scratch, whatever AI tool you use.**

One command prepares a folder for AI-assisted development in Claude Code and OpenCode: structure, context files, skills,
agents and safety rules that both tools share, added without overwriting anything. Then you open either tool and start, even
without an idea: it knows who you are and what you've built, helps you find and test an idea, and turns it into a plan.

It is an **environment** that agents work in. It is not an agent itself, and not a tool that controls agents.

## Who it is for

Developers who start projects often, use more than one AI coding tool or might switch, and are tired of beginning from zero. It must work for any language: web apps, CLIs, Python, notebooks. It is not tailored to its author.

Charles (the author) is the first user: a student developer and Notion Campus Leader in the Philippines, on Windows, using
Claude Code and OpenCode.

## The problem: the same three things, again, for every project

1. **Context.** You explain who you are, what you've built and what you're working on, in every project and every tool.
2. **Ideation.** Ideas get worked out in a chat that knows nothing about you, and then the reasoning gets lost.
3. **The framework.** Rules, skills, agents and settings are rebuilt each time, in two formats that drift apart.

mamac-env prepares all three with one command.

## What makes it different

- **The start isn't empty.** Your profile and past projects are there before you have an idea.
- **Ideas survive.** What you decide and reject is saved as you talk, and agents can test it because it is written down.
- **The whole environment**, for both tools, from one source, without ever overwriting the user's work.
- **Seamless switching.** The files are the handoff, kept current by a rule instead of a command to remember.
- **Light and optional.** Agents, identity, Notion and safety can each be left out.

Similar tools, and what research says about setups like this: `context/landscape.md`.

## Principles

1. Never lose the user's work.
2. Simple first. If a feature needs explaining twice, it belongs in a later version.
3. Everything beyond the core is optional and removable.
4. Write once, generate for each tool.
5. Every fact has one home. `AGENTS.md` points; it doesn't repeat.
6. Any language, any framework.
7. Use open standards: AGENTS.md, Agent Skills, MCP.
8. Load little, open more when needed.

## Words

- **Kit**: the defaults mamac-env ships (`kit/`).
- **Blueprint**: a user's customized kit, reused across projects. Arrives in v2.
- **Master**: the one source file for something generated into both tools, such as an agent.

## Stack

Node 22+, plain JavaScript modules, no build step, npm. Details: `SPEC.md` section 11.

## Status and plan

`STATUS.md` for where things stand, `PLAN.md` for what's next, `ROADMAP.md` for later versions.
