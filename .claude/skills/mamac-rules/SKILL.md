---
name: mamac-rules
description: "Add, change or remove a project rule by saying it in plain words, such as 'always use pnpm' or 'never push without asking'. Updates AGENTS.md, and both tools' permissions when the rule is about permissions."
argument-hint: "<the rule in your own words>"
---
The user gives a rule in plain words. With no arguments, list the current rules from `AGENTS.md` in short and stop.

## 1. Understand it

- Which section of `AGENTS.md` does it belong to: Commands, Conventions or Project rules?
- Does it conflict with a rule that is already there, or with how the project works now (for example "use pnpm" while a
  `package-lock.json` exists)? Say so and ask which one wins.
- Is the same rule already there in other words? Then improve that one instead of adding a second.

## 2. Write it

- One line, clear and specific, with the reason if the user gave one. Never write inside the `mamac:start` /
  `mamac:end` block.
- `AGENTS.md` loads in every session. If it passes 150 lines, suggest what to merge or move to a file in `docs/`.

## 3. If it is about what the AI may do

Rules like "never push without asking" or "don't read the data folder" should be enforced, not only written. If
`mamac/safety.json` exists, make the same change in all three places so both tools agree:

1. `mamac/safety.json`: add to `allow`, `ask` or `deny`, under `run` (commands) or `read` (paths). `edit` paths can only
   go under `ask` or `deny`.
2. `.claude/settings.json`, under `permissions`: `Bash(git push *)` **and** `PowerShell(git push *)` for a command, because each covers
   only its own terminal. `Read(**/data/**)` for reading, `Edit(**/data/**)` for editing. Deny beats ask, ask beats allow.
3. `opencode.jsonc` or `opencode.json`, in the `permissions` array:
   `{ "action": "shell", "resource": "git push *", "effect": "ask" }`. The last matching rule wins, so keep the order
   allow, ask, deny.

Show the user the change before writing when it **loosens** something, and wait for a yes. Don't remove a rule that
protects secrets unless the user names it.

## 4. Finish

Say in one or two lines what changed and where. If it only takes effect in a new session, say that too.
