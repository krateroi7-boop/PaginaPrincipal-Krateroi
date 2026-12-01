// Respuesta local para cuando la API conversacional no esta disponible.
// No diagnostica ni promete resultados: orienta hacia el formulario.
export function responderGuiado(mensaje) {
  const normal = mensaje.toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const prefijo = 'Respuesta guiada: ';

  if (/legal|dato|privacidad|ley|contrato|norma|cumplimiento|segur|\bsgsi\b|\biso\b|\bnist\b|\brat\b/.test(normal)) {
    return prefijo + 'Podemos dejar en regla tu sitio, tus servicios o tus agentes de IA: datos personales (Ley 21.719) con su Registro de Actividades de Tratamiento (RAT), un SGSI segun ISO/IEC 27001, los marcos NIST y consumidor. ¿Buscas una consultoria o que lo implementemos contigo? Puedes detallar el caso en el formulario.';
  }
  if (/agente|inteligencia artificial|\bia\b|chatbot|bot|whatsapp|instagram|telegram|facebook/.test(normal)) {
    return prefijo + 'Podemos crear agentes de IA para WhatsApp, Telegram, Instagram o Facebook, o revisar uno que ya tengas funcionando. ¿Que tarea deberia resolver el agente y con que sistemas trabajaria? Deja el contexto en el formulario.';
  }
  if (/sitio|web|pagina|tienda|crm|erp|app|software/.test(normal)) {
    return prefijo + 'Desarrollamos sitios web, tiendas online, CRM, ERP y apps, con su parte legal incluida. ¿Que necesitas que haga y que usas hoy? Cuentanoslo en el formulario.';
  }
  if (/servidor|nube|cloud|infraestructura|base de datos|sql/.test(normal)) {
    return prefijo + 'Podemos revisar servidores locales o en la nube, bases de datos e integraciones. ¿Que sistema usan hoy y que problema necesitan resolver? Describelo en el formulario.';
  }
  if (/automat|excel|whatsapp|correo|repet|inventario|reserva|proceso|integr/.test(normal)) {
    return prefijo + 'Podemos mapear el flujo y evaluar una automatizacion o integracion. ¿Que evento inicia el proceso y que resultado deberia producir? Cuentanoslo en el formulario.';
  }
  return prefijo + 'Podemos revisar tu necesidad digital, tecnica o legal. Indica el proceso, las herramientas actuales y el resultado esperado en el formulario de contacto.';
}
