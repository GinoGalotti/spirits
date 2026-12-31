// Opening scripts: how to develop each spirit, turn by turn. The AI can follow them, and the player can write their own.
import { state, save, data, find, config, describeTable, slug, spiritOf } from './store.js';
import { applyAspect, readLine } from './compile.js';
import { explain } from './fx.js';
import { simulate, cancelAll } from './pool.js';
import { wilson } from './engine.js';
import { $, $$, esc, options, bar, toast } from './dom.js';

const LEAN = { top: 'Top track', bottom: 'Bottom track', mixed: 'Both tracks' };
const DRAFT = { major: 'majors', minor: 'minors', free: 'free minors', mixed: 'both' };
const ORIGIN = {
  notes: 'Adapted from a regular player\'s notes.', guide: 'Based on a published guide.',
  draft: 'A first draft from the spirit\'s growth, tracks and cards. Not checked against a guide.', mine: 'Your own script.',
};
let open = '', edit = null, busy = false, result = null;

const seatFor = x => state.table.seats.find(s => s.spirit === x.spirit && (!x.aspect || s.aspect === x.aspect));
const bodyOf = x => applyAspect(find('spirits', x.spirit), x.aspect && find('aspects', x.aspect));
const inUse = x => seatFor(x)?.script === x.id;

/** Spells out one line, such as "Gain a power card. Presence: top." */
export function decode(spirit, text) {
  const { picks, tracks, gain } = readLine(spirit, text);
  const all = spirit.growth.flatMap(g => g.options);
  const says = picks.map(k => explain(all[k], { land: false }).text).filter(Boolean).join(' ');
  const from = [...tracks].map(c => (c === 'T' ? 'top' : 'bottom'));
  const where = from.length ? ` Presence from ${from.length > 1 && new Set(from).size === 1 ? `${from[0]}, ${from[0]}` : from.join(', then ')}.` : '';
  const cards = [...gain].map(c => (c === 'M' ? 'a major' : 'a minor'));
  return `${says}${where}${cards.length ? ` Take ${cards.join(' and ')}.` : ''}`;
}

export function drawScripts(el) {
  const all = data().scripts;
  if (!open || !find('spirits', open)) open = state.table.seats[0].spirit;
  const names = [...data().spirits].filter(s => all.some(x => x.spirit === s.id) || state.custom.spirits.includes(s)).sort((a, b) => a.name.localeCompare(b.name));
  const lean = id => { const x = all.find(s => s.spirit === id); return x ? LEAN[x.lean] : 'No script'; };
  el.innerHTML = `<h2>Scripts</h2><div class="shop" style="margin-top:16px"><div><label for="who" class="narrow">Spirit</label><select id="who" class="narrow">${options(names.map(s => [s.id, s.name]), open)}</select>
    <div class="list wide">${names.map(s => `<button data-who="${esc(s.id)}"${s.id === open ? ' aria-current="true"' : ''}>${esc(s.name)}<br><small>${lean(s.id)}</small></button>`).join('')}</div></div>
    <div id="script"></div></div>`;
  $('#who').onchange = e => pick(e.target.value);
  $$('[data-who]', el).forEach(b => { b.onclick = () => pick(b.dataset.who); });
  $('.list [aria-current]', el)?.scrollIntoView({ block: 'nearest' });
  body();
}
function pick(id) { if (busy) cancelAll(); open = id; edit = null; result = null; drawScripts($('#view')); }

function body() {
  const el = $('#script');
  if (!el) return;
  if (edit) { form(el); return; }
  const list = data().scripts.filter(x => x.spirit === open);
  el.innerHTML = `${list.map((x, i) => card(x, i)).join('') || '<p>No script for this spirit yet.</p>'}
    <button id="blank" style="margin-top:18px">Write a new script</button>
    <section style="margin-top:28px"><h3>How to read a line</h3><p><b>G2BB</b> is growth option 2 with both presence from the bottom track (card plays). <b>T</b> is the top track (energy), so <b>G1TB</b> is option 1 with one from each. <b>G23T</b> takes options 2 and 3. <b>G2|1B</b> is option 2 in the first growth group and option 1 in the next. <b>m</b> takes a minor and <b>M</b> a major. In your own scripts, <b>none</b> as the card means no card play.</p></section>`;
  $('#blank').onclick = () => { edit = { id: '', spirit: open, name: 'My script', lean: 'mixed', draft: 'minor', origin: 'mine', idea: '', turns: [{ growth: 'G1', play: [], do: '' }], then: '' }; body(); };
  $$('[data-use]', el).forEach(b => { b.onclick = () => use(list[+b.dataset.use]); });
  $$('[data-try]', el).forEach(b => { b.onclick = () => (busy ? cancelAll() : test(list[+b.dataset.try])); });
  $$('[data-copy]', el).forEach(b => { b.onclick = () => { const x = list[+b.dataset.copy]; const mine = state.custom.scripts.includes(x); edit = structuredClone(x); if (!mine) Object.assign(edit, { id: '', name: `${x.name}, my version`, origin: 'mine' }); delete edit.link; body(); }; });
  $$('[data-del]', el).forEach(b => { b.onclick = () => { const x = list[+b.dataset.del]; state.custom.scripts = state.custom.scripts.filter(s => s !== x); save(); dispatchEvent(new Event('retable')); body(); }; });
}

