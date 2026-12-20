# 1. Vision

## One sentence

**mamac** sets up once per person and makes every new coding project start with the same agent team, rules,
guardrails and memory, in Claude Code or OpenCode, with a Notion brain that remembers who you are and what you build.

The name: **M**odel-**A**gnostic **M**ulti-**A**gent **C**oding. Components: `mamac` (the CLI, published on npm), the
**kit** (plain files it installs), and **mamac-brain** (the Notion side). The repo and environment are "mamac-env".

## The problem

- Every new AI session starts from zero: rules, agents, context and preferences get rebuilt in every tool and every
  project.
- Switching harness (Claude Code tonight, OpenCode tomorrow) means two configs that drift apart.
- Model names get hardcoded, so changing subscription or provider breaks agent setups.
- Multi-agent work without contracts, scope limits and a clean QA step produces overlapping edits, runaway loops and
  "it works on my agent" code.
- Personal context (who you are, how you work, what you've built) lives nowhere the agents can read.

## Who it is for

1. **Its author first**: a student developer and Notion Campus Leader on a small budget (OpenCode Go at about $10 a
   month, Claude Pro sometimes), on a Windows laptop with WSL2, who wants an autonomous, guarded coding pipeline.
2. Then other individual developers and small teams who use more than one coding harness and live in Notion.

## Principles

1. **Set up once.** A one-time `npx mamac setup`. After that a project needs no setup: type `/mamac` in any folder.
2. **Harness-neutral.** Configs for every supported tool are always generated. No question about which tool you use.
3. **Model-agnostic by traits.** Agents say what they need (reasoning, context, speed, cost); a resolver picks the
   model each tool actually has.
4. **Notion is the brain; the repo is the workbench.** Cross-project and human-facing knowledge lives in Notion (the
   master copy of your blueprint, identity, projects, sessions, lessons). Anything tied to code lives in the repo.
   Every fact has exactly one home.
5. **Autonomous with gates.** You plan once ("help me plan this out"), approve, and the lead agent runs the rest. It
   stops only at real gates: the plan, risky actions, a blocked task, a milestone report.
6. **Enforced, not just written.** Guardrails live in permissions, hooks and scripts. Prose rules are suggestions.
7. **Defaults everywhere; edit by asking.** Every file ships pre-filled. You change things by saying them
   (`/mamac-rules always use pnpm`); hand-editing remains possible.
8. **Budget-first.** Works on OpenCode Go alone; cheap models for cheap work; tokens saved by small always-loaded files,
   handoff notes and subagents.
9. **Build on what exists.** Use open standards (AGENTS.md, Agent Skills, MCP) and existing tools (rulesync, Notion MCP,
   possibly Lore) instead of re-implementing them. mamac's value is the integration and the opinionated pipeline.

## What mamac is not

- Not a new coding agent or harness. It configures and orchestrates the ones you have.
- Not a hosted service. Everything runs locally; Notion is the only cloud piece and it is the user's own workspace.
- Not the agentic handshake. Cross-owner collaboration between separate agent teams is a separate project
  (charter-space).
