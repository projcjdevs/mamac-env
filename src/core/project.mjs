// Reading the kit and a project's mamac/ folder. Reads only; writing belongs to the safe writer (docs/SPEC.md, "Never lose the user's work").
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';

const PACKAGE_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const KIT_DIR = path.join(PACKAGE_DIR, 'kit');
export const VERSION = JSON.parse(fs.readFileSync(path.join(PACKAGE_DIR, 'package.json'), 'utf8')).version;

export const CORE_SKILLS = ['mamac-ideate', 'mamac-project', 'mamac-plan', 'mamac-rules'];

/** The skills a project gets, from its choices. */
export const skillsFor = (config = {}) => [
  ...CORE_SKILLS,
  ...(config.identity ? ['mamac-identity'] : []),
  ...(config.notion?.enabled ? ['mamac-notion'] : []),
];

export const readJson = (file, fallback) => {
  if (!fs.existsSync(file)) return fallback;
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (err) {
    throw new Error(`${file} is not valid JSON: ${err.message}`);
  }
};

export const readMatter = (file) => {
  try {
    // the empty options object turns off gray-matter's cache, which would hide a parse error on a second read
    return matter(fs.readFileSync(file, 'utf8'), {});
  } catch (err) {
    throw new Error(`${file}: the header between --- lines is not valid YAML (${err.reason ?? err.message}). Put quotes around values that contain a colon.`);
  }
};

export const readAgents = (dir) => {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .sort()
    .map((f) => {
      const { data, content } = readMatter(path.join(dir, f));
      if (!data.id) throw new Error(`${path.join(dir, f)} has no id`);
      return { ...data, body: content.trim(), source: `mamac/agents/${f}` };
    });
};

/** Skill name and description, read from the folder the project's skills live in. */
export const readSkills = (dir, names) =>
  names.map((name) => {
    const { data } = readMatter(path.join(dir, name, 'SKILL.md'));
    return { name, description: data.description ?? '' };
  });

/** Everything the adapters need to know about one project. */
export const readProject = (root) => {
  const m = path.join(root, 'mamac');
  const config = readJson(path.join(m, 'config.json'), null);
  if (!config) throw new Error(`${root} has no mamac/config.json. Run npx mamac-env there first.`);
  return {
    config,
    agents: config.agents && config.agents !== 'none' ? readAgents(path.join(m, 'agents')) : [],
    models: readJson(path.join(m, 'models.json'), {}),
    safety: config.safety === 'off' ? null : readJson(path.join(m, 'safety.json'), null),
    skills: readSkills(path.join(root, '.claude', 'skills'), skillsFor(config)),
  };
};
