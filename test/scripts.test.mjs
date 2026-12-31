import test from 'node:test';
import assert from 'node:assert/strict';
import { data, engine, config } from '../tools/sim.mjs';
import { runBatch, readReplay } from '../web/js/engine.js';
import { readLine, scriptFor } from '../web/js/compile.js';

const river = data.spirits.find(s => s.id === 'river-surges-in-sunlight');
const lure = data.spirits.find(s => s.id === 'lure-of-the-deep-wilderness');

test('script lines read growth, tracks and card gains', () => {
  assert.deepEqual(readLine(river, 'G2BB'), { picks: [1], tracks: 'BB', gain: '' });
  assert.deepEqual(readLine(river, 'G3t m'), { picks: [2], tracks: 'T', gain: 'm' });
  assert.deepEqual(readLine(lure, 'G2|1B M'), { picks: [1, 2], tracks: 'B', gain: 'M' });
  for (const bad of ['', 'G4', 'G12', 'G2|1', 'GBB']) assert.throws(() => readLine(river, bad));
});

test('every spirit has a script, and its first turn can be played as written', () => {
  for (const s of data.spirits) assert.ok(data.scripts.some(x => x.spirit === s.id), s.id);
  assert.equal(new Set(data.scripts.map(x => x.id)).size, data.scripts.length);
  for (const x of data.scripts) {
    const cfg = { ...config(x.spirit + (x.aspect ? `+${x.aspect}` : ''), 'none', { cfg: { brain: { follow: 2, wish: 600 } } }), scripts: [x] };
    for (const t of x.turns) readLine(cfg.spirits[0], t.growth);
    const r = runBatch(engine, cfg, data, { games: 1, seed: 3, log: true });
    const events = readReplay(r.replay, r.game.size).flatMap(s => s.events);
    const first = events.findIndex(e => e.code === 2);
    const next = events.findIndex((e, i) => i > first && e.code === 2);
    const turn = events.slice(first, next < 0 ? undefined : next);
    assert.equal(turn[0].b, readLine(cfg.spirits[0], x.turns[0].growth).picks.reduce((a, k) => a | (1 << k), 0), `${x.id} growth`);
    const played = turn.filter(e => e.code === 3).map(e => r.game.cards[e.b].name);
    if (x.turns[0].play[0] === 'none') { assert.deepEqual(played, [], `${x.id} plays nothing on turn 1`); continue; }
    for (const c of x.turns[0].play) assert.ok(played.includes(c), `${x.id}: ${c} on turn 1, played ${played}`);
  }
});

test('the default script stops after the turns that were tested to help', () => {
  for (const x of data.scripts.filter(x => x.trust)) {
    const got = scriptFor(data.scripts, x.spirit, x.aspect || '');
    assert.equal(got.turns.length, got.trust);
    assert.equal(scriptFor(data.scripts, x.spirit, x.aspect || '', x.id).turns.length, x.turns.length);
  }
  assert.equal(scriptFor(data.scripts, river.id, '', 'none'), null);
});
