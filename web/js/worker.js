import { loadEngine, runBatch } from './engine.js';
let engine;
self.onmessage = async e => {
  const m = e.data;
  if (m.wasm) { engine = await loadEngine(m.wasm); self.postMessage('ready'); return; }
  try {
    const r = runBatch(engine, m.cfg, m.data, m.opt);
    self.postMessage({ id: m.id, out: { rows: r.rows, cards: r.cards.filter(c => c.held || c.used || c.seen), replay: r.replay } });
  } catch (x) { self.postMessage({ id: m.id, error: x.message }); }
};
