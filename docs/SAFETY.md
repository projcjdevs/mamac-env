# Safety

Part of the spec. There are two layers: **rules** for what should be asked, and **scripts** for what must not be forgotten.

## Rules

For any action, a tool can **allow** it, **ask** first, or **deny** it. The user picks a level, or opens the list:

| Level | Password files | Risky commands (delete folders, force-push, throw away changes) | Installs, sending code to GitHub | Other edits and commands |
|---|---|---|---|---|
| Off | the tool's own | the tool's own | the tool's own | the tool's own |
| **Basic** | blocked | ask | ask | the tool's own |
| Strict | blocked | blocked | ask | ask |

**Customize** shows one row per action:

```text
Send code to GitHub     allow  [ask]  deny
Install packages        allow  [ask]  deny
Delete folders          allow  [ask]  deny
Throw away changes      allow  [ask]  deny
Browse the web          allow  [ask]  deny
```

- mamac-env never makes a tool less careful by itself. Only the user can, by picking allow.
- Risky commands always come back to the user, unless they chose otherwise.
- `mamac/safety.json` is the one place. Sync translates it for both tools.
- The AI also asks before it commits. That is a working rule in `AGENTS.md`, the same at every level, and not one of these settings.

### Password files

`.env`, `.env.local`, `.env.*.local`, `.env.development`, `.env.production`, `.env.prod`, `.env.staging`, `.env.test`, `*.pem`, `*.key`
and `secrets/`. `.env.example` stays readable, because it has names and no passwords.

They are listed one by one because Claude Code's deny rules can't say "except". The guard script can, so it also covers names that
aren't listed.

**The rules alone aren't enough.** In OpenCode they stop the AI from opening a password file, but not from printing it in the terminal
(`cat .env`). So the guard script is always on with Basic and Strict.

### The same command in other words

Rules compare text. `rm -rf`, `rm -fr` and `Remove-Item -Recurse` all delete a folder, and a rule for one doesn't match the others. So the
kit lists the common spellings, for Bash and for PowerShell, in both tools. On Windows, Claude Code offers the AI both terminals, and
OpenCode uses PowerShell unless it was started from Git Bash.

## When a project already has rules

The two tools settle a clash differently. In OpenCode the last matching rule wins. In Claude Code the stricter one wins, in any order.
Adding ours quietly would override theirs, so setup shows only the clashes and asks:

- **Keep mine** (the normal choice): mamac-env leaves its own rule out.
- **Bring mine into mamac:** the rule moves into `safety.json`, so it works in both tools. A rule that allows something is shown first,
  because this makes the other tool less careful too.
- **Use mamac's:** a backup is saved first.

Rules that can't be translated stay where they are, and setup says so.

## Scripts

A script does the same thing every time, while an AI can forget a sentence. Version 1 has two, and no more:

| Script | When | What |
|---|---|---|
| **Status** | The AI wants to stop | If project files changed and `docs/STATUS.md` didn't, send it back **once** to update it |
| **Guard** | Before an action | Block the few things that must never happen: reading password files, and emptying the folder while creating an app |

Test versions of both worked in both tools (`FACTS.md`, "Seen live in milestone 1"). Claude Code runs them as hooks from
`.claude/settings.json`. OpenCode runs them through one plugin file, `.opencode/plugins/mamac.js`.

If a script itself fails, it says so and lets the work continue. It must never lock the user out. **So the scripts catch their own
errors:** in OpenCode, an error during a check blocks the AI's action.

## What this can't do

Say this in the guide and the README too:

- Rules and scripts stop accidents, not a determined program. Something the AI writes and runs could still open a file.
- A spelling nobody thought of can slip through.
- The status script sees that the status was updated, not that it is true.
- Keep real secrets out of the project folder when you can.
