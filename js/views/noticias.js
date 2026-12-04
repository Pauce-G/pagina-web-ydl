import { html } from '../utils/dom.js';
import { pageHero } from '../components/page-hero.js';
import { bento, newsTile } from '../components/bento.js';
import { initFilters } from '../modules/filters.js';
import { NOTICIAS, CATEGORIAS } from '../data/noticias.js';
export const title = 'Noticias y actividades';
export const render = () => html`${pageHero({ eyebrow: 'Noticias y actividades', titulo: 'Lo que está pasando en YDL', imagen: 'estudio-noche' })}
<div class="wrap sub">
<div class="chips" role="group" aria-label="Filtrar">${CATEGORIAS.map((c, i) => html`<button type="button" data-f="${c}" aria-pressed="${i === 0}">${c}</button>`)}</div>
<div class="bento" id="lista">${NOTICIAS.map((n) => newsTile(n, 's12'))}</div>
<section class="sec">${bento(html`<div class="bt blue s12 row"><div><h3>¿Tienes una actividad o novedad para compartir?</h3><p>Escríbenos y la publicaremos si encaja con el proyecto.</p></div><div class="bt-actions"><a class="btn light" href="#contacto">Contactar</a></div></div>`, 'compact')}</section>
</div>`;
export const mount = (root) => initFilters(root);
