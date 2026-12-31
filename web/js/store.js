// Saved state: the table on screen, everything the player has designed, and past results.
import BASE from './base.js';
import { applyAspect, scriptFor } from './compile.js';

const KEY = 'island-lab-1';
const KINDS = ['adversaries', 'scenarios', 'spirits', 'aspects', 'cards', 'scripts'];
const blank = () => ({
  table: { seats: [{ spirit: 'lightnings-swift-strike', aspect: '', board: 'A' }, { spirit: 'vital-strength-of-the-earth', aspect: '', board: 'B' }], adversary: 'prussia', level: 2, scenario: '' },
  custom: Object.fromEntries(KINDS.map(k => [k, []])), games: 200, runs: [], seed: 1, seen: {},
});
function read() {
  try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; }
}
const saved = globalThis.window?.claude?.hot?.data?.state || read();
export const state = { ...blank(), ...(saved || {}) };
for (const k of KINDS) state.custom[k] ||= [];

let timer = 0;
export function save() {
  clearTimeout(timer);
  timer = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* private window: the session still works */ } }, 200);
}
globalThis.window?.claude?.hot?.snapshot?.(() => ({ state }));

/** Base data plus the player's own designs. */
export function data() {
  const out = { ...BASE };
  for (const k of KINDS) out[k] = [...(BASE[k] || []), ...state.custom[k]];
  return out;
}
export const find = (kind, id) => data()[kind].find(x => x.id === id);

export function spiritOf(seat) {
  const s = find('spirits', seat.spirit) || BASE.spirits[0];
  return applyAspect(s, seat.aspect && find('aspects', seat.aspect));
}

/** How hard the AI thinks: quick takes the best-looking move, careful plays each option forward many times. */
export const BRAINS = { quick: {}, careful: { rolls: 8, ahead: 8 } };
export const scriptOf = seat => scriptFor(data().scripts, seat.spirit, seat.aspect, seat.script);

/** The engine configuration for a table; `change` can override parts of it. */
export function config(table = state.table, change = {}) {
  const sc = table.scenario ? find('scenarios', table.scenario) : null;
  return {
    spirits: table.seats.map(spiritOf), scripts: table.seats.map(scriptOf), brain: BRAINS[table.ai], boards: table.seats.map(s => s.board), adversary: find('adversaries', table.adversary), level: table.level,
    rules: sc?.rules, setup: sc?.setup, hooks: sc?.hooks, deck: sc?.deck, ...change,
  };
}
export function describeTable(t = state.table) {
  const adv = find('adversaries', t.adversary);
  const foe = !adv || adv.id === 'none' ? 'no adversary' : `${adv.name} ${t.level}`;
  const sc = t.scenario ? `, ${find('scenarios', t.scenario)?.name ?? ''}` : '';
  const how = s => (s.script && s.script !== 'none' ? ` (${scriptOf(s)?.name ?? 'no script'})` : s.script ? ' (no script)' : '');
  return `${t.seats.map(s => spiritOf(s).name + how(s)).join(' + ')} vs ${foe}${sc}${t.ai === 'careful' ? ', careful AI' : ''}`;
}
export const slug = s => s.toLowerCase().replace(/'/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'untitled';
export { BASE, KINDS };
