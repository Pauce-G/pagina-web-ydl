import { SITE } from '../data/site.js';
import { html } from '../utils/dom.js';
export function initNav({ list, nav, btn }) {
  list.innerHTML = SITE.menu.map((m) => html`<li><a href="#${m.id}">${m.texto}</a></li>`).map((x) => x.s).join('');
  btn.addEventListener('click', () => { const o = nav.classList.toggle('open'); btn.setAttribute('aria-expanded', String(o)); });
  return { cerrar: () => { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }, marcar: (id) => list.querySelectorAll('a').forEach((a) => (a.getAttribute('href') === `#${id}` ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'))) };
}
