---
name: mamac-models
description: "Show and adjust how agent traits resolve to models in each tool."
---
1. Run `npx mamac@latest build . --explain` and show the table: agent, needs, Claude Code model, OpenCode model.
2. If OpenCode shows "session model" for agents, offer to fill `mamac/models.yaml` from `opencode models`: list the
   available ids, propose traits for each (reasoning, context, speed, cost), and write them after approval.
3. If the user wants an agent cheaper or stronger, change the agent's `needs`, not a model name, then rebuild.
