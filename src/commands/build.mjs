import fs from 'node:fs';
import path from 'node:path';
import { readProject, readLock, writeLock, KIT_VERSION } from '../core/kit.mjs';
import { pickCatalogs, resolveAll } from '../core/resolve-models.mjs';
import { detectProviders } from '../core/system.mjs';
import { claudeCode } from '../core/adapters/claude-code.mjs';
import { opencode } from '../core/adapters/opencode.mjs';

// Every supported tool gets its files, every time. A new harness = one more adapter here.
export const ADAPTERS = { 'claude-code': claudeCode, opencode };

/** Render all generated files for a project, without writing (used by build and by doctor's freshness check). */
export const render = (dir, providers = detectProviders()) => {
  const project = readProject(dir);
  const resolved = resolveAll(project.agents, pickCatalogs(project.models, providers));
  const files = Object.values(ADAPTERS).flatMap((adapter) => adapter({ ...project, resolved }));
  return { project, resolved, files, providers };
};

export const explainTable = (project, resolved) => {
  const rows = project.agents.map((a) => {
    const n = a.needs ?? {};
    const needs = `${n.reasoning ?? '-'}/${n.context ?? '-'}/${n.speed ?? '-'}/${n.cost ?? '-'}`;
    const cell = (tool) => resolved[a.id]?.[tool]?.id ?? 'session model';
    return [a.id, needs, cell('claude-code'), cell('opencode')];
  });
  const head = ['agent', 'needs (reasoning/context/speed/cost)', 'claude-code', 'opencode'];
  const w = head.map((h, i) => Math.max(h.length, ...rows.map((r) => String(r[i]).length)));
  const line = (r) => r.map((c, i) => String(c).padEnd(w[i])).join('  ');
  return [line(head), line(w.map((n) => '-'.repeat(n))), ...rows.map(line)].join('\n');
};

export const build = async (dir = '.', opts = {}) => {
  const root = path.resolve(dir);
  const { project, resolved, files, providers } = render(root);
  for (const f of files) {
    const target = path.join(root, f.path);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, f.content);
  }
  const lock = readLock(root) ?? { kit: KIT_VERSION, notion: null };
  writeLock(root, { ...lock, kit: lock.kit ?? KIT_VERSION, generated: files.map((f) => f.path).sort() });

  console.log(`mamac build: ${files.length} files for ${Object.keys(ADAPTERS).join(' + ')} (${project.agents.length} agents, ${project.skills.length} skills)`);
  const unresolved = Object.entries(resolved).flatMap(([id, byTool]) =>
    Object.entries(byTool).filter(([, v]) => !v.id).map(([tool]) => `${id} (${tool})`),
  );
  if (unresolved.length) console.log(`  using the session's model for: ${unresolved.length} agent/tool pairs (fill mamac/models.yaml; see mamac build --explain)`);
  if (opts.explain) console.log(`\nClaude Code provider: ${providers['claude-code']}\n\n${explainTable(project, resolved)}`);
  return files;
};
