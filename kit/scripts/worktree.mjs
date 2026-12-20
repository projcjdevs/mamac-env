#!/usr/bin/env node
// One git worktree and branch per task, so parallel agents never share a working folder.
// Usage:
//   node scripts/worktree.mjs create T-012   → ../<repo>.worktrees/T-012 on branch task/T-012, ACTIVE_TASK set
//   node scripts/worktree.mjs list
//   node scripts/worktree.mjs merge T-012    → merge task/T-012 into the current branch, then verify
//   node scripts/worktree.mjs remove T-012
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = process.cwd();
const [cmd, id] = process.argv.slice(2);
const git = (...args) => {
  const r = spawnSync('git', args, { cwd: root, encoding: 'utf8' });
  if (r.status !== 0) {
    process.stderr.write(r.stderr || r.stdout);
    process.exit(r.status ?? 1);
  }
  return r.stdout.trim();
};
const dirFor = (t) => path.join(path.dirname(root), `${path.basename(root)}.worktrees`, t);

if (cmd === 'create' && id) {
  const dir = dirFor(id);
  git('worktree', 'add', dir, '-b', `task/${id}`);
  fs.mkdirSync(path.join(dir, '.agent-state'), { recursive: true });
  fs.writeFileSync(path.join(dir, '.agent-state', 'ACTIVE_TASK'), `${id}\n`);
  console.log(`worktree ready: ${dir} (branch task/${id}); open the agent there`);
} else if (cmd === 'list') {
  console.log(git('worktree', 'list'));
} else if (cmd === 'merge' && id) {
  const r = spawnSync('git', ['merge', '--no-ff', '-m', `merge task/${id}`, `task/${id}`], { cwd: root, encoding: 'utf8' });
  if (r.status !== 0) {
    console.error(`merge conflict on task/${id}: call the integrator agent, then run this again.\n${r.stdout}${r.stderr}`);
    process.exit(3);
  }
  const v = spawnSync(process.execPath, [path.join(root, 'scripts', 'verify.mjs')], { cwd: root, stdio: 'inherit' });
  process.exit(v.status ?? 1);
} else if (cmd === 'remove' && id) {
  git('worktree', 'remove', dirFor(id));
  console.log(`removed worktree for ${id} (branch task/${id} kept)`);
} else {
  console.log('usage: node scripts/worktree.mjs create|list|merge|remove <task-id>');
  process.exit(1);
}
