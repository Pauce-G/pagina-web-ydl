import { reproductor } from './video-embed.js';
import { html } from '../utils/dom.js';
import { foto } from './foto.js';
import { icono, svg } from './icons.js';
import { boton } from './boton.js';
import { social } from './social.js';
import { REDES } from '../data/social.js';
import { BIENVENIDA, VIDEO_BIENVENIDA, FOTOS_CIUDAD } from '../data/equipo.js';

const ESTADO = { abierta: 'ABIERTA', proxima: 'PRÓXIMAMENTE', cerrada: 'CERRADA' };
const ICON = ['globe', 'users', 'chat'];
const VARIANTE = ['', 'blue', 'green'];
const SIZES = '(max-width: 960px) 100vw, 50vw';

export const bento = (items, extra = '') => html`<div class="bento ${extra}">${items}</div>`;

export const secHead = ({ eyebrow, titulo, lead = '', id = '' }) => html`<div class="sec-head">${eyebrow ? html`<p class="eyebrow">${eyebrow}</p>` : ''}<h2${id ? html` id="${id}"` : ''}>${titulo}</h2>${lead ? html`<p class="lead">${lead}</p>` : ''}</div>`;

export const textTile = ({ cls = 's4', variante = '', eyebrow = '', titulo, texto = '', icono: ic = '', extra = '' }) => html`<article class="bt ${variante} ${cls}">${ic ? icono(ic) : ''}${eyebrow ? html`<span class="tag o">${eyebrow}</span>` : ''}<h3>${titulo}</h3>${texto ? html`<p>${texto}</p>` : ''}${extra}</article>`;

export const photoTile = ({ cls = 's4', imagen, pos = 'center', eyebrow = '', titulo, texto = '', extra = '', sizes = SIZES }) => html`<article class="bt photo ${cls}" style="--pos:${pos}">${foto(imagen, '', { sizes })}${eyebrow ? html`<span class="tag">${eyebrow}</span>` : ''}${titulo ? html`<h3>${titulo}</h3>` : ''}${texto ? html`<p>${texto}</p>` : ''}${extra}</article>`;

export const statTile = ({ valor, etiqueta }) => html`<div class="bt line stat keep s3"><b>${valor}</b><span>${etiqueta}</span></div>`;

export const miniTile = (nombre, i, ic, cls = 's3') => html`<div class="bt line mini ${cls === 's3' ? 'keep ' : ''}${cls}">${icono(ic)}<span class="num">${String(i + 1).padStart(2, '0')}</span><h3>${nombre}</h3></div>`;

export const slimTile = (nombre, i, ic, cls = 's7') => html`<div class="bt line slim ${cls}">${icono(ic)}<h3>${nombre}</h3><span class="num">${String(i + 1).padStart(2, '0')}</span></div>`;

export const pasoTile = (p, i) => html`<div class="bt ${['mint', 'line', 'mint', 'line'][i % 4]} mini keep s3"><span class="step-n">${i + 1}</span><h3>${p.titulo}</h3><p>${p.texto}</p></div>`;

export const convTile = (c, mas = 0, detalle = false) => c
  ? html`<article class="bt photo conv s7 r2" style="--pos:50% 40%">${foto(c.imagen, '', { sizes: '(max-width: 960px) 100vw, 58vw' })}
    <span class="tag">${ESTADO[c.estado]}</span><h3>${c.titulo}</h3><p>${c.resumen}</p>
    ${detalle
      ? html`<dl class="dates">${Object.entries(c.fechas).map(([k, v]) => html`<div><dt>${k}</dt><dd>${v}</dd></div>`)}</dl>`
      : c.estado === 'cerrada'
        ? html`<p class="deadline">${svg('clock')}<span>Las postulaciones están cerradas</span></p>`
        : html`<p class="deadline">${svg('clock')}<span>Postula hasta el</span> <b>${c.fechas.cierre}</b></p>`}
    <div class="bt-actions">${c.estado === 'abierta' ? boton({ href: c.urlPostulacion, texto: 'Postular' }) : ''}${detalle ? boton({ href: c.urlBases, texto: 'Ver convocatoria', ghost: true, oscuro: true }) : html`<a class="btn ghost on-dark" href="#convocatorias">Ver detalles</a>`}${mas ? html`<a class="more" href="#convocatorias">+${mas} ${mas === 1 ? 'convocatoria más' : 'convocatorias más'}</a>` : ''}</div></article>`
  : html`<article class="bt blue conv s7 r2"><h3>Nuevas convocatorias</h3><p>Las publicaremos aquí.</p></article>`;

