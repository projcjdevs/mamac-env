import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

/** The first line of `<cmd> --version`, or null when the command isn't installed. */
export const versionOf = (cmd) => {
  const r = spawnSync(cmd, ['--version'], { encoding: 'utf8', shell: process.platform === 'win32', timeout: 15000 });
  if (r.status !== 0 || r.error) return null;
  return (r.stdout || r.stderr).trim().split('\n')[0];
};

export const detectTools = () => ({
  node: process.versions.node,
  git: versionOf('git'),
  claude: versionOf('claude'),
  opencode: versionOf('opencode'),
});

export const isGitRepo = (dir) => spawnSync('git', ['rev-parse', '--is-inside-work-tree'], { cwd: dir, encoding: 'utf8' }).status === 0;

export const gitInit = (dir) => spawnSync('git', ['init', '-q'], { cwd: dir, encoding: 'utf8' }).status === 0;

/**
 * Which provider is behind Claude Code on this machine, from ANTHROPIC_BASE_URL in the environment or in
 * ~/.claude/settings.json's env block. `opencode-go` when it points at OpenCode Go, `opencode` for OpenCode Console,
 * else `anthropic`. MAMAC_CLAUDE_PROVIDER overrides. (D-029)
 */
export const claudeProvider = (env = process.env, home = os.homedir()) => {
  if (env.MAMAC_CLAUDE_PROVIDER) return env.MAMAC_CLAUDE_PROVIDER;
  let url = env.ANTHROPIC_BASE_URL ?? '';
  if (!url) {
    try {
      url = JSON.parse(fs.readFileSync(path.join(home, '.claude', 'settings.json'), 'utf8')).env?.ANTHROPIC_BASE_URL ?? '';
    } catch {
      /* no user settings */
    }
  }
  if (/opencode\.ai\/(inference|zen)\/go/.test(url)) return 'opencode-go';
  if (/opencode\.ai/.test(url)) return 'opencode';
  return 'anthropic';
};

export const detectProviders = () => ({ 'claude-code': claudeProvider() });