function card(x, i) {
  const s = bodyOf(x);
  const mine = state.custom.scripts.includes(x);
  const says = t => { try { return decode(s, t.growth); } catch (e) { return e.message; } };
  const fit = x.aspect ? `${find('aspects', x.aspect)?.name ?? ''} aspect. ` : '';
  return `<article class="script"><h3>${esc(x.name)}</h3><p class="small">${esc(fit)}${LEAN[x.lean]}, drafts ${DRAFT[x.draft]}${inUse(x) ? '. In use at the table' : ''}</p>${x.idea ? `<p>${esc(x.idea)}</p>` : ''}
  <ol class="turns">${x.turns.map((t, k) => `<li><div><small>Turn ${k + 1}</small><b>${esc(t.growth)}</b></div><div><p class="small">${esc(says(t))}</p>${t.play?.length ? `<p><b>${(/^none$/i.test(t.play[0]) ? 'No card play' : t.play.map(esc).join(', '))}</b></p>` : ''}${t.do ? `<p>${esc(t.do)}</p>` : ''}</div></li>`).join('')}${x.then ? `<li><div><small>After</small></div><div><p>${esc(x.then)}</p></div></li>` : ''}</ol>
  <div class="row"><button class="go" data-use="${i}">${inUse(x) ? 'Stop using it' : 'Use at the table'}</button><button data-try="${i}">${busy && result?.id === x.id ? 'Stop' : 'Test it'}</button><button data-copy="${i}">${mine ? 'Edit' : 'Edit a copy'}</button>${mine ? `<button class="quiet" data-del="${i}">Delete</button>` : ''}</div>
  <div id="r-${esc(x.id)}">${result?.id === x.id ? outcome() : ''}</div>
  <p class="small" style="margin-top:10px">${ORIGIN[x.origin] || ''}${x.link ? ` <a href="${esc(x.link)}" target="_blank" rel="noopener">Read the guide</a>` : ''}</p></article>`;
}

function use(x) {
  const on = inUse(x);
  let seat = seatFor(x);
  if (!seat) { seat = state.table.seats.find(s => s.spirit === x.spirit) || state.table.seats[0]; if (seat.spirit !== x.spirit) seat.aspect = ''; seat.spirit = x.spirit; if (x.aspect) seat.aspect = x.aspect; }
  if (on) delete seat.script; else seat.script = x.id;
  save();
  dispatchEvent(new Event('retable'));
  body();
  toast(on ? 'The AI decides for itself again.' : `${spiritOf(seat).name} now follows ${x.name}.`);
}

/** The same seeds with and without the script, against the adversary at the table. */
async function test(x) {
  const games = state.table.ai === 'careful' ? 24 : 200;
  const t = { ...state.table, seats: [{ spirit: x.spirit, aspect: x.aspect || '', board: state.table.seats[0].board, script: x.id }] };
  const free = { ...t, seats: [{ ...t.seats[0], script: 'none' }] };
  busy = true;
  result = { id: x.id, games, title: `Solo ${describeTable(t).replace(/^.* vs/, 'vs')}`, rows: [['With this script', 0, 0], ['AI on its own', 0, 0]] };
  body();
  const mine = result;
  const tick = k => r => { mine.rows[k][1] = r.rows.filter(q => q.win).length; mine.rows[k][2] = r.rows.length; const el = document.getElementById(`r-${x.id}`); if (el && result === mine) el.innerHTML = outcome(); };
  try { await Promise.all([simulate(config(t), games, 1, tick(0)), simulate(config(free), games, 1, tick(1))]); } catch (e) { if (e.message !== 'stopped') toast(e.message); }
  busy = false;
  if (result === mine) body();
}
function outcome() {
  return `<div style="margin-top:14px"><h3>${esc(result.title)}</h3>${result.rows.map(([n, w, k]) => { const [p, lo, hi] = wilson(w, k); return bar(n, p, { lo, hi, text: k ? undefined : '' }); }).join('')}<p class="small">${Math.min(result.rows[0][2], result.rows[1][2])} of ${result.games} games each. Overlapping white lines mean no clear difference.</p></div>`;
}

