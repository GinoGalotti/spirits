import { state, find } from './store.js';
import { drawTable, bindTable, onTable } from './table.js';
import { drawWatch, stopWatch } from './watch.js';
import { drawSimulate } from './simulate.js';
import { drawDraft } from './draft.js';
import { drawScripts } from './scripts.js';
import { drawWorkshop } from './workshop.js';
import { drawGuide } from './guide.js';
import { $, $$, toast } from './dom.js';

const VIEWS = { watch: drawWatch, simulate: drawSimulate, draft: drawDraft, scripts: drawScripts, workshop: drawWorkshop, guide: drawGuide };
function route() {
  const name = location.hash.slice(1);
  const view = name in VIEWS ? name : 'watch';
  $$('#tabs a').forEach(a => (a.hash === `#${view}` ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
  $('#tabs [aria-current]').scrollIntoView({ block: 'nearest', inline: 'nearest' });
  $('#table').style.display = view === 'guide' ? 'none' : '';
  stopWatch();
  Promise.resolve().then(() => VIEWS[view]($('#view'))).catch(e => { $('#view').innerHTML = '<p></p>'; $('#view p').textContent = `This setup cannot run: ${e.message}`; toast(e.message); });
}
// A design that was deleted may still be named in a saved table.
state.table.seats = state.table.seats.filter(s => find('spirits', s.spirit)).slice(0, 4);
if (!state.table.seats.length) state.table.seats = [{ spirit: 'river-surges-in-sunlight', aspect: '', board: 'A' }];
if (state.table.scenario && !find('scenarios', state.table.scenario)) state.table.scenario = '';
drawTable();
bindTable();
onTable(route);
addEventListener('table', () => { drawTable(); route(); });
addEventListener('retable', drawTable);
addEventListener('hashchange', route);
route();
