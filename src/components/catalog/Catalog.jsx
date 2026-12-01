"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import Button from "@/components/buttons/Button";
import GridFillers from "@/components/grid/GridFillers";
import GridCross, { hasTopCross } from "@/components/grid/GridCross";
import FiltersPanel from "@/components/filters/FiltersPanel";
import FavoriteButton from "@/components/product/FavoriteButton";
import VariantCardMobile from "@/components/product/VariantCardMobile";
import { getVariantPrice, isVariantAvailable } from "@/utils/variantMockup";
import SignupModal from "@/components/modals/SignupModal";
import FavoritesLoginModal from "@/components/modals/FavoritesLoginModal";
import useFavorites from "@/hooks/useFavorites";
import { getCatalogView, saveCatalogView } from "@/utils/catalogView";
import { priceFormatter } from "@/utils/price";
import Search from "@/svg/Search";
import Filter from "@/svg/Filter";
import { useIntroPlaying } from "@/utils/intro";
import { useLenis } from "@/utils/lenis";
import useScreen from "@/hooks/useScreen";

// En mobile la grilla es siempre de 2 columnas y en tablet de 3; las vistas
// (el zoom de la grilla) son solo de desktop.
const MOBILE_COLS = 2;
const TABLET_COLS = 3;
const TABLET_ROWS = 3;

const grids = {
  3: "xl:grid-cols-3",
  4: "xl:grid-cols-4",
  5: "xl:grid-cols-5",
  6: "xl:grid-cols-6",
};


const viewCols = [6, 3];

const titles = {
  3: "hl-lg",
  4: "hl-md",
  5: "hl-sm",
  6: "hl-sm",
};

const autoRaws = {
  2: "xl:auto-rows-[calc((100dvh-6.25rem-2px)/2)]",
  3: "xl:auto-rows-[calc((100dvh-6.25rem-2px)/3)]",
};

const emptyFilters = {
  color: [],
  material: [],
  format: [],
  application: [],
};


const variantMatchesFilters = (product, variant, filters) =>
  Object.entries(filters).every(([key, values]) => {
    if (values.length === 0) return true;
    if (key === "color")
      return variant.colors.some((color) => values.includes(color));
    if (key === "format") return values.includes(product.format);
    return values.includes(variant[key]);
  });

const normalize = (text) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");

const getSearchTerms = (query) => normalize(query).split(/\s+/).filter(Boolean);


const variantMatchesSearch = (product, variant, terms) => {
  const searchable = normalize(
    [
      product.title,
      variant.name,
      variant.code,
      ...variant.colors,
      variant.material,
      product.format,
      variant.application,
    ].join(" "),
  );
  return terms.every((term) => searchable.includes(term));
};


const getGridItems = (allProducts, filters, query) => {
  const terms = getSearchTerms(query);
  const products =
    filters.format.length > 0
      ? allProducts.filter((product) => filters.format.includes(product.format))
      : allProducts;
  const hasVariantFilters =
    filters.color.length + filters.material.length + filters.application.length > 0;

  if (!hasVariantFilters && terms.length === 0) {
    return products.map(({ title, slug, image, hoverImage }) => ({
        key: slug,
        href: `/productos/${slug}`,
        title,
        image,
        hoverImage,
      }));
  }

  return products.flatMap((product) =>
    product.variants
      .filter(
        (variant) =>
          variantMatchesFilters(product, variant, filters) &&
          variantMatchesSearch(product, variant, terms),
      )
      .map((variant) => ({
        key: `${product.slug}-${variant.slug}`,
        // Para la tarjeta mobile: precio y disponibilidad como en el producto.
        variant,
        variantIndex: product.variants.indexOf(variant),
        href: `/productos/${product.slug}?variante=${variant.slug}`,
        productSlug: product.slug,
        variantSlug: variant.slug,
        price: variant.price,
        title: product.title,
        subtitle: variant.name,
        image: variant.catalogPhoto,
      })),
  );
};

