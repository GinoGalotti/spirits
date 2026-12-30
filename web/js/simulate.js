// Many games of the current table: win rate, how they ended, and which cards did the work.
import { state, save, config, describeTable, find } from './store.js';
import { simulate, cancelAll } from './pool.js';
import { wilson, REASONS, LOSS_REASONS } from './engine.js';
import { watchSeed } from './watch.js';
import { $, $$, esc, pct, options, bar, toast } from './dom.js';

let last = null;
export async function drawSimulate(el, autorun) {
  el.innerHTML = `<div class="row"><h2 style="flex:1 1 260px">Simulate</h2><label for="games" class="small">Games</label><select id="games" style="width:110px">${options([[50, 50], [200, 200], [500, 500], [1000, 1000], [3000, 3000]], state.games)}</select><button class="go" id="run">Run</button></div>
  <div id="res"></div><div id="runs"></div>`;
  $('#games').onchange = e => { state.games = +e.target.value; save(); };
  $('#run').onclick = go;
  if (last && last.title === describeTable()) show(last); else $('#res').innerHTML = `<p style="margin-top:16px">${esc(describeTable())}. Run it to see how often the AI wins, how games end and which cards pull their weight.</p>`;
  drawRuns();
  if (autorun) go();
}

async function go() {
  const btn = $('#run');
  if (btn.dataset.busy) { cancelAll(); return; }
  btn.dataset.busy = 1;
  btn.textContent = 'Stop';
  const title = describeTable(), games = state.games, cfg = config();
  let t = 0;
  const pack = total => ({ title, rows: total.rows.slice(), cards: [...total.cards.values()], games });
  try {
    const total = await simulate(cfg, games, 1, x => { if (Date.now() - t > 150 && $('#res')) { t = Date.now(); show(pack(x), x.rows.length); } });
    last = pack(total);
    const w = total.rows.filter(r => r.win).length;
    state.runs = [{ title, wins: w, games, turns: avg(total.rows, 'turns'), table: structuredClone(state.table) }, ...state.runs.filter(r => r.title !== title)].slice(0, 14);
    save();
    if ($('#res')) { show(last); drawRuns(); }
  } catch (e) { if (e.message !== 'stopped') toast(e.message); }
  if ($('#run')) { $('#run').textContent = 'Run'; delete $('#run').dataset.busy; }
}
const avg = (rows, k) => rows.reduce((s, r) => s + r[k], 0) / (rows.length || 1);

function show(r, progress) {
  const n = r.rows.length, wins = r.rows.filter(x => x.win), losses = r.rows.filter(x => !x.win);
  const [p, lo, hi] = wilson(wins.length, n);
  const ends = {};
  for (const x of r.rows) { const k = `${x.win ? 'Win: ' : 'Loss: '}${(x.win ? REASONS : LOSS_REASONS)[x.reason]}`; ends[k] ||= { n: 0, win: x.win }; ends[k].n++; }
  const turns = {};
  for (const x of r.rows) { turns[x.turns] ||= [0, 0]; turns[x.turns][x.win ? 0 : 1]++; }
  const tmax = Math.max(...Object.values(turns).map(([a, b]) => a + b));
  const cards = r.cards.filter(c => !c.innate && c.held >= Math.max(3, n * 0.03)).map(c => ({ ...c, rate: c.wins / c.held, per: c.used ? c.value / c.used : 0 }));
  const own = new Set(state.table.seats.flatMap(s => find('spirits', s.spirit)?.cards || []));
  const seen = cards.filter(c => c.used).sort((a, b) => b.per - a.per);
  const table = list => `<div class="scroll"><table><thead><tr><th>Card</th><th class="n">Used per game</th><th class="n">Impact</th></tr></thead><tbody>${list.map(c => `<tr><td>${esc(c.name)}</td><td class="n">${(c.used / n).toFixed(1)}</td><td class="n">${Math.round(c.per / 10)}</td></tr>`).join('')}</tbody></table></div>`;
  $('#res').innerHTML = `<p style="margin:14px 0 0"><b>${esc(r.title)}</b></p>${progress ? `<progress max="${r.games}" value="${progress}" aria-label="Games played"></progress>` : ''}
  <div class="big"><div><b>${pct(p)}</b>won, likely ${pct(lo)} to ${pct(hi)}</div><div class="s"><b>${avg(r.rows, 'turns').toFixed(1)}</b>turns</div><div class="s"><b>${avg(r.rows, 'fear').toFixed(0)}</b>fear</div><div class="s"><b>${avg(r.rows, 'blight').toFixed(1)}</b>blight added</div><div class="s"><b>${avg(r.rows, 'dahan').toFixed(1)}</b>dahan lost</div></div>
  <div class="cols"><section><h3>How games end</h3>${Object.entries(ends).sort((a, b) => b[1].n - a[1].n).map(([k, v]) => bar(k, v.n / n, { color: v.win ? 'var(--leaf)' : 'var(--coral)' })).join('')}</section>
  <section><h3>When they end</h3>${Object.entries(turns).map(([t, [a, b]]) => `<div class="b"><span>Turn ${t}</span><i><u style="width:${a / tmax * 100}%"></u><u style="left:${a / tmax * 100}%;width:${b / tmax * 100}%;--c:var(--coral)"></u></i><em>${a + b}</em></div>`).join('')}<p class="small">Green is won, coral is lost.</p></section>
  <section><h3>Spirit's own cards</h3>${table(seen.filter(c => own.has(c.id)))}</section>
  <section><h3>Best gained cards</h3>${table(seen.filter(c => !own.has(c.id)).slice(0, 12))}</section>
  <section><h3>Watch one</h3><p>Open a game from this run in the replay.</p><div class="chips">${losses.slice(0, 6).map(x => `<button data-seed="${x.seed}">Loss, turn ${x.turns}</button>`).join('')}${wins.slice(0, 6).map(x => `<button data-seed="${x.seed}">Win, turn ${x.turns}</button>`).join('')}</div></section></div>
  <p class="small" style="margin-top:18px">Impact is the AI's own estimate of how much a use improved the island, where a town is worth about 8 and a blight about 22.</p>`;
  $$('[data-seed]').forEach(b => { b.onclick = () => { watchSeed(+b.dataset.seed); location.hash = '#watch'; }; });
}

function drawRuns() {
  const el = $('#runs');
  if (!el || !state.runs.length) return;
  el.innerHTML = `<section style="margin-top:34px"><h3>Earlier runs</h3>${state.runs.map((r, i) => { const [p, lo, hi] = wilson(r.wins, r.games); return bar(r.title, p, { lo, hi, id: String(i), me: r.title === describeTable() }); }).join('')}<p class="small">Pick a run to load its table. The white line is the likely range.</p><button class="quiet" id="clear">Clear list</button></section>`;
  $$('[data-pick]', el).forEach(b => { b.onclick = () => { state.table = structuredClone(state.runs[+b.dataset.pick].table); save(); dispatchEvent(new Event('table')); }; });
  $('#clear').onclick = () => { state.runs = []; save(); el.innerHTML = ''; };
}
