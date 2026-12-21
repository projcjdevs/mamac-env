import fs from 'node:fs';
import path from 'node:path';
import { detectTools, claudeProvider } from '../core/system.mjs';
import { readLock } from '../core/kit.mjs';
import { render } from './build.mjs';

export const doctor = async (dir = '.') => {
  const root = path.resolve(dir);
  let problems = 0;
  const ok = (m) => console.log(`  ✔ ${m}`);
  const warn = (m) => console.log(`  ! ${m}`);
  const bad = (m) => {
    problems++;
    console.log(`  ✖ ${m}`);
  };

  console.log('machine');
  const t = detectTools();
  Number(t.node.split('.')[0]) >= 22 ? ok(`node ${t.node}`) : bad(`node ${t.node}: mamac needs 22 or newer`);
  t.git ? ok(t.git) : bad('git not found');
  t.claude ? ok(`claude ${t.claude}`) : warn('claude not found (fine if you only use OpenCode)');
  t.opencode ? ok(`opencode ${t.opencode}`) : warn('opencode not found (fine if you only use Claude Code)');
  ok(`Claude Code provider: ${claudeProvider()}`);

  console.log(`project ${root}`);
  if (!fs.existsSync(path.join(root, 'mamac'))) {
    bad('not a mamac project: run mamac init');
    process.exitCode = 1;
    return;
  }
  const lock = readLock(root);
  lock ? ok(`kit ${lock.kit}`) : bad('mamac/mamac.lock missing: run mamac build');
  lock?.notion ? ok('Notion brain connected') : warn('Notion not connected (run /mamac-onboard in a session)');

  const { files, resolved } = render(root);
  const stale = files.filter((f) => {
    const p = path.join(root, f.path);
    return !fs.existsSync(p) || fs.readFileSync(p, 'utf8') !== f.content;
  });
  stale.length ? bad(`${stale.length} generated files out of date: run mamac build`) : ok(`${files.length} generated files up to date`);

  const unresolved = Object.values(resolved).flatMap((byTool) => Object.entries(byTool).filter(([, v]) => !v.id).map(([tool]) => tool));
  const byTool = unresolved.reduce((acc, tl) => ({ ...acc, [tl]: (acc[tl] ?? 0) + 1 }), {});
  for (const [tool, n] of Object.entries(byTool)) warn(`${tool}: ${n} agents use the session model (fill mamac/models.yaml)`);

  const agentsMd = path.join(root, 'AGENTS.md');
  if (fs.existsSync(agentsMd)) {
    const lines = fs.readFileSync(agentsMd, 'utf8').split('\n').length;
    lines > 150 ? warn(`AGENTS.md is ${lines} lines: over the rule budget of 150 (merge or prune rules)`) : ok(`AGENTS.md ${lines} lines (budget 150)`);
  }

  for (const f of ['AGENTS.md', 'CLAUDE.md', '.agent-state/HANDOFF.md', 'scripts/check-scope.mjs']) {
    fs.existsSync(path.join(root, f)) ? null : bad(`${f} missing`);
  }
  console.log(problems ? `\n${problems} problem(s) found` : '\nall good');
  process.exitCode = problems ? 1 : 0;
};
