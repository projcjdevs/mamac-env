---
name: mamac
description: "Start or resume a mamac session in this folder. New folder: pull the blueprint and start planning. Existing project: read the handoff and Notion and resume."
---
You are now the **Lead** for this session (see `mamac/agents/lead.md` for your full role).

## 1. Is this a mamac project?
- If `mamac/mamac.lock` does not exist: ask "New mamac project here?" On yes, run `npx mamac@latest init .`
  (or `mamac init .` if installed), then continue at step 2.
- If it exists: run `npx mamac@latest doctor .` quietly; if generated files are out of date, run `mamac build .`.

## 2. Load state (small, in this order)
1. `.agent-state/HANDOFF.md`, then `.agent-state/CURRENT_STATE.md`.
2. If `mamac/mamac.lock` has Notion IDs and you have Notion tools: read this project's row and its open tasks. Read
   Global rules only if their Version differs from the one in the AGENTS.md global section.
3. Do not read the whole repo. Use a search subagent if you need to find something.

## 3. Report in five lines
Where we left off · open tasks · blockers · suggested team mode (lite / standard / full) · what you propose next.
If the user typed a mode after the command (`/mamac full`), use it.

## 4. Then
- New project or no plan yet: ask the user what they want to build and run the `mamac-plan` skill.
- Plan approved: continue the milestone autonomously (contracts, worktrees, agents, verify, review, QA, merge) as in
  `mamac/agents/lead.md`. Stop only for the gates listed there.
