import { raw } from '../utils/dom.js';
export const foto = (nombre, alt = '', { sizes = '(max-width: 860px) 100vw, 50vw', prioridad = false, clase = 'foto' } = {}) =>
  raw(`<img class="${clase}" src="assets/img/fotos/${nombre}-1400.jpg" srcset="assets/img/fotos/${nombre}-640.jpg 640w, assets/img/fotos/${nombre}-1400.jpg 1400w" sizes="${sizes}" width="1400" height="933" alt="${alt}" decoding="async" ${prioridad ? 'fetchpriority="high"' : 'loading="lazy"'}>`);
