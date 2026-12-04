import { html } from '../utils/dom.js';
import { foto } from './foto.js';
export const newsCard = (n) => html`<article class="card lift" data-cat="${n.categoria}"><div class="media" style="--ar:16/9">${foto(n.imagen, '', { sizes: '(max-width: 860px) 100vw, 33vw' })}</div><span class="tag o">${n.categoria}</span><h3 style="margin-top:10px">${n.titulo}</h3><p style="margin:0;color:var(--muted)">${n.resumen}</p></article>`;
