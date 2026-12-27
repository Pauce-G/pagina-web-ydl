import { SITE } from '../data/site.js';
import { t, traducir } from './lang.js';

const VISTAS = [...SITE.menu.map((m) => m.id), 'equipo', 'aliados', 'privacidad', 'no-encontrada'];
const ALIAS = { convocatorias: 'programas', resultados: 'impacto' };
const vistas = Object.fromEntries(VISTAS.map((v) => [v, () => import(`../views/${v}.js`)]));
let refrescarVista = async () => {};
/** Vuelve a pintar la vista actual (por ejemplo al cambiar de idioma) sin mover el scroll. */
export const refrescar = () => refrescarVista();
export function initRouter({ app, onChange }) {
  let primera = true;
  async function ir(conservar = false) {
    const pedido = location.hash.slice(1) || 'inicio';
    const id = ALIAS[pedido] ?? pedido;
    const vista = VISTAS.includes(id) ? id : 'no-encontrada';
    const mod = await vistas[vista]();
    app.innerHTML = mod.render().s;
    traducir(app);
    document.title = (vista === 'inicio' ? '' : t(mod.title) + ' | ') + SITE.nombre;
    mod.mount?.(app);
    onChange(vista);
    const ancla = ALIAS[pedido] && document.getElementById(pedido);
    if (conservar) { /* mismo lugar */ }
    else if (ancla) ancla.scrollIntoView();
    else if (!primera) { scrollTo(0, 0); app.querySelector('h1')?.focus({ preventScroll: true }); }
    primera = false;
  }
  refrescarVista = () => ir(true);
  addEventListener('hashchange', () => ir());
  return ir();
}
