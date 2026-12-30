// Finds a drawing of each board whose touching lands match the printed adjacency. Writes "at" into web/data/boards.json.
import { readFileSync, writeFileSync } from 'node:fs';
import { cells, borders, W, H } from '../web/js/mosaic.js';
const file = new URL('../web/data/boards.json', import.meta.url);
const boards = JSON.parse(readFileSync(file));
let s = 7;
const rnd = () => { s = (s * 48271) % 2147483647; return s / 2147483647; };
for (const [name, b] of Object.entries(boards)) {
  const adj = new Set(b.internal_adjacencies.map(([x, y]) => `${Math.min(x, y)}-${Math.max(x, y)}`));
  const outer = new Set(b.envelope);
  const cost = pts => {
    const polys = cells(pts);
    let c = 0;
    const br = borders(polys);
    for (let i = 0; i < 8; i++) {
      if (polys[i].length < 3) return 1e9;
      let area = 0;
      polys[i].forEach((p, k) => { const q = polys[i][(k + 1) % polys[i].length]; area += p[0] * q[1] - q[0] * p[1]; });
      c += Math.max(0, 0.1 - Math.abs(area) / 2) * 60;
      const xs = polys[i].map(p => p[0]), ys = polys[i].map(p => p[1]);
      const ratio = (Math.max(...xs) - Math.min(...xs)) / (Math.max(...ys) - Math.min(...ys));
      c += Math.max(0, Math.abs(Math.log(ratio)) - 0.6) * 1.5;
      const sea = br[i][-4] || 0;
      if (i < 3) c += Math.max(0, 0.2 - sea) * 20; else c += sea ? 2 + sea * 20 : 0;
      const land = (br[i][-1] || 0) + (br[i][-2] || 0) + (br[i][-3] || 0);
      if (outer.has(i + 1)) c += land ? 0 : 1; else c += land ? 1 + land * 5 : 0;
      for (let j = i + 1; j < 8; j++) {
        const n = br[i][j] || 0;
        if (adj.has(`${i + 1}-${j + 1}`)) c += Math.max(0, 0.1 - n) * 25 + (n ? 0 : 3); else c += n ? 3 + n * 25 : 0;
      }
    }
    return c;
  };
  let best = null, bc = 1e9;
  for (let run = 0; run < 24 && bc > 0.5; run++) {
    let p = Array.from({ length: 8 }, (_, i) => [i < 3 ? 0.2 : 0.4 + rnd() * 0.8, i < 3 ? (0.17 + 0.33 * i) : rnd(), 0]);
    let c = cost(p);
    for (let k = 0; k < 14000; k++) {
      const t = 1.2 * (1 - k / 14000) ** 2 + 0.001;
      const i = Math.floor(rnd() * 8), q = p.map(v => [...v]);
      const step = 0.02 + 0.25 * t;
      q[i][0] = Math.min(W, Math.max(0, q[i][0] + (rnd() - 0.5) * step));
      q[i][1] = Math.min(H, Math.max(0, q[i][1] + (rnd() - 0.5) * step));
      q[i][2] = Math.min(0.06, Math.max(-0.06, q[i][2] + (rnd() - 0.5) * 0.02));
      const d = cost(q);
      if (d < c || rnd() < Math.exp((c - d) / t)) { p = q; c = d; }
      if (c < bc) { bc = c; best = p; }
    }
  }
  b.at = best.map(v => v.map(x => +x.toFixed(3)));
  console.log(name, bc.toFixed(2));
}
writeFileSync(file, `{\n${Object.entries(boards).map(([k, v]) => `"${k}": ${JSON.stringify(v)}`).join(',\n')}\n}\n`);
