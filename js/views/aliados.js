import { html } from '../utils/dom.js';
import { pageHero } from '../components/page-hero.js';
import { bento } from '../components/bento.js';
import { boton } from '../components/boton.js';
import { organico } from '../modules/organico.js';

export const title = 'Aliados';

const ALIADOS = [
  { nombre: 'Embajada de los Estados Unidos de América', rol: 'Financia el proyecto.', logo: 'funded-usa.png', cls: 's7' },
  { nombre: 'Inspira Alumni Bolivia', rol: 'Participa en el proyecto.', logo: 'funded-inspira.png', cls: 's5' },
  { nombre: 'Universidad Católica Boliviana', rol: 'Aliado de YDL Bolivia.', logo: 'aliado-ucb.png', cls: 's4' },
  { nombre: 'Aspire Institute', rol: 'Aliado de YDL Bolivia.', logo: 'aliado-aspire.png', cls: 's4' },
  { nombre: 'UPB Internacionalización', rol: 'Aliado de YDL Bolivia.', logo: 'aliado-upb.png', cls: 's4' },
];

export const render = () => html`${pageHero({ eyebrow: 'Aliados', titulo: 'Quiénes nos apoyan', lead: 'Las organizaciones que hacen posible YDL Bolivia.', imagen: 'equipo-ydl' })}
<div class="wrap sub og">${bento([
  ALIADOS.map((a) => html`<article class="bt line ${a.cls}"><span class="og-logo"><img src="assets/img/${a.logo}" alt="${a.nombre}"></span><h3>${a.nombre}</h3><p>${a.rol}</p></article>`),
  html`<article class="bt mint s12"><h3>Espacio para nuevos aliados</h3><p>¿Tu organización quiere sumarse a YDL Bolivia?</p><div class="bt-actions">${boton({ href: '#contacto', texto: 'Escribirnos' })}</div></article>`,
], 'snug')}<p class="og-center">${boton({ href: '#nosotros', texto: 'Volver a Nosotros' })}</p></div>`;

export const mount = organico;
