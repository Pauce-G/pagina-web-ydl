export const CATEGORIAS = ['Todas', 'Noticias', 'Eventos'];
// PARA PUBLICAR UNA NOTICIA: copia el bloque { ... }, pégalo ARRIBA de la lista y cambia los textos.
// En el inicio aparecen las 2 primeras. 'categoria' es 'Noticias' o 'Eventos'.
// 'flyer' es el nombre de la imagen .jpg guardada en assets/img/flyers/ (sin ".jpg"). Es opcional.
export const NOTICIAS = [
  {
    id: 'convocatoria-cerrada',
    categoria: 'Noticias',
    titulo: 'Cerró la convocatoria Beca YDL Fellow 2026–2027',
    resumen: 'Las postulaciones cerraron el 13 de diciembre de 2026. Gracias a quienes postularon. Anunciaremos aquí la próxima apertura.',
    datos: [{ icono: 'clock', texto: 'Postulaciones cerradas' }],
    acciones: [],
  },
  {
    id: 'en-vivo-fellow',
    categoria: 'Eventos',
    flyer: 'live-fellow',
    alt: 'Afiche del En Vivo de la Beca YDL Fellow: lunes 7 de diciembre, 20:30, por Facebook',
    titulo: 'En Vivo sobre la Beca YDL Fellow',
    resumen: 'Actividad de la convocatoria 2026–2027 para resolver dudas sobre la beca.',
    datos: [
      { icono: 'calendar', texto: 'Lunes 7 de diciembre' },
      { icono: 'facebook', texto: 'Por Facebook' },
    ],
    acciones: [{ texto: 'Ver en Facebook', url: 'https://www.facebook.com/share/p/17yDPN9yph/' }],
  },
];
