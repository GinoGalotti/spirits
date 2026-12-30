// The effect language: parser, compiler to engine instructions, and plain-English rendering.
// One grammar serves printed cards, homebrew cards, growth, fear, blight and adversary hooks.

export const ELEMENTS = ['sun', 'moon', 'fire', 'air', 'water', 'earth', 'plant', 'animal'];
export const PIECES = {
  e: 1, t: 2, c: 4, dahan: 8, blight: 16, beasts: 32, disease: 64, wilds: 128,
  badlands: 256, vitality: 512, presence: 1024, strife: 2048, inv: 7,
};
const PIECE_WORDS = {
  e: 'Explorer', t: 'Town', c: 'City', dahan: 'Dahan', blight: 'Blight', beasts: 'Beasts',
  disease: 'Disease', wilds: 'Wilds', badlands: 'Badlands', vitality: 'Vitality',
  presence: 'Presence', strife: 'Strife', inv: 'Invader', quake: 'Quake',
};
const ALIAS = { explorer: 'e', explorers: 'e', town: 't', towns: 't', city: 'c', cities: 'c', invader: 'inv', invaders: 'inv', beast: 'beasts' };
export const TERRAIN = { jungle: 1, mountain: 2, sands: 4, wetland: 8, ocean: 16, coast: 32, coastal: 32, inland: 64 };
const PER = {
  dahan: 1, blight: 2, beasts: 3, disease: 4, wilds: 5, badlands: 6, strife: 7, presence: 8,
  'all-presence': 9, buildings: 10, inv: 11, explorer: 12, terror: 13, 'near-sacred': 14, kills: 15,
  tokens: 16, 'near-presence': 17, 'near-blight': 18, lost: 19, cards: 20, players: 21, town: 22,
  city: 23, types: 24, resource: 25, pushed: 26, 'near-wilds': 27, 'around-blight': 28, quake: 29, 'near-beasts': 30, track: 31,
};
ELEMENTS.forEach((e, i) => { PER[e] = 100 + i; });
const PER_WORDS = {
  buildings: 'Town/City', inv: 'Invader', explorer: 'Explorer', terror: 'Terror Level', 'near-sacred': 'Sacred Site of yours in or next to the land',
  kills: 'Invader destroyed', tokens: 'spirit token', 'near-presence': 'adjacent land with your Presence', 'near-blight': 'Blight in or next to the land',
  lost: 'destroyed Presence', cards: 'card they played', players: 'player', types: 'kind of Invader present', resource: 'marker', pushed: 'Invader pushed',
  'near-wilds': 'Wilds in or next to the land', 'around-blight': 'Blight in adjacent lands', 'near-beasts': 'Beasts in or next to the land', 'all-presence': 'Presence',
  track: 'point of the highest number showing on your Energy track', town: 'Town', city: 'City', presence: 'Presence of yours there',
};

export class FxError extends Error {}

function tokenize(src) {
  return src.replace(/([{}|;])/g, ' $1 ').trim().split(/\s+/).filter(Boolean);
}

/** Parses an effect string to a tree of statements. */
export function parse(src) {
  const tk = tokenize(src || '');
  let i = 0;
  const block = () => {
    if (tk[i] !== '{') throw new FxError(`expected { but found "${tk[i] ?? 'the end'}"`);
    i++;
    const list = statements('}');
    i++;
    return list;
  };
  const statements = (...ends) => {
    const out = [];
    while (i < tk.length && !ends.includes(tk[i])) {
      if (tk[i] === ';') { i++; continue; }
      out.push(statement());
    }
    if (i >= tk.length && ends.length) throw new FxError(`missing ${ends[0]}`);
    return out;
  };
  const statement = () => {
    const head = tk[i++].toLowerCase();
    if (head === 'if') {
      const cond = [];
      while (tk[i] !== '{') { if (i >= tk.length) throw new FxError('missing { after if'); cond.push(tk[i++]); }
      const yes = block();
      let no = null;
      if (tk[i] === 'else') { i++; no = block(); }
      return { op: 'if', cond: parseCond(cond), yes, no };
    }
    if (head === 'choose' || head === 'random') {
      if (tk[i++] !== '{') throw new FxError(`${head} needs { a | b }`);
      const options = [];
      for (;;) {
        options.push(statements('|', '}'));
        if (tk[i++] === '}') break;
      }
      if (options.length > 5) throw new FxError(`${head} takes at most five options`);
      return { op: 'choose', random: head === 'random', options };
    }
    if (head in SCOPES) {
      let times = 1;
      if (/^\d+$/.test(tk[i])) times = +tk[i++];
      return { op: 'scope', scope: head, times, body: block() };
    }
    if (head === 'pay') {
      const n = +tk[i++];
      if (!(n >= 0)) throw new FxError('pay needs a number');
      return { op: 'pay', n, body: block() };
    }
    const args = [];
    while (i < tk.length && ![';', '}', '|', '{'].includes(tk[i])) args.push(tk[i++].toLowerCase());
    return simple(head, args);
  };
  return statements();
}

