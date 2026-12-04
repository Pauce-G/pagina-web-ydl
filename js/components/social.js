import { html } from '../utils/dom.js';
import { svg } from './icons.js';
import { REDES } from '../data/social.js';
export const social = () => html`<ul class="social">${REDES.map((r) => html`<li>${r.url
  ? html`<a class="social-btn" href="${r.url}" target="_blank" rel="noopener" aria-label="${r.nombre} de YDL Bolivia">${svg(r.id)}<span>${r.nombre}</span></a>`
  : html`<span class="social-btn off" aria-disabled="true">${svg(r.id)}<span>${r.nombre}</span><small>Próximamente</small></span>`}</li>`)}</ul>`;
