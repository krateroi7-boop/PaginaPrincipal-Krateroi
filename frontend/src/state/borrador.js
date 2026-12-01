/* -------------------------------------------------------------
   Borrador de la solicitud.

   El formulario tiene cinco pasos y se abre sobre la página, así que
   es fácil cerrarlo sin querer, cambiar de pestaña o irse a buscar un
   dato y volver. Lo que se lleva escrito queda acá para poder
   retomarlo en el mismo paso en que se dejó.

   Va en localStorage y no en sessionStorage a propósito: la gracia es
   justamente sobrevivir al cierre de la pestaña. Caduca sola a los
   siete días y se borra completa apenas la solicitud se envía.

   Guarda sólo las respuestas sobre la necesidad: nunca el nombre, la
   empresa, el correo ni el teléfono. Esos datos no quedan en el
   equipo ni a la vista en las herramientas de desarrollo; si alguien
   vuelve a la solicitud, los escribe de nuevo.
   ------------------------------------------------------------- */

const CLAVE = 'kr.borrador';

/* Siete días: suficiente para "lo veo el lunes". */
const VIGENCIA = 7 * 24 * 60 * 60 * 1000;

const DATOS_PERSONALES = ['f-nombre', 'f-empresa', 'f-correo', 'f-telefono'];

function sinDatosPersonales(estado) {
  const campos = { ...(estado && estado.campos) };
  DATOS_PERSONALES.forEach((id) => delete campos[id]);
  return { ...estado, campos };
}

export const borrador = {
  /** El borrador vigente, o null si no hay, caducó o está ilegible. */
  leer() {
    let crudo = null;
    try {
      crudo = localStorage.getItem(CLAVE);
    } catch {
      /* almacenamiento bloqueado (modo privado): se sigue sin borrador */
      return null;
    }
    if (!crudo) return null;

    let guardado;
    try {
      guardado = JSON.parse(crudo);
    } catch {
      borrador.limpiar();
      return null;
    }

    if (!guardado || typeof guardado !== 'object') return null;
    if (guardado.campos && typeof guardado.campos !== 'object') {
      borrador.limpiar();
      return null;
    }
    if (!guardado.fecha || Date.now() - guardado.fecha > VIGENCIA) {
      borrador.limpiar();
      return null;
    }
    /* Un borrador de antes de este cambio puede traer datos de contacto:
       se reescribe sin ellos. */
    if (DATOS_PERSONALES.some((id) => guardado.campos && id in guardado.campos)) {
      const limpio = sinDatosPersonales(guardado);
      try {
        localStorage.setItem(CLAVE, JSON.stringify(limpio));
      } catch {
        /* ver guardar() */
      }
      return limpio;
    }
    return guardado;
  },

  guardar(estado) {
    try {
      localStorage.setItem(CLAVE, JSON.stringify({ ...sinDatosPersonales(estado), fecha: Date.now() }));
    } catch {
      /* sin espacio o sin permiso: el formulario funciona igual */
    }
  },

  limpiar() {
    try {
      localStorage.removeItem(CLAVE);
    } catch {
      /* ver leer() */
    }
  },
};
