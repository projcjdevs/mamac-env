import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import matter from 'gray-matter';
import { init } from '../src/commands/init.mjs';
import { render } from '../src/commands/build.mjs';
import { globToRegExp, writeScope } from '../kit/scripts/check-scope.mjs';

let dir;
const log = console.log;

beforeAll(async () => {
  dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mamac-test-'));
  console.log = () => {};
  await init(dir);
  console.log = log;
});
afterAll(() => fs.rmSync(dir, { recursive: true, force: true }));

const read = (p) => fs.readFileSync(path.join(dir, p), 'utf8');

describe('init + build', () => {
  it('stamps the kit and renames the gitignore', () => {
    expect(fs.existsSync(path.join(dir, 'AGENTS.md'))).toBe(true);
    expect(fs.existsSync(path.join(dir, '.gitignore'))).toBe(true);
    expect(fs.existsSync(path.join(dir, 'gitignore.template'))).toBe(false);
  });

  it('makes Claude Code subagents for everyone but the Lead', () => {
    const agents = fs.readdirSync(path.join(dir, '.claude/agents'));
    expect(agents).toHaveLength(11);
    expect(agents).not.toContain('lead.md');
    const backend = matter(read('.claude/agents/backend.md')).data;
    expect(backend.name).toBe('backend');
    expect(backend.tools).toContain('Edit');
    expect(backend.tools).not.toMatch(/notion/i);
    expect(['opus', 'sonnet', 'haiku']).toContain(backend.model);
  });

  it('makes OpenCode agents for all 12, the Lead as primary', () => {
    expect(fs.readdirSync(path.join(dir, '.opencode/agents'))).toHaveLength(12);
    expect(matter(read('.opencode/agents/lead.md')).data.mode).toBe('primary');
    expect(matter(read('.opencode/agents/reviewer.md')).data.mode).toBe('subagent');
  });

  it('wires the scope hook and permissions', () => {
    const s = JSON.parse(read('.claude/settings.json'));
    expect(s.hooks.PreToolUse[0].hooks[0].command).toBe('node "$CLAUDE_PROJECT_DIR/scripts/check-scope.mjs"');
    expect(s.permissions.deny).toContain('Read(./.env)');
    expect(s.permissions.deny).toContain('Bash(rm -rf *)');
    expect(s.permissions.allow).toContain('Bash(npm test *)');
    const oc = JSON.parse(read('opencode.jsonc').replace(/^\/\/.*\n/, ''));
    const last = (action, resource) => oc.permissions.filter((r) => r.action === action && r.resource === resource).at(-1)?.effect;
    expect(last('shell', 'rm -rf *')).toBe('deny');
    expect(last('shell', 'npm test *')).toBe('allow');
    expect(last('read', '*/.env')).toBe('deny');
    // last match wins: the deny for force-push must come after the broad ask for git push
    const i = (res) => oc.permissions.findIndex((r) => r.resource === res);
    expect(i('git push --force *')).toBeGreaterThan(i('git push *'));
    expect(oc.mcp.servers.notion).toEqual({ type: 'remote', url: 'https://mcp.notion.com/mcp' });
    const reviewer = matter(read('.opencode/agents/reviewer.md')).data;
    expect(reviewer.permissions).toContainEqual({ action: 'edit', resource: '*', effect: 'deny' });
  });

  it('wraps every skill as an OpenCode command', () => {
    const cmds = fs.readdirSync(path.join(dir, '.opencode/commands'));
    expect(cmds).toContain('mamac.md');
    expect(cmds).toContain('mamac-plan.md');
  });

  it('is deterministic: a second render matches what is on disk', () => {
    const { files } = render(dir);
    for (const f of files) expect(read(f.path)).toBe(f.content);
  });
});

