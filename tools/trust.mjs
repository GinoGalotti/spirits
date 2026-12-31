// How many opening turns of each script the quick AI should follow. Picks a number on one set of seeds, checks it on another,
// and stores it as `trust` in web/data/scripts.json, with the tested gain in points and `style` if its taste in tracks and cards helped for the whole game. node tools/trust.mjs [games] > /tmp/x, PART=k/n for one share.
// Join shares with: cat parts | node tools/trust.mjs save
import { readFileSync, writeFileSync } from 'node:fs';
import { data, engine, config } from './sim.mjs';
import { runBatch } from '../web/js/engine.js';

const file = new URL('../web/data/scripts.json', import.meta.url);
if (process.argv[2] === 'save') {
  const found = new Map(readFileSync(0, 'utf8').trim().split('\n').map(l => JSON.parse(l)).map(r => [r.id, r]));
  for (const x of data.scripts) { const r = found.get(x.id); if (!r) continue; delete x.trust; delete x.gain; delete x.style; if (r.trust) Object.assign(x, { trust: r.trust, gain: r.gain, ...(r.style && { style: true }) }); }
  writeFileSync(file, `${JSON.stringify(data.scripts, null, 1)}\n`);
  console.log(data.scripts.filter(x => x.trust).map(x => `${x.id}: ${x.trust} turns, +${x.gain}`).join('\n'));
} else {
  const games = +(process.argv[2] || 200);
  const [part, parts] = (process.env.PART || '0/1').split('/').map(Number);
  // An opponent that leaves the AI alone near even odds, so a change can show.
  const foes = ['none', 'prussia:1', 'sweden:1', 'scotland:2', 'prussia:3', 'sweden:3', 'england:3'];
  data.scripts.forEach((x, i) => {
    if (i % parts !== part) return;
    const who = x.spirit + (x.aspect ? `+${x.aspect}` : '');
    const win = (vs, script, n, seed) => runBatch(engine, { ...config(who, vs), scripts: [script] }, data, { games: n, seed }).rows.filter(r => r.win).length / n;
    const vs = foes.map(f => [f, Math.abs(win(f, null, 60, 90001) - 0.5)]).sort((a, b) => a[1] - b[1])[0][0];
    const cut = (n, style) => ({ ...x, ...(!style && { lean: 'mixed', draft: 'mixed' }), turns: x.turns.slice(0, n) });
    const free = win(vs, null, games, 1);
    const [trust, style, first] = x.turns.flatMap((_, k) => [false, true].map(st => [k + 1, st, win(vs, cut(k + 1, st), games, 1) - free])).sort((a, b) => b[2] - a[2])[0];
    const gain = first > 0.02 ? Math.round((win(vs, cut(trust, style), games * 2, 50001) - win(vs, null, games * 2, 50001)) * 100) : 0;
    console.log(JSON.stringify({ id: x.id, vs, free, trust: gain >= 4 ? trust : 0, gain, ...(style && { style }) }));
  });
}
