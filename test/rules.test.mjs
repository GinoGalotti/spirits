// Independent audit: replays games and re-derives what the invaders should have done from the board before each step.
import test from 'node:test';
import assert from 'node:assert/strict';
import { data, engine, config } from '../tools/sim.mjs';
import { runBatch, readReplay } from '../web/js/engine.js';
import { readState } from '../web/js/story.js';
import { buildMap, compileGame, applyAspect, resolveAdversary } from '../web/js/compile.js';

const BIT = { J: 1, M: 2, S: 4, W: 8 };
const replay = (who, vs, seed, cfg) => {
  const r = runBatch(engine, config(who, vs, { cfg }), data, { games: 1, seed, log: true });
  return { ...r, steps: readReplay(r.replay, r.game.size).map(s => ({ ...s, view: readState(s.state, r.game) })) };
};
const inv = l => l.e + l.t + l.c;
// A spirit with nothing to do leaves the invaders alone, so every change on the board is theirs.
const idle = { id: 'idle', name: 'Idle', traits: {}, setup: ['1@#5', '1@#7', '1@#8'], growth: [{ pick: 1, options: ['energy 0'] }], energy: ['0'], plays: ['0'], innates: [], cards: [], notes: [] };
const hits = (cards, l) => cards.some(c => c & 32 ? l.coastal : c & BIT[l.terrain]);

test('explore, build and ravage follow the rulebook when nobody interferes', () => {
  let explores = 0, builds = 0, ravages = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const { steps } = replay('river', 'none', seed, { spirits: [idle], scripts: [null], boards: ['ABCDEFGH'[seed % 8]], rules: { 'blight-card': 0 } });
    for (let i = 1; i < steps.length; i++) {
      const s = steps[i], was = steps[i - 1].view, now = s.view;
      const did = k => s.events.some(e => e.code === 20 && e.a === k) && !s.events.some(e => e.code === 90);
      if (s.tag === 2 && did(1)) {
        for (const l of was.lands.filter(x => x.num && hits(was.ravage, x) && inv(x))) {
          const dmg = l.e + 2 * l.t + 3 * l.c, after = now.lands[l.id];
          const lost = Math.min(l.dahan, Math.floor(dmg / 2));
          assert.equal(after.dahan, l.dahan - lost, `dahan in ${l.name}${l.num}, seed ${seed}`);
          assert.ok(dmg >= 2 ? after.blight > l.blight : after.blight >= l.blight, `blight in ${l.name}${l.num}, seed ${seed}`);
          const back = 2 * (l.dahan - lost);
          const hp = x => x.e + 2 * x.t + 3 * x.c;
          assert.ok(hp(l) - hp(after) <= back, 'dahan hit back no harder than 2 each');
          if (back === 0) assert.equal(inv(after), inv(l));
          ravages++;
        }
      }
      if (s.tag === 8 && did(2)) {
        for (const l of was.lands.filter(x => x.num)) {
          const a = now.lands[l.id];
          const should = hits(was.build, l) && inv(l) > 0;
          if (should && l.disease) { assert.equal(a.disease, l.disease - 1); assert.equal(inv(a), inv(l)); } else {
            assert.equal(a.t - l.t, should && l.t <= l.c ? 1 : 0, `town in ${l.name}${l.num}, seed ${seed}`);
            assert.equal(a.c - l.c, should && l.t > l.c ? 1 : 0, `city in ${l.name}${l.num}, seed ${seed}`);
          }
          if (should) builds++;
        }
      }
      if (s.tag === 3 && did(3)) {
        const card = now.build[0];
        for (const l of was.lands.filter(x => x.num)) {
          const near = [l, ...l.adj.map(x => was.lands[x])];
          const source = l.coastal || near.some(x => x.t + x.c > 0);
          assert.equal(now.lands[l.id].e - l.e, hits([card], l) && source && !l.wilds ? 1 : 0, `explorer in ${l.name}${l.num}, seed ${seed}`);
          explores++;
        }
      }
    }
  }
  assert.ok(explores > 500 && builds > 100 && ravages > 60, `${explores} ${builds} ${ravages}`);
});

