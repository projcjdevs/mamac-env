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