export default function Catalog({ products, filterOptions, initialFormat }) {
  // Lo que estaba puesto al salir del catálogo gana sobre el formato de la URL.
  const savedView = getCatalogView();
  const initialFilters =
    savedView?.filters ??
    (initialFormat ? { ...emptyFilters, format: [initialFormat] } : emptyFilters);

  const [desktopCols, setDesktopCols] = useState(3);
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [appliedFilters, setAppliedFilters] = useState(initialFilters);
  const [searchQuery, setSearchQuery] = useState(savedView?.searchQuery ?? "");
  const { isMobile, isTablet } = useScreen();
  // Columnas reales en pantalla (las usan las cruces y los rellenos de la grilla).
  const cols = isMobile ? MOBILE_COLS : isTablet ? TABLET_COLS : desktopCols;
  const imageSizes = `(max-width: 767px) ${Math.ceil(100 / MOBILE_COLS)}vw, (max-width: 1279px) ${Math.ceil(100 / TABLET_COLS)}vw, ${Math.ceil(100 / desktopCols)}vw`;
  const desktopVisibleRows = desktopCols === 6 ? 3 : 2;
  const visibleRows = isMobile ? 2 : isTablet ? TABLET_ROWS : desktopVisibleRows;
  const lenis = useLenis();
  const isIntroPlaying = useIntroPlaying();
  const { isLoggedIn, isFavorited, toggleFavorite } = useFavorites();
  const [isFavoritesModalOpen, setIsFavoritesModalOpen] = useState(false);
  const closeFavoritesModal = useCallback(() => setIsFavoritesModalOpen(false), []);

  useEffect(() => {
    saveCatalogView({ filters: appliedFilters, searchQuery });
  }, [appliedFilters, searchQuery]);

  useEffect(() => {
    if (!lenis) return;
    if (isFiltersOpen || isIntroPlaying) {
      lenis.stop();
    } else {
      lenis.start();
    }
    return () => lenis.start();
  }, [lenis, isFiltersOpen, isIntroPlaying]);

  const appliedFiltersCount = Object.values(appliedFilters).reduce(
    (count, values) => count + values.length,
    0,
  );


  const gridItems = isFiltersOpen
    ? []
    : getGridItems(products, appliedFilters, searchQuery);
  // Con búsqueda o filtros la grilla muestra variantes: en mobile cada celda
  // mide lo que su tarjeta (imagen cuadrada + textos) en vez de 188px.
  const showsVariants = Boolean(gridItems[0]?.variantSlug);

  return (
    <div className="bg-primary-03 h-[calc(100%-3.125rem)]">
      <div data-catalog-toolbar className="sticky top-12.5 z-20 w-full bg-primary-03">
        <div className="flex  w-full justify-between items-center px-3.75 md:px-7.25  h-12.5 border-b border-primary-00">
          <div className="flex flex-row-reverse md:flex-row  items-center gap-7.25 h-full min-w-0 flex-1 md:flex-none">
            <div className="shrink-0">
              <Button
                copy={
                  <>
                    {/* Mobile: ícono (con la cantidad de filtros aplicados). */}
                    <span className="md:hidden flex items-center gap-1.5">
                      <Filter />
                      <span className="sr-only">Filtros</span>
                      {appliedFiltersCount > 0 && `(${appliedFiltersCount})`}
                    </span>
                    {/* Tablet y desktop: texto. */}
                    <span className="hidden md:inline">
                      {appliedFiltersCount > 0
                        ? `Filtros (${appliedFiltersCount})`
                        : "Filtros"}
                    </span>
                  </>
                }
                url=""
                variant="secondary"
                onClick={() => setIsFiltersOpen((open) => !open)}
              />
            </div>
            <div className="md:border-l border-primary-00 md:pl-7.25 h-full flex items-center min-w-0 flex-1 md:flex-none">
              <Search />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="¿Qué estás buscando?"
                aria-label="Buscar productos"
                className="by-sm w-full min-w-0 md:w-56 bg-transparent outline-none placeholder:text-transparent md:placeholder:text-primary-00 pl-2.5"
              />
            </div>
          </div>

          {/* Solo desktop: en tablet la grilla es siempre de 3 columnas. */}
          <div className="hidden xl:flex h-full items-center gap-8  pl-7.25">
            {/* Testing de cambio de tipografía a más chico en 12px */}
            <p className="font-mono text-[14px] uppercase">Vista</p>
            <input
              type="range"
              min={0}
              max={viewCols.length - 1}
              step={1}
              value={viewCols.indexOf(desktopCols)}
              onChange={(e) => setDesktopCols(viewCols[Number(e.target.value)])}
              aria-label="Zoom de la grilla"
              className="range-cols w-34.25"
            />
          </div>
        </div>
        <motion.div
          initial={false}
          animate={{ opacity: isFiltersOpen ? 1 : 0 }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
          onClick={() => setIsFiltersOpen(false)}
          className={`fixed inset-x-0 top-12.5 bottom-0 bg-primary-00/40 ${
            isFiltersOpen ? "pointer-events-auto" : "pointer-events-none"
          }`}
        />
        <FiltersPanel
          options={filterOptions}
          initialSelection={initialFilters}
          isOpen={isFiltersOpen}
          onApply={(filters) => {
            setAppliedFilters(filters);
            setIsFiltersOpen(false);
          }}
          onClear={() => setAppliedFilters(emptyFilters)}
          onClose={() => setIsFiltersOpen(false)}
        />
      </div>

      <div>
        <div
          className={`grid grid-cols-2 md:grid-cols-3 ${showsVariants ? "md:auto-rows-[calc(100vw/3+7rem)]" : "auto-rows-47 md:auto-rows-[calc(100vw/3+4rem)]"} ${grids[desktopCols]} ${autoRaws[desktopVisibleRows]} gap-px bg-primary-01`}
        >
          {gridItems.map(({ key, href, title, subtitle, image: src, hoverImage, productSlug, variantSlug, price, variant, variantIndex }, index) => {
            const isVariant = Boolean(variantSlug);
            const hasHoverImage = Boolean(hoverImage) && hoverImage !== src;

            return (
            <div
              key={key}
              className={`relative bg-primary-03 group transition-all duration-300 ease-in-out ${
                isVariant
                  ? "hover:text-primary-00 hover:bg-[#EFEFEF]"
                  : "hover:text-primary-03 hover:bg-primary-00"
              }`}
            >
              {hasTopCross(index, cols) && <GridCross />}

              <Link
                href={href}
                className="flex h-full flex-col items-center"
              >
                {isMobile && isVariant ? (
                  <VariantCardMobile
                    name={`${title} ${subtitle}`}
                    image={src}
                    imageSizes={imageSizes}
                    price={getVariantPrice(variant)}
                    available={isVariantAvailable(variant, variantIndex)}
                    isFavorited={isFavorited(productSlug, variantSlug)}
                    onToggleFavorite={() =>
                      isLoggedIn
                        ? toggleFavorite(productSlug, variantSlug)
                        : setIsFavoritesModalOpen(true)
                    }
                    imageLoading={index === 0 ? "eager" : undefined}
                  />
                ) : (
                <>
                <div className={`${isMobile ? "h-12.5" : isTablet || cols === 6 ? "h-16.25" : "h-21.75"} relative shrink-0 border-b border-primary-01 w-full flex items-center justify-center`}>
                  <p className={` ${isVariant || isMobile ? "hl-xs max-w-50 text-center 2xl:max-w-100" : isTablet ? "hl-sm" : titles[cols]} ${isMobile && isVariant ? "pr-12.5 pl-2" : "px-2"} hl-sm uppercase `}>{title} {subtitle}</p>
                                {isVariant && (
                <FavoriteButton
                  isFavorited={isFavorited(productSlug, variantSlug)}
                  onToggle={() =>
                    isLoggedIn
                      ? toggleFavorite(productSlug, variantSlug)
                      : setIsFavoritesModalOpen(true)
                  }
                  className="absolute px-4 md:px-5 xl:px-8.25 right-0 h-full border-l border-primary-00"
                />
              )}
                </div>
                <div className="min-h-0 w-full flex-1 p-5 md:p-8 xl:p-12">
                  <div className="relative h-full w-full">
                    <Image
                      src={src}
                      alt=""
                      fill
                      sizes={imageSizes}
                      className={`object-contain ${
                        hasHoverImage
                          ? "transition-opacity duration-300 ease-in-out group-hover:opacity-0"
                          : ""
                      }`}
                      loading={index === 0 ? "eager" : undefined}
                    />
                    {hasHoverImage && (
                      <Image
                        src={hoverImage}
                        alt=""
                        fill
                        sizes={imageSizes}
                        className="object-contain opacity-0 transition-opacity duration-300 ease-in-out group-hover:opacity-100"
                      />
                    )}
                  </div>
                </div>
                {isVariant && price != null && (
                <div className="h-8 py-7 shrink-0 w-full border-t border-primary-01 flex items-center justify-center gap-2">
                  <p className="hl-xs uppercase text-secondary-02">Precio</p>
                  <p className="hl-xs">{priceFormatter.format(price)}</p>
                  <p className="hl-xs uppercase text-secondary-02">X M2</p>
                </div>
                )}
                </>
                )}
              </Link>
            </div>
            );
          })}
          <GridFillers
            items={gridItems}
            cols={cols}
            minRows={visibleRows}
            crosses
          />
        </div>
      </div>

      <SignupModal />
      <FavoritesLoginModal
        isOpen={isFavoritesModalOpen}
        onClose={closeFavoritesModal}
      />
    </div>
  );
}
