// Gives this repository its own mamac-env environment, straight from kit/ (decision V1-16). Run: npm run env
// Until the safe writer exists, this script simply overwrites the generated files. That is fine here, because
// everything it writes comes from kit/ and mamac/config.json. Never point it at another project.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { KIT_DIR, readJson, skillsFor } from '../src/core/project.mjs';
import { render } from '../src/core/render.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const json = (value) => `${JSON.stringify(value, null, 2)}\n`;

/** Every generated file with its content. `providers` is fixed so the result is the same on every machine. */
export const environment = () => {
  const config = readJson(path.join(root, 'mamac', 'config.json'));
  const out = [];
  const copy = (from, to) => out.push({ path: to, content: fs.readFileSync(path.join(KIT_DIR, from), 'utf8') });

  for (const s of skillsFor(config)) copy(`skills/${s}/SKILL.md`, `.claude/skills/${s}/SKILL.md`);
  if (config.agents === 'starter') {
    for (const f of fs.readdirSync(path.join(KIT_DIR, 'agents')).sort()) copy(`agents/${f}`, `mamac/agents/${f}`);
    copy('models.json', 'mamac/models.json');
  }
  if (config.safety !== 'off') out.push({ path: 'mamac/safety.json', content: json(readJson(path.join(KIT_DIR, 'safety.json'))[config.safety]) });
  return out;
};

export const generated = () => {
  const { files, settings } = render(root, { 'claude-code': 'anthropic' });
  return [...files, ...settings.map((s) => ({ path: s.path, content: json(s.json) }))];
};

const write = (files) => {
  for (const f of files) {
    const target = path.join(root, f.path);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, f.content);
  }
  return files.length;
};

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const a = write(environment()); // masters first: the second step reads them
  const b = write(generated());
  console.log(`environment refreshed: ${a} files from kit/, ${b} generated for Claude Code and OpenCode`);
}
