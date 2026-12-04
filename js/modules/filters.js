import { $$ } from '../utils/dom.js';
export function initFilters(root) {
  const botones = $$('[data-f]', root), cards = $$('#lista [data-cat]', root);
  botones.forEach((b) => b.addEventListener('click', () => {
    botones.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    cards.forEach((c) => { c.hidden = b.dataset.f !== 'Todas' && c.dataset.cat !== b.dataset.f; });
  }));
}
