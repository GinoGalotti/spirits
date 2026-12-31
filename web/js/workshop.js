// Create and edit adversaries, scenarios, spirits, aspects and cards. Everything saves as you type.
import { state, save, data, config, find, slug, spiritOf, KINDS, BASE } from './store.js';
import { simulate } from './pool.js';
import { compileGame, RULES, TRAITS, ESCALATIONS, LOSSES, ESCALATION_TEXT, LOSS_TEXT, HOOKS, applyAspect } from './compile.js';
import { explain, ELEMENTS } from './fx.js';
import { wilson } from './engine.js';
import { spiritOptions } from './table.js';
import { $, $$, esc, options, bar, toast, pct } from './dom.js';

const LABEL = { adversaries: 'Adversaries', scenarios: 'Scenarios', spirits: 'Spirits', aspects: 'Aspects', cards: 'Cards' };
const NEW = {
  adversaries: () => ({ name: 'New adversary', base: 1, escalate: 'building-boom', loss: '', lossAt: 0, levels: [{ name: 'First level', difficulty: 3, fear: [3, 3, 3], rules: {}, setup: [] }] }),
  scenarios: () => ({ name: 'New scenario', about: '', rules: {}, setup: [], hooks: {} }),
  spirits: () => ({ name: 'New spirit', complexity: 'moderate', traits: {}, setup: ['2@jungle'], growth: [{ pick: 1, options: ['reclaim all; gain 1; energy 1', 'place 1; place 1', 'gain 1; place 2'] }], energy: ['1', '2', '2', '3', '4', '5'], plays: ['1', '2', '2', '3', '4', '5'], innates: [{ name: 'First innate', speed: 'slow', src: 'sacred', range: 1, target: 'any', levels: [{ need: '1 sun 2 plant', fx: 'damage 1' }, { need: '2 sun 3 plant', fx: 'damage 2; fear 1' }] }], cards: BASE.spirits[1].cards.slice(), notes: [], elements: [] }),
  aspects: () => ({ name: 'New aspect', spirit: state.table.seats[0].spirit, traits: {}, setupAdd: [], notes: [] }),
  cards: () => ({ name: 'New card', deck: 'minor', cost: 1, speed: 'fast', elements: ['sun', 'plant'], src: 'presence', range: 1, target: 'any', fx: 'defend 2; if dahan { damage 1 }' }),
};
const HOOK_TEXT = { 'invader-start': 'At the start of the invader phase', 'after-ravage': 'After ravage', 'after-build': 'After build', 'after-explore': 'After explore', 'on-escalation': 'On an escalation card' };
let kind = 'adversaries', id = '', undo = [], test = null, filter = '';

const mine = () => state.custom[kind].find(x => x.id === id);
const item = () => data()[kind].find(x => x.id === id);

