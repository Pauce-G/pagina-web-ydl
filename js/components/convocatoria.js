import { html } from '../utils/dom.js';
import { boton } from './boton.js';
import { faq } from './faq.js';
const ESTADO = { abierta: 'ABIERTA', proxima: 'PRÓXIMAMENTE', cerrada: 'CERRADA' };
export const convocatoria = (c) => html`<article class="sec"><div class="card soft"><span class="tag">${ESTADO[c.estado]}</span><h3 style="margin-top:10px;font-size:1.4rem">${c.titulo}</h3><p>${c.resumen}</p>
  <div class="grid g3" style="margin:18px 0">${Object.entries(c.fechas).map(([k, v]) => html`<div class="card"><b style="text-transform:capitalize">${k}</b><br>${v}</div>`)}</div>
  <p style="display:flex;gap:12px;flex-wrap:wrap;margin:0">${boton({ href: c.urlPostulacion, texto: 'Postular (enlace externo)' })}${boton({ href: c.urlBases, texto: 'Descargar bases (PDF)', ghost: true })}</p></div>
  <div class="grid g2" style="margin-top:18px"><div class="card"><h3>Requisitos</h3><ul class="ck">${c.requisitos.map((r) => html`<li>${r}</li>`)}</ul></div><div class="card"><h3>Documentos</h3><ul class="ck">${c.documentos.map((r) => html`<li>${r}</li>`)}</ul></div></div>
  ${c.faq.length ? html`<h3 style="margin-top:24px">Preguntas frecuentes</h3>${faq(c.faq)}` : ''}</article>`;
