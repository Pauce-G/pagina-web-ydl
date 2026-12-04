import { html } from '../utils/dom.js';
import { foto } from './foto.js';
export const pageHero = ({ eyebrow, titulo, lead = '', imagen, pos = 'center' }) => html`<div class="page-hero"><div class="orbs" aria-hidden="true"><i></i><i></i><i></i></div>${foto(imagen, '', { sizes: '100vw', clase: 'ph-img' })}<div class="wrap"><p class="eyebrow">${eyebrow}</p><h1 tabindex="-1">${titulo}</h1>${lead ? html`<p class="lead">${lead}</p>` : ''}</div><div class="torn" aria-hidden="true"><i></i><i></i></div></div>`;
