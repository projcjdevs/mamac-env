// Traits → model, per tool. Pure and tested.
// Agent needs:  reasoning low|medium|high, context short|medium|long, speed any|medium|fast, cost any|medium|low
// Model traits: reasoning low|medium|high, context short|medium|long, speed slow|medium|fast, cost low|medium|high

const RANK = {
  reasoning: { low: 0, medium: 1, high: 2 },
  context: { short: 0, medium: 1, long: 2 },
  speed: { slow: 0, medium: 1, fast: 2 },
  cost: { low: 0, medium: 1, high: 2 },
};

const r = (axis, v, dflt = 1) => RANK[axis][v] ?? dflt;

/**
 * Pick the best model for one agent from one tool's catalog.
 * Hard rules: reasoning and context must meet the need; a cost cap (cost: low|medium) must be respected.
 * Then the lowest score wins: overshooting reasoning/context costs a little, missing a wanted speed costs more,
 * cost always counts (cheaper wins ties).
 * Returns { id, why } or { id: null, why } when nothing qualifies.
 */
export const resolveModel = (needs = {}, catalog = []) => {
  if (!Array.isArray(catalog) || catalog.length === 0) return { id: null, why: 'no models in the catalog for this tool' };
  const wantR = r('reasoning', needs.reasoning ?? 'medium');
  const wantC = r('context', needs.context ?? 'medium');
  const costCap = needs.cost && needs.cost !== 'any' ? r('cost', needs.cost) : 2;
  const wantSpeed = needs.speed && needs.speed !== 'any' ? r('speed', needs.speed) : null;

  const candidates = catalog
    .filter((m) => r('reasoning', m.reasoning) >= wantR && r('context', m.context) >= wantC && r('cost', m.cost) <= costCap)
    .map((m) => {
      let score = 0;
      score += (r('reasoning', m.reasoning) - wantR) * 1.5;
      score += (r('context', m.context) - wantC) * 0.5;
      if (wantSpeed !== null) score += Math.max(0, wantSpeed - r('speed', m.speed)) * 2;
      score += r('cost', m.cost) * 1.0;
      return { m, score };
    })
    .sort((a, b) => a.score - b.score);

  if (!candidates.length) return { id: null, why: 'no model meets the needs (reasoning, context, cost cap)' };
  const best = candidates[0].m;
  return { id: best.id, why: `${best.reasoning} reasoning, ${best.context} context, ${best.speed} speed, ${best.cost} cost` };
};

/** Resolve every agent for every tool in the catalog. */
export const resolveAll = (agents, models) => {
  const out = {};
  for (const a of agents) {
    out[a.id] = {};
    for (const tool of Object.keys(models ?? {})) out[a.id][tool] = resolveModel(a.needs, models[tool]);
  }
  return out;
};
