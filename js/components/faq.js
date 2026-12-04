import { html } from '../utils/dom.js';
export const faq = (items) => items.map((f) => html`<details><summary>${f.pregunta}</summary><p>${f.respuesta}</p></details>`);
