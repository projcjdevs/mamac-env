# mamac-env

_Model-Agnostic, Multi-Agent Coding environment. Short name: mamac, as in the `/mamac-…` skills and the `mamac/` folder._

## What it is

One command that prepares any project folder for AI-assisted development in Claude Code and OpenCode: a structure,
context files, skills and safety rules both tools share, added without overwriting anything already there.

Think of it as create-vite for the AI side of a project. It is an **environment**, not an agent and not a tool that
controls agents.

## Who it is for

Developers who use more than one AI coding tool, or might switch, and are tired of explaining their project again in each
one. It must work for any language: web apps, CLIs, Python, notebooks. It is not tailored to its author.

Charles (the author) is the first user: a student developer and Notion Campus Leader in the Philippines, on Windows, using
Claude Code and OpenCode.

## The problem

- Claude Code and OpenCode want the same things in different files and formats, so setups drift apart.
- Every session starts from zero unless someone writes the context down where the AI looks for it.
- Ideas get worked out in a chat and then get lost instead of becoming a project overview and a plan.
- Existing templates overwrite files, assume one language, or force a heavy workflow.

## What makes it different

- **Sets up the whole environment**, not only a rules file, and never overwrites the user's work.
- **A context layer**: skills turn materials or an ideation chat into an overview and a plan that every later session reads.
- **Seamless switching**: `docs/STATUS.md` is the handoff, kept current by a rule instead of a command to remember.
- **Light by default**: agents, identity, Notion and safety are optional and can be switched off.

Similar tools and how they compare: `context/landscape.md`.

## Principles

1. Never lose the user's work.
2. Simple first. If a feature needs explaining twice, it belongs in a later version.
3. Everything beyond the core is optional and removable.
4. Write once, generate for each tool.
5. Every fact has one home. `AGENTS.md` points; it doesn't repeat.
6. Any language, any framework.
7. Use open standards: AGENTS.md, Agent Skills, MCP.

## Words

- **Kit**: the defaults mamac-env ships (`kit/`).
- **Blueprint**: a user's customized kit, reused across projects. Arrives in v2.
- **Master**: the one source file for something generated into both tools, such as an agent.

## Stack

Node 22+, plain JavaScript modules, no build step, npm. Details: `SPEC.md` section 11.

## Status and plan

`STATUS.md` for where things stand, `PLAN.md` for what's next, `ROADMAP.md` for later versions.
