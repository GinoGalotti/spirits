import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parse, compileFx, describe, explain, innateTree } from '../web/js/fx.js';

test('reads amounts, scaling and targets', () => {
  assert.deepEqual(compileFx('damage 1 per 2 dahan max 4 to t/c'), [[2, 1, 1, 2, 4, 6, 0, 0]]);
  assert.deepEqual(compileFx('push! 2 e/t'), [[6, 2, 0, 1, 0, 3, 1, 0]]);
});
test('if/else jumps over the branch not taken', () => {
  const r = compileFx('if dahan>=2 { fear 1 } else { fear 2; defend 1 }');
  assert.deepEqual(r.map(x => [x[0], x[7]]), [[60, 2], [1, 0], [64, 2], [1, 0], [8, 0]]);
});
test('an "instead" threshold checks the higher level first', () => {
  const t = innateTree([{ need: '1 sun', fx: 'defend 1' }, { need: '2 sun', fx: 'defend 4', instead: true }]);
  assert.equal(t.length, 1);
  assert.equal(t[0].cond.need[0], 2);
  assert.equal(t[0].no[0].cond.need[0], 1);
});
test('mistakes are explained, not thrown', () => {
  assert.match(explain('smash 2').error, /unknown effect "smash"/);
  assert.match(explain('if dahan { fear 1').error, /missing }/);
  assert.match(explain('damage 2 to dahan').error, /only hit Invaders/);
});
test('every shipped effect has readable text', () => {
  for (const c of JSON.parse(readFileSync(new URL('../web/data/cards.json', import.meta.url)))) assert.ok(describe(parse(c.fx)).length > 3, `${c.name}: ${c.fx}`);
});
