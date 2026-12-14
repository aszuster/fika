// Dirección pública del sitio, para el SEO (metadata, sitemap, robots), sin
// depender del pedido. SITE_URL si está definida; si no, el dominio de
// producción que Vercel pone solo (VERCEL_PROJECT_PRODUCTION_URL).
export const SITE_URL = (
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

export const SITE_NAME = "Fika Revestimientos";

export const SITE_DESCRIPTION =
  "Mosaicos y revestimientos de diseño. Catálogo de productos, proyectos realizados, descargas técnicas y red de distribuidores.";

// Las páginas que definen su propio openGraph (por ejemplo, con su imagen)
// pisan entero el del layout: lo esparcen para no perder estos campos.
export const BASE_OPEN_GRAPH = {
  siteName: SITE_NAME,
  locale: "es_AR",
  type: "website",
};
