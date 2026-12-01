/* ─────────────────────────────────────────────────────────────
   Catálogos cerrados del formulario.

   Son las opciones que ofrece la solicitud por etapas del frontend.
   Viven acá para que el DTO valide contra ellas: si el formulario suma
   una opción, en el backend se agrega sólo aquí.

   Un valor que no esté en la lista se rechaza con 400: no es un error
   del visitante, es un cliente manipulado. Al sumar una opción,
   desplegar primero este backend y después el sitio.
   ───────────────────────────────────────────────────────────── */

export const SERVICIOS = [
  'Diagnóstico inicial',
  'Sitio web o tienda online',
  'Agente de IA en WhatsApp, Telegram, Instagram o Facebook',
  'CRM, ERP o software a medida',
  'App especializada',
  'Automatización de procesos',
  'Bases de datos e integraciones',
  'Servidor local o nube',
  'IA multiagente e integración',
  'Limpieza de IA: sitio o agente existente',
  'Consultoría digital y TI',
  'Capacitación en IA y herramientas',
  'Datos, reportes y alertas',
  'Mantenimiento y acompañamiento',
  'Protección de datos personales',
  'Seguridad de la información (SGSI y NIST)',
  'Consultoría legal digital',
  'Comercio electrónico y consumidor',
  'Contratos tecnológicos e IA',
  'Todavía no lo sé',
  /* Opciones que el formulario ya no muestra (noviembre y diciembre de
     2026). Se siguen aceptando para que una página abierta antes del
     cambio no reciba un 400. Se pueden borrar cuando el sitio nuevo
     lleve unos días en línea. */
  'Ciberseguridad legal',
  'Apoyo digital y tecnológico',
  'Auditoría de flujos digitales y tecnológicos',
  'Auditoría legal digital',
  'Desarrollo a la medida',
  'Desarrollo web corporativo',
  'Servidores locales e infraestructura',
  'Asistente o agente con IA',
  'Documentos e información',
] as const;

export const UBICACIONES = [
  'Región Metropolitana',
  'Otra región de Chile',
  'Fuera de Chile',
] as const;

export const REUNIONES = [
  'Videollamada',
  'Presencial (RM)',
  'Mensajería',
] as const;

export const DOLORES = [
  'Copiar datos a mano entre sistemas',
  'Tareas que se repiten cada día o cada semana',
  'Seguimientos que dependen de que alguien se acuerde',
  'Reportes que se arman a mano cada mes',
  'Las mismas preguntas respondidas una y otra vez',
  'Documentos que hay que revisar uno por uno',
  'Sistemas que no se hablan entre sí',
  'Información que existe, pero cuesta reunirla',
  'Errores y reprocesos por trabajo manual',
  'Respuestas a clientes que demoran demasiado',
  'Un proceso que solo una persona sabe hacer',
  'Planillas que crecieron más de la cuenta',
  'Un sitio web lento, antiguo o inseguro',
  'Un chatbot o agente de IA que responde mal',
  'No sé si cumplo la ley de datos personales',
] as const;
