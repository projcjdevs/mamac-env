import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import matter from 'gray-matter';
import { KIT_DIR, readAgents, readJson, readSkills, skillsFor } from '../src/core/project.mjs';
import { renderProject } from '../src/core/render.mjs';
import { toolList } from '../src/core/adapters/claude-code.mjs';

const kitSafety = readJson(path.join(KIT_DIR, 'safety.json'));

/** A project as mamac-env would set it up, with some choices changed. */
const project = (choices = {}) => {
  const config = { safety: 'basic', agents: 'none', identity: false, notion: { enabled: false }, ...choices };
  return {
    config,
    agents: config.agents === 'none' ? [] : readAgents(path.join(KIT_DIR, 'agents')),
    models: readJson(path.join(KIT_DIR, 'models.json')),
    safety: config.safety === 'off' ? null : kitSafety[config.safety],
    skills: readSkills(path.join(KIT_DIR, 'skills'), skillsFor(config)),
  };
};
const out = (choices, provider = 'anthropic') => {
  const { files, settings } = renderProject(project(choices), { 'claude-code': provider });
  return {
    paths: [...files, ...settings].map((f) => f.path),
    head: (p) => matter(files.find((f) => f.path === p).content).data,
    json: (p) => settings.find((s) => s.path === p)?.json,
  };
};

/** What OpenCode would decide: the last matching rule wins, * spans folders, a trailing " *" matches the bare command. */
const decide = (rules, action, value) => {
  const match = (pattern) => {
    const re = pattern
      .replace(/[.+^${}()|[\]\\]/g, '\\$&')
      .replace(/ \*$/, '( .*)?')
      .replace(/(?<!\.)\*/g, '.*');
    return new RegExp(`^${re}$`).test(value);
  };
  return rules.filter((r) => r.action === action && match(r.resource)).at(-1)?.effect ?? 'default';
};

describe('the simplest setup: no agents, no Notion', () => {
  it('writes only commands for the core skills and the permissions', () => {
    expect(out().paths.sort()).toEqual([
      '.claude/settings.json',
      '.opencode/commands/mamac-ideate.md',
      '.opencode/commands/mamac-plan.md',
      '.opencode/commands/mamac-project.md',
      '.opencode/commands/mamac-rules.md',
      'opencode.jsonc',
    ]);
  });

  it('with safety off, adds no settings files at all', () => {
    expect(out({ safety: 'off' }).paths.every((p) => p.startsWith('.opencode/commands/'))).toBe(true);
  });
});

describe('safety', () => {
  it('basic: blocks secrets, asks before risky commands, leaves the rest to the tool', () => {
    const claude = out().json('.claude/settings.json').permissions;
    expect(claude.deny).toContain('Read(.env)');
    expect(claude.deny).toContain('Read(**/secrets/**)');
    expect(claude.ask).toContain('Bash(git push *)');
    expect(claude.allow).toEqual([]);

    const rules = out().json('opencode.jsonc').permissions;
    expect(decide(rules, 'read', '.env')).toBe('deny');
    expect(decide(rules, 'read', '/home/me/app/.env.local')).toBe('deny');
    expect(decide(rules, 'shell', 'git push')).toBe('ask');
    expect(decide(rules, 'shell', 'git push --force')).toBe('ask');
    expect(decide(rules, 'shell', 'npm test')).toBe('default');
    expect(decide(rules, 'edit', 'src/app.js')).toBe('default');
  });

  it('keeps .env.example readable', () => {
    for (const level of ['basic', 'strict']) {
      const rules = out({ safety: level }).json('opencode.jsonc').permissions;
      expect(decide(rules, 'read', '.env.example')).toBe('default');
      expect(kitSafety[level].deny.read).not.toContain('.env.*');
    }
  });

  it('strict: asks for everything and blocks the destructive commands', () => {
    const claude = out({ safety: 'strict' }).json('.claude/settings.json').permissions;
    expect(claude.ask).toEqual(['Bash', 'Edit']);
    expect(claude.deny).toContain('Bash(git push --force *)');
    const rules = out({ safety: 'strict' }).json('opencode.jsonc').permissions;
    expect(decide(rules, 'shell', 'npm test')).toBe('ask');
    expect(decide(rules, 'edit', 'src/app.js')).toBe('ask');
    expect(decide(rules, 'shell', 'git push --force origin main')).toBe('deny');
  });

  it('never pre-approves edits, even when safety.json tries to', () => {
    const p = { ...project(), safety: { allow: { run: ['npm test'], edit: ['*'] } } };
    const { settings } = renderProject(p, {});
    expect(settings.find((s) => s.path === '.claude/settings.json').json.permissions.allow).toEqual(['Bash(npm test *)']);
    expect(settings.find((s) => s.path === 'opencode.jsonc').json.permissions.some((r) => r.action === 'edit')).toBe(false);
  });
});

