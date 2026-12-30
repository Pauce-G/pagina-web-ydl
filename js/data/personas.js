import { AREAS } from './equipo.js';

export const iniciales = (n) => n.split(' ').map((p) => p[0]).join('');
export const FUNDADORAS = [
  { nombre: 'Gabriela Torrez', cargo: 'AWE 2021', foto: 'assets/img/equipo/gabriela-torrez-azuga.jpg' },
  { nombre: 'Soraya Talavera', cargo: 'AWE 2021 - SUSI 2023', foto: 'assets/img/equipo/andrea-soraya-talavera-asturizaga.jpg' },
  { nombre: 'Wara Ruiz', cargo: 'YLAI 2022', foto: 'assets/img/equipo/wara-iris-ruiz-condori.jpg' },
  { nombre: 'Ninoska Arce', cargo: 'AWE 2022', foto: 'assets/img/equipo/ana-ninoska-arce-moreira.jpg' },
];
export const AREAS_RESUMEN = [
  { nombre: 'Dirección y Coordinación', texto: 'Define la visión y coordina el proyecto.', variante: 'line' },
  ...AREAS.map((a) => ({ nombre: a.nombre, texto: a.objetivo, variante: a.variante })),
];
const persona = (area, nombre, foto, cargo, detalle) => ({ area, nombre, foto, cargo, detalle });
export const PERSONAS = [ 
  persona('Dirección y Coordinación', 'Gabriela Torrez Azuga', 'assets/img/equipo/gabriela-torrez-azuga.jpg', 'Dirección del Proyecto', 'Liderar la planificación estratégica, dirección institucional y supervisión integral del proyecto.'),
  persona('Dirección y Coordinación', 'Nuris Poma', 'assets/img/equipo/nuris-poma.jpg', 'Responsable de Administración y Finanzas', 'Administrar y controlar los recursos económicos del proyecto con una gestión transparente y ordenada.'),
  persona('Dirección y Coordinación', 'Masiel Espinoza', 'assets/img/equipo/masiel-miroslava-espinoza-medina.jpg', 'Jefatura de Gabinete y Evaluación del Proyecto', 'Coordinar la ejecución integral del proyecto y liderar su seguimiento, monitoreo y evaluación.'),
  persona('Dirección y Coordinación', 'Darwin Kevin Quillca Rafael', 'assets/img/equipo/darwin-kevin-quillca-rafael.jpg', 'Voluntariado de Control Financiero', 'Apoyar la gestión administrativa y el control documental de los recursos financieros.'),
  //ACADEMIC AFFAIRS
  persona('Asuntos Académicos', 'Wara Iris Ruiz Condori', 'assets/img/equipo/wara-iris-ruiz-condori.jpg', 'Jefatura de Asuntos Académicos', 'Dirigir la estrategia académica y metodológica del proyecto.'),
  persona('Asuntos Académicos', 'Diana Butron', 'assets/img/equipo/diana-jenny-callisaya-butron.jpg', 'Gestión de Proyecto de Asuntos Académicos', 'Coordinar la planificación y ejecución operativa de las actividades académicas.'),
  //persona('Asuntos Académicos', '', '', 'Asistencia de Currículo y Contenidos', 'Apoyar en la investigación, elaboración y adaptación de contenidos y materiales educativos.'),
  persona('Asuntos Académicos', 'Rocio Fatima Cruz', 'assets/img/equipo/rocio-fatima-cruz-huanca.jpg', 'Coordinación de Facilitadores y Expertos', 'Gestionar la participación de facilitadores, especialistas, invitados y mentores.'),
  //persona('Asuntos Académicos', '', '', 'Moderación de Círculos de Diálogo', 'Facilitar espacios de diálogo y reflexión con participación activa, respetuosa e inclusiva.'),
  persona('Asuntos Académicos', 'Diego Samuel Baptista Villarroel', 'assets/img/equipo/diego-samuel-baptista-villarroel.jpg', 'Evaluación de Aprendizaje y Métricas Académicas', 'Medir los resultados de aprendizaje y el desarrollo de competencias de los participantes.'),
  persona('Asuntos Académicos', 'Salma Mariana Villena Revollo', 'assets/img/equipo/salma-mariana-villena-revollo.jpg', 'Coordinación de Logística Académica y Espacios', 'Coordinar la organización logística de las actividades académicas.'),
  persona('Asuntos Académicos', 'Vianca Patricia Herbas Miranda', 'assets/img/equipo/vianca-patricia-herbas-miranda.jpg', 'Asuntos Académicos', ''),

  persona('Operaciones y Logística', 'Ana Ninoska Arce Moreira', 'assets/img/equipo/ana-ninoska-arce-moreira.jpg', 'Jefatura de Operaciones y Logística', 'Dirigir la planificación y ejecución logística del proyecto.'),
  persona('Operaciones y Logística', 'Monserrat Palacios', 'assets/img/equipo/ariana-monserrat-palacios-crespo.jpg', 'Gestión de Proyecto de Operaciones y Logística', 'Coordinar la planificación y ejecución operativa y dar seguimiento a las alianzas.'),
  persona('Operaciones y Logística', 'Estefanía Milagros Gonzales Zuleta', 'assets/img/equipo/estefania-milagros-gonzales-zuleta.jpg', 'Coordinación de Logística y Espacios', 'Gestionar los espacios, la infraestructura y el equipamiento de las actividades.'),
  persona('Operaciones y Logística', 'Rodrigo Nicolas Conde Aspillaga', 'assets/img/equipo/rodrigo-nicolas-conde-aspillaga.jpg', 'Coordinación de Hospitalidad y Proveedores', 'Coordinar la hospitalidad, la atención y la provisión de materiales.'),
  persona('Operaciones y Logística', 'Yanderly Saavedra Garcia', 'assets/img/equipo/yanderly-saavedra-garcia.jpg', 'Coordinación de Registro y Asistencia', 'Gestionar el registro, el control de asistencia y la información de los participantes.'),
  persona('Operaciones y Logística', 'Ivon Doris Rodriguez Herrera', 'assets/img/equipo/ivon-doris-rodriguez-herrera.jpg', 'Enlace de Movilidad y Transporte', 'Coordinar los requerimientos de movilidad y transporte.'),
  persona('Operaciones y Logística', 'Lacey Gracce Cañizarez Vargas', 'assets/img/equipo/lacey-gracce-canizarez-vargas.jpg', 'Asistencia de Operaciones de Campo', 'Brindar apoyo operativo durante las actividades presenciales.'),
  //Marketing
  persona('Marketing y Comunicaciones', 'Andrea Soraya Talavera Asturizaga', 'assets/img/equipo/andrea-soraya-talavera-asturizaga.jpg', 'Jefatura de Marketing y Comunicaciones', 'Dirigir la estrategia integral de marketing y comunicación del proyecto.'),
  persona('Marketing y Comunicaciones', 'Elsa Zárate', 'assets/img/equipo/elsa-zarate-gutierrez.jpg', 'Gestión de Proyecto de Marketing y Comunicaciones', 'Gestionar la ejecución del plan de marketing, coordinando al equipo creativo, audiovisual y digital.'),
  persona('Marketing y Comunicaciones', 'Micaela Morales', 'assets/img/equipo/micaela-tatiana-morales-rada.jpg', 'Dirección Creativa', 'Liderar la dirección creativa y visual del proyecto.'),
  persona('Marketing y Comunicaciones', 'Aníbal Fernández', 'assets/img/equipo/anibal-fernandez-rojas.jpg', 'Jefatura de Diseño Gráfico', 'Coordinar la producción gráfica y la aplicación de la identidad visual.'),
  persona('Marketing y Comunicaciones', 'Tania Guadalupe Mendoza Mamani', 'assets/img/equipo/tania-guadalupe-mendoza-mamani.jpg', 'Gestión de Comunidad y Redes Sociales', 'Administrar la presencia digital del proyecto y la interacción con sus públicos.'),
  persona('Marketing y Comunicaciones', 'Joceline Andrea Garfias Oropeza', 'assets/img/equipo/joceline-andrea-garfias-oropeza.jpg', 'Producción de Contenido Audiovisual', 'Producir contenido audiovisual para documentar, promocionar y visibilizar las actividades.'),
  persona('Marketing y Comunicaciones', 'Mireya Jhakelyn Sarabia Agreda', 'assets/img/equipo/mireya-jhakelyn-sarabia-agreda.jpg', 'Producción de Contenido Audiovisual', 'Apoyar la producción audiovisual y la cobertura de las actividades.'),
  persona('Marketing y Comunicaciones', 'Gloria Paucara Cerpa', 'assets/img/equipo/gloria-luz-de-dios-paucara-cerpa.jpg', 'Información del Proyecto y Gestión Web', 'Mantener actualizada la información de la página web oficial.'),
];

