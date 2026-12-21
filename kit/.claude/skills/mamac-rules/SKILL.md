---
name: mamac-rules
description: "Change rules by asking: decide whether a rule is global (Notion) or for this project (AGENTS.md), show the change, write it on approval, rebuild."
---
Input: the user's words after the command, for example `always use pnpm, never use any`.

1. Classify each rule: **global** (applies to all projects: goes to Notion Global rules and bumps its Version) or
   **project** (only here: goes inside the `mamac:project` markers of AGENTS.md). If unclear, ask.
2. Check for conflicts with existing rules and say so.
3. Show the exact change as a small diff. Write only after the user says yes.
4. Global change without Notion connected: write it to the `mamac:global` block and tell the user it is local until
   they run /mamac-onboard.
5. If permissions are affected (for example "never run docker"), also update `mamac/permissions.yaml` and run
   `npx mamac@latest build .`.
