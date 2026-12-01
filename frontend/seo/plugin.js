/* Lo que necesitan los buscadores y los asistentes de IA, y que Vite
   no hace por sí solo.

   - Escribe la dirección pública del sitio donde el HTML dice
     %SITE_URL% (canonical, Open Graph) y el título donde dice
     %TITULO%. La dirección sale de SITE_URL, o del dominio de
     producción que Vercel entrega en el build, así que al conectar un
     dominio propio todo se mueve solo con el siguiente despliegue.
   - Arma la sección de precios y las preguntas frecuentes desde
     seo/precios.js y seo/contenido.js, y con los mismos datos el
     JSON-LD (catálogo de servicios y FAQPage) y el llms.txt: lo que
     lee una persona, Google o un asistente de IA es siempre lo mismo.
   - Agrega las metaetiquetas de verificación de Google Search Console
     y Bing Webmaster Tools si están en el entorno.
   - Publica robots.txt, sitemap.xml, llms.txt y la clave de IndexNow
     en la raíz. */

import { GRUPOS_UF, MANTENIMIENTO, TRABAJOS_PEQUENOS } from './precios.js';
import { NOMBRE, TITULO, DESCRIPCION, TEMAS, RESUMEN, PREGUNTAS } from './contenido.js';

export const INDEXNOW_KEY = '455f056a97d3109ebe2d2590e7c07473';

export const PAGINAS = [
  { ruta: '/', prioridad: '1.0', frecuencia: 'weekly' },
  { ruta: '/terminos', prioridad: '0.3', frecuencia: 'yearly' },
];

/* Rastreadores de buscadores con IA y de asistentes. El grupo `*` ya
   los deja pasar; nombrarlos deja la decisión a la vista y evita que
   una regla general futura los bloquee sin querer. Incluye los que
   entrenan modelos (GPTBot, ClaudeBot, Google-Extended, Applebot-
   Extended): que un modelo conozca a Krateroi es parte del objetivo. */
const RASTREADORES_IA = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'bingbot',
  'meta-externalagent',
  'Amazonbot',
  'DuckAssistBot',
  'MistralAI-User',
];

export function direccionSitio(env = process.env) {
  const propia = env.SITE_URL?.trim();
  if (propia) return propia.replace(/\/+$/, '');
  const vercel = env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercel) return `https://${vercel}`;
  return 'https://paginaprincipal-krateroii.vercel.app';
}

const escapar = (texto) =>
  String(texto).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

/* Las respuestas de contenido.js pueden traer <a>; fuera del HTML
   sólo queda el texto. */
const sinEtiquetas = (html) => String(html).replace(/<[^>]+>/g, '');

const uf = (n) => `${String(n).replace('.', ',')} UF`;

/* [1, 2] -> "1 a 2 UF"; [3] -> "Desde 3 UF" */
const rangoUF = ([desde, hasta]) => (hasta === undefined ? `Desde ${uf(desde)}` : `${desde} a ${uf(hasta)}`);

/* -- Sección de precios ---------------------------------------- */

function filaServicio(nombre, detalle, valor) {
  return `
            <li>
              <span class="precio-item-nombre">${escapar(nombre)}</span>
              <span class="precio-item-detalle">${escapar(detalle)}</span>
              <b class="precio-item-valor">${escapar(valor)}</b>
            </li>`;
}