const SCOPES = {
  adjacent: 0, 'each-adjacent': 1, 'boards-same': 1, own: 2, any: 3, every: 4, 'each-own': 5, origin: 6, boards: 7, 'at-incarna': 8, players: 3, me: 9,
};
const SCOPE_WORDS = {
  adjacent: n => (n > 1 ? `In up to ${n} adjacent lands` : 'In one adjacent land'), 'each-adjacent': () => 'In each adjacent land', 'boards-same': () => 'In each adjacent land',
  own: n => (n > 1 ? `In up to ${n} lands with that spirit's Presence` : "In one land with that spirit's Presence"), any: n => (n > 1 ? `In up to ${n} lands` : 'In any one land'),
  every: () => 'In every land', 'each-own': () => "In each land with that spirit's Presence", origin: () => 'In the origin land', boards: n => (n > 1 ? `On each board, in ${n} lands` : 'On each board, in one land'),
  'at-incarna': () => 'At your Incarna', me: () => 'You also', players: () => 'Each player, in one land',
};

export function pieces(word) {
  let mask = 0;
  for (const raw of word.split('/')) {
    const w = ALIAS[raw] || raw;
    if (!(w in PIECES)) return 0;
    mask |= PIECES[w];
  }
  return mask;
}

function parseCond(words) {
  if (!words.length) throw new FxError('empty condition');
  if (/^\d+$/.test(words[0])) return { kind: 'elements', need: parseNeed(words.join(' ')) };
  let neg = false;
  let text = words.join(' ').toLowerCase();
  if (text.startsWith('!')) { neg = true; text = text.slice(1); }
  const around = text.startsWith('near-or-in ');
  if (around) text = text.slice(11);
  const near = text.startsWith('near ');
  if (near) text = text.slice(5);
  const m = text.match(/^([a-z/>-]+?)(?:(>=|<=|==)(\d+))?$/);
  if (!m) throw new FxError(`cannot read condition "${words.join(' ')}"`);
  const [, name, cmp = '>=', num = '1'] = m;
  const n = +num;
  const c = (k, value = n, mask = 0, flip = false) => ({ kind: k, value, mask, neg: neg !== flip, text: words.join(' ') });
  const fixed = { self: 4, outnumber: 5, sacred: 7, incarna: 8, healthy: 9, ravaging: 12, building: 13, 'dahan>towns': 16, empowered: 18 };
  if (name in fixed) return c(fixed[name], 0);
  const counters = { presence: 6, pushed: 10, kills: 11, resource: 14, lost: 19, 'all-presence': 22 };
  if (name in counters) return c(counters[name]);
  if (name === 'terror') return cmp === '<=' ? c(3) : c(2);
  if (name === 'turn') return c(20);
  const terr = name.split('/').reduce((a, w) => (a >= 0 && w in TERRAIN ? a | TERRAIN[w] : -1), 0);
  if (terr > 0) return c(1, 0, terr);
  const mask = pieces(name);
  if (!mask) throw new FxError(`unknown condition "${name}"`);
  if (around) return c(21, n, mask);
  if (near) return c(15, n, mask);
  if (cmp === '==') return c(17, n, mask);
  if (cmp === '<=') return c(0, n + 1, mask, true);
  return c(0, n, mask);
}

