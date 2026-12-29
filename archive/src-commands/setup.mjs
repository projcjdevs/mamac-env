import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { KIT_DIR } from '../core/kit.mjs';

// Installs the global /mamac entry point for both tools. Stage 2 adds registering Notion's MCP server in both (D-025).
export const setup = async () => {
  const home = os.homedir();
  const skillSrc = path.join(KIT_DIR, '.claude', 'skills', 'mamac');
  const skillDest = path.join(home, '.claude', 'skills', 'mamac');
  fs.mkdirSync(skillDest, { recursive: true });
  fs.cpSync(skillSrc, skillDest, { recursive: true });
  console.log(`✔ global skill: ${skillDest} (Claude Code, and OpenCode reads this folder too)`);

  const cmdDir = path.join(home, '.config', 'opencode', 'commands');
  fs.mkdirSync(cmdDir, { recursive: true });
  fs.writeFileSync(
    path.join(cmdDir, 'mamac.md'),
    '---\ndescription: Start or resume a mamac session in this folder.\n---\nLoad the mamac skill and follow it exactly.\n\nArguments from the user: $ARGUMENTS\n',
  );
  console.log(`✔ OpenCode command: ${path.join(cmdDir, 'mamac.md')}`);
  console.log('\nType /mamac in any folder, in Claude Code or OpenCode.');
  console.log('Notion: stage 2 registers it here; then /mamac-onboard signs in and builds your brain.');
};