function tablaPrecios() {
  const grupos = GRUPOS_UF.map(
    (g) => `
        <article class="precio-grupo reveal">
          <h3>${escapar(g.titulo)}</h3>
          <p class="precio-grupo-nota">${escapar(g.nota)}</p>
          <ul class="precio-items">${g.items.map((i) => filaServicio(i.nombre, i.plazo, `Desde ${uf(i.uf)}`)).join('')}
          </ul>
        </article>`,
  ).join('');

  const m = MANTENIMIENTO;
  const mantenimiento = `
        <article class="precio-grupo precio-grupo--mensual reveal">
          <h3>${escapar(m.titulo)}</h3>
          <p class="precio-grupo-nota">${escapar(m.nota)}</p>
          <ul class="precio-items">${m.items.map((i) => filaServicio(i.nombre, i.alcance, `${rangoUF(i.uf)} al mes`)).join('')}
          </ul>
          <p class="precio-grupo-incluye">${escapar(m.incluye)}</p>
        </article>`;

  const filas = TRABAJOS_PEQUENOS.items
    .map(
      (item) => `
          <tr>
            <th scope="row">${escapar(item.nombre)}</th>
            <td class="precio-alcance">${escapar(item.alcance)}</td>
            <td class="precio-plazo">${escapar(item.plazo)}</td>
            <td class="precio-monto"><small>Desde</small> ${uf(item.uf)}</td>
          </tr>`,
    )
    .join('');

  return `
      <div class="precios-grupos">${grupos}${mantenimiento}
      </div>
      <table class="precios-tabla reveal">
        <caption>${escapar(TRABAJOS_PEQUENOS.titulo)} <span>en UF</span></caption>
        <thead>
          <tr><th scope="col">Servicio</th><th scope="col">Incluye</th><th scope="col">Plazo</th><th scope="col">Valor neto</th></tr>
        </thead>
        <tbody>${filas}
        </tbody>
      </table>`;
}

/* -- Preguntas frecuentes --------------------------------------- */

function preguntas() {
  return PREGUNTAS.map(
    ({ p, r }) => `
        <div class="faq-item">
          <button class="faq-q" type="button" aria-expanded="false">${escapar(p)}<span class="faq-sign" aria-hidden="true"></span></button>
          <div class="faq-a"><div><p>${r}</p></div></div>
        </div>`,
  ).join('\n');
}

/* -- Datos estructurados ---------------------------------------- */

function servicio(nombre, descripcion, sitio) {
  return {
    '@type': 'Service',
    name: nombre,
    description: descripcion,
    areaServed: { '@type': 'Country', name: 'Chile' },
    provider: { '@id': `${sitio}/#organizacion` },
  };
}

function oferta(nombre, descripcion, precio, sitio) {
  return {
    '@type': 'Offer',
    url: `${sitio}/#precios`,
    itemOffered: servicio(nombre, descripcion, sitio),
    priceSpecification: { ...precio, valueAddedTaxIncluded: false },
  };
}

function catalogo(sitio) {
  const servicios = GRUPOS_UF.flatMap((g) =>
    g.items.map((i) =>
      oferta(i.nombre, `${g.titulo}. ${g.nota}. Plazo de referencia: ${i.plazo}.`,
        { '@type': 'PriceSpecification', minPrice: i.uf, priceCurrency: 'CLF' }, sitio),
    ),
  );

  const mantenimiento = MANTENIMIENTO.items.map((i) => {
    const [desde, hasta] = i.uf;
    return oferta(`${MANTENIMIENTO.titulo}: ${i.nombre}`, `${i.alcance}. ${MANTENIMIENTO.incluye}`, {
      '@type': 'UnitPriceSpecification',
      minPrice: desde,
      ...(hasta !== undefined && { maxPrice: hasta }),
      priceCurrency: 'CLF',
      unitCode: 'MON',
      unitText: 'mes',
    }, sitio);
  });

  const pequenos = TRABAJOS_PEQUENOS.items.map((i) =>
    oferta(i.nombre, i.alcance, { '@type': 'PriceSpecification', minPrice: i.uf, priceCurrency: 'CLF' }, sitio),
  );

  return {
    '@type': 'OfferCatalog',
    name: `Servicios de ${NOMBRE}`,
    itemListElement: [
      {
        '@type': 'Offer',
        url: `${sitio}/#precios`,
        description: 'No se paga al pedirla; su valor se cobra junto con el proyecto si el trabajo se concreta.',
        itemOffered: servicio('Consultoría inicial', 'Primera lectura del caso, técnica y legal, y de sus prioridades.', sitio),
      },
      ...servicios,
      ...mantenimiento,
      ...pequenos,
    ],
  };
}

