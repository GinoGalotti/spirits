// Step through one game on a drawn island.
import { state, save, config, describeTable } from './store.js';
import { playOne } from './pool.js';
import { readReplay, REASONS, LOSS_REASONS } from './engine.js';
import { tell, readState, invaderCard, landName } from './story.js';
import { cells, paths, centre, W, H } from './mosaic.js';
import { BASE } from './store.js';
import { $, $$, esc, SEAT, toast } from './dom.js';
import { ELEMENTS } from './fx.js';

const FILL = { J: 'var(--jungle)', M: 'var(--mountain)', S: 'var(--sands)', W: 'var(--wetland)' };
const TERRAIN = { J: 'jungle', M: 'mountain', S: 'sands', W: 'wetland' };
const PHASE = ['Setup', 'Growth and card plays', 'Fear and ravage', 'Explore', 'Time passes', 'Fast powers done', 'End', 'Power', 'Build'];
let drawing = 0;
let game = null, steps = [], at = 0, picked = -1, timer = 0;

export function stopWatch() { clearInterval(timer); timer = 0; }

export async function drawWatch(el) {
  stopWatch();
  const now = ++drawing;
  const slow = state.table.ai === 'careful';
  el.innerHTML = `<p class="wait">${slow ? 'The careful AI is playing a game. One spirit takes a few seconds, two take up to half a minute…' : 'Playing a game…'}</p>`;
  const r = await playOne(config(), state.seed);
  if (now !== drawing || location.hash.slice(1) && location.hash !== '#watch') return;
  load(state.seed, r);
  frame(el);
}
function load(seed, r) {
  state.seed = seed;
  save();
  game = r.game;
  game.row = r.rows[0];
  steps = readReplay(r.replay, game.size).filter(s => s.events.length || s.tag === 0 || s.tag === 6).map(s => ({ tag: s.tag, view: readState(s.state, game), lines: s.events.map(e => tell(e, game)).filter(Boolean) }));
  at = Math.min(state.seen.at ?? 0, steps.length - 1);
  if (state.seen.seed !== seed || state.seen.table !== describeTable()) at = 0;
  picked = -1;
}
function frame(el) {
  el.innerHTML = `<div class="watch"><div>
    <div class="status" id="status"></div>
    <div class="isle"><div id="board"></div>
      <div class="bar"><button id="prev" aria-label="Back one step">Back</button><button id="play" class="go">Play</button><button id="next">Next</button>
      <input type="range" id="scrub" min="0" max="${steps.length - 1}" value="${at}" aria-label="Step"><button id="again">New game</button><button id="loss">Find a loss</button><button id="win">Find a win</button></div></div>
    <div class="players" id="players"></div></div>
    <div><div id="land"></div><div class="log" id="log" tabindex="0" aria-label="Game log"></div></div></div>`;
  const log = $('#log');
  let turn = -1;
  log.innerHTML = steps.map((s, i) => {
    const head = s.view.turn !== turn ? `<h3>${s.view.turn ? `Turn ${s.view.turn}` : 'Setup'}</h3>` : '';
    turn = s.view.turn;
    const lines = s.lines.filter(l => l.kind !== 'turn');
    return `${head}<section data-step="${i}">${lines.map(l => `<p class="${l.kind}">${esc(l.text)}</p>`).join('') || `<p class="small">${PHASE[s.tag]}</p>`}</section>`;
  }).join('');
  log.onclick = e => { const s = e.target.closest('[data-step]'); if (s) go(+s.dataset.step); };
  $('#prev').onclick = () => go(at - 1);
  $('#next').onclick = () => go(at + 1);
  $('#scrub').oninput = e => go(+e.target.value);
  $('#play').onclick = () => { if (timer) { stopWatch(); $('#play').textContent = 'Play'; } else { if (at >= steps.length - 1) go(0); $('#play').textContent = 'Pause'; timer = setInterval(() => { if (at >= steps.length - 1) { stopWatch(); $('#play').textContent = 'Play'; } else go(at + 1); }, 900); } };
  const hunt = async want => {
    const now = ++drawing, slow = state.table.ai === 'careful';
    const most = slow ? 12 : 60, by = slow && want !== null ? 4 : 1;
    stopWatch();
    if (slow) toast('The careful AI is playing…');
    for (let k = 1; k <= most; k += by) {
      const tries = await Promise.all(Array.from({ length: by }, (_, i) => playOne(config(), state.seed + k + i)));
      if (now !== drawing || !$('#board')) return;
      const i = tries.findIndex(r => want === null || (r.rows[0].win === 1) === want);
      if (i >= 0) { load(state.seed + k + i, tries[i]); at = 0; frame(el); return; }
    }
    toast(`No ${want ? 'win' : 'loss'} in the next ${most} games.`);
  };
  $('#again').onclick = () => hunt(null);
  $('#loss').onclick = () => hunt(false);
  $('#win').onclick = () => hunt(true);
  go(at);
}
export function watchSeed(seed) { state.seed = seed; state.seen = {}; save(); }