function form(el) {
  const s = bodyOf(edit);
  const cards = data().cards;
  el.innerHTML = `<h3>${esc(s.name)}</h3><div class="form"><label>Name<input id="e-name" value="${esc(edit.name)}"></label><label>Goes for<select id="e-lean">${options(Object.entries(LEAN), edit.lean)}</select></label><label>Drafts<select id="e-draft">${options(Object.entries(DRAFT).map(([k, v]) => [k, v[0].toUpperCase() + v.slice(1)]), edit.draft)}</select></label><label class="wide">Idea<textarea id="e-idea">${esc(edit.idea)}</textarea></label></div>
  <datalist id="mycards">${s.cards.map(id => cards.find(c => c.id === id)).filter(Boolean).map(c => `<option value="${esc(c.name)}">`).join('')}</datalist>
  ${edit.turns.map((t, k) => `<div class="level"><div class="form"><label>Turn ${k + 1} growth<input data-g="${k}" value="${esc(t.growth)}" placeholder="G2BB m"></label><label>Cards, with ; between<input data-c="${k}" list="mycards" value="${esc((t.play || []).join('; '))}"></label><label class="wide">What to do<input data-d="${k}" value="${esc(t.do)}"></label></div><p class="say" data-say="${k}"></p></div>`).join('')}
  <div class="row" style="margin-top:14px">${edit.turns.length < 8 ? '<button id="more">Add a turn</button>' : ''}${edit.turns.length > 1 ? '<button id="less">Remove last turn</button>' : ''}</div>
  <label style="margin-top:14px">After that<textarea id="e-then">${esc(edit.then || '')}</textarea></label>
  <div class="row" style="margin-top:14px"><button class="go" id="keep">Save script</button><button class="quiet" id="drop">Cancel</button></div>`;
  const read = () => {
    Object.assign(edit, { name: $('#e-name').value, lean: $('#e-lean').value, draft: $('#e-draft').value, idea: $('#e-idea').value, then: $('#e-then').value });
    let ok = true;
    edit.turns.forEach((t, k) => {
      t.growth = $(`[data-g="${k}"]`).value.trim();
      t.do = $(`[data-d="${k}"]`).value;
      t.play = $(`[data-c="${k}"]`).value.split(';').map(x => x.trim()).filter(Boolean);
      const say = $(`[data-say="${k}"]`);
      try {
        const bad = t.play.find(n => !/^none$/i.test(n) && !cards.some(c => c.name.toLowerCase() === n.toLowerCase()));
        say.textContent = decode(s, t.growth);
        if (bad) throw new Error(`No card called "${bad}".`);
        say.classList.remove('err');
      } catch (e) { ok = false; say.textContent = e.message; say.classList.add('err'); }
    });
    return ok;
  };
  read();
  el.oninput = read;
  if ($('#more')) $('#more').onclick = () => { read(); edit.turns.push({ growth: 'G1', play: [], do: '' }); form(el); };
  if ($('#less')) $('#less').onclick = () => { read(); edit.turns.pop(); form(el); };
  $('#drop').onclick = () => { edit = null; el.oninput = null; body(); };
  $('#keep').onclick = () => {
    if (!read()) { toast('Fix the line in red first.'); return; }
    if (!edit.name.trim()) edit.name = 'My script';
    const old = state.custom.scripts.findIndex(x => x.id === edit.id);
    if (old >= 0) state.custom.scripts[old] = edit; else { edit.id = `my-${slug(edit.spirit)}-${Date.now().toString(36)}`; state.custom.scripts.push(edit); }
    save();
    edit = null;
    el.oninput = null;
    dispatchEvent(new Event('retable'));
    body();
    toast('Saved.');
  };
}
