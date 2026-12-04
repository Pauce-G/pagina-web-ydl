export const CATEGORIAS = ['Todas', 'Noticias', 'Eventos'];
export const NOTICIAS = [
  {
    id: 'en-vivo-fellow',
    categoria: 'Eventos',
    flyer: 'live-fellow',
    alt: 'Afiche del En Vivo de la Beca YDL Fellow: lunes 7 de diciembre, 20:30, por Facebook',
    titulo: 'En vivo: resuelve tus dudas sobre la Beca YDL Fellow',
    resumen: 'Sabemos que tienen muchas preguntas sobre la Beca YDL Fellow. Te invitamos a nuestro En Vivo para conocer la convocatoria y resolver cada una de tus dudas.',
    datos: [
      { icono: 'calendar', texto: 'Lunes 7 de diciembre' },
      { icono: 'clock', texto: '20:30 (hora de Bolivia)' },
      { icono: 'facebook', texto: 'Facebook Live' },
    ],
    acciones: [{ texto: 'Ver en Facebook', url: 'https://www.facebook.com/share/p/17yDPN9yph/' }],
  },
  {
    id: 'convocatoria-abierta',
    categoria: 'Noticias',
    flyer: 'beca-fellow',
    alt: 'Afiche de la convocatoria abierta Beca YDL Fellow, cohorte 2026–2027, modalidad híbrida',
    titulo: 'Convocatoria Beca YDL Fellow 2026–2027 abierta',
    resumen: 'Accede a formación gratuita, mentorías y experiencias en liderazgo, diálogo y comunicación digital responsable. Para jóvenes de 18 a 30 años que viven en La Paz, El Alto, Cochabamba o Santa Cruz.',
    datos: [
      { icono: 'clock', texto: 'Postula hasta el 13 de diciembre de 2026' },
      { icono: 'pin', texto: 'Modalidad híbrida' },
    ],
    acciones: [
      { texto: 'Postular', url: 'https://bit.ly/Postulaci%C3%B3nBecaYDL' },
      { texto: 'Ver convocatoria', url: 'https://bit.ly/ConvocatoriaBecaFellowYDL', ghost: true },
    ],
  },
];
