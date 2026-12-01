import { createHmac } from 'node:crypto';
import type { ExecutionContext } from '@nestjs/common';
import type { ThrottlerLimitDetail } from '@nestjs/throttler';

/* ─────────────────────────────────────────────────────────────
   Límites de uso por visitante.

   Antes el navegador llevaba su propio cupo con una huella del equipo
   guardada en localStorage: se veía entera en las herramientas de
   desarrollo y se borraba con un clic. Ahora decide sólo el backend.

   Al visitante se lo reconoce por un hash con clave (HMAC-SHA256 con
   HUELLA_SECRETO) de su IP y, en los límites diario y de espera,
   también de su navegador. @nestjs/throttler vuelve a pasar ese valor
   por SHA-256 al armar la clave en Redis, así que lo guardado es un
   doble hash. La IP no queda en ninguna parte, ni siquiera con un
   hash simple, que en IPv4 se revierte probando todas.
   ───────────────────────────────────────────────────────────── */

export const HORA = 3_600_000;
export const DIA = 86_400_000;

type Peticion = { ip?: string; headers?: Record<string, unknown> };

export function crearHuellas(secreto: string) {
  const hmac = (texto: string) => createHmac('sha256', secreto).update(texto).digest('hex');
  return {
    /** Sólo la IP: el tope por hora, que es el que contiene un abuso. */
    porIp: (req: Peticion) => hmac(`ip|${req.ip ?? ''}`),
    /** IP y navegador: distingue a dos personas detrás de la misma red. */
    porVisitante: (req: Peticion) =>
      hmac(`visitante|${req.ip ?? ''}|${String(req.headers?.['user-agent'] ?? '')}`),
  };
}

const MENSAJES: Record<string, { hora: string; dia: string; espera: string }> = {
  crearConsulta: {
    hora: 'Ya enviaste tu solicitud. Te respondemos a la brevedad; si es urgente, escríbenos por WhatsApp.',
    dia: 'Recibimos varias solicitudes tuyas hoy. Te contactamos nosotros, o escríbenos por WhatsApp.',
    espera: 'Espera unos segundos antes de volver a enviar.',
  },
  conversar: {
    hora: 'Llegaste al límite de mensajes por ahora. Cuéntanos el caso por el formulario y lo revisa una persona.',
    dia: 'Ya usaste el asistente bastante por hoy. Escríbenos por el formulario o por WhatsApp y seguimos por ahí.',
    espera: 'Espera un momento antes de enviar otro mensaje.',
  },
};

/** El texto del 429 que verá el visitante, según la ruta y el tope alcanzado. */
export function mensajeDeLimite(context: ExecutionContext, detalle: ThrottlerLimitDetail): string {
  const textos = MENSAJES[context.getHandler().name];
  if (!textos) return 'Demasiadas peticiones seguidas. Espera un momento e intenta de nuevo.';
  if (detalle.ttl >= DIA) return textos.dia;
  if (detalle.ttl >= HORA) return textos.hora;
  return textos.espera;
}
