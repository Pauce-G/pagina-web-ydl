import { html } from '../utils/dom.js';
import { foto } from '../components/foto.js';
import { bento, secHead, statTile, convTile, labsTeaser, nosotrosTeaser, postTile, newsTile } from '../components/bento.js';
import { INDICADORES } from '../data/impacto.js';
import { LABS } from '../data/programas.js';
import { CONVOCATORIAS } from '../data/convocatorias.js';
import { NOTICIAS } from '../data/noticias.js';
import { PUBLICACIONES, PUBLICACIONES_DE_EJEMPLO } from '../data/social.js';
export const title = 'Inicio';
const vigentes = () => CONVOCATORIAS.filter((c) => c.estado !== 'cerrada');
export const render = () => html`
<div class="hero">
  <div class="orbs" aria-hidden="true"><i></i><i></i><i></i></div>
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <p class="eyebrow">Freedom 250 Edition</p>
      <h1 tabindex="-1"><span class="ln"><span>El diálogo</span></span> <span class="ln"><span>también es</span></span> <span class="ln"><span>una forma</span></span> <span class="ln"><span>de liderar</span></span></h1>
      <p class="hero-lead">Youth Dialogue Labs Bolivia es un espacio de formación y acción para jóvenes de 18 a 30 años en La Paz, El Alto, Cochabamba y Santa Cruz. No formamos solo participantes: formamos multiplicadores.</p>
      <div class="hero-actions"><a class="btn light" href="#convocatorias">Ver la convocatoria</a><a class="btn ghost on-dark" href="#nosotros">Conocer YDL</a></div>
    </div>
    <div class="hero-visual">
      <div class="hv-back" aria-hidden="true"></div>
      <div class="hv-photo">${foto('dialogo-circulo', 'Joven conversando con un grupo en un círculo de diálogo', { prioridad: true, sizes: '(max-width: 860px) 90vw, 500px' })}</div>
      <svg class="arcs" viewBox="0 0 600 600" aria-hidden="true" focusable="false"><circle class="arc a1" cx="300" cy="300" r="292" pathLength="100"/><circle class="arc a2" cx="300" cy="300" r="268" pathLength="100"/><circle class="arc a3" cx="300" cy="300" r="244" pathLength="100"/></svg>
      <span class="bubble b1">La Paz · El Alto</span><span class="bubble b2">Cochabamba</span><span class="bubble b3">Santa Cruz</span>
    </div>
  </div>
  <div class="torn" aria-hidden="true"><i></i><i></i></div>
</div>
<div class="wrap">${bento(INDICADORES.map(statTile), 'strip')}
  <section class="sec" aria-labelledby="t-hacemos">
    ${secHead({ id: 't-hacemos', eyebrow: 'Qué hacemos', titulo: 'Formación que termina en la comunidad', lead: 'Postula, conoce los Labs y descubre quiénes somos.' })}
    ${bento([convTile(vigentes()[0], Math.max(0, vigentes().length - 1)), labsTeaser(LABS), nosotrosTeaser()])}
  </section>
  <section class="sec" aria-labelledby="t-comunidad">
    ${secHead({ id: 't-comunidad', eyebrow: 'Comunidad', titulo: 'Lo último en YDL', lead: 'Las novedades de la convocatoria y nuestras publicaciones recientes.' })}
    ${bento([NOTICIAS.slice(0, 2).map((n) => newsTile(n, 's6')), PUBLICACIONES.map(postTile)])}
    <p class="note bento-note">${PUBLICACIONES_DE_EJEMPLO ? 'Publicaciones y fotos de ejemplo. ' : ''}<a href="#noticias">Ver todas las noticias</a></p>
  </section>
</div>`;
