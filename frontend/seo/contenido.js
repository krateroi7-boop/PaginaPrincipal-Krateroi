/* Textos que se publican dos veces: en la página y en lo que leen los
   buscadores y los asistentes de IA (JSON-LD y llms.txt).

   seo/plugin.js arma con PREGUNTAS la sección #preguntas y el bloque
   FAQPage, así que la respuesta que ve una persona y la que lee un
   buscador son la misma. Las respuestas pueden traer enlaces internos
   (<a href="...">); el plugin les quita las etiquetas donde no van. */

import { MANTENIMIENTO } from './precios.js';

export const NOMBRE = 'Krateroi';

export const TITULO = 'Krateroi | Consultoría TI y legal, sitios web y agentes de IA';

/* Definición corta de la empresa: es la frase que un asistente de IA
   puede citar tal cual cuando alguien pregunta qué es Krateroi. */
export const DESCRIPCION =
  'Krateroi es una consultora chilena de tecnología (TI) y derecho digital: desarrolla sitios web, tiendas online, CRM, ERP, apps y agentes de IA para WhatsApp, Telegram, Instagram y Facebook, y los entrega ajustados a la Ley 21.719 de datos personales, con su Registro de Actividades de Tratamiento (RAT), y con seguridad de la información según ISO/IEC 27001 (SGSI) y los marcos NIST.';

export const TEMAS = [
  'Consultoría TI',
  'Consultoría legal digital',
  'Desarrollo de sitios web',
  'Tiendas online',
  'Desarrollo de software a medida',
  'CRM',
  'ERP',
  'Aplicaciones web y móviles',
  'Agentes de inteligencia artificial',
  'Chatbots para WhatsApp',
  'Agentes de IA para Instagram, Facebook Messenger y Telegram',
  'Automatización de procesos',
  'Integraciones y APIs',
  'Servidores locales',
  'Amazon Web Services (AWS)',
  'Microsoft Azure',
  'Google Cloud',
  'Limpieza de IA: corrección de sitios y agentes existentes',
  'Protección de datos personales',
  'Ley 21.719',
  'Registro de Actividades de Tratamiento (RAT)',
  'Seguridad de la información',
  'SGSI: Sistema de Gestión de Seguridad de la Información',
  'ISO/IEC 27001',
  'Marcos NIST (CSF 2.0 y Privacy Framework)',
  'Ley 19.496 de protección al consumidor',
  'Contratos tecnológicos',
  'Propiedad intelectual del software',
];

/* Lo que hace la empresa, en una línea por área. Va al llms.txt. */
export const RESUMEN = [
  'Un solo producto técnico y legal: el mismo equipo construye el sitio, el software o el agente de IA y lo entrega cumpliendo la normativa chilena.',
  'Digital, técnico y TI: sitios web y tiendas online; agentes de IA en WhatsApp, Telegram, Instagram y Facebook Messenger; CRM, ERP y software a medida; apps web y móviles especializadas; automatización e integraciones; servidores locales y nube (AWS, Azure, Google Cloud).',
  'Legal: protección de datos personales (Ley 21.719) y Registro de Actividades de Tratamiento (RAT); seguridad de la información con un SGSI según ISO/IEC 27001 y diagnóstico con los marcos NIST; comercio electrónico y consumidor (Ley 19.496), contratos tecnológicos, uso de IA y propiedad intelectual.',
  'Limpieza de IA: revisión y corrección de sitios ya hechos (por terceros o generados con IA), de chatbots y agentes ya implementados con otros proveedores, y de código o automatizaciones heredadas.',
  'Consultoría inicial sin pago al pedirla; su valor se cobra junto con el proyecto si el trabajo se concreta. Trabajo remoto en todo Chile y presencial en la Región Metropolitana.',
];

const rango = ([desde, hasta]) => (hasta === undefined ? `desde ${desde} UF` : `entre ${desde} y ${hasta} UF`);

const sitios = MANTENIMIENTO.items.slice(0, 3);
const sistemas = MANTENIMIENTO.items[3];

