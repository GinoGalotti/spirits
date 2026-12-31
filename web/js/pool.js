// Spreads batches of games over workers; falls back to the main thread where workers are blocked.
import { loadEngine, runBatch } from './engine.js';
import { compileGame } from './compile.js';
import { BASE, data } from './store.js';

let engine = null;
export const ready = loadEngine(BASE.wasm).then(e => { engine = e; return e; });
/** One logged game. A thinking AI takes seconds, so it plays in a worker where there is one. */
export async function playOne(cfg, seed) {
  await ready;
  if (cfg.brain?.rolls) {
    await open();
    if (workers.length) { const out = await batch(cfg, { games: 1, seed, log: true }); return { ...out, game: compileGame(cfg, data(), { games: 1, log: true }) }; }
  }
  return runBatch(engine, cfg, data(), { games: 1, seed, log: true });
}

const size = Math.max(1, Math.min(8, (navigator.hardwareConcurrency || 2) - 1));
let workers = null;
let queue = [];
const jobs = new Map();
let next = 1;

async function open() {
  if (workers) return;
  workers = [];
  const make = () => new Promise(done => {
    let w;
    try { w = new Worker('worker.js'); } catch { done(null); return; }
    const t = setTimeout(() => { w.terminate(); done(null); }, 20000);
    w.onmessage = e => { if (e.data === 'ready') { clearTimeout(t); w.onmessage = m => finish(w, m.data); done(w); } };
    w.onerror = () => { clearTimeout(t); done(null); };
    w.postMessage({ wasm: BASE.wasm });
  });
  const first = await make();
  if (first) workers = [first, ...(await Promise.all(Array.from({ length: size - 1 }, make))).filter(Boolean)];
}
function finish(w, m) {
  w.busy = false;
  const j = jobs.get(m.id);
  jobs.delete(m.id);
  if (j) { if (m.error) j.fail(new Error(m.error)); else j.done(m.out); }
  pump();
}
function pump() {
  if (!workers.length) {
    const j = queue.shift();
    if (!j) return;
    inline(j).then(j.done, j.fail).then(pump);
    return;
  }
  for (const w of workers) {
    if (w.busy) continue;
    const j = queue.shift();
    if (!j) return;
    w.busy = true;
    jobs.set(j.id, j);
    w.postMessage({ id: j.id, cfg: j.cfg, data: { ...data(), wasm: null }, opt: j.opt });
  }
}
/** Without workers, plays one game at a time so the page stays responsive. */
async function inline({ cfg, opt }) {
  const rows = [], cards = new Map();
  for (let k = 0; k < opt.games; k++) {
    await new Promise(r => { setTimeout(r); });
    const r = slim(runBatch(engine, cfg, data(), { games: 1, seed: opt.seed + k }));
    rows.push(...r.rows);
    merge(cards, r.cards);
  }
  return { rows, cards: [...cards.values()] };
}
function merge(map, list) {
  for (const c of list) {
    const t = map.get(c.id);
    if (!t) map.set(c.id, { ...c }); else for (const k of ['held', 'played', 'used', 'wins', 'seen', 'value']) t[k] += c[k];
  }
}
export const slim = r => ({ rows: r.rows, cards: r.cards.filter(c => c.held || c.used || c.seen) });

export async function batch(cfg, opt) {
  await ready;
  await open();
  return new Promise((done, fail) => { queue.push({ id: next++, cfg, opt, done, fail }); pump(); });
}
export function cancelAll() { queue.forEach(j => j.fail(new Error('stopped'))); queue = []; }

/** Plays `games` games in chunks, calling `tick` with everything so far. */
export async function simulate(cfg, games, seed, tick) {
  const chunk = cfg.brain?.rolls ? 1 : Math.max(5, Math.min(25, Math.ceil(games / 20)));
  const total = { rows: [], cards: new Map() };
  const parts = [];
  for (let at = 0; at < games; at += chunk) {
    parts.push(batch(cfg, { games: Math.min(chunk, games - at), seed: seed + at }).then(r => {
      total.rows.push(...r.rows);
      merge(total.cards, r.cards);
      tick?.(total);
    }));
  }
  await Promise.all(parts);
  total.rows.sort((a, b) => a.seed - b.seed);
  return total;
}
