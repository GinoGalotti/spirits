// Draft help: rank spirits for a seat, or cards for a pick.
import { state, save, data, config, find, describeTable, spiritOf, BASE } from './store.js';
import { simulate, cancelAll } from './pool.js';
import { wilson } from './engine.js';
import { explain, parse, describe } from './fx.js';
import { $, $$, esc, options, bar, toast, pct } from './dom.js';

let busy = false, results = null, picks = [];

export function drawDraft(el) {
  const seats = state.table.seats;
  el.innerHTML = `<h2>Draft</h2><div class="cols" style="margin-top:16px"><section><h3>Which spirit fits this table?</h3><p>Tries every spirit in one seat and keeps the rest of the table as it is.</p>
   <div class="row"><select id="seat" aria-label="Seat to fill" style="flex:1 1 200px">${options(seats.map((s, i) => [i, seats.length > 1 ? `Replace ${spiritOf(s).name}` : 'My spirit']), 0)}</select>
   <select id="dg" aria-label="Games each" style="flex:0 0 130px">${options([[20, '20 each'], [50, '50 each'], [150, '150 each']], 50)}</select><button class="go" id="rank">Rank</button></div>
   <label for="asp" class="row" style="font-weight:500;margin-top:8px"><input type="checkbox" id="asp"> Include aspects</label></section>
   <section><h3>Which card should I take?</h3><p>Adds each card to ${esc(spiritOf(seats[0]).name)}'s starting hand and plays the same games with each.</p>
   <div class="row"><input id="cardq" list="cardlist" placeholder="Card name" aria-label="Card name" style="flex:1 1 200px"><datalist id="cardlist">${data().cards.filter(c => ['minor', 'major'].includes(c.deck)).map(c => `<option value="${esc(c.name)}">`).join('')}</datalist><button id="addc">Add</button><button id="four">Deal four minors</button></div>
   <div id="hand" style="margin-top:10px"></div></section></div><div id="out" style="margin-top:26px"></div>`;
  $('#rank').onclick = () => (busy ? cancelAll() : rank());
  $('#addc').onclick = () => { const c = data().cards.find(x => x.name.toLowerCase() === $('#cardq').value.trim().toLowerCase()); if (!c) { toast('No card with that name.'); return; } if (!picks.includes(c.id)) picks.push(c.id); $('#cardq').value = ''; hand(); };
  $('#four').onclick = () => { const m = data().cards.filter(c => c.deck === 'minor'); picks = []; while (picks.length < 4) { const c = m[Math.floor(Math.random() * m.length)].id; if (!picks.includes(c)) picks.push(c); } hand(); };
  hand();
  if (results) show();
}

export function cardText(c) {
  const e = explain(c.fx);
  const where = ['spirit', 'another', 'self'].includes(c.target) ? { spirit: 'any spirit', another: 'another spirit', self: 'yourself' }[c.target] : `range ${c.range >= 9 ? 'any' : c.range}${c.src === 'sacred' ? ' from a sacred site' : ''}${c.target === 'any' ? '' : `, ${c.target.replace(/\binv\b/, 'a land with Invaders').replace('!', 'no ')}`}`;
  return `${c.cost} energy, ${c.speed}, ${where}, ${(c.elements || []).join(' ')}. ${e.text || e.error}`;
}
function hand() {
  $('#hand').innerHTML = picks.map(id => { const c = find('cards', id); return `<div class="level" style="margin-top:8px"><b>${esc(c.name)}</b> <button class="quiet" style="float:right" data-un="${esc(id)}">Remove</button><p class="say">${esc(cardText(c))}</p></div>`; }).join('') + (picks.length ? '<button class="go" id="test" style="margin-top:12px">Compare these</button>' : '');
  $$('[data-un]').forEach(b => { b.onclick = () => { picks = picks.filter(p => p !== b.dataset.un); hand(); }; });
  if ($('#test')) $('#test').onclick = () => (busy ? cancelAll() : compare());
}

async function run(list, games, title, foot) {
  busy = true;
  results = { title, foot, list: list.map(x => ({ ...x, wins: 0, n: 0 })), games };
  const btn = $('#rank');
  btn.textContent = 'Stop';
  show();
  let t = 0;
  try {
    await Promise.all(results.list.map(x => simulate(x.cfg, games, 1, r => { x.n = r.rows.length; x.wins = r.rows.filter(q => q.win).length; if (Date.now() - t > 200) { t = Date.now(); show(); } })));
  } catch (e) { if (e.message !== 'stopped') toast(e.message); }
  busy = false;
  if ($('#rank')) { $('#rank').textContent = 'Rank'; show(); }
}
function rank() {
  const seat = +$('#seat').value, games = +$('#dg').value;
  const taken = new Set(state.table.seats.filter((_, i) => i !== seat).map(s => s.spirit));
  const list = [];
  for (const s of data().spirits) {
    if (taken.has(s.id)) continue;
    const add = (aspect, name) => { const seats = state.table.seats.map((x, i) => (i === seat ? { ...x, spirit: s.id, aspect } : x)); list.push({ name, seats, me: state.table.seats[seat].spirit === s.id && (state.table.seats[seat].aspect || '') === aspect, cfg: config({ ...state.table, seats }), solo: BASE.weights.solo?.[s.id] }); };
    add('', s.name);
    if ($('#asp').checked) for (const a of data().aspects.filter(a => a.spirit === s.id)) add(a.id, `${s.name}, ${a.name}`);
  }
  const rest = { ...state.table, seats: state.table.seats };
  run(list, games, state.table.seats.length > 1 ? `Best partner for ${state.table.seats.filter((_, i) => i !== seat).map(s => spiritOf(s).name).join(' + ')} ${describeTable(rest).replace(/^.* vs/, 'vs')}` : `Best spirit ${describeTable(rest).replace(/^.* vs/, 'vs')}`, 'solo');
}
function compare() {
  const base = { name: 'No extra card', cfg: config(), me: true };
  run([base, ...picks.map(id => ({ name: find('cards', id).name, cfg: config(state.table, { extraCards: [[id]] }) }))], 300, `Extra starting card for ${spiritOf(state.table.seats[0]).name}`, 'card');
}
function show() {
  const el = $('#out');
  if (!el || !results) return;
  const list = [...results.list].map((x, i) => ({ ...x, i, w: wilson(x.wins, x.n) })).sort((a, b) => b.w[0] - a.w[0]);
  const done = list.reduce((s, x) => s + x.n, 0) / (list.length * results.games);
  el.innerHTML = `<h3>${esc(results.title)}</h3>${done < 1 && busy ? `<progress max="1" value="${done}" aria-label="Progress"></progress>` : ''}
   ${list.map(x => { const weak = results.foot === 'solo' && x.solo !== undefined && x.solo < 0.4; return bar(`${x.name}${weak ? ' *' : ''}`, x.w[0], { lo: x.w[1], hi: x.w[2], me: x.me, id: x.seats ? String(x.i) : undefined, color: weak ? 'var(--mist)' : undefined, text: x.n ? pct(x.w[0]) : '' }); }).join('')}
   <p class="small" style="margin-top:10px">${results.foot === 'solo' ? '* The AI wins under 40% of easy solo games with this spirit, so its score here says more about the AI than the spirit. Pick a name to put it in the seat.' : 'All rows play the same seeds. Differences inside the white lines are noise.'}</p>`;
  $$('[data-pick]', el).forEach(b => { b.onclick = () => { state.table.seats = structuredClone(results.list[+b.dataset.pick].seats); save(); dispatchEvent(new Event('table')); }; });
}
export { parse, describe };
