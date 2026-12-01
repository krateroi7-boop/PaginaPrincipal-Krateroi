/* -------------------------------------------------------------
   Historial de la conversación con el asistente.

   Va en sessionStorage a propósito: la conversación es de esta
   pestaña y no tiene por qué sobrevivirla.

   Los límites de uso ya no viven en el navegador: los lleva el
   backend (backend/src/common/limites.ts), que reconoce a cada
   visitante con un hash con clave y responde 429 con el motivo.
   ------------------------------------------------------------- */

/* El almacenamiento puede estar bloqueado (modo privado, cookies de
   terceros): nada de esto puede tumbar la página. */
function leer(almacen, clave) {
  try {
    return JSON.parse(almacen.getItem(clave) || 'null');
  } catch {
    return null;
  }
}

function guardar(almacen, clave, valor) {
  try {
    almacen.setItem(clave, JSON.stringify(valor));
  } catch {
    /* sin espacio o sin permiso: se sigue sin persistir */
  }
}

/* Los contadores que el sitio dejaba antes en el navegador. Se borran
   para que no queden a la vista en las herramientas de desarrollo. */
try {
  Object.keys(localStorage)
    .filter((k) => /^kr\.(chat|contacto)\./.test(k))
    .forEach((k) => localStorage.removeItem(k));
  ['kr.s.chat', 'kr.s.contacto'].forEach((k) => sessionStorage.removeItem(k));
} catch {
  /* ver leer() */
}

const CLAVE_CHAT = 'kr.chat';

/* Sólo los últimos turnos viajan en cada petición: la conversación
   completa encarecería la llamada sin mejorar la respuesta. El
   backend rechaza más de doce. */
export const VENTANA_CHAT = 12;

export const historial = {
  leer() {
    const guardado = leer(sessionStorage, CLAVE_CHAT);
    return Array.isArray(guardado) ? guardado : [];
  },

  agregar(role, content) {
    const mensajes = historial.leer();
    mensajes.push({ role, content });
    guardar(sessionStorage, CLAVE_CHAT, mensajes.slice(-40));
    return mensajes;
  },

  /** La ventana que se manda al backend. */
  recientes() {
    return historial.leer().slice(-VENTANA_CHAT);
  },

  limpiar() {
    try {
      sessionStorage.removeItem(CLAVE_CHAT);
    } catch {
      /* ver leer() */
    }
  },
};
