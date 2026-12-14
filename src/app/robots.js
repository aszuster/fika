import { SITE_URL } from "@/utils/siteUrl";

// /robots.txt: qué pueden recorrer los buscadores. Las páginas de cuenta y
// las rutas internas quedan afuera (además tienen noindex).
export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/mi-cuenta", "/cuentas/", "/restablecer-contrasena"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
