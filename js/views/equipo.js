import { html } from '../utils/dom.js';
import { pageHero } from '../components/page-hero.js';
import { bento, secHead } from '../components/bento.js';
import { boton } from '../components/boton.js';
import { organico } from '../modules/organico.js';
import { FUNDADORAS, PERSONAS, AREAS_RESUMEN, VOLUNTARIOS, iniciales } from '../data/personas.js';

export const title = 'Nuestro equipo';
const cara = (p) => p.foto ? html`<img class="og-face" src="${p.foto}" alt="${p.nombre}" loading="lazy">` : html`<span class="og-face" aria-hidden="true">${p.nombre ? iniciales(p.nombre) : '+'}</span>`;

export const render = () => html`${pageHero({ eyebrow: 'Nuestro equipo', titulo: 'Una visión compartida, un equipo comprometido', lead: 'Conoce a las fundadoras y las áreas que hacen posible YDL Bolivia.', imagen: 'equipo-laptop' })}
<div class="wrap sub og">
<section>${secHead({ eyebrow: 'Las fundadoras', titulo: 'Cuatro impulsoras de YDL' })}
  ${bento(FUNDADORAS.map((f, i) => html`<article class="bt ${['blue', 'mint', 'green', 'line'][i]} og-person s3">${cara(f)}<h3>${f.nombre}</h3><p>${f.cargo}</p></article>`), 'snug')}</section>
<section class="sec">${secHead({ eyebrow: 'Por área', titulo: 'Cargos y responsabilidades' })}
  <div class="n-nav" role="group" aria-label="Filtrar por área">${['Todas', ...AREAS_RESUMEN.map((a) => a.nombre)].map((n, i) => html`<button type="button" data-area="${i ? n : ''}" aria-pressed="${i ? 'false' : 'true'}">${n}</button>`)}</div>
  ${AREAS_RESUMEN.map(({ nombre: area }) => html`<div class="og-area" data-de="${area}"><h3 class="og-area-t">${area}</h3>
  ${bento(PERSONAS.filter((p) => p.area === area).map((p) => html`<article class="bt line og-person s3">${cara(p)}<h3>${p.nombre || 'Por confirmar'}</h3><p><b>${p.cargo}</b></p><p>${p.detalle}</p></article>`), 'snug')}</div>`)}
</section>
<section class="sec">${secHead({ eyebrow: 'Voluntariado', titulo: 'Voluntarias y voluntarios' })}
  ${bento(VOLUNTARIOS.map((v) => html`<article class="bt line og-person s3">${cara(v)}<h3>${v.nombre}</h3></article>`), 'snug')}
  <p class="og-center">${boton({ href: '#nosotros', texto: 'Volver a Nosotros' })}</p></section></div>`;

export function mount(root) {
  const botones = root.querySelectorAll('[data-area]');
  botones.forEach((b) => b.addEventListener('click', () => {
    botones.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    root.querySelectorAll('[data-de]').forEach((c) => {
      c.hidden = !!b.dataset.area && c.dataset.de !== b.dataset.area;
      c.classList.remove('og-wait');
    });
  }));
  organico(root);
}
