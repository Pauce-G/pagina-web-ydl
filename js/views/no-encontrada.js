import { html } from '../utils/dom.js';
export const title = 'Página no encontrada';
export const render = () => html`<div class="wrap sub" style="text-align:center;padding-top:96px"><p class="eyebrow">Error 404</p><h1 tabindex="-1">Esta página no existe</h1>
<p class="lead" style="margin:0 auto 28px">Puede que el enlace haya cambiado o que la dirección esté mal escrita.</p>
<p style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap"><a class="btn" href="#inicio">Volver al inicio</a><a class="btn ghost" href="#programas">Ver programas</a></p></div>`;
