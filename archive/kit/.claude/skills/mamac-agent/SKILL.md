---
name: mamac-agent
description: "Add or tune an agent by asking: draft the master agent with traits, show it, save it on approval, rebuild both tools' configs."
---
1. Understand the role the user wants (what it does, what it may write, which team modes it belongs to).
2. Draft `mamac/agents/<id>.md` with the neutral frontmatter used by the other masters: id, name, description, mode,
   modes, needs (reasoning, context, speed, cost: never a model name), tools, max_steps. Write a short, specific body.
3. Show it. On approval save it, run `npx mamac@latest build .`, and show which model it resolved to in each tool.
4. To change an existing agent, show a diff of the master, never edit generated files.