export const incluyeTile = (i, cls = 's4') => html`<article class="bt mint ${cls}">${icono(i.icono)}<h3>${i.titulo}</h3><p>${i.texto}</p></article>`;

export const labTile = ({ codigo, titulo, descripcion }, i = 0, cls = '') => html`<article class="bt ${VARIANTE[i % 3]} ${cls || (i === 2 ? 's4' : 's5')}">${icono(ICON[i % 3])}<span class="tag o">${codigo}</span><h3>${titulo}</h3><p>${descripcion}</p></article>`;

export const recorridoTile = (pasos) => html`<div class="bt line s8"><h3>Del aula a la comunidad</h3><p>Cada participante convierte lo aprendido en una iniciativa que llega a su comunidad.</p>
  <ol class="steps">${pasos.map((p) => html`<li><h4>${p.titulo}</h4><p>${p.texto}</p></li>`)}</ol>
  <div class="bt-actions"><a class="btn ghost" href="#programas">Conocer los programas</a></div></div>`;

export const postTile = (p) => {
  const red = REDES.find((r) => r.id === p.red)?.nombre ?? p.red;
  const cuerpo = html`${foto(p.imagen, '', { sizes: '(max-width: 560px) 100vw, (max-width: 960px) 50vw, 25vw' })}
    <div class="post-top"><span class="pb">${svg(p.red)}${red}</span>${p.tipo === 'Publicación' ? '' : html`<span class="pb play" aria-hidden="true">${svg('play')}</span>`}</div>
    <div><span class="post-kind">${p.tipo}</span><p class="post-txt">${p.texto}</p><span class="post-cta">${p.url ? `Ver en ${red}` : 'Próximamente'}</span></div>`;
  return p.url
    ? html`<a class="bt photo post s3" style="--pos:${p.pos}" href="${p.url}" target="_blank" rel="noopener" aria-label="${p.tipo} en ${red}: ${p.texto}">${cuerpo}</a>`
    : html`<article class="bt photo post s3" style="--pos:${p.pos}">${cuerpo}</article>`;
};

export const videoTile = (cls = 's4') => { const v = VIDEO_BIENVENIDA; const ig = /instagram\.com/.test(v.src); return html`<article class="bt line vid ${cls}">
  <div class="vbox" style="--pos:${v.pos}" ${v.src ? html`data-video="${v.src}" data-sub="${v.subtitulos}"` : ''}>${foto(v.poster, '', { sizes: '(max-width: 960px) 100vw, 33vw', clase: 'poster' })}
    ${v.src ? html`<button class="play" type="button" aria-label="Reproducir el video de bienvenida">${svg('play')}</button>` : html`<span class="soon"><span class="playico">${svg('play')}</span>Video de bienvenida · próximamente</span>`}</div>
  <div class="vtxt"><h3>Bienvenidos al voluntariado</h3><p>${BIENVENIDA}</p>${ig ? html`<a class="vlink" href="${v.src}" target="_blank" rel="noopener">Ver en Instagram</a>` : ''}</div></article>`; };

export const ciudadFotoTile = ({ ciudad, foto: f, pos }, cls = 's4') => f
  ? photoTile({ cls: `${cls} grupo`, imagen: f, pos, eyebrow: 'Voluntariado', titulo: ciudad === 'La Paz' ? 'La Paz y El Alto' : ciudad, sizes: '(max-width: 960px) 100vw, 33vw' })
  : html`<article class="bt mint grupo-vacio ${cls}"><span class="tag o">Voluntariado</span><h3>${ciudad}</h3><span class="avs" aria-hidden="true"><span class="av"></span><span class="av"></span><span class="av"></span></span><p>Se presentan pronto</p></article>`;
export const ciudadesFotos = (cls = 's4') => FOTOS_CIUDAD.map((c) => ciudadFotoTile(c, cls));

