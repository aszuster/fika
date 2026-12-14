import { getProducts } from "@/data/catalog";
import { getProjects } from "@/data/projects";
import { MUESTRAS_ENABLED } from "@/data/muestras";
import { SITE_URL } from "@/utils/siteUrl";

// /sitemap.xml: la lista de páginas para Google. Productos y proyectos salen
// de Sanity, así que los nuevos se suman solos (la caché se vacía con el
// webhook, igual que el resto del sitio).
export default async function sitemap() {
  const [products, projects] = await Promise.all([getProducts(), getProjects()]);

  const pages = [
    "",
    "/proyectos",
    "/distribuidores",
    "/descargas",
    "/nosotros",
    ...(MUESTRAS_ENABLED ? ["/muestras"] : []),
  ];

  return [
    ...pages.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...products.map(({ slug }) => ({ url: `${SITE_URL}/productos/${slug}` })),
    ...projects.map(({ slug }) => ({ url: `${SITE_URL}/proyectos/${slug}` })),
  ];
}
