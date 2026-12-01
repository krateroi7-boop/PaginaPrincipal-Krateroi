/* Precios publicados en la sección #precios.

   Es el único lugar donde viven: seo/plugin.js arma con esto la sección
   del sitio, el catálogo de servicios que leen los buscadores, el
   llms.txt y la respuesta de mantenimiento de las preguntas frecuentes,
   así que nada de eso puede quedar distinto.

   GRUPOS_UF: cada grupo lista sus servicios con un valor "desde" en
   Unidades de Fomento (`uf`). Son los mismos valores de partida que se
   publicaron en octubre de 2026; el precio exacto se fija en la
   propuesta. Los servicios que no existían entonces llevan un valor
   nuevo, en la misma escala.

   MANTENIMIENTO: cobro mensual según el tamaño del sitio o servicio.
   `uf: [desde, hasta]`; con un solo valor se publica como "desde".

   TRABAJOS_PEQUENOS: trabajos cortos, también en UF. Se fijaron desde un
   monto en pesos con la UF del 1 de diciembre de 2026 ($41.446,78, SII),
   redondeando hacia abajo a dos decimales: ajuste menor $10.000 → 0,24;
   configuración y revisión legal $60.000 → 1,44; documentos de un sitio
   $90.000 → 2,17; sesión de capacitación $200.000 → 4,82.

   Todos los valores son netos. */

export const GRUPOS_UF = [
  {
    titulo: 'Consultorías',
    nota: 'Digital, técnica (TI) y legal',
    items: [
      { nombre: 'Consultoría digital y TI', plazo: '1 a 2 semanas', uf: 7 },
      { nombre: 'Consultoría legal digital', plazo: '2 a 3 semanas', uf: 13 },
      { nombre: 'Consultoría integral TI y legal', plazo: '3 a 4 semanas', uf: 21 },
    ],
  },
  {
    titulo: 'Sitios web y apps',
    nota: 'Con su parte legal incluida',
    items: [
      { nombre: 'Sitio web o portal corporativo', plazo: '2 a 4 semanas', uf: 15 },
      { nombre: 'Tienda online', plazo: '4 a 6 semanas', uf: 25 },
      { nombre: 'App especializada', plazo: '4 a 8 semanas', uf: 35 },
    ],
  },
  {
    titulo: 'Software y agentes de IA',
    nota: 'Con su parte legal incluida',
    items: [
      { nombre: 'Automatización acotada', plazo: '1 a 2 semanas', uf: 12 },
      { nombre: 'Servidor local o despliegue en la nube', plazo: '1 a 2 semanas', uf: 10 },
      { nombre: 'Agente de IA en WhatsApp, Telegram, Instagram o Facebook', plazo: '2 a 4 semanas', uf: 20 },
      { nombre: 'Proceso completo automatizado', plazo: '4 a 8 semanas', uf: 35 },
      { nombre: 'CRM, ERP o servicio a la medida', plazo: '6 a 12 semanas', uf: 45 },
    ],
  },
  {
    titulo: 'Cumplimiento legal',
    nota: 'Para lo que ya tienes funcionando',
    items: [
      { nombre: 'Contrato tecnológico o política de uso de IA', plazo: '1 semana', uf: 6 },
      { nombre: 'Diagnóstico de seguridad de la información con el marco NIST', plazo: '2 a 3 semanas', uf: 15 },
      { nombre: 'Ley 21.719 de datos personales y Registro de Actividades de Tratamiento (RAT)', plazo: '3 a 4 semanas', uf: 30 },
      { nombre: 'SGSI: brechas y controles según ISO/IEC 27001', plazo: '4 a 6 semanas', uf: 35 },
    ],
  },
  {
    titulo: 'Limpieza de IA',
    nota: 'Sitios y agentes que ya existen',
    items: [
      { nombre: 'Revisión y corrección de un sitio existente', plazo: '1 a 2 semanas', uf: 8 },
      { nombre: 'Revisión de un agente o chatbot en uso', plazo: '1 a 2 semanas', uf: 10 },
    ],
  },
];

export const MANTENIMIENTO = {
  titulo: 'Mantenimiento mensual',
  nota: 'Según el tamaño',
  incluye: 'Actualizaciones, respaldos, revisión de seguridad, ajustes menores y textos legales al día.',
  items: [
    { nombre: 'Sitio pequeño', alcance: 'Hasta 5 páginas', uf: [1, 2] },
    { nombre: 'Sitio mediano', alcance: '6 a 20 páginas, blog o formularios conectados', uf: [2, 4] },
    { nombre: 'Sitio grande, tienda o portal', alcance: 'Usuarios, pagos o integraciones', uf: [4, 8] },
    { nombre: 'Software, CRM, ERP o agentes de IA', alcance: 'Según los flujos y servicios que cubre', uf: [3] },
  ],
};

export const TRABAJOS_PEQUENOS = {
  titulo: 'Trabajos pequeños',
  items: [
    {
      nombre: 'Ajuste menor',
      alcance: 'Un cambio acotado en un sitio, planilla o automatización existente: un campo, un texto o una regla.',
      plazo: '1 a 3 días',
      uf: 0.24,
    },
    {
      nombre: 'Configuración de una herramienta',
      alcance: 'Correo corporativo, formulario, planilla compartida o conexión simple entre dos aplicaciones.',
      plazo: '1 a 3 días',
      uf: 1.44,
    },
    {
      nombre: 'Revisión legal breve',
      alcance: 'Observaciones por escrito sobre una cláusula, aviso o formulario de hasta cinco páginas.',
      plazo: '1 a 3 días',
      uf: 1.44,
    },
    {
      nombre: 'Documentos legales de un sitio web',
      alcance: 'Términos y condiciones, política de privacidad y aviso de cookies para un sitio o tienda simple.',
      plazo: '2 a 5 días',
      uf: 2.17,
    },
    {
      nombre: 'Sesión de capacitación adicional',
      alcance: 'Hasta dos horas, remota, para sumar personas o profundizar en una herramienta ya entregada.',
      plazo: '1 sesión',
      uf: 4.82,
    },
  ],
};
