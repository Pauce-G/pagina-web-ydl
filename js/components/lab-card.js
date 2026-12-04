import { html } from '../utils/dom.js';
import { icono } from './icons.js';
const ICON = ['globe', 'users', 'chat'];
export const labCard = ({ codigo, titulo, descripcion }, i = 0) => html`<article class="card soft lift">${icono(ICON[i % 3])}<span class="tag o">${codigo}</span><h3 style="margin-top:12px">${titulo}</h3><p style="margin:0;color:var(--muted)">${descripcion}</p></article>`;
