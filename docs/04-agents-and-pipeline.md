# 4. Agents and the pipeline

## What an agent is here

A model + a loop + tools + instructions + context. In both Claude Code and OpenCode an agent is a markdown file whose
frontmatter sets its description, tools/permissions, model and step limit, and whose body is its instructions. mamac
keeps one **master** per agent in `mamac/agents/` and generates each tool's file from it.

## The team: flat, dispatched by the Lead

The Lead dispatches every worker directly. "Dev team", "reviewers" and "QA team" are groupings with different context
packs, not layers of managers. Reasons: Claude Code agent teams cannot nest; subagents can nest a few levels but each
layer summarizes detail away and costs tokens; OpenCode controls subagent launching by permission. Flat behaves the
same everywhere.

| Agent | Group | Needs | Modes | Writes |
|---|---|---|---|---|
| Lead | — | reasoning high, context long | all | `.agent-state/`, task status, Notion (only agent with Notion tools) |
| Architect | technical | reasoning high, context long | all | `docs/`, contract drafts |
| Builder | technical | reasoning medium | lite | contract write scope |
| Backend | technical | reasoning medium | standard, full | contract write scope |
| Database | technical | reasoning medium | standard, full | contract write scope; migrations need approval |
| UI/UX | technical | reasoning medium | standard, full | contract write scope; design questions go through the Lead |
| Integrator | technical | reasoning medium | full | merge commits only (routine merges are a script) |
| Reviewer | reviewers | reasoning medium | lite | nothing (read-only) |
| Test engineer | reviewers | reasoning medium | standard, full | `tests/**` within scope |
| Security reviewer | reviewers | reasoning high | full | `reports/security/**` |
| Docs writer | reviewers | speed fast, cost low | full | README, `docs/guides/**` |
| QA | QA (clean room) | reasoning high | all | `reports/qa/**` |

**QA is a clean room.** It never sees dev reasoning. `scripts/qa-pack.mjs` copies only the product spec, the task's
acceptance criteria, the ship checklist and the build into a separate folder, and QA runs there. Isolation comes from
the folder, so it works in every tool.

## The pipeline

1. **Start** (`/mamac`): Lead reads HANDOFF, CURRENT_STATE, the Notion project row and open tasks; re-reads global
   rules only if their version changed.
2. **Plan** ("help me plan this out"): Lead + Architect write one overall plan from `templates/plan.md` (problem,
   users, scope, architecture, stack, milestones, risks). The user approves it once.
3. **Contracts**: for the current milestone the Lead + Architect write task contracts from `templates/contract.md`.
   Contracts are agent-to-agent paperwork; the user does not have to read them.
4. **Dispatch**: `scripts/worktree.mjs create T-012` makes a worktree at `.claude/worktrees/T-012/` on branch
   `task/T-012`, copies the contract in and sets `.agent-state/ACTIVE_TASK` there; the Lead launches the right agent
   with that path. Independent tasks run in parallel: two by default, up to four in full mode (D-031).
5. **Build**: the agent works inside its Write scope (enforced by the scope hook) and step limit, and writes
   `tasks/results/T-012.md`.
6. **Verify**: `scripts/verify.mjs` runs lint, types and tests. Failures go back to the agent; after the retry limit the
   attempt counts; after max attempts the task is BLOCKED and waits for the user.
7. **Review**: read-only reviewers check scope, tests and safety.
8. **QA**: clean room, against acceptance criteria and the ship checklist.
9. **Integrate**: `scripts/worktree.mjs merge T-012` first checks that every file the branch changed is inside the
   contract's Write scope (this catches writes made through the shell, which the edit hook can't see), then merges and
   re-verifies on main; the Integrator only handles
   conflicts.
10. **End** (`/mamac-end` or at checkpoints): CURRENT_STATE and HANDOFF updated; one Sessions row, task statuses and
    proposed lessons pushed to Notion.

## The task contract (template)

```markdown
---
id: T-012
title: Implement user registration
status: approved      # draft | approved | in_progress | review | qa | done | blocked
owner: backend
attempts: 0/3
branch: task/T-012
---
## Objective
## Write scope         (enforced)
## Read-only context
## Out of scope
## Constraints
## Dependencies
## Acceptance criteria
## Verify              (the command)
## Deliverables        (written to tasks/results/T-012.md)
```

## Learning loop (recursive improvement without drift)

Agents only append to `.agent-state/LESSONS-proposed.md` ("what went wrong; what rule would have prevented it"). At
`/mamac-end` lessons go to the Notion Lessons DB as proposals. The user approves or rejects. Approved lessons are
promoted into Global rules, which bumps the rules version so every project re-pulls them. Agents never rewrite their own
rules directly.

## Token efficiency

- Always-loaded files stay short (AGENTS.md a page or two); detail lives in files read on demand; skills load only
  when used.
- Prompt caching is automatic at the provider and works on an unchanged prefix: stable rules at the top, volatile
  notes in `.agent-state/`, rules edited rarely.
- HANDOFF.md replaces re-reading the repo; subagents keep search noise out of the Lead's context; cheap fast models do
  search and summaries.