test('nothing on the board ever goes negative, for every spirit', () => {
  for (const s of data.spirits) {
    for (const st of replay(s.id, 'prussia:2', 11).steps) for (const l of st.view.lands) for (const k of ['e', 't', 'c', 'dahan', 'blight', 'beasts', 'disease', 'wilds', 'badlands', 'vitality', 'strife', 'defend']) assert.ok(l[k] >= 0, `${s.name}: ${k} in ${l.name}${l.num}`);
  }
});

test('the same seed plays the same game', () => {
  const a = runBatch(engine, config('river,shadows', 'england:3'), data, { games: 5, seed: 77 }).rows;
  const b = runBatch(engine, config('river,shadows', 'england:3'), data, { games: 5, seed: 77 }).rows;
  assert.deepEqual(a, b);
});

test('every card, spirit, aspect, fear card, blight card, adversary and scenario compiles', () => {
  const none = data.adversaries[0];
  for (const s of data.spirits) compileGame({ spirits: [s], boards: ['A'], adversary: none }, data);
  for (const a of data.aspects) { const s = data.spirits.find(x => x.id === a.spirit); assert.ok(s, a.spirit); compileGame({ spirits: [applyAspect(s, a)], boards: ['A'], adversary: none }, data); }
  for (const v of data.adversaries) for (let l = 0; l <= v.levels.length; l++) compileGame({ spirits: data.spirits.slice(0, 4), boards: ['A', 'B', 'C', 'D'], adversary: v, level: l }, data);
  for (const s of data.scenarios) compileGame({ ...s, spirits: data.spirits.slice(0, 1), boards: ['A'], adversary: none }, data);
});

test('maps are symmetric and joined', () => {
  for (const names of ['A', 'AB', 'ABC', 'ABCD', 'EFGH']) {
    const map = buildMap([...names], data.boards);
    for (const l of map) for (const x of l.adj) assert.ok(map[x].adj.includes(l.id), `${l.id}-${x}`);
    const seen = new Set([1]), q = [1];
    while (q.length) for (const x of map[q.pop()].adj) if (!seen.has(x)) { seen.add(x); q.push(x); }
    assert.equal(seen.size, map.length);
  }
});

test('adversary levels stack', () => {
  const p = data.adversaries.find(a => a.id === 'prussia');
  assert.equal(resolveAdversary(p, 6).deck, '3-222-3333');
  assert.deepEqual(resolveAdversary(p, 6).setup, ['t@#3']);
  assert.equal(resolveAdversary(p, 1).deck, '111-2222-33333');
});

test('Finder joins one pair of its lands per power, and pays for every kill', () => {
  let far = 0, paid = 0;
  for (let seed = 1; seed <= 120; seed++) {
    const { steps } = replay('finder', 'none', seed, { scripts: [null] });
    for (let i = 1; i < steps.length; i++) {
      const s = steps[i], was = steps[i - 1].view, now = s.view;
      if (s.tag !== 7 || s.events.filter(e => e.code === 4).length !== 1) continue;
      const pairs = new Set();
      for (const e of s.events.filter(x => x.code === 15 && x.c !== 1024)) {
        if (was.lands[e.a].adj.includes(e.b)) continue;
        far++;
        pairs.add([e.a, e.b].sort().join());
        assert.ok(was.lands[e.a].presence[0] > 0 && was.lands[e.b].presence[0] > 0, `open way without presence, seed ${seed}`);
      }
      assert.ok(pairs.size <= 1, `more than one open way, seed ${seed}`);
      const killed = s.events.some(e => (e.code === 12 && !e.c) || e.code === 13);
      const lost = s.events.filter(e => e.code === 14).length;
      if (!killed || steps[i + 1]?.tag === 6) continue;
      paid++;
      const energy = was.players[0].energy;
      assert.equal(lost, energy > 0 ? 1 : 2, `presence for a kill, seed ${seed}`);
    }
  }
  assert.ok(far > 20 && paid > 5, `${far} far moves, ${paid} payments`);
});
