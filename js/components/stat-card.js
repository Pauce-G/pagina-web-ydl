import { html } from '../utils/dom.js';
export const statCard = ({ valor, etiqueta }) => html`<div class="card stat lift"><b>${valor}</b><span>${etiqueta}</span></div>`;