export function drawWorkshop(el) {
  if (!item()) id = (state.custom[kind][0] || data()[kind].find(x => x.id !== 'none')).id;
  el.innerHTML = `<div class="row"><h2 style="flex:1 1 220px">Workshop</h2><div class="chips" id="kinds">${Object.keys(LABEL).map(k => `<button data-kind="${k}"${k === kind ? ' class="go"' : ''}>${LABEL[k]}</button>`).join('')}</div></div>
  <div class="shop" style="margin-top:18px"><div><button class="go" id="new" style="width:100%">New ${LABEL[kind].slice(0, -1).replace(/ie$/, 'y').toLowerCase().replace('adversarie', 'adversary')}</button>
  <input id="filter" placeholder="Search" aria-label="Search the list" value="${esc(filter)}" style="margin:8px 0"><div class="list" id="list"></div>
  <details><summary>Import or share</summary><p class="small">Paste designs here, or copy yours to send to a friend.</p><textarea id="json" aria-label="Designs as text"></textarea><div class="row" style="margin-top:8px"><button id="imp">Import</button><button id="exp">Copy all mine</button></div></details></div>
  <div id="edit"></div></div>`;
  $('#kinds').onclick = e => { if (e.target.dataset.kind) { kind = e.target.dataset.kind; id = ''; undo = []; test = null; filter = ''; drawWorkshop(el); } };
  $('#new').onclick = () => { add(NEW[kind]()); drawWorkshop(el); };
  $('#filter').oninput = e => { filter = e.target.value; list(el); };
  $('#imp').onclick = () => importText($('#json').value, el);
  $('#exp').onclick = async () => { const t = JSON.stringify(state.custom, null, 1); $('#json').value = t; try { await navigator.clipboard.writeText(t); toast('Copied.'); } catch { $('#json').select(); toast('Select the text and copy it.'); } };
  list(el);
  form(el);
}
function list(el) {
  const q = filter.toLowerCase(), own = state.custom[kind];
  const row = x => `<button data-id="${esc(x.id)}"${x.id === id ? ' aria-current="true"' : ''}>${esc(x.name)}${kind === 'aspects' ? ` <small>${esc(find('spirits', x.spirit)?.name ?? '')}</small>` : ''}</button>`;
  const official = BASE[kind].filter(x => x.id !== 'none' && x.name.toLowerCase().includes(q));
  $('#list').innerHTML = `${own.length ? `<b class="small">Mine</b>${own.filter(x => x.name.toLowerCase().includes(q)).map(row).join('')}` : ''}<b class="small">${kind === 'scenarios' ? 'Examples' : 'Official'}</b>${official.slice(0, 120).map(row).join('')}${official.length > 120 ? `<small>${official.length - 120} more, search to find them</small>` : ''}`;
  $('#list').onclick = e => { const b = e.target.closest('[data-id]'); if (b) { id = b.dataset.id; undo = []; test = null; drawWorkshop(el); } };
}
function add(x) {
  const names = new Set(data()[kind].map(y => y.id));
  let k = `my-${slug(x.name)}`, n = 2;
  while (names.has(k)) k = `my-${slug(x.name)}-${n++}`;
  state.custom[kind].unshift({ ...x, id: k });
  id = k;
  undo = [];
  save();
}
function importText(text, el) {
  let j;
  try { j = JSON.parse(text); } catch { toast('That is not a design export. Paste the whole text.'); return; }
  let n = 0;
  for (const k of KINDS) for (const x of Array.isArray(j?.[k]) ? j[k] : []) {
    if (typeof x?.id !== 'string' || typeof x?.name !== 'string') continue;
    state.custom[k] = [x, ...state.custom[k].filter(y => y.id !== x.id)].filter(y => !BASE[k].some(b => b.id === y.id));
    n++;
  }
  save();
  toast(`Imported ${n} design${n === 1 ? '' : 's'}.`);
  drawWorkshop(el);
}

