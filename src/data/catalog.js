import { cache } from "react";
import { sanityFetch } from "@/data/sanity";
import { getPriceUnit } from "@/utils/priceUnit";

// Catálogo desde Sanity (productos, variantes y opciones de los filtros).
// Solo se usa en el servidor: páginas, layouts y server actions.

// Devuelve los productos con la misma forma que usaba la data mock. Las
// referencias (->) se resuelven acá, y lo que la variante deja vacío
// (material, aplicación, fotos, descargas) se completa con lo del producto
// (^ es el producto dentro de variants[]).
const productsQuery = `*[_type == "product" && defined(slug.current)] | order(order asc, title asc) {
  title,
  "slug": slug.current,
  "image": image.asset->url,
  "hoverImage": hoverImage.asset->url,
  chipSize,
  meshSize,
  meshesPerBox,
  m2PerBox,
  "format": format->label,
  "variants": variants[defined(slug.current)] {
    name,
    "slug": slug.current,
    code,
    "colors": coalesce(colors[]->label, []),
    price,
    available,
    "material": coalesce(material->label, ^.material->label),
    "application": coalesce(application->label, ^.application->label),
    "catalogPhoto": coalesce(catalogPhoto.asset->url, ^.image.asset->url),
    "samplePhotos": coalesce(samplePhotos[].asset->url, ^.samplePhotos[].asset->url, []),
    // Chip de la página de muestras. Sin imagen propia usa la de catálogo;
    // sin cargar el switch (variantes viejas) cuenta como disponible.
    "chip": {
      "image": coalesce(chip.image.asset->url, catalogPhoto.asset->url, ^.image.asset->url),
      "available": chip.available != false
    },
    // Siempre las mismas 3: el plano es del producto, salvo que la
    // variante tenga uno propio; la ficha y el 3D, de la variante. Sin archivo, href null.
    // "?dl=" hace que se descargue con el nombre original del archivo.
    "downloads": [
      { "label": "Plano DWG", "href": coalesce(dwgFile.asset->url, ^.dwgFile.asset->url) + "?dl=" },
      { "label": "Ficha", "href": sheetFile.asset->url + "?dl=" },
      { "label": "3D SKP", "href": skpFile.asset->url + "?dl=" }
    ]
  }
}`;

const m2Formatter = new Intl.NumberFormat("es-AR");

// Mockup: mientras los productos no tengan formato en el CMS, se reparten
// entre estos dos para poder revisar la página de elección y el filtro.
const MOCKUP_FORMATS = ["Mosaik", "Brik"];

export const getProducts = cache(async () => {
  const products = await sanityFetch(productsQuery);
  return products.map((product, index) => {
    const format = product.format ?? MOCKUP_FORMATS[index % MOCKUP_FORMATS.length];
    return {
      ...product,
      format,
      priceUnit: getPriceUnit(format),
      // En Sanity es un número (0.98); en el sitio se muestra con coma.
      m2PerBox: product.m2PerBox == null ? null : m2Formatter.format(product.m2PerBox),
      variants: product.variants ?? [],
    };
  });
});

export const getProductBySlug = async (slug) =>
  (await getProducts()).find((product) => product.slug === slug);

// Productos por slug, para buscar rápido los favoritos y los ítems de los
// proyectos (Supabase guarda solo product_slug y variant_slug).
export const getCatalogBySlug = async () =>
  Object.fromEntries((await getProducts()).map((product) => [product.slug, product]));

// Si un producto o variante se borra o cambia de slug en Sanity, los favoritos
// e ítems de proyectos guardados quedan apuntando a algo que no existe. No se
// muestran ni se cotizan, pero tampoco se borran de Supabase.
export const isInCatalog = (catalog, { product_slug, variant_slug }) =>
  Boolean(catalog[product_slug]?.variants.some((v) => v.slug === variant_slug));

const filtersQuery = `{
  "colors": *[_type == "color"] | order(order asc, label asc) { label, hex },
  "materials": *[_type == "material"] | order(order asc, label asc).label,
  "formats": *[_type == "format"] | order(order asc, label asc) { label, note },
  "applications": *[_type == "application"] | order(order asc, label asc).label
}`;

export const getFilters = cache(() => sanityFetch(filtersQuery));
