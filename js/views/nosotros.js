import { html } from '../utils/dom.js';
import { pageHero } from '../components/page-hero.js';
import { fundedLogos } from '../components/funded.js';
import { bento, secHead, textTile, photoTile, slimTile, videoTile, ciudadesFotos, direccionTile, areaTile, ctaTile } from '../components/bento.js';
import { PILARES, ADJETIVOS } from '../data/nosotros.js';
import { DIRECCION, AREAS } from '../data/equipo.js';
export const title = 'Nosotros';
const ICONOS_PILARES = ['chat', 'globe', 'flag', 'bulb', 'mic', 'chip', 'users'];
const chips = (l) => html`<div class="chip-list">${l.map((x) => html`<span class="chip">${x}</span>`)}</div>`;
export const render = () => html`${pageHero({ eyebrow: 'Nosotros', titulo: 'Jóvenes que saben dialogar, analizar y actuar', lead: 'YDL nace para pasar de jóvenes que opinan a jóvenes que saben dialogar, analizar y actuar.', imagen: 'dialogo-circulo' })}
<div class="wrap sub">
<section aria-labelledby="t-desafio">
  <h2 class="vh" id="t-desafio">El desafío</h2>
  ${bento([
    textTile({ cls: 's8', variante: 'blue', eyebrow: '1 · El desafío', titulo: 'Una generación activa, pocos espacios de diálogo', texto: 'Bolivia tiene una generación joven enorme y activa, pero enfrenta desinformación, polarización, pérdida de confianza en las instituciones y dificultad para dialogar entre perspectivas distintas.' }),
    photoTile({ cls: 's4 short', imagen: 'grupo-jovenes', pos: '50% 40%' }),
  ], 'snug')}
</section>
<section class="sec" aria-labelledby="t-concepto">
  ${secHead({ id: 't-concepto', eyebrow: '2 · Qué enseñamos', titulo: 'Diálogo, liderazgo y tecnología' })}
  ${bento([
    photoTile({ cls: 's5 r7 tall', imagen: 'equipo-laptop', pos: '40% 45%', eyebrow: 'Cómo somos', titulo: 'Una experiencia que trasciende el aula y llega a las comunidades', extra: chips(ADJETIVOS) }),
    PILARES.map((p, i) => slimTile(p, i, ICONOS_PILARES[i])),
  ], 'snug slimgrid')}
</section>
<section class="sec" aria-labelledby="t-f250">
  <h2 class="vh" id="t-f250">Freedom 250</h2>
  ${bento([
    textTile({ cls: 's8', variante: 'green', eyebrow: '3 · La idea que nos guía', titulo: '250 años de una idea', texto: 'Libertad de expresión, participación ciudadana, debate democrático, convivencia y responsabilidad. YDL lleva estos principios a las conversaciones que los jóvenes enfrentan hoy y fortalece los vínculos Bolivia–Estados Unidos.' }),
    photoTile({ cls: 's4 short', imagen: 'grupo-jovenes-negocio', pos: '60% 50%' }),
  ], 'snug')}
</section>
<section class="sec" aria-labelledby="t-equipo">
  ${secHead({ id: 't-equipo', eyebrow: '4 · Quiénes lo hacen', titulo: 'Equipo y voluntariado', lead: 'Una dirección, tres áreas de trabajo y voluntarias y voluntarios en tres ciudades.' })}
  ${bento([
    direccionTile(DIRECCION, 's12'),
    AREAS.map((a) => areaTile(a, 's4')),
  ], 'snug equipo-bento')}
  ${bento([
    videoTile('s4 r2'),
    ciudadesFotos('s4'),
    html`<div class="bt line aliados-t s4"><span class="tag o">5 · Quiénes nos apoyan</span><h3>Aliados y financiamiento</h3><p>Proyecto financiado por la Embajada de los Estados Unidos de América, con la participación de Inspira Alumni Bolivia.</p>${fundedLogos()}</div>`,
  ], 'snug vol-bento')}
</section>
<section class="sec">${bento(ctaTile('equipo-laptop', 'Sé parte de YDL', 'Revisa los requisitos y postula antes del cierre de la convocatoria.'))}</section>
</div>`;
