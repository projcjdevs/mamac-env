// A project's mamac/ settings → what each tool needs. Pure: returns everything, writes nothing.
//   files:    whole files mamac-env owns ({ path, content })
//   settings: JSON to merge into files that may hold the user's own settings ({ path, json })
import { readProject } from './project.mjs';
import { pickCatalogs, resolveAll } from './resolve-models.mjs';
import { detectProviders } from './system.mjs';
import { claudeCode } from './adapters/claude-code.mjs';
import { opencode } from './adapters/opencode.mjs';

export const ADAPTERS = { 'claude-code': claudeCode, opencode };

export const renderProject = (project, providers = detectProviders()) => {
  const resolved = resolveAll(project.agents, pickCatalogs(project.models, providers));
  const parts = Object.values(ADAPTERS).map((adapter) => adapter({ ...project, resolved }));
  return {
    resolved,
    files: parts.flatMap((p) => p.files),
    settings: parts.flatMap((p) => p.settings),
  };
};

export const render = (root, providers) => renderProject(readProject(root), providers);
