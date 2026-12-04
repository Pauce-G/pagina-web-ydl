const KEY = 'ydl-theme';
const guardado = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
export function initTheme(btn) {
  const r = document.documentElement;
  if (guardado()) r.dataset.theme = guardado();
  btn.addEventListener('click', () => {
    const oscuro = r.dataset.theme ? r.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    r.dataset.theme = oscuro ? 'light' : 'dark';
    try { localStorage.setItem(KEY, r.dataset.theme); } catch { /* sin almacenamiento */ }
  });
}
