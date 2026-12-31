// Command-line simulator. node tools/sim.mjs <spirit[+aspect],...> [adversary[:level]] [games] [--seed=1] [--boards=AB] [--scenario=thin-soil] [--log]
import { readFileSync } from 'node:fs';
import { loadEngine, runBatch, readReplay, wilson, REASONS, LOSS_REASONS } from '../web/js/engine.js';
import { tell, readState } from '../web/js/story.js';
import { applyAspect, scriptFor } from '../web/js/compile.js';

const dir = new URL('../web/', import.meta.url);
const json = f => { try { return JSON.parse(readFileSync(new URL(`data/${f}.json`, dir))); } catch (e) { if (e.code === 'ENOENT') return []; throw e; } };
export const data = Object.fromEntries(['cards', 'spirits', 'aspects', 'fear', 'blight', 'boards', 'adversaries', 'scenarios', 'weights', 'scripts'].map(f => [f, json(f)]));
export const engine = await loadEngine(readFileSync(new URL('engine.wasm', dir)));
export function config(who, vs = 'none', extra = {}) {
  const spirits = who.split(',').map(w => {
    const [id, asp] = w.split('+');
    const s = data.spirits.find(x => x.id.startsWith(id));
    if (!s) throw new Error(`no spirit ${id}`);
    const aspect = asp && data.aspects.find(a => a.spirit === s.id && a.id.includes(asp));
    if (asp && !aspect) throw new Error(`no aspect ${asp} for ${s.name}`);
    return applyAspect(s, aspect);
  });
  const [a, lv = 0] = vs.split(':');
  const table = data.scenarios.find(x => x.id === extra.scenario);
  if (extra.scenario && !table) throw new Error(`no scenario ${extra.scenario}`);
  const scripts = who.split(',').map((w, k) => (extra.free ? null : scriptFor(data.scripts, spirits[k].id, (w.split('+')[1] && data.aspects.find(x => x.spirit === spirits[k].id && x.id.includes(w.split('+')[1])).id) || '', extra.script)));
  return { scripts, spirits, boards: [...(extra.boards || 'ABCD')].slice(0, spirits.length), adversary: data.adversaries.find(x => x.id === a), level: +lv, ...(table && { rules: table.rules, setup: table.setup, hooks: table.hooks, deck: table.deck }), ...extra.cfg };
}
if (import.meta.url === `file://${process.argv[1]}`) {
  const flags = Object.fromEntries(process.argv.filter(a => a.startsWith('--')).map(a => a.slice(2).split('=')));
  const [who = 'river', vs = 'none', games = 100] = process.argv.slice(2).filter(a => !a.startsWith('--'));
  const t = Date.now();
  const out = runBatch(engine, config(who, vs, { boards: flags.boards, scenario: flags.scenario, free: 'free' in flags, script: flags.script, cfg: { brain: flags.brain ? Object.fromEntries(flags.brain.split(',').map(x => x.split(':')).map(([k, v]) => [k, +v])) : undefined } }), data, { games: +games, seed: +(flags.seed || 1), log: 'log' in flags });
  const wins = out.rows.filter(r => r.win).length;
  const [p, a, b] = wilson(wins, out.rows.length);
  const avg = k => (out.rows.reduce((s, r) => s + r[k], 0) / out.rows.length).toFixed(1);
  console.log(`${who} vs ${vs}: ${(p * 100).toFixed(0)}% (${(a * 100).toFixed(0)}-${(b * 100).toFixed(0)}), turns ${avg('turns')}, fear ${avg('fear')}, blight ${avg('blight')}, ${Date.now() - t} ms`);
  const why = {};
  for (const r of out.rows) { const k = (r.win ? REASONS : LOSS_REASONS)[r.reason] || `? ${r.reason}`; why[k] = (why[k] || 0) + 1; }
  console.log(why);
  if ('cards' in flags) for (const c of out.cards.filter(x => x.held || x.innate).sort((x, y) => y.used - x.used).slice(0, 40)) console.log(c.name, c);
  if (out.replay) for (const s of readReplay(out.replay, out.game.size)) {
    const st = readState(s.state, out.game);
    console.log(s.events.map(e => tell(e, out.game)?.text ?? `(${e.code}:${e.a},${e.b},${e.c})`).join('\n'));
    console.log(`   == ${['setup', 'planned', 'ravaged', 'invaders done', 'turn end', 'fast done', 'end'][s.tag]} fear ${st.fear}/${st.fearCards} T${st.terror} pool ${st.pool} | ${st.players.map(p => `E${p.energy} tracks ${p.energyShown}/${p.playsShown} el ${p.elements.join('')}`).join(' ; ')}`);
    console.log('   ' + st.lands.filter(l => l.num).map(l => `${l.name}${l.num}${l.terrain}:` + ['e', 't', 'c', 'dahan', 'blight', 'beasts', 'disease', 'wilds', 'badlands', 'strife', 'defend'].filter(k => l[k]).map(k => `${l[k]}${{ dahan: 'D', blight: 'B', beasts: 'be', disease: 'di', wilds: 'w', badlands: 'bad', strife: 's', defend: 'def' }[k] || k.toUpperCase()}`).join('') + l.presence.map((n, p) => (n ? `p${p + 1}x${n}` : '')).join('')).join(' '));
  }
}
