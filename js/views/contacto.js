import { html } from '../utils/dom.js';
import { pageHero } from '../components/page-hero.js';
import { social } from '../components/social.js';
import { bento } from '../components/bento.js';
import { CIUDADES_VOLUNTARIADO } from '../data/equipo.js';
import { faq } from '../components/faq.js';
import { CORREO, WHATSAPP, PREGUNTAS } from '../data/contacto.js';
import { svg } from '../components/icons.js';
export const title = 'Contacto';
/** Contacto = tres formas de llegar a YDL: escribir directo, redes y ciudades. */
export const render = () => html`${pageHero({ eyebrow: 'Contacto', titulo: 'Conecta con YDL', lead: 'Consultas sobre la convocatoria, alianzas o prensa.', imagen: 'equipo-laptop' })}
<div class="wrap sub">
${bento([
  html`<div class="bt blue s7 directo"><h3>Escríbenos</h3><p>Respondemos consultas sobre la convocatoria, alianzas y prensa.</p><ul class="direct"><li><a href="${WHATSAPP.url}" target="_blank" rel="noopener">${svg('whatsapp')}<span><small>WhatsApp</small>${WHATSAPP.visible}</span></a></li><li><a href="mailto:${CORREO}">${svg('mail')}<span><small>Correo</small>${CORREO}</span></a></li></ul><p class="note">Al escribirnos aceptas nuestra <a href="#privacidad">política de privacidad</a>.</p></div>`,
  html`<div class="bt mint s5"><h3>Redes sociales</h3><p>Síguenos para conocer los laboratorios y la convocatoria.</p>${social()}</div>`,
  html`<div class="bt line s12"><h3>Preguntas frecuentes</h3><div class="faq-cols">${faq(PREGUNTAS)}</div></div>`,
])}
</div>`;