export const PREGUNTAS = [
  {
    p: '¿Qué es Krateroi?',
    r: 'Una consultora chilena que junta tecnología y derecho digital. Construimos sitios web, software, apps y agentes de inteligencia artificial, y los entregamos cumpliendo la ley chilena de datos personales y con la seguridad de la información que piden ISO/IEC 27001 y los marcos NIST.',
  },
  {
    p: '¿La consultoría inicial tiene costo?',
    r: 'No se paga al pedirla y no te obliga a contratar. Si decides avanzar y el trabajo se concreta, su valor se suma al del proyecto.',
  },
  {
    p: '¿Qué significa que lo técnico y lo legal vayan en un solo producto?',
    r: 'Que no recibes un servicio técnico por un lado y un informe legal por otro. El mismo equipo construye, por ejemplo, tu sitio web y lo entrega con la política de privacidad, el consentimiento, las cookies y la seguridad que exige la ley ya funcionando.',
  },
  {
    p: '¿Pueden crear un agente de IA para WhatsApp, Instagram, Facebook o Telegram?',
    r: 'Sí. El agente contesta preguntas frecuentes, toma pedidos o agenda horas en esos canales, trabaja sólo con la información que tú apruebas y pasa la conversación a una persona cuando hace falta. Los datos de quienes escriben quedan tratados como pide la Ley 21.719.',
  },
  {
    p: '¿Desarrollan CRM, ERP y aplicaciones a medida?',
    r: 'Sí: CRM para ventas y clientes, ERP por módulos para inventario, compras o facturación, portales, apps web y móviles y servicios internos a la medida. Partimos por lo que tu operación necesita hoy y lo dejamos listo para crecer.',
  },
  {
    p: '¿Pueden arreglar un sitio o un agente de IA que ya tengo?',
    r: 'Sí, eso es la limpieza de IA. Revisamos sitios hechos por otros o generados con IA, y agentes ya implementados con otros proveedores: vemos cómo responden, con qué información trabajan y qué datos guardan, y corregimos lo necesario sin empezar de cero.',
  },
  {
    p: '¿Dónde queda alojado mi sitio o servicio?',
    r: 'Donde más te convenga: en la nube (AWS, Azure o Google Cloud) o en un servidor local de tu empresa. Antes de elegir te explicamos en simple los costos y las diferencias de cada opción.',
  },
  {
    p: '¿Me entregan la certificación ISO 27001?',
    r: 'La certificación la otorga un organismo certificador acreditado, no nosotros. Lo que hacemos es montar tu SGSI (Sistema de Gestión de Seguridad de la Información) con los controles que pide la norma ISO/IEC 27001 y la documentación ordenada, para que llegues preparado si decides certificarte.',
  },
  {
    p: '¿Qué es un SGSI y para qué sirve el marco NIST?',
    r: 'El SGSI es la forma ordenada de cuidar la información de tu empresa: quién accede a qué, cómo se respalda y qué se hace ante un incidente. ISO/IEC 27001 dice qué debe tener. Los marcos del NIST (CSF 2.0 y Privacy Framework) sirven para medir dónde estás hoy y qué conviene resolver primero.',
  },
  {
    p: '¿Cuánto cuesta mantener un sitio web?',
    r: `Depende del tamaño. Al mes, ${sitios.map((s) => `${s.nombre.toLowerCase()} (${s.alcance.toLowerCase()}) ${rango(s.uf)}`).join('; ')}. Software, CRM, ERP y agentes de IA, ${rango(sistemas.uf)}. Los valores son netos y están en <a href="#precios">Precios</a>.`,
  },
  {
    p: '¿Mi empresa tiene que cumplir la Ley 21.719?',
    r: 'Si tratas datos personales de clientes, trabajadores o proveedores, la ley te aplica, sin importar el tamaño de la empresa. El primer paso es saber qué datos tienes, para qué los usas y quién accede a ellos; eso se revisa en la consultoría inicial.',
  },
  {
    p: '¿Qué es el Registro de Actividades de Tratamiento (RAT)?',
    r: 'Es el inventario de los datos personales que trata tu empresa: qué datos, para qué, con qué base legal, quién accede, cuánto tiempo se guardan y con quién se comparten. Es la base para cumplir la Ley 21.719 y para responder cuando alguien pide sus datos.',
  },
  {
    p: '¿Puedo contratar sólo la parte legal o sólo la técnica?',
    r: 'Sí. Igual recomendamos hacerlas juntas: el servicio se revisa una sola vez y lo técnico no contradice lo legal.',
  },
  {
    p: '¿Quién es dueño de lo que desarrollan?',
    r: 'La propiedad intelectual de cada proyecto se acuerda por escrito en la propuesta, antes de empezar, junto con el alcance, el precio y los plazos.',
  },
  {
    p: '¿Qué pasa con la información que comparto?',
    r: 'La usamos sólo para responder tu consulta y preparar la consultoría inicial. El detalle está en la <a href="/terminos#t11">política de datos personales</a>.',
  },
];