function go(k) {
  if (!steps.length || !$('#board')) { stopWatch(); return; }
  at = Math.max(0, Math.min(steps.length - 1, k));
  state.seen = { at, seed: state.seed, table: describeTable() };
  save();
  const s = steps[at], v = s.view;
  $('#scrub').value = at;
  const cards = list => list.map(invaderCard).join(', ') || 'none';
  const end = steps.length - 1 === at;
  const row = game.row;
  $('#status').innerHTML = `<div><b>${v.turn ? `Turn ${v.turn}` : 'Setup'}</b>${end ? `${row.win ? 'Win' : 'Loss'}: ${esc((row.win ? REASONS : LOSS_REASONS)[row.reason] || '')}` : PHASE[s.tag]}</div>
    <div><b>${'I'.repeat(v.terror)}</b>Terror level</div><div><b>${v.totalFear}</b>Fear, ${v.fearCards} cards earned</div><div><b>${v.pool}</b>Blight left${v.blighted ? ', island blighted' : ''}</div>
    <div><b class="small" style="font-size:18px">${esc(cards(v.ravage))}</b>Ravages next</div><div><b class="small" style="font-size:18px">${esc(cards(v.build))}</b>Builds next</div>`;
  $('#players').innerHTML = v.players.map((p, i) => {
    const els = p.elements.map((n, e) => (n ? `${n} ${ELEMENTS[e]}` : '')).filter(Boolean).join(', ');
    return `<div><b style="color:${SEAT[i]}">${esc(game.names[i])}</b> <span class="small">${p.energy} energy, tracks ${p.energyShown} and ${p.playsShown} open${p.lost ? `, ${p.lost} presence destroyed` : ''}${els ? `, elements: ${els}` : ''}</span></div>`;
  }).join('');
  const hit = new Set(s.lines.map(l => l.land).filter(x => x !== undefined));
  drawBoard(v, hit, s.lines.filter(l => l.kind === 'move' && l.from !== undefined));
  $$('#log section').forEach(x => x.classList.toggle('now', +x.dataset.step === at));
  const now = $(`#log section[data-step="${at}"]`), log = $('#log');
  if (now) log.scrollTop = now.offsetTop - log.offsetTop - log.clientHeight / 3;
  landInfo(v);
}

function landInfo(v) {
  const l = v.lands[picked];
  if (!l) { $('#land').innerHTML = ''; return; }
  const list = [['e', 'explorers'], ['t', 'towns'], ['c', 'cities'], ['dahan', 'dahan'], ['blight', 'blight'], ['beasts', 'beasts'], ['wilds', 'wilds'], ['disease', 'disease'], ['badlands', 'badlands'], ['vitality', 'vitality'], ['strife', 'strife'], ['defend', 'defend']].filter(([k]) => l[k]).map(([k, n]) => `${l[k]} ${n}`);
  $('#land').innerHTML = `<h3>${landName(game, picked)}, ${TERRAIN[l.terrain]}${l.coastal ? ', coastal' : ''}</h3><p>${list.join(', ') || 'Empty'}. Next to ${l.adj.filter(x => game.map[x].num).map(x => landName(game, x)).join(', ')}.</p>`;
}

const shapes = new Map();
function shape(name, x, y, k) {
  const key = `${name}${x},${y},${k}`;
  if (!shapes.has(key)) {
    const pts = BASE.boards[name].at;
    shapes.set(key, { d: paths(pts, k, x, y), c: cells(pts).map(centre).map(([a, b]) => [x + a * k, y + b * k]) });
  }
  return shapes.get(key);
}

