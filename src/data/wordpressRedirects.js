import { getProductBySlug } from "@/data/catalog";

// URLs del WordPress anterior (fikarevestimientos.com) → sitio nuevo. Google y
// los links viejos compartidos apuntan a estas direcciones: las páginas de
// app/producto y app/categoria redirigen con esta tabla.
//
// Producto de WordPress (una URL por variante) → [producto, variante] en
// Sanity. Sale de la columna wp_url del Excel de la carga inicial
// (studio/carga-inicial/fika-carga-inicial.xlsx). Si el producto o la variante
// ya no están en Sanity, la redirección cae en el producto o en el catálogo.
export const WORDPRESS_PRODUCTS = {
  "arch-baby-blue": ["arch", "baby-blue"],
  "arch-crystal-white": ["arch", "crystal-white"],
  "arch-matte-grass": ["arch", "matte-grass"],
  "eclair-matte-offwhite": ["eclair", "matte-offwhite"],
  "eclair-matte-white": ["eclair", "matte-white"],
  "stone-concave-carrara-brown": ["stone-concavo", "carrara-brown"],
  "stone-concave-carrara-emerald": ["stone-concavo", "carrara-emerald"],
  "stone-concave-carrara-white": ["stone-concavo", "carrara-white"],
  "stone-concave-dark-green-emerald": ["stone-concavo", "dark-green-emerald"],
  "stone-concave-travertino-beige": ["stone-concavo", "travertino-beige"],
  "stone-convex-carrara-brown": ["stone-convexo", "carrara-brown"],
  "stone-convex-carrara-emerald": ["stone-convexo", "carrara-emerald"],
  "stone-convex-carrara-white": ["stone-convexo", "carrara-white"],
  "stone-convex-dark-green-emerald": ["stone-convexo", "dark-green-emerald"],
  "stone-convex-travertino-beige": ["stone-convexo", "travertino-beige"],
  "quadra-10x10-matte-black": ["quadra-10x10", "matte-black"],
  "quadra-10x10-matte-grey": ["quadra-10x10", "matte-grey"],
  "quadra-10x10-matte-white": ["quadra-10x10", "matte-white"],
  "finger-dark-green": ["finger", "dark-green"],
  "finger-forest-green": ["finger", "forest-green"],
  "finger-grey": ["finger", "grey"],
  "finger-light-green": ["finger", "light-green"],
  "finger-white": ["finger", "white"],
  "stackbond-matte-black": ["stackbond", "matte-black"],
  "stackbond-matte-bone": ["stackbond", "matte-bone"],
  "stackbond-matte-grey": ["stackbond", "matte-grey"],
  "stackbond-matte-offwhite": ["stackbond", "matte-offwhite"],
  "stackbond-matte-olive": ["stackbond", "matte-olive"],
  "stackbond-matte-sand": ["stackbond", "matte-sand"],
  "stackbond-matte-siena": ["stackbond", "matte-siena"],
  "stackbond-matte-toast": ["stackbond", "matte-toast"],
  "stackbond-matte-white": ["stackbond", "matte-white"],
  "stackbond-terra-offwhite": ["stackbond", "terra-offwhite"],
  "stackbond-terra-olive": ["stackbond", "terra-olive"],
  "stackbond-terra-siena": ["stackbond", "terra-siena"],
  "stackbond-terra-toast": ["stackbond", "terra-toast"],
  "finger-stackbond-dark-grey": ["finger-stackbond", "dark-grey"],
  "finger-stackbond-faded-dark-green": ["finger-stackbond", "faded-dark-green"],
  "finger-stackbond-faded-light-green": ["finger-stackbond", "faded-light-green"],
  "herringbone-dark-green": ["herringbone", "dark-green"],
  "herringbone-grey": ["herringbone", "grey"],
  "herringbone-light-green": ["herringbone", "light-green"],
  "herringbone-white": ["herringbone", "white"],
  "lantern-matte-white": ["lantern", "matte-white"],
  "lantern-shiny-white": ["lantern", "shiny-white"],
  "vanilla-baby-blue": ["vanilla", "baby-blue"],
  "vanilla-matte-white": ["vanilla", "matte-white"],
  "vanilla-mixed-shiny-green": ["vanilla", "mixed-shiny-green"],
  "vanilla-mixed-shiny-pink": ["vanilla", "mixed-shiny-pink"],
  "vanilla-shiny-blue": ["vanilla", "shiny-blue"],
  "plumage-crackle-white": ["plumage", "crackle-white"],
  "tunnel-matte-white": ["tunnel", "matte-white"],
  "tunnel-shiny-white": ["tunnel", "shiny-white"],
  "dot-black-matte": ["dot", "black-matte"],
  "fishscale-fan-shape-baby-blue": ["fishscale-fan-shape", "baby-blue"],
  "fishscale-fan-shape-blue": ["fishscale-fan-shape", "blue"],
  "fishscale-fan-shape-dark-grey": ["fishscale-fan-shape", "dark-grey"],
  "fishscale-fan-shape-grey": ["fishscale-fan-shape", "grey"],
  "fishscale-fan-shape-pink": ["fishscale-fan-shape", "pink"],
  "fishscale-crackle-green": ["fishscale-crackle", "green"],
  "fishscale-crackle-light-grey": ["fishscale-crackle", "light-grey"],
  "fishscale-crackle-wave": ["fishscale-crackle", "wave"],
  "fishscale-crackle-white": ["fishscale-crackle", "white"],
  "fishscale-matte-black": ["fishscale", "matte-black"],
  "fishscale-matte-white": ["fishscale", "matte-white"],
  "fishscale-shinny-white": ["fishscale", "shiny-white"],
  "hexa-flower-matte": ["hexa", "flower-matte"],
  "hexa-matte-black": ["hexa", "matte-black"],
  "hexa-matte-white": ["hexa", "matte-white"],
  "hexa-mixed-matte": ["hexa", "mixed-matte"],
  "big-hexa-matte-black": ["big-hexa", "matte-black"],
  "big-hexa-matte-white": ["big-hexa", "matte-white"],
  "piano-keyboard-matte-white": ["piano-keyboard", "matte-white"],
  "quadra-5x5-matte-black": ["quadra-5x5", "matte-black"],
  "quadra-5x5-matte-bone": ["quadra-5x5", "matte-bone"],
  "quadra-5x5-matte-grey": ["quadra-5x5", "matte-grey"],
  "quadra-5x5-matte-offwhite": ["quadra-5x5", "matte-offwhite"],
  "quadra-5x5-matte-olive": ["quadra-5x5", "matte-olive"],
  "quadra-5x5-matte-sand": ["quadra-5x5", "matte-sand"],
  "quadra-5x5-matte-siena": ["quadra-5x5", "matte-siena"],
  "quadra-5x5-matte-toast": ["quadra-5x5", "matte-toast"],
  "quadra-5x5-matte-white": ["quadra-5x5", "matte-white"],
  "quadra-5x5-taupe": ["quadra-5x5", "taupe"],
  "quadra-5x10-matte-offwhite": ["quadra-5x10", "matte-offwhite"],
  "quadra-5x10-matte-white": ["quadra-5x10", "matte-white"],
  "penny-matte-black": ["penny", "matte-black"],
  "penny-matte-white": ["penny", "matte-white"],
  "wheat-shape-matte-white": ["wheat", "matte-white"],
};