/** "3 sun 2 fire" → [3,0,2,0,0,0,0,0] */
export function parseNeed(text) {
  const need = Array(8).fill(0);
  const w = String(text).toLowerCase().trim().split(/[\s,]+/);
  for (let k = 0; k < w.length; k += 2) {
    const e = ELEMENTS.indexOf(w[k + 1]);
    if (e < 0 || !/^\d+$/.test(w[k])) throw new FxError(`cannot read element threshold "${text}"`);
    need[e] = Math.min(15, +w[k]);
  }
  return need;
}
export const packElements = n => [n[0] | n[1] << 4 | n[2] << 8 | n[3] << 12, n[4] | n[5] << 4 | n[6] << 8 | n[7] << 12];

/** Reads "3", "all", "1 per dahan", "2 per 2 water max 6"; returns the amount and what follows it. */
function amount(args, dflt) {
  const out = { n: dflt, per: 0, div: 1, max: 0, given: false };
  let k = 0;
  if (args[k] === 'all') { out.n = 99; out.all = true; out.given = true; k++; } else if (/^-?\d+$/.test(args[k] ?? '')) { out.n = +args[k++]; out.given = true; }
  if (args[k] === 'per') {
    k++;
    if (/^\d+$/.test(args[k])) out.div = +args[k++];
    if (!(args[k] in PER)) throw new FxError(`cannot count "${args[k]}"`);
    out.perName = args[k];
    out.per = PER[args[k++]];
    if (args[k] === 'max') { out.max = +args[k + 1]; k += 2; }
  }
  if (out.n === undefined) throw new FxError('missing a number');
  return [out, args.slice(k)];
}

// name → [opcode, how to read the arguments, default amount]
const OPS = {
  fear: [1, 'n'], damage: [2, 'to', 1], each: [3, 'to', 1], destroy: [4, 'pieces', 1], remove: [5, 'pieces', 1],
  push: [6, 'pieces', 1], 'push!': [6, 'pieces', 1, 1], gather: [7, 'pieces', 1], 'gather!': [7, 'pieces', 1, 1],
  defend: [8, 'n'], add: [9, 'pieces', 1], replace: [10, 'replace', 1], downgrade: [11, 'pieces', 1], skip: [12, 'skip'],
  isolate: [13, 'none', 1], energy: [14, 'who', 1], gain: [15, 'gain', 1], 'dahan-damage': [16, 'n'], safe: [17, 'none', 1],
  'dahan-hp': [18, 'n'], sacrifice: [19, 'n', 1], 'sacrifice-target': [73, 'n', 1], restore: [20, 'n', 1], element: [21, 'element', 1],
  plays: [22, 'n', 1], reclaim: [23, 'reclaim', 1], range: [24, 'n', 1], fast: [25, 'n', 1], 'repeat-gift': [26, 'cap', 1],
  'no-heal': [27, 'none', 1], weaken: [28, 'n', 1], retaliate: [29, 'n', 1], guard: [30, 'n', 1], 'no-blight': [31, 'none', 1],
  boost: [32, 'n', 1], place: [71, 'place'], drift: [34, 'n', 1], ravage: [35, 'none', 1], build: [36, 'none', 1], brawl: [37, 'n', 1],
  upgrade: [40, 'n', 1], drain: [42, 'n', 1], frail: [43, 'n', 1], drown: [46, 'pieces', 1], 'no-cascade': [47, 'none', 1],
  incarna: [48, 'incarna', 1], empower: [49, 'none', 1], resource: [50, 'who', 1], 'soften-buildings': [51, 'n', 1],
  'no-explore': [52, 'none', 1], 'no-build': [53, 'none', 1], again: [54, 'n', 1], 'no-heal-all': [55, 'none', 1], worth: [56, 'n', 1],
  quake: [57, 'n', 1], forget: [58, 'none', 1], untrack: [59, 'n', 1], pool: [74, 'n', 1], 'lost': [75, 'n', 1], discord: [76, 'n', 1],
};

