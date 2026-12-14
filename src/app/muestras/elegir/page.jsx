import { getProducts, getFilters } from "@/data/catalog";
import ElegirMuestras from "@/components/muestras/ElegirMuestras";

export const metadata = {
  title: "Elegir muestras",
};

export default async function ElegirMuestrasPage() {
  const [products, filters] = await Promise.all([getProducts(), getFilters()]);

  const colorHex = Object.fromEntries(
    (filters?.colors ?? []).map(({ label, hex }) => [label, hex]),
  );

  const chips = products.flatMap((product) =>
    product.variants
      .filter((variant) => variant.chip.available)
      .map((variant) => ({
        key: `${product.slug}/${variant.slug}`,
        productSlug: product.slug,
        variantSlug: variant.slug,
        productTitle: product.title,
        variantName: variant.name,
        image: variant.chip.image,
        color: colorHex[variant.colors[0]] ?? null,
      })),
  );

  return <ElegirMuestras chips={chips} />;
}
