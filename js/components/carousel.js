import { html } from '../utils/dom.js';
import { foto } from './foto.js';
import { CONVOCATORIAS } from '../data/convocatorias.js';
const ESTADO = { abierta: 'ABIERTA', proxima: 'PRÓXIMAMENTE', cerrada: 'CERRADA' };
export function carousel() {
  const items = CONVOCATORIAS.filter((c) => c.estado !== 'cerrada');
  const multi = items.length > 1;
  const slide = (c, i) => html`<article class="slide${i % 2 ? ' alt' : ''}" role="group" aria-roledescription="diapositiva" aria-label="${i + 1} de ${items.length}">${foto(c.imagen, '', { sizes: '100vw', clase: 'slide-bg' })}<div><span class="tag">${ESTADO[c.estado]}</span><h2>${c.titulo}</h2><p>${c.resumen}</p></div><a class="btn light" href="#convocatorias">Ver convocatoria</a></article>`;
  return html`<section class="car" aria-roledescription="carrusel" aria-label="Convocatorias vigentes" data-multi="${multi}">
    <div class="track" tabindex="0">${items.length ? items.map(slide) : html`<article class="slide"><div><h2>Nuevas convocatorias</h2><p>Las publicaremos aquí.</p></div></article>`}</div>
    ${multi ? html`<div class="ctrl"><button type="button" data-d="-1" aria-label="Anterior">‹</button><span class="dots">${items.map((_, i) => html`<button type="button" data-i="${i}" aria-label="Ir a la convocatoria ${i + 1}"></button>`)}</span><button type="button" data-d="1" aria-label="Siguiente">›</button><button type="button" id="pp" aria-label="Pausar rotación automática">❚❚</button></div>` : ''}
  </section>`;
}