function simple(name, args) {
  const spec = OPS[name];
  if (!spec) throw new FxError(`unknown effect "${name}"`);
  const [code, shape, dflt, flag = 0] = spec;
  const node = { op: name, code, mask: 0, arg: flag };
  if (shape === 'none') { node.amt = { n: 1, per: 0, div: 1, max: 0 }; return node; }
  if (shape === 'skip') {
    const kinds = { ravage: 0, build: 1, explore: 2, all: 3, any: 4 };
    if (!(args[0] in kinds)) throw new FxError('skip needs ravage, build, explore, any or all');
    node.what = args[0];
    node.arg = kinds[args[0]];
    [node.amt] = amount(args.slice(1), args[0] === 'any' ? 1 : 99);
    return node;
  }
  if (shape === 'element') {
    const e = args[0] === 'any' ? 8 : ELEMENTS.indexOf(args[0]);
    if (e < 0) throw new FxError(`unknown element "${args[0]}"`);
    node.what = args[0];
    node.arg = e;
    [node.amt] = amount(args.slice(1), 1);
    return node;
  }
  if (shape === 'gain') {
    const kinds = { minor: 1, major: 2 };
    let rest = args;
    if (args[0] in kinds) { node.arg = kinds[args[0]]; node.what = args[0]; rest = args.slice(1); }
    [node.amt] = amount(rest, 1);
    return node;
  }
  if (shape === 'reclaim') {
    if (args[0] === 'all') { node.code = 70; node.all = true; node.amt = { n: 1, per: 0, div: 1, max: 0 }; return node; }
    [node.amt] = amount(args, 1);
    return node;
  }
  if (shape === 'place') {
    node.range = +args[0];
    if (!(node.range >= 0)) throw new FxError('place needs a range');
    node.amt = { n: 1, per: 0, div: 1, max: 0 };
    let any = 0;
    const words = args.slice(1).filter(w => w !== 'or');
    for (let k = 0; k < words.length; k++) {
      if (words[k] === 'in') node.mask |= words[++k].split('/').reduce((a, w) => a | (TERRAIN[w] || 0), 0);
      else if (words[k] === 'with') k--, words.splice(k + 1, 1);
      else if (words[k] === '!blight') any |= 8192;
      else {
        const p = pieces(words[k]);
        if (!p) throw new FxError(`place: unknown "${words[k]}"`);
        any |= p;
      }
    }
    node.where = args.slice(1).join(' ');
    node.arg = node.range | any << 8;
    return node;
  }
  if (shape === 'who') {
    if (args[0] === 'me') { node.arg = 1; args = args.slice(1); }
    [node.amt] = amount(args, dflt);
    return node;
  }
  if (shape === 'incarna') {
    if (args[0] === 'here') { node.arg = 3; node.amt = { n: 1, per: 0, div: 1, max: 0 }; return node; }
    [node.amt] = amount(args, 1);
    node.arg = node.amt.n >= 9 ? 2 : 0;
    return node;
  }
  const [amt, rest] = amount(args, dflt);
  node.amt = amt;
  if (shape === 'n') {
    if (rest.length) throw new FxError(`${name}: did not understand "${rest.join(' ')}"`);
    return node;
  }
  if (shape === 'cap') { node.arg = rest[0] === 'cap' ? +rest[1] : 9; return node; }
  if (shape === 'to') {
    node.what = rest[0] === 'to' ? rest[1] : 'inv';
    node.mask = pieces(node.what);
    if (!node.mask || node.mask & ~7) throw new FxError(`${name}: can only hit Invaders, not "${node.what}"`);
    return node;
  }
  if (shape === 'pieces') {
    node.what = rest[0];
    if (rest[0] === 'quake') { node.code = 57; return node; }
    node.mask = pieces(rest[0] || '');
    if (!node.mask) throw new FxError(`${name}: unknown piece "${rest[0] ?? ''}"`);
    return node;
  }
  if (shape === 'replace') {
    if (rest[1] !== 'with') throw new FxError('replace needs "replace 1 town with 2 explorer"');
    node.what = rest[0];
    node.mask = pieces(rest[0]);
    const count = /^\d+$/.test(rest[2]) ? +rest[2] : 1;
    const into = /^\d+$/.test(rest[2]) ? rest[3] : rest[2];
    node.into = into;
    node.count = count;
    node.arg = pieces(into) | count << 16;
    if (!node.mask || !pieces(into)) throw new FxError('replace: unknown piece');
    return node;
  }
  throw new FxError(`cannot read ${name}`);
}

