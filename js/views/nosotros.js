import { html } from '../utils/dom.js';
import { pageHero } from '../components/page-hero.js';
import { fundedLogos } from '../components/funded.js';
import { boton } from '../components/boton.js';
import { bento, secHead, textTile, photoTile, slimTile, videoTile, ciudadesFotos, ctaTile } from '../components/bento.js';
import { organico } from '../modules/organico.js';
import { PILARES } from '../data/nosotros.js';
import { FUNDADORAS, AREAS_RESUMEN, iniciales } from '../data/personas.js';

export const title = 'Nosotros';
const ICONOS = ['chat', 'globe', 'flag', 'bulb', 'mic', 'chip', 'users'];
const VALORES = [
  ['Libertad de expresión', 'Expresar y recibir ideas sin censura previa.'],
  ['Participación ciudadana', 'Involucrarse en los asuntos públicos, más allá del voto.'],
  ['Debate democrático', 'Contrastar argumentos distintos con razones y respeto.'],
  ['Convivencia', 'Vivir en paz con personas que piensan diferente.'],
  ['Responsabilidad', 'Hacerse cargo de lo que decimos y hacemos.'],
];
const PASOS = [['desafio', 'El desafío'], ['origen', 'El origen'], ['aeif', 'Reconocimiento'], ['propuesta', 'Propuesta'], ['proposito', 'Propósito'], ['freedom', 'Freedom 250'], ['equipo', 'Equipo'], ['futuro', 'El futuro']];
const lista = (l) => html`<ul class="og-list">${l.map((x) => html`<li>${x}</li>`)}</ul>`;
const sec = (id, body) => html`<section id="n-${id}" class="sec" aria-label="${PASOS.find((p) => p[0] === id)[1]}">${body}</section>`;

