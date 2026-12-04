export const URL_POSTULACION = 'https://bit.ly/Postulaci%C3%B3nBecaYDL';
export const URL_CONVOCATORIA = 'https://bit.ly/ConvocatoriaBecaFellowYDL';
export const CONVOCATORIAS = [
  {
    id: 'beca-fellow-2026-2027',
    titulo: 'Beca YDL Fellow 2026–2027',
    resumen: 'Accede a formación gratuita, mentorías y experiencias en liderazgo, diálogo y comunicación digital responsable.',
    estado: 'abierta',
    fechas: { cierre: '13 de diciembre de 2026', modalidad: 'Híbrida', cohorte: '2026–2027', resultados: 'Por confirmar' },
    urlPostulacion: URL_POSTULACION,
    urlBases: URL_CONVOCATORIA,
    imagen: 'estudio-noche',
    incluye: [
      { icono: 'book', titulo: '48 horas de formación', texto: 'En diplomacia pública, liderazgo democrático y alfabetización mediática con ética digital.' },
      { icono: 'chat', titulo: 'Mentorías', texto: 'Con especialistas.' },
      { icono: 'bulb', titulo: 'Tu propia iniciativa', texto: 'La oportunidad de desarrollar una iniciativa comunitaria o campaña digital.' },
    ],
    requisitos: [
      'Tener entre 18 y 30 años',
      'Vivir en La Paz, El Alto, Cochabamba o Santa Cruz',
      'Completar el formulario de postulación en línea',
    ],
    documentos: [
      { texto: 'Convocatoria oficial Beca YDL Fellow', url: URL_CONVOCATORIA },
      { texto: 'Formulario de postulación', url: URL_POSTULACION },
    ],
    faq: [
      { pregunta: '¿Quiénes pueden postular?', respuesta: 'Jóvenes de 18 a 30 años que viven en La Paz, El Alto, Cochabamba o Santa Cruz.' },
      { pregunta: '¿Qué incluye la beca?', respuesta: 'Formación gratuita de 48 horas, mentorías con especialistas y la oportunidad de desarrollar una iniciativa comunitaria o campaña digital.' },
      { pregunta: '¿Hasta cuándo puedo postular?', respuesta: 'Hasta el 13 de diciembre de 2026.' },
      { pregunta: '¿Cómo se postula?', respuesta: 'Con el formulario en línea: pulsa el botón "Postular" de esta sección.' },
      { pregunta: '¿Tengo dudas sobre la convocatoria?', respuesta: 'Conéctate a nuestro En Vivo por Facebook el lunes 7 de diciembre a las 20:30 (hora de Bolivia) o escríbenos desde Contacto.' },
    ],
  },
];
