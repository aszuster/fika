/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Fotos del catálogo, servidas por el CDN de Sanity (solo las de este proyecto).
    remotePatterns: [
      new URL(
        `https://cdn.sanity.io/images/${process.env.SANITY_PROJECT_ID}/${process.env.SANITY_DATASET ?? "production"}/**`,
      ),
    ],
  },
  // Páginas del WordPress anterior que no tienen equivalente exacto. Los
  // productos y categorías viejos se resuelven en app/producto y
  // app/categoria (ver data/wordpressRedirects.js).
  async redirects() {
    return [
      { source: "/downloads", destination: "/descargas", permanent: true },
      { source: "/colecciones", destination: "/", permanent: true },
      { source: "/pedido", destination: "/", permanent: true },
      { source: "/solicitar-cotizacion", destination: "/", permanent: true },
      { source: "/politica-privacidad", destination: "/", permanent: true },
      { source: "/color/:color", destination: "/", permanent: true },
      { source: "/producto", destination: "/", permanent: true },
      { source: "/categoria", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