/** Flattens a tree into engine instructions of eight words each. */
export function emit(tree, opts = {}) {
  const out = [];
  const land = opts.land !== false;
  const row = (op, a = 0, per = 0, div = 1, max = 0, mask = 0, arg = 0, len = 0) => [op, a, per, div, max, mask, arg, len];
  const one = (node, inLand) => {
    if (node.op === 'if') {
      const yes = many(node.yes, inLand);
      const no = node.no ? many(node.no, inLand) : [];
      const skip = yes.length + (no.length ? 1 : 0);
      let head;
      if (node.cond.kind === 'elements') {
        const [l, h] = packElements(node.cond.need);
        head = row(61, l, h, node.cond.neg ? 1 : 0, 0, 0, 0, skip);
      } else head = row(60, node.cond.kind, node.cond.value, node.cond.neg ? 1 : 0, 0, node.cond.mask, 0, skip);
      return [head, ...yes, ...(no.length ? [row(64, 0, 0, 1, 0, 0, 0, no.length), ...no] : [])];
    }
    if (node.op === 'choose') {
      const parts = node.options.map(o => many(o, inLand));
      const lens = parts.map(p => p.length);
      const r = row(node.random ? 67 : 62, parts.length, lens[0] || 0, lens[1] || 0, lens[2] || 0, lens[3] || 0, lens[4] || 0, lens.reduce((a, b) => a + b, 0));
      return [r, ...parts.flat()];
    }
    if (node.op === 'scope') {
      const body = many(node.body, true);
      return [row(63, SCOPES[node.scope], node.times, 1, 0, 0, node.scope === 'players' ? 1 : 0, body.length), ...body];
    }
    if (node.op === 'pay') {
      const body = many(node.body, inLand);
      return [row(39, node.n, 0, 1, 0, 0, 0, body.length), ...body];
    }
    let { code, arg } = node;
    if (node.op === 'sacrifice' && !inLand) { code = 73; arg = 1; }
    const { amt } = node;
    return [row(code, amt.n, amt.per, amt.div, amt.max, node.mask, arg)];
  };
  const many = (list, inLand) => list.flatMap(n => one(n, inLand));
  out.push(...many(tree, land));
  return out;
}

export const compileFx = (src, opts) => emit(parse(src), opts);

/** Innate levels become threshold checks; "instead" levels switch off the one they replace. */
export function innateTree(levels) {
  const tree = [];
  for (let k = 0; k < levels.length; k++) {
    if (levels[k].instead && k > 0) continue;
    const chain = [levels[k]];
    while (levels[k + chain.length]?.instead) chain.push(levels[k + chain.length]);
    const build = j => {
      if (j < 0) return null;
      return [{ op: 'if', cond: { kind: 'elements', need: parseNeed(chain[j].need) }, yes: parse(chain[j].fx), no: build(j - 1) }];
    };
    tree.push(...build(chain.length - 1));
  }
  return tree;
}

