import { WHATSAPP } from './contacto.js';
export const REDES = [
  { id: 'instagram', nombre: 'Instagram', url: 'https://www.instagram.com/p/Df5vjSfhQfT/' },
  { id: 'facebook', nombre: 'Facebook', url: 'https://www.facebook.com/share/p/17yDPN9yph/' },
  { id: 'tiktok', nombre: 'TikTok', url: 'https://vt.tiktok.com/ZSpv3YyhB/' },
  { id: 'linkedin', nombre: 'LinkedIn', url: 'https://www.linkedin.com/feed/update/urn:li:activity:7528970336005136384' },
  { id: 'whatsapp', nombre: 'WhatsApp', url: WHATSAPP.url },
];

export const PUBLICACIONES_DE_EJEMPLO = false;
export const PUBLICACIONES = [
  { red: 'instagram', tipo: 'Publicación', texto: 'Novedades de YDL Bolivia en Instagram.', imagen: 'dialogo-circulo', pos: '52% 30%', url: REDES[0].url },
  { red: 'facebook', tipo: 'Publicación', texto: 'Novedades de YDL Bolivia en Facebook.', imagen: 'estudio-noche', pos: '65% 50%', url: REDES[1].url },
  { red: 'tiktok', tipo: 'Video', texto: 'Mira nuestro video en TikTok.', imagen: 'equipo-laptop', pos: '30% 45%', url: REDES[2].url },
  { red: 'linkedin', tipo: 'Publicación', texto: 'Novedades de YDL Bolivia en LinkedIn.', imagen: 'dialogo-circulo', pos: '15% 40%', url: REDES[3].url },
];
