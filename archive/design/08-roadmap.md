# 8. Build plan to v1.0

The design is final (docs/09, D-025 to D-043). This is the order it gets built in: five stages, straight through, no
go/no-go gates (D-035). Each stage ends with its tests passing and a `0.x.0-alpha` on npm's `next` tag, so the global
`/mamac` skill can always run the newest build. Tick items as they land.

Rough pace for one student part-time: stage 1 about a week, stage 2 about two, stage 3 three to four, stage 4 about
one and a half, stage 5 about one. Around eight to ten weeks in total.

## Done before the build (planning session)

- [x] Repo, docs, decision log, AGENTS.md for building mamac
- [x] Kit: 12 master agents, 7 skills, templates, permissions, model catalog with provider profiles, 4 scripts
- [x] `mamac init`, `build` (both adapters, trait resolver, provider detection), `doctor`; `setup` installs the global skill
- [x] Generated formats checked against the official docs (2026-12-20); OpenCode V2 config
- [x] Stress test and final design review; scope guard fixes (worktrees, merge scope check); 17 tests passing

## Stage 1: foundation (0.1.0-alpha)

- [ ] `npm link` so `mamac` works in any folder during development
- [ ] GitHub repo (private) with CI: `npm test` on Windows, macOS, Linux × Node 22, 24
- [ ] Confirm the stage-1 facts in docs/11 in a playground, in both tools: the scope hook blocks an out-of-scope edit,
      the OpenCode plugin denies the same edit, `*notion*` deny works, all agents and commands load; record in docs/10
- [ ] `models.yaml`: confirm the `claude-code@opencode-go` traits and fill `opencode:` from `opencode models`
- [ ] doctor: rule budget warning (D-034), test-runner exclude check for `.claude/**` (D-028), provider shown
- [ ] First publish by Charles: `npm publish --tag next` with 2FA (claims the name); then attach the GitHub
      trusted publisher on npmjs.com and add the tag-triggered release workflow (D-033)

## Stage 2: the Notion brain (0.2.0-alpha)

- [ ] `mamac setup`: global skill + OpenCode command (done), Notion MCP registered in both tools at user level (D-025)
- [ ] `/mamac-onboard`: sign-in check, create or find mamac-brain from `brain/schema.json`, re-read and verify what was
      created, store IDs in the user config folder; identity interview; project indexing from repos the user names;
      every page approved before it is written
- [ ] `/mamac` on a new folder: pull the blueprint from Notion into `mamac/`, add the Projects row, run `mamac build`
- [ ] `/mamac-end`: Sessions row, task statuses, proposed lessons
- [ ] Works without Notion too (D-011): everything stays in the repo

## Stage 3: the autonomous pipeline (0.3.0-alpha)

- [ ] `/mamac` end to end: plan → one approval → contracts → worktrees → agents in parallel → verify → review →
      clean-room QA (`qa-run.mjs`, D-041) → merge with scope check → handoff
- [ ] Team modes and budget defaults (D-031); stop conditions; autonomy setting (plan-only / per-milestone / per-task)
- [ ] `tasks/BOARD.md` generated from contract headers
- [ ] `mamac sync rules | blueprint | push`
- [ ] `/mamac-models refresh` (D-030)

## Stage 4: safety and lifecycle (0.4.0-alpha)

- [ ] `mamac upgrade`: new kit files, rebuild, diff of masters the user changed; never touches docs/, tasks/, src/
- [ ] `mamac pause` kill switch: blocks dispatch and edits until `mamac pause --off`
- [ ] Permission presets (strict / normal); learning loop with the rule budget; HTML session and QA reports

## Stage 5: release (1.0.0)

- [ ] Acceptance run: one real feature on a real project of Charles's, end to end, on his OpenCode Go plan; fix what
      it finds (D-035)
- [ ] README with the explainer video, CONTRIBUTING, CHANGELOG; public mamac-brain Notion template
- [ ] Repo public; `npm publish` 1.0.0 to `latest` through the release workflow