// ── form pieces: every field names a path into the design and how its text becomes a value ──
const get = (o, path) => path.split('.').reduce((x, k) => x?.[k], o);
function set(o, path, v) {
  const keys = path.split('.');
  const last = keys.pop();
  const at = keys.reduce((x, k) => (x[k] ??= {}), o);
  if (v === undefined) delete at[last]; else at[last] = v;
}
const READ = {
  text: v => v, num: v => (v === '' ? 0 : +v), list: v => v.split(',').map(x => x.trim()).filter(Boolean), nums: v => (v.match(/\d+/g) || []).map(Number).slice(0, 3),
  track: v => { const out = []; let d = 0, cur = ''; for (const c of v) { if (c === '[') d++; if (c === ']') d--; if (c === ',' && !d) { out.push(cur.trim()); cur = ''; } else cur += c; } out.push(cur.trim()); return out.filter(Boolean); },
  growth: v => v.split(/\n\s*\n/).map(g => { const lines = g.split('\n').map(x => x.trim()).filter(Boolean); const m = lines[0]?.match(/^pick (\d)$/i); if (m) lines.shift(); return { pick: m ? +m[1] : 1, options: lines }; }).filter(g => g.options.length),
  cards: v => v.split('\n').map(x => x.trim()).filter(Boolean).map(n => data().cards.find(c => c.name.toLowerCase() === n.toLowerCase())?.id ?? n),
  names: v => v.split('\n').map(x => x.trim()).filter(Boolean),
  opt: v => v || undefined, optlist: v => (v.trim() ? READ.list(v) : undefined), opttrack: v => (v.trim() ? READ.track(v) : undefined), optgrowth: v => (v.trim() ? READ.growth(v) : undefined),
};
const cardName = c => data().cards.find(x => x.id === c)?.name ?? c;
const SHOW = {
  list: v => (v || []).join(', '), nums: v => (v || []).join(' '), track: v => (v || []).join(', '), growth: v => (v || []).map(g => `${g.pick > 1 ? `pick ${g.pick}\n` : ''}${g.options.join('\n')}`).join('\n\n'), cards: v => (v || []).map(cardName).join('\n'), names: v => (v || []).join('\n'),
};
SHOW.optlist = SHOW.list; SHOW.opttrack = SHOW.track; SHOW.optgrowth = SHOW.growth;
let count = 0;
function field(label, path, type = 'text', { hint = '', wide = false, area = false, choices, rows = 3 } = {}) {
  const v = get(item(), path), n = `f${count++}`;
  const text = (SHOW[type] || (x => x ?? ''))(v);
  const attr = `id="${n}" data-path="${path}" data-type="${type}"`;
  return `<div${wide ? ' class="wide"' : ''}><label for="${n}">${label}${hint ? `<span>${hint}</span>` : ''}</label>${choices ? `<select ${attr}>${choices}</select>` : area ? `<textarea ${attr} rows="${rows}">${esc(text)}</textarea>` : `<input ${attr}${type === 'num' ? ' type="number"' : ''} value="${esc(text)}">`}</div>`;
}
function fx(label, path, hint = '', type = 'opt') {
  return `${field(label, path, type, { area: true, rows: 2, wide: true, hint }).replace(/<\/div>$/, '')}<p class="say" data-say="${path}"></p></div>`;
}
function ruleBox(path, table, title) {
  const now = get(item(), path) || {};
  const terrain = k => table[k]?.[2] === 'terrain';
  return `<div class="wide rules"><b>${title}</b>${Object.entries(now).map(([k, v]) => `<div><label for="r-${path}-${k}" style="font-weight:500">${esc(table[k]?.[table === RULES ? 2 : 1] ?? k)}</label><input id="r-${path}-${k}" data-path="${path}.${k}" data-type="${terrain(k) ? 'text' : 'num'}" value="${esc(v)}"${terrain(k) ? '' : ' type="number"'}><button data-del="${path}.${k}" aria-label="Remove">×</button></div>`).join('')}
  <select data-addrule="${path}" aria-label="Add to ${title}">${options([['', 'Add a rule…'], ...Object.entries(table).filter(([k]) => !(k in now)).map(([k, r]) => [k, r[table === RULES ? 2 : 1]])], '')}</select></div>`;
}
const hooks = path => `<details class="wide"${Object.keys(get(item(), path) || {}).length ? ' open' : ''}><summary>Custom effects by phase</summary><div class="form">${Object.keys(HOOKS).map(h => fx(HOOK_TEXT[h], `${path}.${h}`)).join('')}</div></details>`;
const SETUP = 'Per board, like t@#3, c@#2, beasts@jungle';
const DECK = 'Stages in order: 111-2222-33333. C is the coastal card, S the salt card';