// Categoría de WordPress (/categoria/...) → producto en Sanity. Las que no
// tienen un producto equivalente (stone tiene dos) van al catálogo.
export const WORDPRESS_CATEGORIES = {
  arch: "arch",
  eclair: "eclair",
  "dot-series": "dot",
  "finger-series": "finger",
  "finger-stackbond": "finger-stackbond",
  "fishscale-glazed": "fishscale",
  "herringbone-series": "herringbone",
  "hexa-series": "hexa",
  lantern: "lantern",
  "penny-series": "penny",
  "piano-keyboard": "piano-keyboard",
  "plumage-series": "plumage",
  "quadra-5x5": "quadra-5x5",
  "quadra-5x10": "quadra-5x10",
  "quadra-10x10": "quadra-10x10",
  stackbond: "stackbond",
  tunnel: "tunnel",
  vanilla: "vanilla",
  wheat: "wheat",
};

// Destino de una URL vieja, según lo que hay hoy en Sanity.
const productUrl = async (productSlug, variantSlug) => {
  const product = productSlug && (await getProductBySlug(productSlug));
  if (!product) return "/";
  const hasVariant = product.variants.some(({ slug }) => slug === variantSlug);
  return hasVariant
    ? `/productos/${productSlug}?variante=${encodeURIComponent(variantSlug)}`
    : `/productos/${productSlug}`;
};

export const wordpressProductUrl = (slug) =>
  productUrl(...(WORDPRESS_PRODUCTS[slug] ?? []));

export const wordpressCategoryUrl = (slug) => productUrl(WORDPRESS_CATEGORIES[slug]);
