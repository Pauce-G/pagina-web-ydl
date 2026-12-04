const SAFE = Symbol('safe');
export const raw = (s) => ({ [SAFE]: true, s });
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const val = (x) => (Array.isArray(x) ? x.map(val).join('') : x && x[SAFE] ? x.s : esc(x));
export const html = (parts, ...vals) => raw(parts.reduce((a, p, i) => a + p + (i < vals.length ? val(vals[i]) : ''), ''));
export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
