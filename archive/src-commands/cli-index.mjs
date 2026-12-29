#!/usr/bin/env node
import { Command } from 'commander';
import { init } from '../src/commands/init.mjs';
import { build } from '../src/commands/build.mjs';
import { doctor } from '../src/commands/doctor.mjs';
import { setup } from '../src/commands/setup.mjs';
import { notYet } from '../src/commands/not-yet.mjs';
import { KIT_VERSION } from '../src/core/kit.mjs';

const program = new Command('mamac')
  .description('One agent team, rules and memory for Claude Code and OpenCode, with a Notion brain.')
  .version(KIT_VERSION);

program
  .command('init [dir]')
  .description('Stamp the mamac kit into a folder and generate configs for every tool')
  .option('--force', 'overwrite kit files that already exist')
  .action((dir, opts) => init(dir ?? '.', opts));

program
  .command('build [dir]')
  .description('Regenerate Claude Code and OpenCode files from mamac/ (agents, models, permissions, skills)')
  .option('--explain', 'print which model each agent resolved to in each tool')
  .action((dir, opts) => build(dir ?? '.', opts));

program
  .command('doctor [dir]')
  .description('Check the machine and a project: tools, generated files, model resolution')
  .action((dir) => doctor(dir ?? '.'));

program
  .command('setup')
  .description('One-time setup: install the global /mamac skill for both tools and register Notion in both (stage 2)')
  .action(() => setup());

program.command('sync [what]').description('Sync rules, blueprint and sessions with Notion (stage 3)').action(() => notYet('sync', 'stage 3'));
program.command('models').description('Show how agent traits resolve to models in each tool (stage 3; build --explain works now)').action(() => notYet('models', 'stage 3'));
program.command('pause').description('Kill switch: block dispatch and edits (stage 4)').action(() => notYet('pause', 'stage 4'));
program.command('upgrade').description('Update the kit in a project (stage 4)').action(() => notYet('upgrade', 'stage 4'));

program.parseAsync().catch((err) => {
  console.error(`mamac: ${err.message}`);
  process.exit(1);
});
