import { html } from '../utils/dom.js';
export const marquee = (items, etiqueta) => html`<section class="marquee" aria-label="${etiqueta}"><div class="mq-view"><div class="mq-track">
  <ul>${items.map((i) => html`<li>${i}</li>`)}</ul><ul aria-hidden="true">${items.map((i) => html`<li>${i}</li>`)}</ul></div></div></section>`;
