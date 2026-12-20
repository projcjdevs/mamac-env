#!/usr/bin/env node
// Deterministic checks: runs the project's own lint, typecheck and test scripts if they exist.
// Usage: node scripts/verify.mjs [--task T-012]
// With --task, the output is appended to tasks/results/<id>.md under "Verify output".
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = process.cwd();
const task = process.argv.includes('--task') ? process.argv[process.argv.indexOf('--task') + 1] : null;
const pkgPath = path.join(root, 'package.json');
const scripts = fs.existsSync(pkgPath) ? JSON.parse(fs.readFileSync(pkgPath, 'utf8')).scripts ?? {} : {};
const runner = fs.existsSync(path.join(root, 'pnpm-lock.yaml')) ? 'pnpm' : 'npm';

const steps = ['lint', 'typecheck', 'test'].filter((s) => scripts[s]);
let log = '';
let ok = true;

if (!steps.length) {
  log = 'No lint, typecheck or test script in package.json: nothing to verify. Add a "test" script.\n';
  ok = false;
}
for (const s of steps) {
  const r = spawnSync(runner, ['run', s], { cwd: root, encoding: 'utf8', shell: process.platform === 'win32' });
  const out = `${r.stdout ?? ''}${r.stderr ?? ''}`.trim().split('\n').slice(-40).join('\n');
  log += `$ ${runner} run ${s}  →  ${r.status === 0 ? 'ok' : `FAILED (${r.status})`}\n${out}\n\n`;
  if (r.status !== 0) ok = false;
}

process.stdout.write(log + (ok ? 'verify: all checks passed\n' : 'verify: FAILED\n'));

if (task) {
  const file = path.join(root, 'tasks', 'results', `${task}.md`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const stamp = new Date().toISOString().slice(0, 16).replace('T', ' ');
  fs.appendFileSync(file, `\n## Verify output (${stamp}: ${ok ? 'passed' : 'failed'})\n\n\`\`\`\n${log.trim()}\n\`\`\`\n`);
}
process.exit(ok ? 0 : 1);
