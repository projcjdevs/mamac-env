---
id: T-000
title: <short imperative title>
status: draft          # draft | approved | in_progress | review | qa | done | blocked
owner: <agent id>      # builder | backend | database | ui-ux | test-engineer | ...
milestone: 1
attempts: 0/3
branch: task/T-000
---

## Objective
One or two sentences: what changes for the user when this is done.

## Write scope
Paths this task may edit (enforced by scripts/check-scope.mjs). Globs, one per line.
- src/feature/**
- tests/feature/**

## Read-only context
- docs/SYSTEM_ARCHITECTURE.md

## Out of scope
- ...

## Constraints
- Follow existing conventions. Never store plaintext secrets. Don't modify unrelated code.

## Dependencies
- Tasks or components that must exist first.

## Acceptance criteria
- [ ] Each criterion is observable and covered by an automated test.

## Verify
node scripts/verify.mjs --task T-000

## Deliverables
Written to tasks/results/T-000.md: files changed, verify output, known limitations.