// ── plain English ──
const words = mask => (typeof mask === 'string' ? mask.split('/').map(w => PIECE_WORDS[ALIAS[w] || w] || w).join('/') : '');
function amtText(a) {
  const n = a.all ? 'all' : a.n;
  if (!a.per) return `${n}`;
  const what = PER_WORDS[a.perName] || PIECE_WORDS[a.perName] || a.perName[0].toUpperCase() + a.perName.slice(1);
  return `${n} per ${a.div > 1 ? `${a.div} ` : ''}${what}${a.max ? ` (max ${a.max * 1})` : ''}`;
}
const needText = need => need.map((n, i) => (n ? `${n} ${ELEMENTS[i]}` : '')).filter(Boolean).join(', ');
function condText(c) {
  if (c.kind === 'elements') return `with ${needText(c.need)}`;
  const t = c.text.replace(/^!/, '');
  const known = {
    self: 'you target yourself', outnumber: 'Dahan outnumber Invaders', sacred: 'it is a Sacred Site', incarna: 'your Incarna is there', healthy: 'the island is healthy',
    ravaging: 'Invaders are about to Ravage there', building: 'Invaders are about to Build there', 'dahan>towns': 'Dahan outnumber Town/City', empowered: 'your Incarna is empowered',
  };
  if (known[t]) return c.neg ? (t === 'self' ? 'you target another spirit' : `not: ${known[t]}`) : known[t];
  const m = t.replace('near-or-in ', 'near ').match(/^(near )?([a-z/-]+)(?:(>=|<=|==)(\d+))?$/);
  if (!m) return t;
  const [, near, name, cmp, num] = m;
  const label = name.split('/').map(w => PIECE_WORDS[ALIAS[w] || w] || (w in TERRAIN ? w[0].toUpperCase() + w.slice(1) : PER_WORDS[w] || w)).join('/');
  const where = near ? ' in an adjacent land' : '';
  if (name.split('/').every(w => w in TERRAIN)) return `${c.neg !== (cmp === '<=') ? 'not ' : ''}in ${label}`;
  if (name === 'terror') return `Terror Level is ${num} or ${cmp === '<=' ? 'lower' : 'higher'}`;
  if (name === 'turn') return `it is turn ${num} or earlier`;
  if (!cmp) return `there is ${t !== c.text ? 'no ' : ''}${label}${where}`;
  return `there ${num === '1' ? 'is' : 'are'} ${cmp === '==' ? 'exactly ' : cmp === '<=' ? 'at most ' : 'at least '}${num} ${label}${where}`;
}
const cap = s => (s ? s[0].toUpperCase() + s.slice(1) : s);

