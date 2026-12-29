# 13. Deployment and distribution

mamac has **nothing to host**. No server, no database, no account system, no running cost. It ships as three things:

| Piece | Where it lives | Who runs it |
|---|---|---|
| The CLI and the kit | npm package `mamac` | the user's machine (`npx mamac …` or a global install) |
| The brain | the user's own Notion workspace | created by `/mamac-onboard` through the user's Notion connection |
| The source | GitHub repo (private until 1.0) | Charles; CI on GitHub Actions |

## Release pipeline (D-033)

```
commit → push → CI (tests on Windows, macOS, Linux × Node 22, 24)
version bump (npm version prerelease --preid alpha) → push tag v0.x.y-alpha.n
   → release workflow: tests again → npm publish --tag next (OIDC trusted publishing, provenance, no token)
1.0.0 → same workflow, --tag latest; repo goes public
```

- **First publish is manual, once.** npm attaches a trusted publisher to a package that already exists, so Charles
  publishes `0.1.0-alpha.0` from his laptop (`npm login`, 2FA, `npm publish --tag next --access public`). Then, on
  npmjs.com, the package's settings → Trusted publishers → GitHub Actions → repo `mamac`, workflow `release.yml`.
- **The workflow** (`.github/workflows/release.yml`) needs `permissions: id-token: write`, Node 24 (its npm can do the
  OIDC exchange), and must not inject a `NODE_AUTH_TOKEN`. No secrets are stored in GitHub.
- **Tags:** alphas on `next` (`npx mamac@next`), stable on `latest` from 1.0.0.

## What a user installs

```
Node 22+, git, Claude Code and/or OpenCode
npx mamac@next setup        # once per computer
/mamac                      # in any folder, in either tool
```

## What gets written where on a user's machine

| Path | What | Secret? |
|---|---|---|
| `~/.claude/skills/mamac/` | global `/mamac` skill (Claude Code; OpenCode reads it too) | no |
| `~/.config/opencode/commands/mamac.md` | OpenCode command wrapper | no |
| Claude Code's and OpenCode's own MCP config | the Notion MCP server entry (URL only) | no |
| `~/.config/mamac/brain.json` (`%APPDATA%\mamac\` on Windows) | Notion page and database IDs | no |
| the tools' own credential stores | Notion OAuth tokens, held by Claude Code / OpenCode | yes, never touched by mamac |
| each project | the kit, generated configs, `mamac/mamac.lock` (Projects row ID) | no |

## Charles's own setup (the reference machine)

- Windows laptop, native Windows (D-032); repo at `Documents\mamac`.
- OpenCode Go ($10/month) as the provider for both tools: OpenCode directly, Claude Code through
  `npx @opencode/console setup claude-code --go` (D-029 picks the `claude-code@opencode-go` catalog automatically).
- Notion workspace he already uses as campus leader: the brain lives there.