const FORMS = {
  adversaries: x => `<div class="form">${field('Name', 'name')}${field('Base difficulty', 'base', 'num')}
    ${field('Escalation', 'escalate', 'text', { choices: options(Object.keys(ESCALATIONS).filter(k => k !== 'none').map(k => [k, k ? k.replace(/-/g, ' ') : 'none']), x.escalate || ''), hint: ESCALATION_TEXT[x.escalate || ''] })}
    ${field('Extra loss condition', 'loss', 'text', { choices: options(Object.keys(LOSSES).filter(k => k !== 'none').map(k => [k, k ? k.replace(/-/g, ' ') : 'none']), x.loss || ''), hint: LOSS_TEXT[x.loss || ''] })}${x.loss ? field('Loss number', 'lossAt', 'num') : ''}</div>
    ${x.levels.map((l, i) => `<div class="level"><div class="row"><h3 style="flex:1;margin:0">Level ${i + 1}</h3>${x.levels.length > 1 ? `<button class="quiet" data-cut="levels.${i}">Remove</button>` : ''}</div><div class="form">${field('Name', `levels.${i}.name`)}${field('Difficulty', `levels.${i}.difficulty`, 'num')}${field('Fear cards', `levels.${i}.fear`, 'nums', { hint: 'Per terror level, like 3 4 3' })}${field('Invader deck', `levels.${i}.deck`, 'opt', { hint: 'Blank keeps the last one' })}${field('Setup pieces', `levels.${i}.setup`, 'list', { hint: SETUP, wide: true })}${ruleBox(`levels.${i}.rules`, RULES, 'Rules')}${hooks(`levels.${i}.hooks`)}</div></div>`).join('')}
    <button data-push="levels" style="margin-top:12px">Add level</button>`,
  scenarios: () => `<div class="form">${field('Name', 'name')}${field('What it is', 'about', 'text', { wide: true })}${field('Invader deck', 'deck', 'opt', { hint: `${DECK}. Blank uses the adversary's`, wide: true })}${field('Setup pieces', 'setup', 'list', { hint: SETUP, wide: true })}${ruleBox('rules', RULES, 'Rules')}${hooks('hooks')}</div>`,
  spirits: x => `<div class="form">${field('Name', 'name')}${field('Extra starting energy', 'startEnergy', 'num')}${field('Setup', 'setup', 'list', { hint: 'Like 2@sands, 1@jungle, beasts@jungle', wide: true })}
    ${growth(x, 'growth', 'growth')}${field('Energy track', 'energy', 'track', { hint: 'Like 1,2,2,fire,3+any', wide: true })}${field('Card play track', 'plays', 'track', { hint: 'Like 1,2,2,3,reclaim,4', wide: true })}
    ${field('Starting cards', 'cards', 'cards', { area: true, rows: 5, hint: 'One name per line. Your own cards work too', wide: true })}${ruleBox('traits', TRAITS, 'Special rules')}</div>${innates(x)}`,
  aspects: x => `<div class="form">${field('Name', 'name')}${field('Spirit', 'spirit', 'text', { choices: spiritOptions(x.spirit) })}${field('Extra setup', 'setupAdd', 'list', { hint: 'Like 1@jungle, wilds@sands' })}${field('Extra starting energy', 'startEnergy', 'num')}
    ${ruleBox('traits', TRAITS, 'Special rules (0 removes one)')}${growth(x, 'growth', 'optgrowth', 'Blank keeps the printed growth')}${field('Energy track', 'energy', 'opttrack', { hint: 'Blank keeps the printed track' })}${field('Card play track', 'plays', 'opttrack', { hint: 'Blank keeps the printed track' })}
    ${field('Innates to remove', 'dropInnates', 'names', { area: true, rows: 2, hint: `One per line: ${esc((find('spirits', x.spirit)?.innates || []).map(i => i.name).join('; '))}` })}${field('Cards to add', 'cards', 'cards', { area: true, rows: 2, hint: 'One name per line' })}${field('Cards to remove', 'dropCards', 'cards', { area: true, rows: 2, hint: 'One name per line' })}</div>${innates(x)}`,
  cards: x => `<div class="form">${field('Name', 'name')}${field('Deck', 'deck', 'text', { choices: options([['minor', 'Minor powers'], ['major', 'Major powers'], ['unique', 'Only where I add it'], ...(['minor', 'major', 'unique'].includes(x.deck) ? [] : [[x.deck, find('spirits', x.deck)?.name ?? x.deck]])], x.deck) })}${field('Cost', 'cost', 'num')}${field('Speed', 'speed', 'text', { choices: options([['fast', 'Fast'], ['slow', 'Slow']], x.speed) })}
    ${field('Elements', 'elements', 'list', { hint: ELEMENTS.join(', ') })}${target('', x)}${fx('Effect', 'fx', 'See the guide for the full language', 'text')}</div>`,
};
const isGift = t => ['spirit', 'another', 'self'].includes(t);
function target(p, x) {
  return `${field('Target', `${p}target`, 'text', { hint: 'any, jungle/sands, dahan, !blight, spirit, another, self' })}${isGift(x.target) ? '' : `${field('Range', `${p}range`, 'num')}${field('Range from', `${p}src`, 'text', { choices: options([['presence', 'Presence'], ['sacred', 'Sacred site'], ['incarna', 'Incarna']], x.src || 'presence') })}`}`;
}
const growth = (x, path, type, hint) => `${field('Growth', path, type, { area: true, rows: 6, wide: true, hint: hint || 'One option per line. Leave a blank line between groups; start a group with "pick 2" to choose two' }).replace(/<\/div>$/, '')}<div data-growth="${path}"></div></div>`;
const innates = x => `${(x.innates || []).map((n, i) => `<div class="level"><div class="row"><h3 style="flex:1;margin:0">Innate ${i + 1}</h3><button class="quiet" data-cut="innates.${i}">Remove</button></div><div class="form">${field('Name', `innates.${i}.name`)}${field('Speed', `innates.${i}.speed`, 'text', { choices: options([['fast', 'Fast'], ['slow', 'Slow']], n.speed) })}${target(`innates.${i}.`, n)}
  ${n.levels.map((l, j) => `<div class="wide pair">${field(`Threshold ${j + 1}`, `innates.${i}.levels.${j}.need`, 'text', { hint: 'Like 2 sun 3 plant' })}${fx('Effect', `innates.${i}.levels.${j}.fx`, l.instead ? 'Replaces the level above' : '', 'text').replace(' class="wide"', '')}</div>`).join('')}<div class="row wide"><button data-push="innates.${i}.levels">Add threshold</button>${n.levels.length > 1 ? `<button class="quiet" data-cut="innates.${i}.levels.${n.levels.length - 1}">Remove last</button>` : ''}</div></div></div>`).join('')}<button data-push="innates" style="margin-top:12px">Add innate</button>`;