export function describe(tree) {
  return tree.map(sentence).filter(Boolean).join(' ');
}
function sentence(n) {
  if (n.op === 'if') {
    const yes = describe(n.yes);
    const no = n.no ? ` Otherwise: ${describe(n.no)}` : '';
    return `${cap(n.cond.kind === 'elements' ? condText(n.cond) : `if ${condText(n.cond)}`)}: ${yes}${no}`;
  }
  if (n.op === 'choose') return `${n.random ? 'One at random' : 'Choose one'}: ${n.options.map(o => describe(o).replace(/\.$/, '') || 'nothing').join(' — or — ')}.`;
  if (n.op === 'scope') return `${SCOPE_WORDS[n.scope](n.times)}: ${describe(n.body)}`;
  if (n.op === 'pay') return `Pay ${n.n} Energy: ${describe(n.body)}`;
  const a = amtText(n.amt);
  const what = words(n.what);
  switch (n.op) {
    case 'fear': return n.amt.n ? `${a} Fear.` : '';
    case 'damage': return `${a} Damage${n.what !== 'inv' ? ` to ${what}` : ''}.`;
    case 'each': return `${a} Damage to each ${n.what === 'inv' ? 'Invader' : what}.`;
    case 'destroy': return `Destroy ${a} ${what}.`;
    case 'remove': return `Remove ${a} ${what}.`;
    case 'push': return `Push up to ${a} ${what}.`;
    case 'push!': return `Push ${a} ${what}.`;
    case 'gather': return `Gather up to ${a} ${what}.`;
    case 'gather!': return `Gather ${a} ${what}.`;
    case 'defend': return `Defend ${a}.`;
    case 'add': return `Add ${a} ${what}.`;
    case 'replace': return `Replace ${a} ${what} with ${n.count} ${words(n.into)}.`;
    case 'downgrade': return `Downgrade ${a} ${what}.`;
    case 'skip': return n.what === 'all' ? 'Invaders skip all actions there.' : n.what === 'any' ? `Invaders skip ${a} action there.` : `Invaders skip ${n.amt.n >= 90 ? 'every' : a} ${cap(n.what)} there.`;
    case 'isolate': return 'Isolate the land.';
    case 'energy': return n.amt.n < 0 ? `Lose ${-n.amt.n} Energy.` : `${n.arg ? 'You gain' : 'Gain'} ${a} Energy.`;
    case 'gain': return `Gain ${n.amt.n > 1 ? n.amt.n : 'a'} ${n.what ? cap(n.what) : ''} Power Card${n.amt.n > 1 ? 's' : ''}.`.replace('  ', ' ');
    case 'dahan-damage': return `${a} Damage to Dahan.`;
    case 'safe': return 'Dahan there cannot be damaged or destroyed.';
    case 'dahan-hp': return `Dahan there have +${a} Health.`;
    case 'sacrifice': return `Destroy ${a} of your Presence.`;
    case 'sacrifice-target': return `That spirit destroys ${a} Presence.`;
    case 'restore': return `Add ${a} destroyed Presence there.`;
    case 'element': return `Gain ${a} ${n.what === 'any' ? 'Element of choice' : cap(n.what)}.`;
    case 'plays': return `+${a} Card Play.`;
    case 'reclaim': return n.all ? 'Reclaim all cards.' : `Reclaim ${a} card.`;
    case 'range': return `+${a} Range with all powers.`;
    case 'fast': return `${a} slow power may be fast.`;
    case 'repeat-gift': return `Repeat ${a} Power Card costing ${n.arg} or less.`;
    case 'no-heal': case 'no-heal-all': return 'Invaders do not heal this turn.';
    case 'weaken': return `${a} Invader deals no Damage in Ravage.`;
    case 'retaliate': return `Before Dahan strike back, ${a} Damage to ravaging Invaders.`;
    case 'guard': return `Save ${a} Dahan that would be destroyed.`;
    case 'no-blight': return 'Blight cannot be added there.';
    case 'boost': return `Damaging powers deal +${a} Damage.`;
    case 'place': return `Add Presence at Range ${n.range >= 9 ? 'any' : n.range}${n.where ? ` ${n.where.replace('!blight', 'land without Blight')}` : ''}.`;
    case 'drift': return `Push up to ${a} of your Presence.`;
    case 'ravage': return 'Invaders Ravage there.';
    case 'build': return 'Invaders Build there.';
    case 'brawl': return `${n.amt.n >= 9 ? 'Every' : a} Invader with Strife damages the others.`;
    case 'upgrade': return `Upgrade ${a} Explorer/Town.`;
    case 'drain': return `Lose ${a} Energy income.`;
    case 'frail': return `Invaders there have -${a} Health.`;
    case 'drown': return `Drown ${a} ${what}.`;
    case 'no-cascade': return 'Blight there does not cascade.';
    case 'incarna': return n.arg === 3 ? 'Move your Incarna there.' : n.arg === 2 ? 'Add or move your Incarna to a land with your Presence.' : 'Push your Incarna.';
    case 'empower': return 'Empower your Incarna.';
    case 'resource': return n.amt.n < 0 ? `Spend ${-n.amt.n} marker.` : `Gain ${a} marker.`;
    case 'soften-buildings': return `Town/City deal -${a} Damage.`;
    case 'no-explore': return 'Skip the next Explore.';
    case 'no-build': return 'Skip the next Build.';
    case 'again': return 'Repeat this power.';
    case 'quake': return n.amt.n < 0 ? `Remove ${-n.amt.n} Quake.` : `Add ${a} Quake.`;
    case 'forget': return 'Forget a Power Card.';
    case 'untrack': return `Return ${a} destroyed Presence to your tracks.`;
    case 'pool': return n.amt.n < 0 ? `Remove ${-n.amt.n} Blight from the game.` : `Add ${a} Blight to the card.`;
    case 'lost': return `Regain ${a} destroyed Presence.`;
    case 'discord': return `Each Invader takes ${a} Damage per Strife it has.`;
    default: return '';
  }
}

export function explain(src) {
  try { return { text: describe(parse(src)), error: '' }; } catch (e) {
    if (!(e instanceof FxError)) throw e;
    return { text: '', error: e.message };
  }
}