export const direccionTile = (lista, cls = 's8') => html`<article class="bt blue direccion ${cls}"><span class="tag o">Dirección y coordinación</span>
  <ul class="dir-list">${lista.map((d) => html`<li>${icono(d.icono)}<div><b>${d.cargo}</b><span>${d.detalle}</span></div></li>`)}</ul></article>`;

export const areaTile = (a, cls = 's4') => html`<article class="bt ${a.variante} area ${cls}"><span class="tag o">Área</span><h3>${a.nombre}</h3><p>${a.objetivo}</p>
  <ul class="cargos"><li class="jefe">${a.jefe}</li>${a.cargos.map((c) => html`<li>${c}</li>`)}</ul></article>`;

export const followTile = (cls = 's3') => html`<div class="bt mint ${cls}"><h3>Síguenos</h3><p>El día a día de los laboratorios y las novedades de la convocatoria.</p>${social()}</div>`;

const SEDES = { 'La Paz': ['equipo-lpz', '20% 40%'], Cochabamba: ['voluntarios-cbba', '70% 40%'], 'Santa Cruz': ['equipo-ydl', '30% 55%'] };
export const sedeTile = (nombre, texto, cls = 's4') => { const [imagen, pos] = SEDES[nombre] ?? ['dialogo-circulo', 'center']; return photoTile({ cls: `${cls} sede`, imagen, pos, eyebrow: 'Sede', titulo: nombre === 'La Paz' ? 'La Paz y El Alto' : nombre, texto, sizes: '(max-width: 960px) 100vw, 33vw' }); };

export const newsTile = (n, cls = 's6') => {
  const v = n.video ? reproductor(n.video) : null;
  // Si el enlace no se puede reproducir aquí, queda un botón para abrirlo.
  const acciones = n.video && !v ? [...n.acciones, { texto: 'Ver video', url: n.video }] : n.acciones;
  return html`<article class="bt line news-h ${cls}" data-cat="${n.categoria}">
  ${v ? html`<div class="nh-video ${v.vertical ? 'vertical' : ''}"><iframe src="${v.src}" title="${n.titulo}" loading="lazy" allow="fullscreen; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>` : n.flyer ? html`<div class="flyer"><img src="assets/img/flyers/${n.flyer}.jpg" alt="${n.alt}" width="${n.flyer === 'live-fellow' ? 900 : 524}" height="${n.flyer === 'live-fellow' ? 900 : 533}" loading="lazy" decoding="async"></div>` : ''}
  <div class="nh-body"><span class="tag o">${n.categoria}</span><h3>${n.titulo}</h3><p>${n.resumen}</p>
    <ul class="facts">${n.datos.map((d) => html`<li>${svg(d.icono)}<span>${d.texto}</span></li>`)}</ul>
    <div class="bt-actions">${acciones.map((a) => boton({ href: a.url, texto: a.texto, ghost: a.ghost }))}</div></div></article>`;
};
export const ctaTile = (imagen = 'estudio-noche', titulo = '¿Listo para dialogar y actuar?', texto = 'Revisa los requisitos y postula cuando se abra la convocatoria.') => html`<article class="bt photo cta s12">${foto(imagen, '', { sizes: '100vw' })}<h3>${titulo}</h3><p>${texto}</p><div class="bt-actions"><a class="btn light" href="#convocatorias">Ir a convocatorias</a><a class="btn ghost on-dark" href="#contacto">Escribirnos</a></div></article>`;

export const labsTeaser = (labs, cls = 's5') => html`<article class="bt blue ${cls}"><span class="tag o">Programas</span><h3>3 laboratorios de diálogo</h3>
  <ul class="labs-list">${labs.map((l) => html`<li><b>${l.codigo}</b><span>${l.titulo}</span></li>`)}</ul>
  <div class="bt-actions"><a class="btn light" href="#programas">Ver programas</a></div></article>`;

export const nosotrosTeaser = (cls = 's5') => photoTile({ cls, imagen: 'equipo-laptop', pos: '40% 45%', eyebrow: 'Nosotros', titulo: 'Conoce a YDL', texto: 'Quiénes somos, el equipo y el voluntariado.', extra: html`<div class="bt-actions"><a class="btn light" href="#nosotros">Conocer YDL</a></div>` });
