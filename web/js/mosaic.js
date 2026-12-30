// Draws a board as a mosaic of lands: weighted Voronoi cells whose shared edges are roughened the same way on both sides.
export const W = 1.24, H = 1; // land area in board units; the sea lies to the left

export function cells(pts) {
  return pts.map((p, i) => {
    let poly = [[0, 0, -1], [W, 0, -2], [W, H, -3], [0, H, -4]]; // each corner carries the id of the edge that starts there
    for (let j = 0; j < pts.length && poly.length; j++) {
      if (j === i) continue;
      const q = pts[j];
      const nx = q[0] - p[0], ny = q[1] - p[1];
      const c = (q[0] ** 2 + q[1] ** 2 - (q[2] || 0) - p[0] ** 2 - p[1] ** 2 + (p[2] || 0)) / 2;
      const side = v => c - v[0] * nx - v[1] * ny;
      const out = [];
      for (let k = 0; k < poly.length; k++) {
        const a = poly[k], b = poly[(k + 1) % poly.length];
        const sa = side(a), sb = side(b);
        if (sa >= 0) out.push(a);
        if (sa >= 0 !== sb >= 0) {
          const t = sa / (sa - sb);
          out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, sa >= 0 ? j : a[2]]);
        }
      }
      poly = out;
    }
    return poly;
  });
}

export function borders(polys) {
  return polys.map(poly => {
    const row = {};
    poly.forEach((a, k) => { const b = poly[(k + 1) % poly.length]; row[a[2]] = (row[a[2]] || 0) + Math.hypot(b[0] - a[0], b[1] - a[1]); });
    return row;
  });
}

const hash = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
function rough(a, b, seed, amp) {
  // Points from a to b, displaced sideways; the result is the same whichever end you start from.
  const flip = a[0] > b[0] || a[0] === b[0] && a[1] > b[1];
  const [s, e] = flip ? [b, a] : [a, b];
  const dx = e[0] - s[0], dy = e[1] - s[1];
  const len = Math.hypot(dx, dy);
  const n = Math.max(2, Math.round(len / 0.05));
  const pts = [];
  for (let k = 1; k < n; k++) {
    const t = k / n;
    const w = (hash(seed * 31 + k) - 0.5) * 2 * amp * Math.min(1, len * 4) * Math.sin(Math.PI * t) ** 0.5;
    pts.push([s[0] + dx * t - dy / len * w, s[1] + dy * t + dx / len * w]);
  }
  return flip ? pts.reverse() : pts;
}

/** Outline of every land as an SVG path, scaled by k and shifted by x, y. */
export function paths(pts, k, ox, oy) {
  const polys = cells(pts);
  return polys.map((poly, i) => {
    const out = [];
    poly.forEach((a, n) => {
      const b = poly[(n + 1) % poly.length];
      const seed = a[2] >= 0 ? Math.min(i, a[2]) * 17 + Math.max(i, a[2]) : 200 + a[2] * -3 + i;
      out.push(a, ...rough(a, b, seed, a[2] === -4 ? 0.045 : a[2] < 0 ? 0.012 : 0.02));
    });
    const q = out.map(v => [ox + v[0] * k, oy + v[1] * k]);
    // Smooth through midpoints.
    const mid = (u, v) => [(u[0] + v[0]) / 2, (u[1] + v[1]) / 2];
    let d = '';
    q.forEach((v, n) => {
      const nx = q[(n + 1) % q.length];
      const m = mid(v, nx);
      d += n ? `Q${v[0].toFixed(1)} ${v[1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}` : `M${m[0].toFixed(1)} ${m[1].toFixed(1)}`;
    });
    const m = mid(q[0], q[1]);
    return `${d}Q${q[0][0].toFixed(1)} ${q[0][1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}Z`;
  });
}

export function centre(poly) {
  let a = 0, x = 0, y = 0;
  poly.forEach((p, k) => { const q = poly[(k + 1) % poly.length]; const c = p[0] * q[1] - q[0] * p[1]; a += c; x += (p[0] + q[0]) * c; y += (p[1] + q[1]) * c; });
  return [x / (3 * a), y / (3 * a)];
}
