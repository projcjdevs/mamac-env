import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, it } from 'vitest';
import { environment, generated } from '../scripts/env.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

it("this repo's own environment matches kit/ (if not: npm run env)", () => {
  for (const f of [...environment(), ...generated()]) {
    const file = path.join(root, f.path);
    expect(fs.existsSync(file), `${f.path} is missing`).toBe(true);
    expect(fs.readFileSync(file, 'utf8'), f.path).toBe(f.content);
  }
});

it("this repo's AGENTS.md carries the same mamac-env block as the kit", () => {
  const block = (file) => fs.readFileSync(path.join(root, file), 'utf8').match(/<!-- mamac:start[\s\S]*<!-- mamac:end -->/)[0];
  expect(block('AGENTS.md')).toBe(block('kit/AGENTS.md'));
});