function check(x) {
  const t = state.table, one = { spirits: [spiritOf(t.seats[0])], boards: ['A'], adversary: find('adversaries', 'none'), level: 0 };
  try {
    if (kind === 'adversaries') compileGame({ ...one, adversary: x, level: x.levels.length }, data());
    if (kind === 'scenarios') compileGame({ ...one, rules: x.rules, setup: x.setup, hooks: x.hooks, deck: x.deck }, data());
    if (kind === 'spirits') compileGame({ ...one, spirits: [x] }, data());
    if (kind === 'aspects') compileGame({ ...one, spirits: [applyAspect(find('spirits', x.spirit), x)] }, data());
    if (kind === 'cards') compileGame({ ...one, extraCards: [[x.id]] }, data());
    return '';
  } catch (e) { return e.message; }
}

function form(el) {
  const x = item(), own = !!mine();
  count = 0;
  $('#edit').innerHTML = `<div class="row" style="margin-bottom:12px">${own ? '<button class="go" id="use">Use at the table</button><button id="try">Test it</button><button id="undo">Undo</button><button id="dup">Duplicate</button><button class="quiet" id="del">Delete</button>' : '<button class="go" id="copy">Make my version</button><span class="small">Official entries stay as they are. Your version starts as a copy.</span>'}</div>
  <p class="say" id="ok"></p><div id="testout"></div><fieldset ${own ? '' : 'disabled'} style="border:0;margin:0;padding:0">${FORMS[kind](x)}</fieldset>`;
  says();
  const box = $('#edit');
  const remember = () => { undo.push(JSON.stringify(mine())); if (undo.length > 60) undo.shift(); };
  const redraw = () => { save(); const y = scrollY; form(el); scrollTo(0, y); };
  let stamp = 0;
  box.oninput = e => {
    const p = e.target.dataset.path;
    if (!p || !mine()) return;
    if (Date.now() - stamp > 1200) remember();
    stamp = Date.now();
    set(mine(), p, READ[e.target.dataset.type](e.target.value));
    save();
    says();
    if (p === 'name') list(el);
  };
  box.onchange = e => {
    const a = e.target.dataset.addrule;
    if (a && e.target.value) { remember(); const k = e.target.value; const t = a === 'traits' ? TRAITS[k] : RULES[k]; set(mine(), `${a}.${k}`, a === 'traits' ? (t[2] === 'terrain' ? 'wetland' : 1) : t[1] || 1); redraw(); } else if (e.target.matches('select[data-path]')) redraw();
  };
  box.onclick = e => {
    const d = e.target.dataset, m = mine();
    if (e.target.id === 'copy') { add({ ...structuredClone(x), name: `${x.name} (mine)`, from: x.id, ...(kind === 'cards' && !['minor', 'major'].includes(x.deck) ? { deck: 'unique' } : {}) }); drawWorkshop(el); return; }
    if (!m) return;
    if (d.del) { remember(); set(m, d.del, undefined); redraw(); }
    if (d.cut) { remember(); const k = d.cut.split('.'); get(m, k.slice(0, -1).join('.')).splice(+k.at(-1), 1); redraw(); }
    if (d.push) {
      remember();
      if (!get(m, d.push)) set(m, d.push, []);
      const arr = get(m, d.push);
      arr.push(d.push === 'levels' ? { name: `Level ${arr.length + 1}`, difficulty: (arr.at(-1)?.difficulty ?? 1) + 2, fear: [...(arr.at(-1)?.fear || [3, 3, 3])], rules: {}, setup: [] } : d.push === 'innates' ? structuredClone(NEW.spirits().innates[0]) : { need: arr.at(-1)?.need ?? '1 sun', fx: 'damage 1' });
      redraw();
    }
    if (e.target.id === 'undo') { const u = undo.pop(); if (u) { Object.keys(m).forEach(k => delete m[k]); Object.assign(m, JSON.parse(u)); save(); drawWorkshop(el); } else toast('Nothing to undo.'); }
    if (e.target.id === 'dup') { add({ ...structuredClone(m), name: `${m.name} 2` }); drawWorkshop(el); }
    if (e.target.id === 'del') { const gone = m; state.custom[kind] = state.custom[kind].filter(y => y !== m); clean(gone.id); save(); id = ''; toast(`Deleted ${gone.name}.`); drawWorkshop(el); }
    if (e.target.id === 'use') use(m);
    if (e.target.id === 'try') tryIt(m);
  };
  if (test && test.id === id) showTest();
}
function clean(gone) {
  const t = state.table;
  if (t.adversary === gone) t.adversary = 'none';
  if (t.scenario === gone) t.scenario = '';
  for (const s of t.seats) { if (s.aspect === gone) s.aspect = ''; if (s.spirit === gone) { s.spirit = 'river-surges-in-sunlight'; s.aspect = ''; } }
  for (const s of state.custom.spirits) s.cards = s.cards.filter(c => c !== gone);
  for (const a of state.custom.aspects) if (a.cards) a.cards = a.cards.filter(c => c !== gone);
  state.custom.aspects = state.custom.aspects.filter(a => a.spirit !== gone);
  dispatchEvent(new Event('retable'));
}