function datosEstructurados(sitio, env) {
  const organizacion = {
    '@type': 'Organization',
    '@id': `${sitio}/#organizacion`,
    name: NOMBRE,
    alternateName: 'KRATEROI',
    url: `${sitio}/`,
    logo: { '@type': 'ImageObject', url: `${sitio}/assets/images/krateroi-icon-512.png`, width: 512, height: 512 },
    image: `${sitio}/assets/images/og-krateroi.jpg`,
    description: DESCRIPCION,
    address: { '@type': 'PostalAddress', addressRegion: 'Región Metropolitana', addressCountry: 'CL' },
    areaServed: { '@type': 'Country', name: 'Chile' },
    knowsAbout: TEMAS,
    hasOfferCatalog: catalogo(sitio),
  };

  const whatsapp = (env.VITE_WHATSAPP || '').replace(/\D/g, '');
  const correo = (env.VITE_CORREO || '').trim();
  if (whatsapp || correo) {
    organizacion.contactPoint = {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      areaServed: 'CL',
      availableLanguage: 'es',
      ...(whatsapp && { telephone: `+${whatsapp}` }),
      ...(correo && { email: correo }),
    };
  }

  const grafo = {
    '@context': 'https://schema.org',
    '@graph': [
      organizacion,
      {
        '@type': 'WebSite',
        '@id': `${sitio}/#sitio`,
        url: `${sitio}/`,
        name: NOMBRE,
        inLanguage: 'es-CL',
        publisher: { '@id': `${sitio}/#organizacion` },
      },
      {
        '@type': 'WebPage',
        '@id': `${sitio}/#portada`,
        url: `${sitio}/`,
        name: TITULO,
        description: DESCRIPCION,
        inLanguage: 'es-CL',
        isPartOf: { '@id': `${sitio}/#sitio` },
        about: { '@id': `${sitio}/#organizacion` },
        primaryImageOfPage: `${sitio}/assets/images/og-krateroi.jpg`,
      },
      {
        '@type': 'FAQPage',
        '@id': `${sitio}/#preguntas`,
        url: `${sitio}/#preguntas`,
        inLanguage: 'es-CL',
        isPartOf: { '@id': `${sitio}/#sitio` },
        mainEntity: PREGUNTAS.map(({ p, r }) => ({
          '@type': 'Question',
          name: p,
          acceptedAnswer: { '@type': 'Answer', text: sinEtiquetas(r) },
        })),
      },
    ],
  };

  /* "</" dentro del JSON cerraría la etiqueta <script> antes de tiempo. */
  const json = JSON.stringify(grafo).replace(/<\//g, '<\\/');
  return `<script type="application/ld+json">${json}</script>`;
}

function verificaciones(env) {
  const metas = [
    ['google-site-verification', env.GOOGLE_SITE_VERIFICATION],
    ['msvalidate.01', env.BING_SITE_VERIFICATION],
  ];
  return metas
    .filter(([, valor]) => valor?.trim())
    .map(([nombre, valor]) => `<meta name="${nombre}" content="${escapar(valor.trim())}" />`)
    .join('\n');
}

/* -- Archivos de la raíz ---------------------------------------- */

const robots = (sitio) =>
  [
    '# Sitio público: buscadores y asistentes de IA pueden leerlo completo.',
    'User-agent: *',
    'Allow: /',
    '',
    ...RASTREADORES_IA.map((bot) => `User-agent: ${bot}`),
    'Allow: /',
    '',
    `Sitemap: ${sitio}/sitemap.xml`,
    '',
  ].join('\n');

function sitemap(sitio) {
  const hoy = new Date().toISOString().slice(0, 10);
  const urls = PAGINAS.map(
    (p) => `  <url>
    <loc>${sitio}${p.ruta}</loc>
    <lastmod>${hoy}</lastmod>
    <changefreq>${p.frecuencia}</changefreq>
    <priority>${p.prioridad}</priority>
  </url>`,
  ).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

/* Resumen en Markdown según la propuesta de llmstxt.org: lo que un
   asistente necesita para responder sobre Krateroi sin leer el HTML. */
function llms(sitio) {
  const lineas = [
    `# ${NOMBRE}`,
    '',
    `> ${DESCRIPCION}`,
    '',
    `Sitio: ${sitio}/ · Idioma: español (Chile).`,
    '',
    '## Qué hace',
    '',
    ...RESUMEN.map((r) => `- ${r}`),
    '',
    '## Precios de referencia',
    '',
    'Valores netos. Los montos en UF se pagan en pesos según la UF del día de emisión del documento de cobro. El valor exacto se fija por escrito en la propuesta.',
    '',
    '- Consultoría inicial: no se paga al pedirla; su valor se cobra junto con el proyecto si el trabajo se concreta.',
  ];
  for (const g of GRUPOS_UF) {
    lineas.push('', `### ${g.titulo} (${g.nota.toLowerCase()})`, '');
    for (const i of g.items) lineas.push(`- ${i.nombre}: desde ${uf(i.uf)}, ${i.plazo}.`);
  }
  lineas.push('', `### ${MANTENIMIENTO.titulo} (${MANTENIMIENTO.nota.toLowerCase()})`, '');
  for (const i of MANTENIMIENTO.items) lineas.push(`- ${i.nombre} (${i.alcance.toLowerCase()}): ${rangoUF(i.uf).toLowerCase()} al mes.`);
  lineas.push(`- Incluye: ${MANTENIMIENTO.incluye.toLowerCase()}`);
  lineas.push('', `### ${TRABAJOS_PEQUENOS.titulo}`, '');
  for (const i of TRABAJOS_PEQUENOS.items) lineas.push(`- ${i.nombre}: desde ${uf(i.uf)}, ${i.plazo}. ${i.alcance}`);
  lineas.push('', '## Preguntas frecuentes', '');
  for (const { p, r } of PREGUNTAS) lineas.push(`### ${p}`, '', sinEtiquetas(r), '');
  lineas.push(
    '## Enlaces',
    '',
    `- [Portada](${sitio}/): servicios, precios y preguntas frecuentes.`,
    `- [Precios](${sitio}/#precios)`,
    `- [Solicitud de consultoría inicial](${sitio}/#contacto)`,
    `- [Términos y política de datos personales](${sitio}/terminos)`,
    '',
  );
  return lineas.join('\n');
}

export function seo(env = process.env) {
  const sitio = direccionSitio(env);
  const archivos = {
    'robots.txt': () => robots(sitio),
    'sitemap.xml': () => sitemap(sitio),
    'llms.txt': () => llms(sitio),
    [`${INDEXNOW_KEY}.txt`]: () => INDEXNOW_KEY,
  };

  return {
    name: 'krateroi-seo',

    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        return html
          .replaceAll('%SITE_URL%', sitio)
          .replaceAll('%TITULO%', escapar(TITULO))
          .replace('<!-- verificaciones -->', verificaciones(env))
          .replace('<!-- datos-estructurados -->', datosEstructurados(sitio, env))
          .replace('<!-- precios -->', tablaPrecios())
          .replace('<!-- preguntas -->', preguntas());
      },
    },

    /* En desarrollo los mismos archivos se sirven desde memoria. */
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const nombre = req.url?.split('?')[0].replace(/^\//, '');
        if (!archivos[nombre]) return next();
        res.setHeader('Content-Type', nombre.endsWith('.xml') ? 'application/xml' : 'text/plain; charset=utf-8');
        res.end(archivos[nombre]());
      });
    },

    generateBundle() {
      for (const [fileName, contenido] of Object.entries(archivos)) {
        this.emitFile({ type: 'asset', fileName, source: contenido() });
      }
    },
  };
}
