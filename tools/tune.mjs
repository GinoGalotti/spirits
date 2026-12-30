// Self-play tuning of the AI weights: an evolution search over many match-ups at once, on all cores.
// node tools/tune.mjs [minutes] [games per match-up]   prints the best weights as JSON
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { readFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { WEIGHTS } from '../web/js/compile.js';

const MATCHES = (process.env.MATCHES || [
  'lightning none', 'river none', 'shadows none', 'vital none', 'thunderspeaker none', 'a-spread none', 'ocean none', 'bringer none', 'sharp none', 'heart none',
  'serpent none', 'vengeance none', 'volcano none', 'shifting none', 'stone none', 'fractured none', 'lure none', 'many none', 'shroud none', 'downpour none', 'finder none',
  'keeper prussia:4', 'starlight prussia:3', 'grinning sweden:4', 'eyes england:3', 'fathomless france:3', 'devouring russia:3', 'ember scotland:3',
  'breath none', 'dances none', 'hearth none', 'relentless none', 'wandering none', 'wounded none',
  'river,lightning prussia:2', 'shadows,vital none', 'lightning,ocean england:1', 'thunderspeaker,vital sweden:2',
].join('|')).split('|').map(m => m.split(' '));

if (!isMainThread) {
  const { data, engine, config } = await import('./sim.mjs');
  const { runBatch } = await import('../web/js/engine.js');
  parentPort.on('message', ({ id, w, k, seed }) => {
    const [who, vs] = MATCHES[k];
    let score = 0;
    const { rows } = runBatch(engine, config(who, vs, { cfg: { weights: w } }), data, { games: workerData.games, seed });
    for (const r of rows) score += r.win ? 1 : Math.min(r.turns, 12) * 0.015;
    parentPort.postMessage({ id, k, score: score / rows.length });
  });
} else {
  const minutes = +(process.argv[2] || 5), games = +(process.argv[3] || 16);
  const pool = Array.from({ length: +process.env.CORES || availableParallelism() }, () => new Worker(new URL(import.meta.url), { workerData: { games } }));
  const waiting = new Map();
  const queue = [];
  let next = 0;
  const feed = w => { const j = queue.shift(); w.busy = !!j; if (j) w.postMessage(j); };
  pool.forEach(w => w.on('message', r => { waiting.get(r.id)(r); waiting.delete(r.id); feed(w); }));
  const score = async (w, seed, detail) => {
    const all = await Promise.all(MATCHES.map((_, k) => new Promise(done => { const id = next++; waiting.set(id, done); queue.push({ id, w, k, seed }); const idle = pool.find(x => !x.busy); if (idle) feed(idle); })));
    if (detail) console.log(all.map(r => `${MATCHES[r.k].join(' ')} ${r.score.toFixed(2)}`).join(', '));
    return all.reduce((s, r) => s + r.score, 0) / all.length;
  };
  const tuned = JSON.parse(readFileSync(new URL('../web/data/weights.json', import.meta.url)));
  const names = Object.keys(WEIGHTS);
  const fixed = new Set(['think', 'foresee']); // how hard to look, not what to like
  const from = process.env.START ? JSON.parse(process.env.START) : {};
  const mean = Object.fromEntries(names.map(n => [n, from[n] ?? tuned[n] ?? WEIGHTS[n][1]]));
  const whole = () => Object.fromEntries(names.map(n => [n, Math.round(mean[n])]));
  let sigma = +(process.env.SIGMA || 0.3);
  const gauss = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random());
  const end = Date.now() + minutes * 60000;
  console.log('start', (await score(whole(), 900001, minutes === 0)).toFixed(4));
  for (let gen = 1; Date.now() < end; gen++) {
    const pop = Array.from({ length: 10 }, () => Object.fromEntries(names.map(n => [n, fixed.has(n) ? mean[n] : Math.max(0, Math.round(mean[n] * Math.exp(sigma * gauss())))])));
    const s = await Promise.all(pop.map(w => score(w, 1000 + gen * 977)));
    const order = pop.map((w, i) => [s[i], w]).sort((a, b) => b[0] - a[0]).slice(0, 4);
    for (const n of names) if (!fixed.has(n)) mean[n] = Math.exp(order.reduce((t, [, w], i) => t + [0.45, 0.28, 0.17, 0.1][i] * Math.log(Math.max(1, w[n])), 0));
    sigma = Math.max(0.1, sigma * 0.97);
    if (gen % 5 === 0) console.log(gen, 'held-out', (await score(whole(), 900001)).toFixed(4), 'best', order[0][0].toFixed(3));
  }
  console.log(JSON.stringify(whole()));
  process.exit(0);
}