function says() {
  const x = item(), bad = check(x);
  const ok = $('#ok');
  ok.textContent = bad ? `Cannot run yet: ${bad}` : '';
  ok.classList.toggle('err', !!bad);
  $$('[data-say]').forEach(p => { const v = get(x, p.dataset.say); const e = v ? explain(v) : { text: '' }; p.textContent = e.error ? `Not understood: ${e.error}` : e.text; p.classList.toggle('err', !!e.error); });
  $$('[data-growth]').forEach(p => { const g = get(x, p.dataset.growth) || []; p.innerHTML = g.map((q, i) => q.options.map((o, j) => { const e = explain(o); return `<p class="say${e.error ? ' err' : ''}">${g.length > 1 ? `Group ${i + 1}, option` : 'Option'} ${j + 1}: ${esc(e.error ? `not understood: ${e.error}` : e.text)}</p>`; }).join('')).join(''); });
}

function use(m) {
  const t = state.table;
  if (kind === 'adversaries') { t.adversary = m.id; t.level = m.levels.length; }
  if (kind === 'scenarios') t.scenario = m.id;
  if (kind === 'spirits') { t.seats[0].spirit = m.id; t.seats[0].aspect = ''; }
  if (kind === 'aspects') { t.seats[0].spirit = m.spirit; t.seats[0].aspect = m.id; }
  if (kind === 'cards') { toast(m.deck === 'unique' ? 'Add it to a spirit or an aspect to use it.' : `It is in the ${m.deck} deck now.`); return; }
  save();
  dispatchEvent(new Event('retable'));
  toast(`${m.name} is at the table.`);
}