export const render = () => html`${pageHero({ eyebrow: 'Nosotros', titulo: 'De una idea a una generación que transforma el diálogo', lead: 'Una iniciativa que busca convertir las voces de los jóvenes en espacios de diálogo, pensamiento crítico y liderazgo democrático.', imagen: 'dialogo-circulo' })}
<div class="wrap sub og">
<div class="n-nav" role="navigation" aria-label="Secciones de Nosotros">${PASOS.map(([id, n]) => html`<button type="button" data-go="${id}">${n}</button>`)}</div>
${sec('desafio', bento([
  textTile({ cls: 's8', variante: 'blue', eyebrow: '1 · El desafío', titulo: 'Una generación activa, pocos espacios de diálogo', texto: 'Bolivia tiene una generación joven enorme y activa, pero enfrenta desinformación, polarización, pérdida de confianza en las instituciones y dificultad para dialogar entre perspectivas distintas.', extra: html`<p class="og-quote">¿Cómo pasar de jóvenes que opinan a jóvenes que saben dialogar?</p>` }),
  photoTile({ cls: 's4', imagen: 'grupo-jovenes', pos: '50% 40%' }),
], 'snug'))}
${sec('origen', html`${secHead({ eyebrow: '2 · El origen', titulo: 'Cuatro impulsoras, una visión compartida', lead: 'YDL Bolivia nace de la iniciativa de cuatro exbecarias de programas de intercambio de la Embajada de Estados Unidos, integrantes de Inspira Alumni Bolivia.' })}
  ${bento(FUNDADORAS.map((f) => html`<a class="bt line og-person s3" href="#equipo">${f.foto ? html`<img class="og-face" src="${f.foto}" alt="${f.nombre}" loading="lazy">` : html`<span class="og-face">${iniciales(f.nombre)}</span>`}<h3>${f.nombre}</h3><p>${f.cargo}</p></a>`), 'snug')}`)}
${sec('aeif', html`${secHead({ eyebrow: '3 · Reconocimiento', titulo: 'Un proyecto ganador' })}
  ${bento([
  html`<article class="bt mint og-award s7">
    <svg viewBox="0 0 64 64" aria-hidden="true"><path fill="currentColor" d="M16 6h32v6h11v7c0 8-5 13-12 14-3 5-6 8-11 9v8h8l3 8H17l3-8h8v-8c-5-1-8-4-11-9C10 32 5 27 5 19v-7h11zm-5 12v1c0 4 2 7 5 8v-9zm37 9c3-1 5-4 5-8v-1h-5z"/><path fill="#fff" d="m32 13 3 7h7l-5.500 4.500 2 7.500-6.500-4.500-6.500 4.500 2-7.500L22 20h7z"/></svg>
    <div><h3>Alumni Engagement Innovation Fund</h3><p class="og-year">AEIF 2026</p></div></article>`,
  textTile({ cls: 's5', variante: 'line', titulo: '¿Qué es el AEIF?', texto: 'Es un fondo del Departamento de Estado de los Estados Unidos que apoya proyectos liderados por exbecarios de programas de intercambio para generar un impacto positivo en sus comunidades.' }),
], 'snug compact')}`)}
${sec('propuesta', html`${secHead({ eyebrow: '4 · Nuestra propuesta', titulo: 'Diálogo, liderazgo y tecnología', lead: 'No se trata solamente de hablar, sino de aprender a dialogar.' })}
  ${bento(PILARES.map((p, i) => slimTile(p, i, ICONOS[i], i === 6 ? 's12' : 's6')), 'snug slimgrid')}`)}
${sec('proposito', html`${secHead({ eyebrow: '5 · Nuestro propósito', titulo: 'No buscamos solo formar participantes, sino impulsar líderes' })}
  ${bento([
    textTile({ cls: 's5', variante: 'blue', titulo: 'El desafío de hoy', extra: lista(['Desinformación', 'Polarización', 'Pérdida de confianza en las instituciones', 'Dificultad para dialogar']) }),
    textTile({ cls: 's7', variante: 'mint', titulo: 'El cambio que queremos impulsar', extra: lista(['Dialogar con respeto', 'Analizar con criterio', 'Liderar con responsabilidad', 'Actuar para transformar']) }),
  ], 'snug')}`)}
${sec('freedom', html`${bento([
  textTile({ cls: 's8', variante: 'green', eyebrow: '6 · Freedom 250', titulo: '250 años de una idea', texto: 'Freedom 250 conmemora en 2026 el 250.º aniversario de la independencia de Estados Unidos. En YDL Bolivia llevamos sus valores cívicos a los desafíos que viven hoy las y los jóvenes, como la polarización y la desinformación.' }),
  photoTile({ cls: 's4', imagen: 'grupo-jovenes-negocio', pos: '60% 50%' }),
], 'snug')}
  ${bento(VALORES.map(([titulo, texto], i) => textTile({ cls: i < 3 ? 's4' : 's6', variante: i % 2 ? 'mint' : 'line', titulo, texto })), 'snug compact')}`)}
${sec('equipo', html`${secHead({ eyebrow: '7 · Nuestro equipo', titulo: 'Una visión compartida, un equipo comprometido', lead: 'Una dirección, tres áreas de trabajo y voluntarias y voluntarios en tres ciudades.' })}
  ${bento(AREAS_RESUMEN.map((a) => html`<a class="bt ${a.variante} s3" href="#equipo"><h3>${a.nombre}</h3><p>${a.texto}</p><span class="og-more">Ver personas</span></a>`), 'snug')}
  <p class="og-center">${boton({ href: '#equipo', texto: 'Conoce a todo el equipo' })}</p>
  ${bento([videoTile('s4 r2'), ciudadesFotos('s4'),
    html`<div class="bt line aliados-t s4"><span class="tag o">Quiénes nos apoyan</span><h3>Aliados y financiamiento</h3><p>Proyecto financiado por la Embajada de los Estados Unidos de América, con la participación de Inspira Alumni Bolivia.</p><a href="#aliados">Ver todos los aliados</a>${fundedLogos()}</div>`], 'snug vol-bento')}`)}
${sec('futuro', bento(ctaTile('equipo-laptop', 'El futuro también se construye dialogando', 'La convocatoria 2026–2027 ya cerró. Síguenos para enterarte de la próxima apertura.')))}
</div>`;

export function mount(root) {
  root.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => root.querySelector('#n-' + b.dataset.go).scrollIntoView()));
  organico(root);
}
