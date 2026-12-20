---
name: mamac-onboard
description: "Interview the user once to fill their Identity, and describe or index their projects, then save to the Notion brain after approval."
---
Identity is always provided by the user. Project descriptions are provided by the user unless existing work can be
indexed.

## Identity (short interview, one question at a time)
1. Who are you (role, what you study or do)?
2. How do you like to work (pace, testing, communication, things that annoy you)?
3. What are you good at, and what are you learning?
4. Links you want agents to know (GitHub, portfolio). Optional.
Draft the Identity page from the answers, show it, and write it to Notion only after the user says yes.

## Projects
- Ask: "Do you already have projects or working sessions I can index?"
  - If yes: ask for the folders. For each, read README, AGENTS.md or CLAUDE.md, docs/, and the last 20 commit
    messages; read session notes the user points to. Draft one Projects row each (name, what it is, stack, status,
    path). Show them and write after approval.
  - If no: ask for a one-paragraph description of each project and draft the rows from that.
- Never scrape accounts or read folders the user did not name.

Identity never goes into project repos. Only a short "working style" summary may go into Global rules, with approval.
