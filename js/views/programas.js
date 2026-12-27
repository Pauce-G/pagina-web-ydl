import { html } from '../utils/dom.js';
import { pageHero } from '../components/page-hero.js';
import { faq } from '../components/faq.js';
import { marquee } from '../components/marquee.js';
import { bento, secHead, textTile, photoTile, pasoTile, labTile, convTile, incluyeTile } from '../components/bento.js';
import { LABS, RECORRIDO, CALENDARIO, FORMATOS } from '../data/programas.js';
import { CONVOCATORIAS } from '../data/convocatorias.js';
export const title = 'Programas y convocatorias';
const item = (r) => (r.url ? html`<a href="${r.url}" target="_blank" rel="noopener">${r.texto}</a>` : r);
const lista = (l) => l.length ? html`<ul class="ck">${l.map((r) => html`<li>${item(r)}</li>`)}</ul>` : html`<p class="note">Se publicarán con las bases.</p>`;
const hito = (t) => t.replace(/^(Laboratorio de diálogo \d).*$/, '$1');
const conv = (c) => html`<div class="conv-block">${bento([
  convTile(c, 0, true),
  textTile({ cls: 's5', variante: 'line', eyebrow: 'Requisitos', titulo: 'Qué necesitas', extra: lista(c.requisitos) }),
  textTile({ cls: 's5', variante: 'line', eyebrow: 'Documentos', titulo: 'Dónde revisar la convocatoria', extra: lista(c.documentos) }),
  c.incluye.map((i) => incluyeTile(i)),
  c.faq.length ? html`<div class="bt line s12"><h3>Preguntas frecuentes</h3><div class="faq-cols">${faq(c.faq)}</div></div>` : '',
])}</div>`;
export const render = () => html`${pageHero({ eyebrow: 'Programas y actividades', titulo: 'Aprender, crear, implementar, multiplicar', lead: 'YDL no termina en el aula: los participantes convierten lo aprendido en planes de acción comunitaria y campañas digitales.', imagen: 'equipo-laptop' })}
<div class="wrap sub flush">
<section aria-labelledby="t-ruta">
  <h2 class="vh" id="t-ruta">El recorrido</h2>
  ${bento(RECORRIDO.map(pasoTile), 'compact')}
</section>
<section class="sec" aria-labelledby="t-labs">
  ${secHead({ id: 't-labs', eyebrow: 'Formación', titulo: 'Los 3 laboratorios de diálogo' })}
  ${bento(LABS.map((l, i) => labTile(l, i, 's4')))}
</section>
<section class="sec" aria-labelledby="t-cal">
  ${secHead({ id: 't-cal', eyebrow: 'Calendario previsto', titulo: 'Un año de formación y acción', lead: 'Fechas del plan del proyecto; pueden ajustarse.' })}
  ${bento([
    html`<div class="bt line s7"><ol class="tl">${CALENDARIO.map((c) => html`<li><b>${c.fecha}</b><br>${hito(c.hito)}</li>`)}</ol></div>`,
    photoTile({ cls: 's5', imagen: 'preparacion-joven', pos: '50% 35%', titulo: 'Aprender haciendo', texto: 'Cada Lab termina en práctica con otras y otros jóvenes.' }),
  ])}
</section>
</div>
${marquee(FORMATOS, 'Formatos de acción comunitaria')}
<div class="wrap sub-end">
<section class="sec" id="convocatorias" aria-labelledby="t-conv">
  ${secHead({ id: 't-conv', eyebrow: 'Convocatorias', titulo: 'Participa en YDL Bolivia', lead: 'La convocatoria 2026–2027 ya cerró. Aquí quedan las bases como referencia para la próxima apertura.' })}
  ${CONVOCATORIAS.map(conv)}
</section>
</div>`;