/** Runs the current table with and without the design, on the same seeds. */
async function tryIt(m) {
  const bad = check(m);
  if (bad) { toast(bad); return; }
  const t = state.table, seat = t.seats[0], rest = t.seats.slice(1);
  let a, b, name = 'Without it';
  if (m.from) name = data()[kind].find(x => x.id === m.from)?.name ?? name;
  const old = m.from && data()[kind].some(x => x.id === m.from) ? m.from : null;
  const lv = Math.min(m.levels?.length ?? 0, Math.max(1, t.level));
  if (kind === 'adversaries') { b = config({ ...t, adversary: m.id, level: lv }); a = config({ ...t, adversary: old || 'none', level: old ? Math.min(lv, find('adversaries', old).levels.length) : 0 }); name = `${name}${old ? `, level ${lv}` : ''}`; }
  if (kind === 'scenarios') { b = config({ ...t, scenario: m.id }); a = config({ ...t, scenario: old || '' }); }
  if (kind === 'spirits') { b = config({ ...t, seats: [{ ...seat, spirit: m.id, aspect: '' }, ...rest] }); a = config({ ...t, seats: [{ ...seat, spirit: old || (seat.spirit === m.id ? 'river-surges-in-sunlight' : seat.spirit), aspect: '' }, ...rest] }); if (!old) name = a.spirits[0].name; }
  if (kind === 'aspects') { b = config({ ...t, seats: [{ ...seat, spirit: m.spirit, aspect: m.id }, ...rest] }); a = config({ ...t, seats: [{ ...seat, spirit: m.spirit, aspect: old || '' }, ...rest] }); if (!old) name = find('spirits', m.spirit).name; }
  if (kind === 'cards') { b = config(t, { extraCards: [[m.id]] }); a = config(t, { extraCards: old ? [[old]] : [] }); if (!old) name = 'No extra card'; }
  const vs = kind === 'adversaries' ? a.spirits.map(s => s.name).join(' + ') : `${a.spirits.map(s => s.name).join(' + ')} vs ${b.adversary.name} ${b.level}`;
  test = { id: m.id, name: kind === 'adversaries' ? `${m.name}, level ${lv}` : m.name, base: name, vs, rows: [[], []] };
  const mineTest = test;
  $('#try').disabled = true;
  showTest();
  try {
    await Promise.all([a, b].map((cfg, i) => simulate(cfg, 300, 1, r => { mineTest.rows[i] = r.rows.slice(); if (test === mineTest) showTest(); })));
  } catch (e) { toast(e.message); }
  if ($('#try')) $('#try').disabled = false;
}
function showTest() {
  const el = $('#testout');
  if (!el || test.id !== id) return;
  const line = (n, rows, me) => { const [p, lo, hi] = wilson(rows.filter(r => r.win).length, rows.length); return bar(n, p, { lo, hi, me, text: rows.length ? pct(p) : '' }); };
  const avg = (rows, k) => (rows.reduce((s, r) => s + r[k], 0) / (rows.length || 1)).toFixed(1);
  const [a, b] = test.rows;
  el.innerHTML = `<div class="level" style="margin:0 0 16px"><h3>Win rate, 300 games each</h3>${line(test.base, a)}${line(test.name, b, true)}<p class="say">${esc(test.vs)}. Game length ${avg(a, 'turns')} to ${avg(b, 'turns')} turns, fear ${avg(a, 'fear')} to ${avg(b, 'fear')}, blight ${avg(a, 'blight')} to ${avg(b, 'blight')}.</p></div>`;
}
