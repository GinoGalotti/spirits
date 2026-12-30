// The strip under the title: who plays, on which boards, against what.
import { state, save, data, find } from './store.js';
import { $, esc, options, groupBy, SEAT } from './dom.js';

const BOARDS = 'ABCDEFGH'.split('');
let changed = () => {};
export function onTable(f) { changed = f; }

export function spiritOptions(value) {
  const own = new Set(state.custom.spirits.map(s => s.id));
  const groups = groupBy([...data().spirits].sort((a, b) => a.name.localeCompare(b.name)), s => (own.has(s.id) ? 'My spirits' : s.set || 'Other'));
  return [...groups].map(([g, list]) => `<optgroup label="${esc(g)}">${options(list.map(s => [s.id, s.name]), value)}</optgroup>`).join('');
}

export function drawTable() {
  const t = state.table;
  const adv = find('adversaries', t.adversary) || find('adversaries', 'none');
  if (!find('adversaries', t.adversary)) t.adversary = 'none';
  t.level = Math.min(t.level, adv.levels.length);
  const el = $('#table');
  el.innerHTML = `${t.seats.map((s, i) => {
    const asp = data().aspects.filter(a => a.spirit === s.spirit);
    return `<div class="seat"><i class="dot" style="background:${SEAT[i]}"></i><select id="sp${i}" aria-label="Spirit ${i + 1}">${spiritOptions(s.spirit)}</select><select id="bd${i}" aria-label="Board for spirit ${i + 1}">${options(BOARDS.map(b => [b, b]), s.board)}</select>${t.seats.length > 1 ? `<button class="x" data-drop="${i}" aria-label="Remove spirit ${i + 1}">×</button>` : '<span></span>'}
      ${asp.length ? `<select id="as${i}" class="wide" aria-label="Aspect for spirit ${i + 1}">${options([['', 'No aspect'], ...asp.map(a => [a.id, `${a.name}${a.unsure ? ' (rough)' : ''}`])], s.aspect)}</select>` : ''}</div>`;
  }).join('')}
  <div class="foe"><select id="adv" aria-label="Adversary">${options(data().adversaries.map(a => [a.id, a.id === 'none' ? a.name : `vs ${a.name}`]), t.adversary)}</select>
    <select id="lvl" aria-label="Adversary level">${options(Array.from({ length: adv.levels.length + 1 }, (_, k) => [k, `Level ${k}`]), t.level)}</select>
    <select id="scn" class="wide" aria-label="Scenario or house rules">${options([['', 'No scenario'], ...data().scenarios.map(s => [s.id, s.name])], t.scenario)}</select></div>
  ${t.seats.length < 4 ? '<button id="addseat">Add spirit</button>' : ''}`;
}

export function bindTable() {
  const el = $('#table');
  el.addEventListener('change', e => {
    const t = state.table, id = e.target.id, v = e.target.value;
    const seat = t.seats[+id.slice(2)];
    if (id.startsWith('sp')) { seat.spirit = v; seat.aspect = ''; } else if (id.startsWith('as')) seat.aspect = v;
    else if (id.startsWith('bd')) { const other = t.seats.find(s => s !== seat && s.board === v); if (other) other.board = seat.board; seat.board = v; } else if (id === 'adv') { t.adversary = v; const n = find('adversaries', v).levels.length; t.level = Math.min(t.level || Math.min(2, n), n); } else if (id === 'lvl') t.level = +v; else if (id === 'scn') t.scenario = v;
    done(id);
  });
  el.addEventListener('click', e => {
    const t = state.table;
    if (e.target.id === 'addseat') {
      const free = data().spirits.find(s => !t.seats.some(x => x.spirit === s.id));
      t.seats.push({ spirit: free.id, aspect: '', board: BOARDS.find(b => !t.seats.some(x => x.board === b)) });
      done(`sp${t.seats.length - 1}`);
    } else if (e.target.dataset.drop) { t.seats.splice(+e.target.dataset.drop, 1); done('sp0'); }
  });
}
function done(focus) { save(); drawTable(); document.getElementById(focus)?.focus(); changed(); }
