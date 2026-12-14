"use client";

// Loader de next/image (next.config.mjs → images.loaderFile). Las fotos de
// Sanity se piden ya achicadas a su CDN, que también las convierte a WebP o
// AVIF según el navegador (auto=format), en vez de pasar por el optimizador
// del hosting: no consume su cuota de imágenes y funciona igual en cualquier
// hosting. fit=max: nunca agranda una foto más chica que el ancho pedido.
//
// Las imágenes locales (/img/…, casi todas SVG) se sirven tal cual; el
// parámetro w no hace nada pero next/image pide que el ancho esté en la URL.
export default function sanityImageLoader({ src, width, quality }) {
  if (!src.startsWith("https://cdn.sanity.io/")) {
    return `${src}${src.includes("?") ? "&" : "?"}w=${width}`;
  }

  const url = new URL(src);
  url.searchParams.set("w", String(width));
  url.searchParams.set("q", String(quality || 75));
  url.searchParams.set("auto", "format");
  url.searchParams.set("fit", "max");
  return url.toString();
}
