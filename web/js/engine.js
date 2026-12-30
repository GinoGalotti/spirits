// Runs the compiled Blood engine. The same file serves the browser, its workers and the Node tools.
import { compileGame } from './compile.js';

export async function loadEngine(bytes) {
  const { instance } = await WebAssembly.instantiate(bytes, {});
  const e = instance.exports;
  e.__wasm_call_ctors?.();
  return e;
}

export const REASONS = {
  1: 'Island cleared at Terror Level I', 2: 'Only explorers left at Terror Level II', 3: 'No cities left at Terror Level III', 4: 'Fear deck emptied',
};
export const LOSS_REASONS = {
  1: 'Too much blight', 2: 'A spirit lost all its presence', 3: 'Invader deck ran out', 5: 'Turn limit', 11: 'Capital grew too large', 12: 'Too many towns', 13: 'Too many coastal cities', 14: 'Irreparable damage', 15: 'Hunters wiped out the beasts', 16: 'Land stripped bare',
};

/** Plays `games` games from `seed`; returns one row per game, per-card totals and, if asked, the replay. */
export function runBatch(engine, cfg, data, { games = 100, seed = 1, log = false } = {}) {
  const c = compileGame(cfg, data, { games, log });
  const p = engine.blood_alloc(c.words * 4, 16) >>> 0;
  if (!p) throw new Error('not enough memory for this game');
  const m = new Int32Array(engine.memory.buffer, p, c.words);
  m.fill(0);
  m.set(c.head, 0);
  for (const [at, words] of c.blocks) m.set(words, at);
  engine.si_run(p, c.words, seed, games);
  const mem = new Int32Array(engine.memory.buffer, p, c.words);
  const rows = [];
  for (let k = 0; k < games; k++) {
    const r = mem.subarray(c.head[24] + k * 12, c.head[24] + k * 12 + 12);
    rows.push({ win: r[0], reason: r[1], turns: r[2], terror: r[3], fear: r[4], blight: r[5], explorers: r[6] % 1000, towns: Math.floor(r[6] / 1000) % 1000, cities: Math.floor(r[6] / 1e6), dahan: r[7], fearCards: r[8], blighted: r[9], pool: r[10], seed: r[11] });
  }
  const cards = c.cards.map((card, k) => {
    const r = mem.subarray(c.head[25] + k * 6, c.head[25] + k * 6 + 6);
    return { id: card.id, name: card.name, innate: !!card.innate, held: r[0], played: r[1], used: r[2], wins: r[3], seen: r[4], value: r[5] };
  });
  const replay = log ? mem.slice(c.head[26], c.head[26] + mem[28]) : null;
  engine.blood_free?.(p, c.words * 4, 16);
  return { rows, cards, replay, game: c };
}

/** Splits the replay log into events and board snapshots. */
export function readReplay(replay, size) {
  const steps = [];
  let i = 0;
  let events = [];
  while (i < replay.length) {
    const [code, a, b, c] = replay.subarray(i, i + 4);
    i += 4;
    if (code === 99) { steps.push({ tag: a, events, state: replay.slice(i, i + size) }); events = []; i += b || size; } else if (code === 0) break;
    else events.push({ code, a, b, c });
  }
  return steps;
}

export function wilson(w, n) {
  if (!n) return [0, 0, 1];
  const z = 1.96, p = w / n, d = 1 + z * z / n;
  const mid = (p + z * z / (2 * n)) / d, r = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / d;
  return [p, Math.max(0, mid - r), Math.min(1, mid + r)];
}
