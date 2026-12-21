#!/usr/bin/env node
// One git worktree and branch per task, so parallel agents never share a working folder.
// Usage:
//   node scripts/worktree.mjs create T-012   → .claude/worktrees/T-012 on branch task/T-012, contract + ACTIVE_TASK set
//   node scripts/worktree.mjs list
//   node scripts/worktree.mjs check T-012    → every file the branch changed must be inside the task's Write scope
//   node scripts/worktree.mjs merge T-012    → check, merge task/T-012 into the current branch, remove the worktree, verify
//   node scripts/worktree.mjs remove T-012
//
// Why `check` exists: the edit hook only sees the edit tools. A shell command or a script can still write files. The
// branch diff catches every change, however it was made, before anything reaches main.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { allowedForTask, writeScope } from './check-scope.mjs';

const root = process.cwd();
const [cmd, id] = process.argv.slice(2);
const run = (args) => spawnSync('git', args, { cwd: root, encoding: 'utf8' });
const git = (...args) => {
  const r = run(args);
  if (r.status !== 0) {
    process.stderr.write(r.stderr || r.stdout);
    process.exit(r.status ?? 1);
  }
  return r.stdout.trim();
};
// Inside the repo, where Claude Code puts its own worktrees: both tools treat it as part of the project, so agents
// edit there without permission prompts. Gitignored; ripgrep skips hidden folders. (D-028)
export const WORKTREES_DIR = path.join('.claude', 'worktrees');
const dirFor = (t) => path.join(root, WORKTREES_DIR, t);
const contractFile = (t) => {
  const dir = path.join(root, 'tasks');
  return fs.existsSync(dir) ? fs.readdirSync(dir).find((f) => f.startsWith(t) && f.endsWith('.md')) : undefined;
};

/** Files changed on task/<id> since it left the current branch, and the ones outside the contract's Write scope. */
export const scopeViolations = (t) => {
  const contract = contractFile(t);
  if (!contract) return { error: `no contract for ${t} in tasks/` };
  const scope = writeScope(fs.readFileSync(path.join(root, 'tasks', contract), 'utf8'));
  const changed = git('diff', '--name-only', `HEAD...task/${t}`).split('\n').filter(Boolean);
  // the contract itself and the worktree's state notes travel with the branch
  const outside = changed.filter((f) => f !== `tasks/${contract}` && !allowedForTask(f, { id: t, scope }));
  return { changed, outside, scope };
};

const check = (t) => {
  const r = scopeViolations(t);
  if (r.error) {
    console.error(r.error);
    return false;
  }
  if (r.outside.length) {
    console.error(`task/${t} changed files outside its Write scope (${r.scope.join(', ')}):\n  ${r.outside.join('\n  ')}`);
    console.error('Send it back to the agent, or widen the contract (the Lead decides, with a reason in the result).');
    return false;
  }
  console.log(`scope check: ${r.changed.length} changed files, all inside the Write scope of ${t}`);
  return true;
};

if (cmd === 'create' && id) {
  const dir = dirFor(id);
  git('worktree', 'add', dir, '-b', `task/${id}`);
  const contract = contractFile(id);
  if (contract) {
    fs.mkdirSync(path.join(dir, 'tasks'), { recursive: true });
    const dest = path.join(dir, 'tasks', contract);
    if (!fs.existsSync(dest)) fs.copyFileSync(path.join(root, 'tasks', contract), dest);
  } else console.warn(`warning: no contract for ${id} in tasks/; the scope guard will block every edit until there is one`);
  fs.mkdirSync(path.join(dir, '.agent-state'), { recursive: true });
  fs.writeFileSync(path.join(dir, '.agent-state', 'ACTIVE_TASK'), `${id}\n`);
  console.log(`worktree ready: ${dir} (branch task/${id}); the agent works there, with absolute paths`);
} else if (cmd === 'list') {
  console.log(git('worktree', 'list'));
} else if (cmd === 'check' && id) {
  process.exit(check(id) ? 0 : 4);
} else if (cmd === 'merge' && id) {
  if (!check(id)) process.exit(4);
  const r = run(['merge', '--no-ff', '-m', `merge task/${id}`, `task/${id}`]);
  if (r.status !== 0) {
    console.error(`merge conflict on task/${id}: call the integrator agent, then run this again.\n${r.stdout}${r.stderr}`);
    process.exit(3);
  }
  // the work is on main now; drop the folder so main's tests and searches never see a second copy
  if (fs.existsSync(dirFor(id))) run(['worktree', 'remove', '--force', dirFor(id)]);
  const v = spawnSync(process.execPath, [path.join(root, 'scripts', 'verify.mjs')], { cwd: root, stdio: 'inherit' });
  process.exit(v.status ?? 1);
} else if (cmd === 'remove' && id) {
  git('worktree', 'remove', dirFor(id));
  console.log(`removed worktree for ${id} (branch task/${id} kept)`);
} else if (process.argv[1]?.endsWith('worktree.mjs')) {
  console.log('usage: node scripts/worktree.mjs create|list|check|merge|remove <task-id>');
  process.exit(1);
}
