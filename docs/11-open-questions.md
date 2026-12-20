# 11. Open questions

| ID | Question | Leaning |
|---|---|---|
| Q-01 | Is the npm name `mamac` free? | Check `npm view mamac`; fallback `create-mamac` or a scoped name |
| Q-02 | rulesync as the generator, or our own adapters? | Spike in v0.1 (D-020) |
| Q-03 | Lore as the memory layer, or our own lighter brain? Lore lacks OpenCode hooks and blueprints | Spike in v0.2; at least align database shapes |
| Q-04 | How does `/mamac` (a skill) call the CLI on a machine without mamac installed? | `npx mamac@latest ...` from the skill; doctor checks Node |
| Q-05 | Where does the OAuth token live on Windows? | `%APPDATA%\mamac\` (outside every project), never in the repo |
| Q-06 | How much of the pipeline should be scripts vs prompts? | Anything deterministic (worktrees, verify, scope, qa-pack, reports) is a script |
| Q-07 | Unattended runs: headless `claude -p` / `opencode run` loop with a budget cap? | After v0.3 |
| Q-08 | Codex, Gemini CLI and Cursor adapters? | After v1.0, or free via rulesync if D-020 goes that way |
