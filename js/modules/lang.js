import { EN, PATRONES } from '../i18n/en.js';
const KEY = 'ydl-lang';
let actual = 'es';
export const lang = () => actual;
export function initLang() {
  try { const g = localStorage.getItem(KEY); if (g === 'en' || g === 'es') actual = g; } catch { /* sin almacenamiento */ }
  document.documentElement.lang = actual;
}
export function setLang(l) {
  actual = l === 'en' ? 'en' : 'es';
  try { localStorage.setItem(KEY, actual); } catch { /* sin almacenamiento */ }
  document.documentElement.lang = actual;
}
export const t = (s) => {
  if (actual === 'es' || typeof s !== 'string') return s;
  const k = s.trim();
  if (!k) return s;
  if (Object.hasOwn(EN, k)) return s.replace(k, () => EN[k]);
  for (const [re, fn] of PATRONES) { const m = k.match(re); if (m) return s.replace(k, () => fn(m, t)); }
  return s;
};
const ATTRS = ['alt', 'aria-label', 'title', 'placeholder'];
export function traducir(root) {
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (/^(SCRIPT|STYLE|NOSCRIPT)$/.test(n.parentNode.nodeName) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) });
  for (let n = w.nextNode(); n; n = w.nextNode()) { n.__es ??= n.data; const v = actual === 'es' ? n.__es : t(n.__es); if (n.data !== v) n.data = v; }
  root.querySelectorAll(ATTRS.map((a) => `[${a}]`).join(',')).forEach((el) => {
    el.__es ??= {};
    ATTRS.forEach((a) => { if (!el.hasAttribute(a)) return; el.__es[a] ??= el.getAttribute(a); const v = actual === 'es' ? el.__es[a] : t(el.__es[a]); if (el.getAttribute(a) !== v) el.setAttribute(a, v); });
  });
}
