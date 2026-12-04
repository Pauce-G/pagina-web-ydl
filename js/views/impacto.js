import { html } from '../utils/dom.js';
import { pageHero } from '../components/page-hero.js';
import { boton } from '../components/boton.js';
import { bento, secHead, photoTile, sedeTile, ctaTile } from '../components/bento.js';
import { EMBUDO, CIUDADES } from '../data/impacto.js';
export const title = 'Impacto';
export const render = () => html`${pageHero({ eyebrow: 'Impacto', titulo: 'Del aula a la comunidad', lead: 'Estas son las metas del proyecto. Se actualizarán con resultados reales conforme avance la implementación.', imagen: 'dialogo-circulo' })}
<div class="wrap sub">
<section aria-labelledby="t-embudo">
  ${secHead({ id: 't-embudo', eyebrow: 'Metas', titulo: 'De jóvenes a comunidades' })}
  ${bento([
    html`<div class="bt line s8"><div class="bars">${EMBUDO.map((f) => html`<div class="bar2" style="width:${f.ancho}%;min-width:max-content">${f.texto}</div>`)}</div></div>`,
    photoTile({ cls: 's4', imagen: 'equipo-laptop', pos: '45% 45%' }),
    html`<div class="bt blue s12 row"><div><h3>Informes y publicaciones</h3><p>Aquí se publicarán en PDF la línea base, los informes de avance y el informe final.</p></div><div class="bt-actions">${boton({ href: '', texto: 'Línea base', ghost: true, oscuro: true })}${boton({ href: '', texto: 'Informe de avance', ghost: true, oscuro: true })}${boton({ href: '', texto: 'Informe final', ghost: true, oscuro: true })}</div></div>`,
  ])}
</section>
<section class="sec" aria-labelledby="t-ciudades">
  ${secHead({ id: 't-ciudades', eyebrow: 'Territorio', titulo: 'Iniciativas por ciudad' })}
  ${bento(CIUDADES.map((c) => sedeTile(c, '--')))}
</section>
<section class="sec">${bento(ctaTile('estudio-noche', 'Sé parte de la próxima cohorte', 'Revisa los requisitos y postula cuando se abra la convocatoria.'))}</section>
</div>`;
