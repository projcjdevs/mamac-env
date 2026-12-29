# Kickoff prompt (paste into Claude Code, first session)

Paste this only after you've approved the final brief. If you want something changed, change the decision first
(ask in the planning chat, or tell Claude Code to add a superseding entry in docs/09).

Open a terminal, `cd $HOME\Documents\mamac`, run `claude`, then paste everything in the box.

```text
You're joining mamac as my engineering partner. I'm Charles, owner and product lead. This folder was prepared in a
long planning chat. The design is final and approved: docs/09-decisions.md (D-001 to D-043) is the spec, and
docs/11-open-questions.md has no open questions left. Don't reopen decisions; if something in the docs turns out
wrong in practice, tell me, propose a superseding decision, and wait for my yes.

0. Make sure this folder has the final design. If docs/13-deployment.md is missing and my Downloads folder has
   mamac-final-design.patch, apply it with: git am "$HOME\Downloads\mamac-final-design.patch"
   (if git asks for my name and email, ask me for them). If that fails, try git apply --3way and show me the result.

1. Read, in this order: AGENTS.md, .agent-state/HANDOFF.md, .agent-state/CURRENT_STATE.md, docs/08-roadmap.md,
   docs/09-decisions.md (the final review at the end matters most), docs/13-deployment.md. Open the other docs only
   when a task needs them.

2. Check my machine: node --version (needs 22+), git --version, claude --version, opencode --version, and which
   provider Claude Code is using (node cli/index.mjs doctor . shows it). Tell me plainly what's missing.

3. npm install, npm test (expect 17 passing), then npm link so `mamac` works in any folder. Show me the output.

4. Brief me in 10 lines or fewer: what mamac is, what works today, what stage 1 contains, and what you need from me
   for stage 1 (accounts, logins, the first npm publish).

5. Plan stage 1 of docs/08 as a short checklist with the order you'll do it in, and wait for my yes. After that, work
   through stage 1 on your own: small verified steps, tests after each change, a commit per finished item. Stop and
   ask me only for: anything I must do myself (GitHub repo creation, npm login and 2FA, approving tool prompts), a
   new dependency, writing outside this folder, or a fact from docs/11 that fails and needs its fallback.

Ground rules: never put a key, token or password in any file or in chat; I type credentials myself. Keep docs/10
updated when you confirm a fact. Before we stop, update .agent-state/HANDOFF.md and CURRENT_STATE.md and tick
docs/08.
```

## If Claude Code isn't set up yet

- **On OpenCode Go (your plan):** `npx @opencode/console setup claude-code --go` points Claude Code at your Go key
  (Node 22+). mamac then picks the `claude-code@opencode-go` model catalog by itself.
- **With a Claude subscription:** install Claude Code and sign in; mamac uses the plain `claude-code` catalog.
