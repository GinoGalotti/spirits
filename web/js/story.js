// Turns engine log events into sentences.
import { G, L, PLAYERS, PS, P, LANDS, LS } from './compile.js';
import { REASONS, LOSS_REASONS } from './engine.js';

const PIECE = { 1: 'Explorer', 2: 'Town', 4: 'City', 8: 'Dahan', 16: 'Blight', 32: 'Beasts', 64: 'Disease', 128: 'Wilds', 256: 'Badlands', 512: 'Vitality', 1024: 'Presence', 2048: 'Strife' };
const TNAME = { 1: 'Jungle', 2: 'Mountain', 4: 'Sands', 8: 'Wetland', 16: 'Ocean', 32: 'Coastal' };

export function invaderCard(v) {
  if (!v) return '';
  const stage = v >> 10 & 3;
  const t = v & 47;
    const names = Object.entries(TNAME).filter(([b]) => t & +b).map(([, n]) => n);
  return `${names.join(' + ') || 'Salt'}${stage ? ` (${'I'.repeat(stage)})` : ''}`;
}

export function landName(game, l) {
  const x = game.map[l];
  if (!x) return '';
  return x.num ? `${x.name}${x.num}` : `${x.name} ocean`;
}

export function tell(e, game) {
  const at = l => landName(game, l);
  const who = p => game.names[p] ?? 'Spirit';
  const card = c => game.cards[c]?.name ?? '?';
  switch (e.code) {
    case 1: return { kind: 'turn', text: `Turn ${e.a}` };
    case 2: return { kind: 'growth', text: `${who(e.a)} grows: option ${growthNames(e.b).join(' and ') || 'none'}` };
    case 3: return { kind: 'play', text: `${who(e.a)} plays ${card(e.b)}` };
    case 4: return { kind: 'power', land: e.c < 100 ? e.c : undefined, text: `${who(e.a)} uses ${card(e.b)}${e.c >= 100 ? (e.c - 100 === e.a ? '' : ` on ${who(e.c - 100)}`) : ` in ${at(e.c)}`}` };
    case 5: return { kind: 'ravage', land: e.a, text: `Ravage in ${at(e.a)}: ${e.b} damage${e.c > e.b ? ` (${e.c - e.b} defended)` : ''}` };
    case 7: return { kind: 'stop', land: e.a, text: `Disease stops the build in ${at(e.a)}` };
    case 8: return { kind: 'stop', land: e.a, text: `Wilds stop explorers in ${at(e.a)}` };
    case 9: return { kind: 'bad', text: 'Escalation' };
    case 10: return { kind: 'bad', land: e.a, text: `Blight added in ${at(e.a)}` };
    case 11: return { kind: 'good', land: e.a, text: `Blight removed from ${at(e.a)}` };
    case 12: return { kind: 'good', land: e.a, text: `${['Explorer', 'Town', 'City'][e.b]} ${e.c ? 'removed' : 'destroyed'} in ${at(e.a)}` };
    case 13: return { kind: 'bad', land: e.a, text: `${e.b > 1 ? `${e.b} ` : ''}Dahan destroyed in ${at(e.a)}` };
    case 14: return { kind: 'bad', land: e.a, text: `${who(e.b)} loses presence in ${at(e.a)}` };
    case 15: return { kind: 'move', land: e.b, from: e.a, text: `${PIECE[e.c] || 'Piece'} moves ${at(e.a)} → ${at(e.b)}` };
    case 16: return { kind: 'bad', land: e.a, text: `${['Explorer', 'Town', 'City'][e.b]} added in ${at(e.a)}` };
    case 17: return { kind: 'growth', land: e.a, text: `${who(e.b)} adds presence in ${at(e.a)}` };
    case 18: return { kind: 'growth', text: `${who(e.a)} gains ${card(e.b)}` };
    case 19: return { kind: 'fear', text: `Fear card: ${game.fearList[e.a]?.name} (Terror Level ${e.b})` };
    case 20: return { kind: 'invader', text: e.a === 3 ? `Explore ${invaderCard(e.b)}` : `${{ 1: 'Ravage', 2: 'Build', 4: 'Extra build' }[e.a]} ${invaderCard(e.b) || '—'}${e.c ? `, ${invaderCard(e.c)}` : ''}` };
    case 21: return { kind: 'good', land: e.a, text: `${PIECE[e.b] || 'Token'} added in ${at(e.a)}` };
    case 22: return { kind: 'move', land: e.a, text: `${who(e.b)}'s Incarna moves to ${at(e.a)}` };
    case 23: return { kind: 'growth', text: `${who(e.a)} forgets ${card(e.b)}` };
    case 24: return { kind: 'bad', text: `Blight card flips: ${game.blightList[e.a]?.name ?? 'Blighted Island'}` };
    case 90: return { kind: 'end', text: e.a === 1 ? `Victory. ${REASONS[e.b] || ''}` : `Defeat. ${LOSS_REASONS[e.b] || ''}` };
    default: return null;
  }
}
function growthNames(bits) { const out = []; for (let k = 0; k < 20; k++) if (bits >> k & 1) out.push(k + 1); return out; }

/** Reads a board snapshot into plain objects. */
export function readState(st, game) {
  const lands = game.map.map((l, k) => {
    const a = LANDS + k * LS;
    const sum = (f, n) => { let t = 0; for (let i = 0; i < n; i++) t += st[a + f + i]; return t; };
    return {
      ...l, e: st[a], t: sum(L.T, 4), c: sum(L.C, 5), dahan: sum(L.D, 6), blight: st[a + L.BLIGHT], beasts: st[a + L.BEASTS], disease: st[a + L.DISEASE], wilds: st[a + L.WILDS], badlands: st[a + L.BADLANDS], vitality: st[a + L.VITALITY],
      strife: st[a + L.SE] + st[a + L.ST] + st[a + L.SC], presence: [0, 1, 2, 3].map(p => st[a + L.P + p]), defend: st[a + L.DEFEND], quake: st[a + L.QUAKE],
    };
  });
  const players = Array.from({ length: game.players }, (_, p) => {
    const q = PLAYERS + p * PS;
    return { energy: st[q], energyShown: st[q + P.REVE], playsShown: st[q + P.REVP], lost: st[q + P.LOST], elements: Array.from(st.slice(q + P.EL, q + P.EL + 8)), incarna: st[q + P.INCARNA], markers: st[q + P.RES] };
  });
  return { turn: st[G.TURN], fear: st[G.FEAR], terror: st[G.TERROR], fearCards: st[G.FDRAWN], pool: st[G.POOL], blighted: st[G.BLIGHTED], ravage: [0, 1, 2].map(k => st[G.RAV + k]).filter(Boolean), build: [0, 1, 2].map(k => st[G.BLD + k]).filter(Boolean), extra: st[G.XTRA], totalFear: st[G.FEARALL], lands, players };
}
