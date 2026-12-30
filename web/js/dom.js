export const $ = (q, el = document) => el.querySelector(q);
export const $$ = (q, el = document) => [...el.querySelectorAll(q)];
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export const pct = v => `${Math.round(v * 100)}%`;
export const SEAT = ['#ff7d5c', '#f1c968', '#c99cff', '#7fe0ff'];
let t = 0;
export function toast(text) { const el = $('#toast'); el.textContent = text; clearTimeout(t); t = setTimeout(() => { el.textContent = ''; }, 4500); }
export const options = (list, value) => list.map(([v, n]) => `<option value="${esc(v)}"${String(v) === String(value) ? ' selected' : ''}>${esc(n)}</option>`).join('');
export const groupBy = (list, key) => { const m = new Map(); for (const x of list) { const k = key(x); if (!m.has(k)) m.set(k, []); m.get(k).push(x); } return m; };
export const bar = (name, v, { lo, hi, text, color, me, id } = {}) => `<div class="b${me ? ' me' : ''}"><span>${id ? `<button data-pick="${esc(id)}">${esc(name)}</button>` : esc(name)}</span><i><u style="width:${(v * 100).toFixed(1)}%${color ? `;--c:${color}` : ''}"></u>${lo !== undefined ? `<s style="left:${(lo * 100).toFixed(1)}%;width:${((hi - lo) * 100).toFixed(1)}%"></s>` : ''}</i><em>${esc(text ?? pct(v))}</em></div>`;
