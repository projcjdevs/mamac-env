import fs from 'node:fs';
import path from 'node:path';
import { KIT_DIR, KIT_VERSION, readLock, writeLock } from '../core/kit.mjs';
import { detectTools, gitInit, isGitRepo } from '../core/system.mjs';
import { build } from './build.mjs';

/** Copy the kit into a folder without overwriting the user's files (unless --force). */
const copyKit = (from, to, force, copied, skipped, rel = '') => {
  for (const entry of fs.readdirSync(path.join(from, rel), { withFileTypes: true })) {
    const r = path.join(rel, entry.name);
    if (entry.isDirectory()) {
      fs.mkdirSync(path.join(to, r), { recursive: true });
      copyKit(from, to, force, copied, skipped, r);
      continue;
    }
    // npm strips .gitignore from published packages, so the kit ships it under another name
    const destRel = entry.name === 'gitignore.template' ? path.join(rel, '.gitignore') : r;
    const dest = path.join(to, destRel);
    if (fs.existsSync(dest) && !force) {
      skipped.push(destRel);
      continue;
    }
    fs.copyFileSync(path.join(from, r), dest);
    copied.push(destRel);
  }
};

export const init = async (dir = '.', opts = {}) => {
  const root = path.resolve(dir);
  fs.mkdirSync(root, { recursive: true });
  const tools = detectTools();
  console.log(`mamac init ${root}`);
  console.log(`  found: node ${tools.node}${tools.git ? ', git' : ''}${tools.claude ? ', claude' : ''}${tools.opencode ? ', opencode' : ''}`);
  console.log('  configs are generated for every supported tool, so you can switch tools any day');

  const copied = [];
  const skipped = [];
  copyKit(KIT_DIR, root, Boolean(opts.force), copied, skipped);
  console.log(`  kit ${KIT_VERSION}: ${copied.length} files copied${skipped.length ? `, ${skipped.length} kept as they were` : ''}`);

  const lock = readLock(root) ?? {};
  writeLock(root, { kit: KIT_VERSION, created: new Date().toISOString().slice(0, 10), notion: null, ...lock });

  await build(root);

  if (!isGitRepo(root) && tools.git) {
    gitInit(root);
    console.log('  git repository initialised (commit when you are ready)');
  }
  console.log('\nNext: open this folder in Claude Code or OpenCode and type /mamac');
  console.log('Notion brain: run /mamac-onboard in a session (stage 2). Until then everything stays in this repo.');
};