describe('agents', () => {
  it('writes the starter team for both tools', () => {
    const { paths } = out({ agents: 'starter' });
    for (const id of ['researcher', 'critic', 'planner', 'builder', 'reviewer', 'tester']) {
      expect(paths).toContain(`.claude/agents/${id}.md`);
      expect(paths).toContain(`.opencode/agents/${id}.md`);
    }
  });

  it('picks models by traits, and falls back to the session model when the list is empty', () => {
    const r = out({ agents: 'starter' });
    expect(r.head('.claude/agents/builder.md').model).toBe('haiku');
    expect(r.head('.claude/agents/planner.md').model).toBe('sonnet');
    expect(r.head('.opencode/agents/builder.md').model).toBeUndefined();

    const none = renderProject({ ...project({ agents: 'starter' }), models: {} }, {});
    expect(matter(none.files.find((f) => f.path === '.claude/agents/builder.md').content).data.model).toBe('inherit');
  });

  it('keeps the reviewer, researcher and critic read-only in both tools', () => {
    const r = out({ agents: 'starter' });
    for (const id of ['reviewer', 'researcher', 'critic']) {
      expect(r.head(`.claude/agents/${id}.md`).tools).not.toMatch(/Edit|Write/);
      expect(r.head(`.opencode/agents/${id}.md`).permissions).toContainEqual({ action: 'edit', resource: '*', effect: 'deny' });
    }
  });

  it('gives the researcher and critic the web, but no commands', () => {
    const r = out({ agents: 'starter' });
    for (const id of ['researcher', 'critic']) {
      expect(r.head(`.claude/agents/${id}.md`).tools).toMatch(/WebSearch/);
      expect(r.head(`.claude/agents/${id}.md`).tools).not.toMatch(/Bash/);
    }
  });

  it('uses only tool names both adapters know', () => {
    for (const a of readAgents(path.join(KIT_DIR, 'agents'))) for (const t of a.tools) expect(toolList([t]), `${a.id}: ${t}`).not.toBe('');
  });
});

describe('optional extras', () => {
  it('adds Notion to both tools only when chosen, and keeps agents out of it', () => {
    const r = out({ notion: { enabled: true }, agents: 'starter' });
    expect(r.json('.mcp.json').mcpServers.notion.url).toBe('https://mcp.notion.com/mcp');
    expect(r.json('opencode.jsonc').mcp.servers.notion.type).toBe('remote');
    expect(r.paths).toContain('.opencode/commands/mamac-notion.md');
    expect(r.head('.opencode/agents/builder.md').permissions).toContainEqual({ action: 'notion_*', resource: '*', effect: 'deny' });
    expect(out().json('.mcp.json')).toBeUndefined();
  });

  it('adds the identity command only when chosen', () => {
    expect(out({ identity: true }).paths).toContain('.opencode/commands/mamac-identity.md');
    expect(out().paths).not.toContain('.opencode/commands/mamac-identity.md');
  });
});

describe('the kit', () => {
  it('has a description for every skill, short enough for both tools', () => {
    const names = fs.readdirSync(path.join(KIT_DIR, 'skills'));
    expect(names).toHaveLength(6);
    for (const s of readSkills(path.join(KIT_DIR, 'skills'), names)) {
      expect(s.description.length, s.name).toBeGreaterThan(40);
      expect(s.description.length, s.name).toBeLessThan(1024);
    }
  });

  it('has one mamac-env block in AGENTS.md, and user sections outside it', () => {
    const text = fs.readFileSync(path.join(KIT_DIR, 'AGENTS.md'), 'utf8');
    const [before, block, after] = [text.split('<!-- mamac:start')[0], text.split('<!-- mamac:start')[1].split('<!-- mamac:end -->')[0], text.split('<!-- mamac:end -->')[1]];
    expect(before).toContain('{{name}}');
    expect(block).toContain('docs/STATUS.md');
    for (const h of ['## Commands', '## Conventions', '## Project rules']) expect(after).toContain(h);
  });

  it('keeps the block short, because it loads in every session', () => {
    const block = fs.readFileSync(path.join(KIT_DIR, 'AGENTS.md'), 'utf8').match(/<!-- mamac:start[\s\S]*<!-- mamac:end -->/)[0];
    expect(block.split('\n').length).toBeLessThanOrEqual(60);
    for (const start of ['idea', 'document', 'code', 'described']) expect(block).toContain(`\`${start}\``);
  });

  it('uses the current names of the private files everywhere', () => {
    const files = fs.readdirSync(KIT_DIR, { recursive: true }).filter((f) => f.endsWith('.md'));
    for (const f of files) expect(fs.readFileSync(path.join(KIT_DIR, f), 'utf8'), f).not.toMatch(/mamac\/(identity|projects)\.md/);
    expect(fs.readFileSync(path.join(KIT_DIR, '..', '.gitignore'), 'utf8')).toMatch(/mamac\/IDENTITY\.md\r?\nmamac\/EXPERIENCE\.md/);
  });
});