function drawBoard(v, hit, moves) {
  const n = game.players;
  const k = 520, sea = 90, pad = 26;
  const narrow = $('#board').clientWidth < 640;
  const perRow = n === 1 ? 1 : narrow ? 1 : 2;
  const cw = W * k + sea + pad, ch = H * k + pad * 2;
  const rows = Math.ceil(n / perRow);
  const places = Array.from({ length: n }, (_, b) => [(b % perRow) * cw + sea, Math.floor(b / perRow) * ch + pad]);
  const near = new Set(picked >= 0 ? game.map[picked].adj : []);
  const centres = [];
  let lands = '', tokens = '';
  places.forEach(([x, y], b) => {
    const s = shape(game.map[b * 9].name, x, y, k);
    centres[b * 9] = [x - sea / 2, y + H * k / 2];
    for (let i = 1; i <= 8; i++) {
      const id = b * 9 + i, l = v.lands[id];
      centres[id] = s.c[i - 1];
      lands += `<path class="land${id === picked ? ' on' : near.has(id) ? ' near' : hit.has(id) ? ' hit' : ''}" data-land="${id}" d="${s.d[i - 1]}" fill="${FILL[l.terrain]}"/>`;
    }
    tokens += pieces(v.lands[b * 9], x - sea / 2, y + H * k / 2, sea, true);
    for (let i = 1; i <= 8; i++) tokens += pieces(v.lands[b * 9 + i], ...s.c[i - 1], 190, false);
  });
  const arrows = moves.slice(0, 30).map(m => { const a = centres[m.from], c = centres[m.land]; return a && c ? `<path d="M${a[0]} ${a[1]}Q${(a[0] + c[0]) / 2 + (c[1] - a[1]) * 0.18} ${(a[1] + c[1]) / 2 - (c[0] - a[0]) * 0.18} ${c[0]} ${c[1]}" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="2 11" stroke-linecap="round" marker-end="url(#arr)" pointer-events="none"/>` : ''; }).join('');
  $('#board').innerHTML = `<svg viewBox="0 0 ${perRow * cw} ${rows * ch}" role="img" aria-label="The island"><defs><marker id="arr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0l10 5-10 5z" fill="#fff"/></marker></defs>${lands}${arrows}<g pointer-events="none">${tokens}</g></svg>`;
  $('#board').onclick = e => { const id = e.target.dataset?.land; picked = id === undefined || +id === picked ? -1 : +id; go(at); };
}

function pieces(l, cx, cy, wide, ocean) {
  const items = [];
  const add = (id, c) => { if (c > 0) items.push([id, c]); };
  add('c', l.c); add('t', l.t); add('e', l.e); add('d', l.dahan); add('b', l.blight);
  for (const t of ['beasts', 'wilds', 'disease', 'badlands', 'vitality', 'strife', 'quake', 'defend']) add(t, l[t]);
  l.presence.forEach((c, p) => { if (c > 0) items.push([`presence${p}`, c]); });
  const size = items.length > 6 ? 31 : 36, step = size + 13;
  const per = ocean ? 1 : Math.max(2, Math.min(4, Math.floor(wide / step)));
  const rows = Math.ceil(items.length / per);
  let out = ocean ? '' : `<text x="${cx}" y="${cy - rows * (size + 4) / 2 - 5}" text-anchor="middle" font-size="21" fill="#08262d" opacity=".72">${l.name}${l.num}</text>`;
  items.forEach(([id, c], i) => {
    const r = Math.floor(i / per), n = Math.min(per, items.length - r * per);
    const x = cx + (i % per - (n - 1) / 2) * step - size / 2 - 4, y = cy + (r - rows / 2) * (size + 4) + 4;
    const p = id.match(/^presence(\d)$/);
    out += p ? `<circle cx="${x + size / 2}" cy="${y + size / 2}" r="${size / 2 - 3}" fill="${SEAT[p[1]]}" stroke="#08262d" stroke-width="3"/>` : `<use href="#p-${id}" x="${x}" y="${y}" width="${size}" height="${size}"/>`;
    if (c > 1 || id === 'defend') out += `<text x="${x + size - 1}" y="${y + size - 1}" font-size="23" fill="#fff" stroke="#08262d" stroke-width="5" paint-order="stroke">${c}</text>`;
  });
  return out;
}