describe('check-scope', () => {
  it('matches globs', () => {
    expect(globToRegExp('src/api/**').test('src/api/users/get.ts')).toBe(true);
    expect(globToRegExp('src/*.ts').test('src/a/b.ts')).toBe(false);
  });

  it('reads the Write scope from a contract', () => {
    const c = '## Objective\nx\n\n## Write scope\n- `src/api/**`\n- test/api.test.ts\n\n## Read-only context\n- docs/';
    expect(writeScope(c)).toEqual(['src/api/**', 'test/api.test.ts']);
  });

  it('blocks out-of-scope edits and generated files, allows in-scope ones', () => {
    fs.writeFileSync(path.join(dir, 'tasks', 'T-001-api.md'), '---\nid: T-001\n---\n## Write scope\n- src/api/**\n');
    fs.writeFileSync(path.join(dir, '.agent-state', 'ACTIVE_TASK'), 'T-001\n');
    const run = (p) => spawnSync(process.execPath, ['scripts/check-scope.mjs', p], { cwd: dir, encoding: 'utf8' }).status;
    expect(run('src/api/users.ts')).toBe(0);
    expect(run('src/ui/App.tsx')).toBe(2);
    expect(run('tasks/results/T-001.md')).toBe(0);
    expect(run('.claude/agents/backend.md')).toBe(2);
    // Claude Code hook input arrives on stdin
    const hook = spawnSync(process.execPath, [path.join(dir, 'scripts/check-scope.mjs')], {
      cwd: os.tmpdir(),
      env: { ...process.env, CLAUDE_PROJECT_DIR: dir },
      input: JSON.stringify({ tool_name: 'Edit', tool_input: { file_path: path.join(dir, 'src/ui/App.tsx') } }),
      encoding: 'utf8',
    });
    expect(hook.status).toBe(2);
    expect(hook.stderr).toMatch(/outside the Write scope/);
    fs.rmSync(path.join(dir, '.agent-state', 'ACTIVE_TASK'));
  });
});

describe('worktrees and the merge scope check', () => {
  const sh = (cmd, args, cwd = dir) => spawnSync(cmd, args, { cwd, encoding: 'utf8' });
  const gitc = (...a) => sh('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', ...a]);

  it('judges a worktree edit by that worktree, and catches out-of-scope files at merge', () => {
    fs.writeFileSync(path.join(dir, 'tasks', 'T-002-ui.md'), '---\nid: T-002\n---\n## Write scope\n- src/ui/**\n');
    expect(gitc('add', '-A').status).toBe(0);
    expect(gitc('commit', '-qm', 'base').status).toBe(0);

    const create = sh(process.execPath, ['scripts/worktree.mjs', 'create', 'T-002']);
    expect(create.status, create.stderr).toBe(0);
    const wt = path.join(dir, '.claude', 'worktrees', 'T-002');
    expect(fs.readFileSync(path.join(wt, '.agent-state', 'ACTIVE_TASK'), 'utf8').trim()).toBe('T-002');

    // a subagent launched from the MAIN session edits files in the worktree
    const guard = (file) =>
      spawnSync(process.execPath, [path.join(dir, 'scripts/check-scope.mjs')], {
        cwd: dir,
        input: JSON.stringify({ tool_input: { file_path: file } }),
        env: { ...process.env, CLAUDE_PROJECT_DIR: dir },
        encoding: 'utf8',
      }).status;
    expect(guard(path.join(wt, 'src/ui/App.tsx'))).toBe(0);
    expect(guard(path.join(wt, 'src/api/x.ts'))).toBe(2);
    expect(guard(path.join(os.tmpdir(), 'elsewhere.txt'))).toBe(2);

    // a shell command writes outside the scope: only the merge check can see it
    fs.mkdirSync(path.join(wt, 'src/ui'), { recursive: true });
    fs.mkdirSync(path.join(wt, 'src/api'), { recursive: true });
    fs.writeFileSync(path.join(wt, 'src/ui/App.tsx'), 'export {}\n');
    fs.writeFileSync(path.join(wt, 'src/api/sneaky.ts'), 'export {}\n');
    const c = (...a) => sh('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', ...a], wt);
    expect(c('add', '-A').status).toBe(0);
    expect(c('commit', '-qm', 'work').status).toBe(0);

    const bad = sh(process.execPath, ['scripts/worktree.mjs', 'check', 'T-002']);
    expect(bad.status).toBe(4);
    expect(bad.stderr).toMatch(/src\/api\/sneaky\.ts/);
    expect(bad.stderr).not.toMatch(/App\.tsx/);

    expect(c('rm', '-q', 'src/api/sneaky.ts').status).toBe(0);
    expect(c('commit', '-qm', 'fix').status).toBe(0);
    const good = sh(process.execPath, ['scripts/worktree.mjs', 'check', 'T-002']);
    expect(good.status, good.stderr).toBe(0);
    sh('git', ['worktree', 'remove', '--force', wt]);
    fs.rmSync(path.dirname(wt), { recursive: true, force: true });
  });
});
