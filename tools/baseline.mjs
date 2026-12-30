// Stores each spirit's solo win rate with no adversary, which Draft and the Guide use to correct for how well the AI plays it.
// node tools/survey.mjs 200 | node tools/baseline.mjs
import { readFileSync, writeFileSync } from 'node:fs';
const at = f => new URL(`../web/data/${f}`, import.meta.url);
const spirits = JSON.parse(readFileSync(at('spirits.json')));
const weights = JSON.parse(readFileSync(at('weights.json')));
const text = readFileSync(0, 'utf8');
weights.solo = Object.fromEntries(spirits.map(s => { const row = text.split('\n').find(l => l.startsWith(s.name.padEnd(44))); if (!row) throw new Error(`no row for ${s.name}`); return [s.id, +row.match(/(\d+)%/)[1] / 100]; }));
writeFileSync(at('weights.json'), `${JSON.stringify(weights)}\n`);
