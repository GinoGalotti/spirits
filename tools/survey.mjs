// Win rate of every spirit solo and of every adversary, as a quick balance check. node tools/survey.mjs [games] [adversary:level|spirits] [spirits|aspects|adversaries]
// PART=0/4 runs one quarter of the list, so parts can run side by side.
import { data, engine, config } from './sim.mjs';
import { runBatch, wilson } from '../web/js/engine.js';
const [games = 200, vs = 'none', what = 'spirits'] = process.argv.slice(2);
const avg = (rows, k) => (rows.reduce((s, r) => s + r[k], 0) / rows.length).toFixed(1).padStart(6);
const [part, parts] = (process.env.PART || '0/1').split('/').map(Number);
let seen = 0;
const line = (name, who, v) => {
  if (seen++ % parts !== part) return;
  const t = Date.now();
  try {
    const { rows } = runBatch(engine, config(who, v), data, { games: +games });
    const [p] = wilson(rows.filter(r => r.win).length, rows.length);
    const why = {};
    rows.filter(r => !r.win).forEach(r => { why[r.reason] = (why[r.reason] || 0) + 1; });
    console.log(name.padEnd(44), `${(p * 100).toFixed(0)}%`.padStart(5), 'turns', avg(rows, 'turns'), 'fear', avg(rows, 'fear'), 'blight', avg(rows, 'blight'), JSON.stringify(why), `${Date.now() - t}ms`);
  } catch (e) { console.log(name.padEnd(44), 'FAILED', e.message.split('\n')[0]); }
};
if (what === 'adversaries') for (const a of data.adversaries) for (let l = 0; l <= a.levels.length; l += 2) line(`${a.name} ${l}`, vs === 'none' ? 'river,lightning' : vs, `${a.id}:${l}`);
else if (what === 'aspects') for (const a of data.aspects) line(`${a.spirit} + ${a.name}`, `${a.spirit}+${a.id}`, vs);
else for (const s of data.spirits) line(s.name, s.id, vs);
