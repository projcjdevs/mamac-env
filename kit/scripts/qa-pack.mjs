#!/usr/bin/env node
// Builds the clean-room QA folder for a task: only what a user-tester needs, none of how it was built.
// Usage: node scripts/qa-pack.mjs T-012   → ../<repo>.qa/T-012/
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const id = process.argv[2];
if (!id) {
  console.log('usage: node scripts/qa-pack.mjs <task-id>');
  process.exit(1);
}
const out = path.join(path.dirname(root), `${path.basename(root)}.qa`, id);
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

const copy = (rel, as = rel) => {
  const src = path.join(root, rel);
  if (!fs.existsSync(src)) return false;
  fs.cpSync(src, path.join(out, as), { recursive: true });
  return true;
};

copy('docs/PRODUCT_SPEC.md', 'PRODUCT_SPEC.md');
copy('mamac/templates/ship-checklist.md', 'SHIP_CHECKLIST.md');

const contract = fs.readdirSync(path.join(root, 'tasks')).find((f) => f.startsWith(id) && f.endsWith('.md'));
if (contract) {
  const text = fs.readFileSync(path.join(root, 'tasks', contract), 'utf8');
  const m = text.match(/##\s*Acceptance criteria[^\n]*\n([\s\S]*?)(\n##\s|$)/i);
  const title = (text.match(/^title:\s*(.+)$/m) || [])[1] ?? id;
  fs.writeFileSync(path.join(out, 'ACCEPTANCE.md'), `# ${id}: ${title}\n\n## Acceptance criteria\n${m ? m[1].trim() : '(none found)'}\n`);
}

const built = ['dist', 'build', 'out'].find((d) => copy(d, `app/${d}`));
fs.writeFileSync(
  path.join(out, 'QA-README.md'),
  `# QA pack for ${id}\n\nYou are QA. You have not seen how this was built, on purpose.\n\n` +
    `- What it should do: PRODUCT_SPEC.md and ACCEPTANCE.md\n- What a release needs: SHIP_CHECKLIST.md\n` +
    `- The build: ${built ? `app/${built}` : `not copied (no dist/ build/ out/): run the app from the project at ${root} without reading its source`}\n\n` +
    `Write QA-REPORT.md here: PASS or FAIL per item, steps to reproduce each failure, and a verdict (ship / fix first).\n`,
);
console.log(`QA pack ready: ${out}`);
