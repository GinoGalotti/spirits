// Self-play tuning of the AI weights: moves one weight at a time over many match-ups at once, on all cores.
// node tools/tune.mjs [minutes] [games per match-up]   prints the best weights as JSON
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { readFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { WEIGHTS } from '../web/js/compile.js';

const MATCHES = (process.env.MATCHES || [
  'lightnings-swift-strike prussia:2', 'river-surges-in-sunlight sweden:2', 'shadows-flicker-like-flame scotland:2', 'vital-strength-of-the-earth england:1',
  'thunderspeaker prussia:0', 'a-spread-of-rampant-green sweden:2', 'oceans-hungry-grasp scotland:2', 'bringer-of-dreams-and-nightmares england:1',
  'sharp-fangs-behind-the-leaves prussia:0', 'keeper-of-the-forbidden-wilds sweden:2', 'heart-of-the-wildfire france:1', 'serpent-slumbering-beneath-the-island england:1',
  'vengeance-as-a-burning-plague prussia:0', 'volcano-looming-high sweden:0', 'shifting-memory-of-ages none', 'stones-unyielding-defiance england:1',
  'fractured-days-split-the-sky none', 'starlight-seeks-its-form sweden:2', 'grinning-trickster-stirs-up-trouble france:1', 'lure-of-the-deep-wilderness england:0',
  'many-minds-move-as-one none', 'shroud-of-silent-mist none', 'downpour-drenches-the-world france:1', 'finder-of-paths-unseen none',
  'devouring-teeth-lurk-underfoot prussia:2', 'eyes-watch-from-the-trees sweden:2', 'fathomless-mud-of-the-swamp scotland:2', 'rising-heat-of-stone-and-sand england:1',
  'sun-bright-whirlwind prussia:2', 'breath-of-darkness-down-your-spine sweden:2', 'dances-up-earthquakes france:1', 'ember-eyed-behemoth england:1',
  'hearth-vigil none', 'relentless-gaze-of-the-sun sweden:0', 'towering-roots-of-the-jungle france:1', 'wandering-voice-keens-delirium england:1',
  'wounded-waters-bleeding prussia:2', 'river,lightning prussia:3', 'shadows,vital sweden:2', 'thunderspeaker,ocean england:1',
].join('|')).split('|').map(m => m.split(' '));

if (!isMainThread) {
  const { data, engine, config } = await import('./sim.mjs');
  const { runBatch } = await import('../web/js/engine.js');
  parentPort.on('message', ({ id, w, k, seed }) => {
    const [who, vs] = MATCHES[k];
    let score = 0;
    const { rows } = runBatch(engine, config(who, vs, { free: true, cfg: { weights: w } }), data, { games: workerData.games, seed });
    for (const r of rows) score += r.win ? 1 : Math.min(r.turns, 12) * 0.015;
    parentPort.postMessage({ id, k, score: score / rows.length });
  });
} else {
  const minutes = +(process.argv[2] || 5), games = +(process.argv[3] || 36);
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
  // One weight at a time, up and down, keeping a change only when it wins on two separate sets of seeds.
  const end = Date.now() + minutes * 60000;
  let best = await score(whole(), 1), check = await score(whole(), 500001, minutes === 0);
  console.log('start', best.toFixed(4), check.toFixed(4));
  const step = +(process.env.STEP || 1.6);
  for (let k = +(process.env.FROM || 0); Date.now() < end; k++) {
    const n = names[k % names.length];
    if (fixed.has(n)) continue;
    const old = mean[n];
    for (const to of [Math.round(old * step), Math.round(old / step)]) {
      if (to === old) continue;
      mean[n] = to;
      const s = await score(whole(), 1);
      if (s > best + 0.004) {
        const c = await score(whole(), 500001);
        console.log(n, old, '->', to, s.toFixed(4), c.toFixed(4), c > check ? 'kept' : 'no');
        if (c > check) { best = s; check = c; break; }
      }
      mean[n] = old;
    }
  }
  console.log('end', best.toFixed(4), check.toFixed(4));
  console.log(JSON.stringify(whole()));
  process.exit(0);
}