// Voluntariado: para agregar a alguien, copia una línea y guarda su foto cuadrada en assets/img/equipo/.
export const VOLUNTARIOS = [
  { nombre: 'Blanca Dina Cazo Arpa', foto: 'assets/img/equipo/blanca-dina-cazo-arpa.jpg' },
  { nombre: 'Diego Samuel Baptista Villarroel', foto: 'assets/img/equipo/diego-samuel-baptista-villarroel.jpg' },
  { nombre: 'Estefanía Milagros Gonzales Zuleta', foto: 'assets/img/equipo/estefania-milagros-gonzales-zuleta.jpg' },
  { nombre: 'Ivon Doris Rodriguez Herrera', foto: 'assets/img/equipo/ivon-doris-rodriguez-herrera.jpg' },
  { nombre: 'Lacey Gracce Cañizarez Vargas', foto: 'assets/img/equipo/lacey-gracce-canizarez-vargas.jpg' },
  { nombre: 'Rocio Fatima Cruz Huanca', foto: 'assets/img/equipo/rocio-fatima-cruz-huanca.jpg' },
  { nombre: 'Rodrigo Nicolas Conde Aspillaga', foto: 'assets/img/equipo/rodrigo-nicolas-conde-aspillaga.jpg' },
  { nombre: 'Salma Mariana Villena Revollo', foto: 'assets/img/equipo/salma-mariana-villena-revollo.jpg' },
  { nombre: 'Vianca Patricia Herbas Miranda', foto: 'assets/img/equipo/vianca-patricia-herbas-miranda.jpg' },
  { nombre: 'Yanderly Saavedra Garcia', foto: 'assets/img/equipo/yanderly-saavedra-garcia.jpg' },
];
