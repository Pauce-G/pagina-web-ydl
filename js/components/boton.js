import { html } from '../utils/dom.js';
export const boton = ({ href, texto, ghost = false, oscuro = false }) => {
  const c = `btn${ghost ? ' ghost' : ''}${ghost && oscuro ? ' on-dark' : ''}`;
  return href
    ? html`<a class="${c}" href="${href}"${/^https?:/.test(href) ? html` target="_blank"` : ''} rel="noopener">${texto}</a>`
    : html`<span class="${c}" aria-disabled="true">${texto} (próximamente)</span>`;
};
