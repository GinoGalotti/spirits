// One-off builder: joins the hand-written effect notes with card facts (name, cost, speed, elements)
// and writes web/data/*.json. Usage: node tools/build_data.mjs <notes dir> <raw cards.json> <boards.json5> <out dir>
import { readFileSync, writeFileSync } from 'node:fs';
import { compileFx, parseNeed, innateTree } from '../web/js/fx.js';

const [notes, rawPath, boardPath, out] = process.argv.slice(2);
const read = f => readFileSync(`${notes}/${f}.txt`, 'utf8').split('\n');
const raw = JSON.parse(readFileSync(rawPath, 'utf8'));
const EL = { Sun: 'sun', Moon: 'moon', Fire: 'fire', Air: 'air', Water: 'water', Earth: 'earth', Plant: 'plant', Animal: 'animal' };
const SETS = { Basegame: 'Base', BranchAndClaw: 'Branch & Claw', JaggedEarth: 'Jagged Earth', FeatherAndFlame: 'Feather & Flame', NatureIncarnate: 'Nature Incarnate', Horizons: 'Horizons' };
const problems = [];
const slug = s => s.toLowerCase().replace(/'/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const TARGET = { NoBlight: '!blight', Blight: 'blight', Invaders: 'inv', NoInvaders: '!inv', Dahan: 'dahan', TwoDahan: 'dahan>=2', Beasts: 'beasts', TwoBeasts: 'beasts>=2', Disease: 'disease', City: 'c', Town: 't', Inland: 'inland', Strife: 'strife', NoWetland: 'jungle/mountain/sands', Incarna: 'incarna' };
const LANDS = { Jungle: 'jungle', Wetland: 'wetland', Mountain: 'mountain', Sands: 'sands', Coastal: 'coast', Inland: 'inland' };
function target(t) {
  const words = t.match(/(?:TargetProperty|Land|TargetSpirit)\.?\w+|LandAny/g) || [];
  if (!words.length || t.includes('LandAny')) return 'any';
  if (t.includes('TargetSpirit')) return { Any: 'spirit', Another: 'another', Yourself: 'self' }[words[0].split('.')[1]];
  const lands = [], props = [];
  for (const w of words) {
    const k = w.split('.')[1];
    if (w.startsWith('Land.')) lands.push(LANDS[k]); else props.push(TARGET[k] ?? `?${k}`);
  }
  const p = props.length === 2 && props.includes('t') && props.includes('c') ? ['t/c'] : props;
  return [lands.join('/'), ...p].filter(Boolean).join(' ');
}

const byName = {};
for (const f of ['minor', 'major', 'uniq']) {
  for (const line of read(f)) {
    if (!line.trim()) continue;
    const eq = line.indexOf(' = ');
    let fx = line.slice(eq + 3), note = '', far = '', hurry = '';
    const opt = fx.match(/ @ (far|hurry)=([\w ]+)$/);
    if (opt) { if (opt[1] === 'far') far = opt[2].trim(); else hurry = opt[2].trim(); fx = fx.slice(0, opt.index); }
    const n = fx.indexOf(' ~ ');
    if (n >= 0) { note = fx.slice(n + 3); fx = fx.slice(0, n); }
    byName[line.slice(0, eq)] = { fx: fx.trim(), note, far, hurry };
  }
}
const cards = raw.cards.map(c => {
  const a = byName[c.name];
  if (!a) { problems.push(`no notes for ${c.name}`); return null; }
  let tgt = target(c.target);
  const rg = (c.range || '').match(/Source\.(\w+), (?:\[1, )?(\d+)/);
  const from = [...(c.range || '').matchAll(/Land\.(\w+)/g)].map(m => LANDS[m[1]]).join('/');
  let src = rg ? (rg[1] === 'SacredSite' ? 'sacred' : 'presence') : 'presence';
  if (tgt === 'incarna') { tgt = 'any'; src = 'incarna'; }
  const card = {
    id: slug(c.name), name: c.name, set: SETS[c.set] || c.set, deck: c.deck === 'Minor' ? 'minor' : c.deck === 'Major' ? 'major' : c.deck,
    cost: +c.cost, speed: c.speed.toLowerCase(), elements: c.elements.map(e => EL[e]).filter(Boolean), target: tgt, fx: a.fx,
  };
  if (!['spirit', 'another', 'self'].includes(tgt)) { card.src = src; card.range = rg ? +rg[2] : src === 'incarna' ? 0 : 9; if (from) card.from = from; }
  for (const k of ['note', 'far', 'hurry']) if (a[k]) card[k] = a[k];
  if (tgt.includes('?')) problems.push(`${c.name}: target ${c.target}`);
  try { compileFx(card.fx, { land: 'src' in card }); } catch (e) { problems.push(`${c.name}: ${e.message}`); }
  return card;
}).filter(Boolean);

// ── spirits ──
const spirits = [];
let s = null;
const split = (t, ch) => {
  const parts = []; let d = 0, cur = '';
  for (const c of t) { if ('[{'.includes(c)) d++; if (']}'.includes(c)) d--; if (c === ch && !d) { parts.push(cur.trim()); cur = ''; } else cur += c; }
  parts.push(cur.trim());
  return parts;
};
for (const line of read('spirits_src')) {
  if (!line.trim()) continue;
  if (line.startsWith('# ')) {
    const [name, complexity, deck, els] = line.slice(2).split(' | ');
    const own = cards.filter(c => c.deck === deck.trim());
    if (own.length < 4) problems.push(`${name}: ${own.length} unique cards`);
    s = { id: slug(name), name, complexity, set: own[0]?.set, elements: els.match(/../g).map(e => Object.values(EL).find(x => x.startsWith(e.toLowerCase()))), traits: {}, setup: [], growth: [], energy: [], plays: [], innates: [], cards: own.map(c => c.id), notes: [] };
    spirits.push(s);
    for (const c of own) c.deck = s.id;
  } else if (line.startsWith('traits ')) {
    for (const t of line.slice(7).split(' ')) { const [k, v] = t.split('='); s.traits[k] = /^\d+$/.test(v) ? +v : v; }
  } else if (line.startsWith('setup ')) s.setup = line.slice(6).split(', ');
  else if (line.startsWith('note ')) s.notes.push(line.slice(5));
  else if (line.startsWith('growth ')) {
    s.growth = line.slice(7).split(' ++ ').map((g, k) => {
      const m = g.match(/^(\d+): (.*)$/) || [0, '1', g];
      return { pick: +m[1], options: m[2].split(' // ') };
    });
    for (const g of s.growth) for (const o of g.options) try { compileFx(o, { land: false }); } catch (e) { problems.push(`${s.name} growth "${o}": ${e.message}`); }
  } else if (line.startsWith('energy ') || line.startsWith('plays ')) { const [k] = line.split(' '); s[k] = split(line.slice(k.length + 1), ','); } else if (line.startsWith('innate ')) {
    const [name, speed, where, tgt, extra = ''] = line.slice(7).split(' | ');
    const inn = { name, speed, levels: [] };
    if (['spirit', 'another', 'self'].includes(where)) inn.target = where;
    else { const [src, range] = where.split(' '); Object.assign(inn, { target: tgt, src, range: +range }); }
    const m = extra.match(/^(far|hurry) (.*)$/);
    if (m) inn[m[1]] = m[2];
    s.innates.push(inn);
  } else if (line.startsWith(' ')) {
    const t = line.trim(), k = t.indexOf(': ');
    const need = t.slice(0, k).replace(/^=/, '');
    const lv = { need, fx: t.slice(k + 2) };
    if (t[0] === '=') lv.instead = true;
    s.innates.at(-1).levels.push(lv);
    try { parseNeed(need); innateTree([lv]); } catch (e) { problems.push(`${s.name} "${t}": ${e.message}`); }
  } else problems.push(`? ${line}`);
}

// ── fear and blight ──
const fearSet = Object.fromEntries(raw.fear.map(f => [f.name, f]));
const fear = read('fear').filter(Boolean).map(line => {
  const k = line.indexOf(' = ');
  const name = line.slice(0, k);
  const levels = line.slice(k + 3).split(' || ').map(t => t.replace(/ ~\s*$/, '').trim());
  if (!fearSet[name] || levels.length !== 3) problems.push(`fear ${name}`);
  for (const l of levels) try { compileFx(l); } catch (e) { problems.push(`fear ${name}: ${e.message}`); }
  return { name, levels };
});
const blight = read('blight').filter(Boolean).map(line => {
  const [name, n, now = '', ...rest] = line.split('|').map(t => t.trim());
  const each = rest.join(' | ');
  const statements = split(now.replace(/@/g, ''), ';').filter(Boolean);
  const shared = t => /^(boards|players|every|fear)\b/.test(t);
  const b = { name: name.replace(/ \*$/, ''), blight: +n, healthy: name.endsWith('*'), now: statements.filter(shared).join('; '), nowEach: statements.filter(t => !shared(t)).join('; '), each };
  for (const l of [b.now, b.nowEach, b.each]) try { compileFx(l); } catch (e) { problems.push(`blight ${name}: ${e.message}`); }
  return b;
});

// ── boards ──
const PIECES = {
  A: '1: ; 2: dahan c; 3: dahan 2; 4: blight; 6: dahan; 7: dahan 2; 8: t', B: '1: dahan; 2: c; 3: dahan 2; 4: blight; 6: t; 7: dahan; 8: dahan 2',
  C: '1: dahan; 2: c; 3: dahan 2; 5: dahan 2 blight; 6: dahan; 7: t', D: '1: dahan 2; 2: c dahan; 5: dahan blight; 7: t dahan 2',
  E: '1: dahan; 2: c; 3: dahan 2; 4: blight; 5: dahan; 7: t; 8: dahan 2', F: '1: dahan 2; 2: c; 3: dahan; 4: blight; 5: dahan; 6: dahan 2; 8: t',
  G: '1: dahan 2; 2: c; 3: dahan; 4: dahan; 5: blight; 7: dahan 2; 8: t', H: '1: dahan; 2: c; 3: dahan; 5: blight; 6: dahan 2; 7: t; 8: dahan 2',
};
const boards = JSON.parse(readFileSync(boardPath, 'utf8'));
for (const [k, b] of Object.entries(boards)) {
  b.terrains = b.terrains.join('');
  b.pieces = {};
  for (const part of PIECES[k].split(';')) {
    const [land, list] = part.split(':');
    const row = {};
    const w = list.trim().split(' ').filter(Boolean);
    w.forEach((x, i) => { if (!/\d/.test(x)) row[x] = /^\d$/.test(w[i + 1] || '') ? +w[i + 1] : 1; });
    if (Object.keys(row).length) b.pieces[land.trim()] = row;
  }
}
const put = (f, d) => writeFileSync(`${out}/${f}.json`, `[\n${d.map(x => JSON.stringify(x)).join(',\n')}\n]\n`);
put('cards', cards);
put('spirits', spirits);
put('fear', fear);
put('blight', blight);
writeFileSync(`${out}/boards.json`, `{\n${Object.entries(boards).map(([k, v]) => `"${k}": ${JSON.stringify(v)}`).join(',\n')}\n}\n`);
console.log(`${cards.length} cards, ${spirits.length} spirits, ${fear.length} fear, ${blight.length} blight`);
console.log(problems.length ? problems.join('\n') : 'no problems');
