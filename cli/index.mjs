#!/usr/bin/env node
import { Command } from 'commander';
import { VERSION } from '../src/core/project.mjs';

const notBuilt = (what, milestone) => () => {
  console.log(`${what} isn't built yet. It is milestone ${milestone} in docs/PLAN.md. Nothing was changed.`);
  process.exitCode = 1;
};

const program = new Command('mamac-env')
  .description('A coding environment for Claude Code and OpenCode that already knows you. Never overwrites your files.')
  .version(VERSION)
  .option('--dry-run', 'show what would happen and write nothing')
  .option('--yes', 'take the defaults without asking')
  .action(notBuilt('Setup', 5));

program.command('doctor').description('check the machine and the setup').action(notBuilt('doctor', 8));
program.command('guide').description('how to use your environment').action(notBuilt('guide', 8));

program.parseAsync().catch((err) => {
  console.error(`mamac-env: ${err.message}`);
  process.exit(1);
});
