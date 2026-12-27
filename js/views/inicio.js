import { ANUNCIOS, PORTADA } from '../data/anuncios.js';
import { initPortada } from '../modules/portada.js';
import { social } from '../components/social.js';
import { html } from '../utils/dom.js';
import { foto } from '../components/foto.js';
import { bento, secHead, statTile, convTile, labsTeaser, nosotrosTeaser, newsTile } from '../components/bento.js';
import { INDICADORES } from '../data/impacto.js';
import { LABS } from '../data/programas.js';
import { CONVOCATORIAS } from '../data/convocatorias.js';
import { NOTICIAS } from '../data/noticias.js';

export const title = 'Inicio';
const vigentes = () => CONVOCATORIAS.filter((c) => c.estado !== 'cerrada');
const anuncios = () => ANUNCIOS.filter((a) => a.activo);
const anuncio = (a, i, n) => html`<div class="hero-slide anuncio ${a.tema ? `tema-${a.tema}` : ''}" role="group" aria-roledescription="diapositiva" aria-label="${i + 2} de ${n}">
  <div class="hero-grid"><div class="hero-copy"><p class="eyebrow">${a.etiqueta}</p><h2>${a.titulo}</h2><div class="hero-lead"><p>${a.texto}</p>${a.destacado ? html`<p class="an-dest">${a.destacado}</p>` : ''}${a.nota ? html`<p class="an-nota">${a.nota}</p>` : ''}</div>
  ${a.boton ? html`<div class="hero-actions"><a class="btn light" href="${a.boton.url}">${a.boton.texto}</a></div>` : ''}</div>
  <div class="an-img ${a.afiche ? 'afiche' : ''}"><img src="${a.imagen}" alt="${a.alt ?? ''}" loading="lazy" decoding="async"></div></div></div>`;
const controles = (n) => html`<div class="hero-ctrl"><button type="button" data-d="-1" aria-label="Anterior">‹</button>${Array.from({ length: n }, (_, i) => html`<button type="button" class="dot" data-i="${i}" aria-label="Diapositiva ${i + 1}"></button>`)}<button type="button" data-d="1" aria-label="Siguiente">›</button><button type="button" data-pausa aria-label="Pausar rotación automática">❚❚</button></div>`;
export const render = () => html`
<div class="hero">
  <div class="orbs" aria-hidden="true"><i></i><i></i><i></i></div>
  <div class="wrap">
  <div class="hero-slides">
  <div class="hero-slide on" role="group" aria-roledescription="diapositiva" aria-label="${1} de ${anuncios().length + 1}"><div class="hero-grid">
    <div class="hero-copy">
      <p class="eyebrow">${PORTADA.etiqueta}</p>
      <h1 tabindex="-1">${PORTADA.titulo.map((l) => html`<span class="ln"><span>${l}</span></span> `)}</h1>
      <p class="hero-lead">${PORTADA.texto}</p>
      <div class="hero-actions"><a class="btn light" href="#convocatorias">${vigentes().length ? 'Ver la convocatoria' : 'Sobre la beca'}</a><a class="btn ghost on-dark" href="#nosotros">Conocer YDL</a></div>
    </div>
    <div class="hero-visual">
      <div class="hv-back" aria-hidden="true"></div>
      <div class="hv-photo">${foto('dialogo-circulo', 'Joven conversando con un grupo en un círculo de diálogo', { prioridad: true, sizes: '(max-width: 860px) 90vw, 500px' })}</div>
      <svg class="arcs" viewBox="0 0 600 600" aria-hidden="true" focusable="false"><circle class="arc a1" cx="300" cy="300" r="292" pathLength="100"/><circle class="arc a2" cx="300" cy="300" r="268" pathLength="100"/><circle class="arc a3" cx="300" cy="300" r="244" pathLength="100"/></svg>
      <span class="bubble b1">La Paz · El Alto</span><span class="bubble b2">Cochabamba</span><span class="bubble b3">Santa Cruz</span>
    </div>
  </div></div>
  ${anuncios().map((a, i) => anuncio(a, i, anuncios().length + 1))}
  </div>
  ${anuncios().length ? controles(anuncios().length + 1) : ''}
  <div class="metas"><h2>Lo que queremos lograr</h2></div>
  </div>
  <div class="torn" aria-hidden="true"><i></i><i></i></div>
</div>
<div class="wrap">${bento(INDICADORES.map(statTile), 'strip')}
  <section class="sec" aria-labelledby="t-hacemos">
    ${secHead({ id: 't-hacemos', eyebrow: 'Qué hacemos', titulo: 'Formación que termina en la comunidad', lead: 'Conoce los laboratorios, la beca y quiénes somos.' })}
    ${bento([convTile(vigentes()[0] ?? CONVOCATORIAS[0], Math.max(0, vigentes().length - 1)), labsTeaser(LABS), nosotrosTeaser()])}
  </section>
  <section class="sec" aria-labelledby="t-comunidad">
    ${secHead({ id: 't-comunidad', eyebrow: 'Comunidad', titulo: 'Lo último en YDL', lead: 'Las novedades de la convocatoria y nuestras redes sociales.' })}
    ${bento([NOTICIAS.slice(0, 2).map((n) => newsTile(n, 's6')), html`<div class="bt mint s12 redes-inicio"><h3>Síguenos en nuestras redes sociales</h3><p>Entérate de las novedades de los laboratorios y la convocatoria.</p>${social()}</div>`])}
    <p class="note bento-note"><a href="#noticias">Ver todas las noticias</a></p>
  </section>
</div>`;

export const mount = (root) => initPortada(root);
