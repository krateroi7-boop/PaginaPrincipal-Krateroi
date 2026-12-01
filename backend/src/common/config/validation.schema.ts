import * as Joi from 'joi';

/* Redis y Postgres admiten dos formas de llegar: una URL de conexión,
   que es lo que entregan los servicios administrados (Neon, Upstash,
   Valkey gestionado), o el par host/puerto de siempre, que es lo que
   levanta docker-compose. Si la URL viene, manda ella y las variables
   sueltas dejan de ser obligatorias; si no viene, se exigen como
   antes. Así el mismo backend sirve para el equipo de desarrollo y
   para producción sin ramas distintas del código. */
const exigidoSinUrl = (url: string) =>
  Joi.string().when(url, {
    /* Una URL declarada pero vacía (`REDIS_URL=` a secas en el .env)
       cuenta como ausente. Si no se distinguiera, el host dejaría de
       exigirse y el backend arrancaría apuntando a ninguna parte. */
    is: Joi.string().min(1).required(),
    then: Joi.optional(),
    otherwise: Joi.required(),
  });

export const validationSchema = Joi.object({
  PORT: Joi.number().default(3000),
  CORS_ORIGIN: Joi.string().required(),

  // Las solicitudes del formulario llegan por correo (Resend, por
  // HTTPS). Sin clave no habría por dónde entregarlas, así que el
  // backend no arranca.
  RESEND_API_KEY: Joi.string().required(),
  CORREO_DESTINO: Joi.string().email().default('krateroi7@gmail.com'),
  CORREO_REMITENTE: Joi.string().default('Krateroi <onboarding@resend.dev>'),

  // El asistente del sitio. El backend no arranca sin ella: es
  // preferible fallar al inicio que descubrirlo con un visitante
  // esperando una respuesta.
  GEMINI_API_KEY: Joi.string().required(),

  // Clave del hash con que se reconoce a cada visitante en los límites
  // de uso (common/limites.ts). Opcional: sin ella se usa una clave
  // temporal y los contadores vuelven a cero en cada arranque.
  HUELLA_SECRETO: Joi.string().min(32).allow('').optional(),

  // Producción: redis://... o rediss://... para la variante con TLS.
  // Se admite vacía para poder dejarla listada en el .env sin usarla.
  REDIS_URL: Joi.string()
    .uri({ scheme: ['redis', 'rediss'] })
    .allow('')
    .optional(),

  REDIS_HOST: exigidoSinUrl('REDIS_URL'),
  REDIS_PORT: Joi.number().default(6379),

  // Producción: postgres://... o postgresql://..., con el sslmode que
  // pida el proveedor incluido en la propia URL.
  DATABASE_URL: Joi.string()
    .uri({ scheme: ['postgres', 'postgresql'] })
    .allow('')
    .optional(),

  POSTGRES_HOST: exigidoSinUrl('DATABASE_URL'),
  POSTGRES_PORT: Joi.number().default(5432),
  POSTGRES_USER: exigidoSinUrl('DATABASE_URL'),
  POSTGRES_PASSWORD: exigidoSinUrl('DATABASE_URL'),
  POSTGRES_DB: exigidoSinUrl('DATABASE_URL'),
});
