"use client";

import { useState, Fragment, useTransition } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import Button from "@/components/buttons/Button";
import { getFillerCount } from "@/components/grid/GridFillers";
import AddToProjectPanel from "@/components/account/AddToProjectPanel";
import ScrollArea from "@/components/scrollbar/ScrollArea";
import { removeFavorite } from "@/app/mi-cuenta/actions";
import { getProductDetails } from "@/utils/productDetails";

const Cross = ({ position }) => (
  <Image
    src="/img/cross.svg"
    width={24}
    height={24}
    alt=""
    className={`hidden lg:block pointer-events-none absolute left-0 z-5 -translate-x-[calc(50%+0.5px)] ${
      position === "bottom"
        ? "bottom-0 translate-y-[calc(50%+0.5px)]"
        : "top-0 -translate-y-1/2"
    }`}
  />
);

const FavoritosSection = ({ favorites, projects, catalog }) => {
  const [isPending, startTransition] = useTransition();
  const [addToProjectFavorite, setAddToProjectFavorite] = useState(null);
  const [isAddPanelOpen, setIsAddPanelOpen] = useState(false);
  // Mobile: favorito cuyo menú de opciones (los 3 puntitos) está abierto.
  const [menuFavorite, setMenuFavorite] = useState(null);

  const openAddToProject = (favorite) => {
    setAddToProjectFavorite(favorite);
    setIsAddPanelOpen(true);
  };

  if (favorites.length === 0) {
    return (
      <div className="flex h-[calc(100dvh-6.25rem)] relative w-full">
        <div className="hidden lg:block w-full h-full relative">
          <div className="grid grid-cols-2 grid-rows-[3fr_7fr] bg-primary-03 gap-px w-full h-full"></div>
        </div>
        <div className="w-full h-full flex flex-col lg:border-x border-primary-01">
          <div className="hidden lg:flex h-[33%] shrink-0 flex-col justify-center items-center">
            <h2 className="hl-lg uppercase">Favoritos</h2>
          </div>
          <ScrollArea className="flex-1 w-full" viewportClassName="flex flex-col">
            <div className="h-full border-b lg:border-t border-primary-00 flex justify-center items-center">
              <p className="by-sm text-secondary-01 font-normal! text-center max-w-70 px-5 lg:px-0">
                Guardá tus productos favoritos para encontrarlos fácilmente y
                sumarlos a tus proyectos cuando quieras.
              </p>
            </div>
            <div className="h-full flex justify-center items-end">
              <div>
                <Button
                  copy="Ir a productos"
                  url="/"
                  variant="tertiary"
                  className="mb-12 lg:mb-20 font-normal!"
                />
              </div>
            </div>
          </ScrollArea>
        </div>
        <div className="hidden lg:block w-full h-full relative">
          <div className="grid grid-cols-2 grid-rows-[3fr_7fr] bg-primary-03 gap-px w-full h-full"></div>
        </div>
      </div>
    );
  }

  const fillerCount = getFillerCount(favorites.length, 3);
  const lastRow = Math.floor((favorites.length + fillerCount - 1) / 3);

  return (
    <div className="flex flex-col w-full min-h-[calc(100dvh-6.25rem)] overflow-x-clip">
      {/* Mobile: sin título (la sección ya figura en el menú de arriba) y 1
          columna, sin las cruces ni los rellenos de la grilla de 3. */}
      <div className="hidden lg:grid h-59 w-full grid-cols-3 gap-px bg-primary-01">
        <div className="bg-primary-03 "></div>
        <div className="flex items-center justify-center bg-primary-03">
          <h2 className="hl-lg uppercase text-primary-00 z-10 ">Favoritos</h2>
        </div>
        <div className="bg-primary-03 h-full "></div>
      </div>
      <div className="relative z-1 grid grid-cols-1 lg:grid-cols-3 gap-px bg-primary-00 border-t border-primary-01">
        {favorites.map((favorite, index) => {
          const product = catalog[favorite.product_slug];
          const variant = product?.variants.find(
            (v) => v.slug === favorite.variant_slug,
          );
          const row = Math.floor(index / 3);
          const col = index % 3;

          const details = getProductDetails(product, variant);
          const name = variant?.name ?? favorite.variant_slug;

          return (
            <div
              key={favorite.id}
              className="relative flex flex-col bg-primary-03 ring-1 ring-primary-00"
            >
              {row > 0 && col > 0 && <Cross position="top" />}
              {row === lastRow && col > 0 && <Cross position="bottom" />}
              {/* Mobile: en vez de la barra de botones, el menú de los 3 puntitos. */}
              <button
                type="button"
                onClick={() => setMenuFavorite({ favorite, name })}
                aria-label={`Opciones de ${name}`}
                className="lg:hidden absolute top-0 right-0 z-2 h-12.5 px-5 flex items-center gap-1 cursor-pointer"
              >
                {[0, 1, 2].map((dot) => (
                  <span key={dot} className="size-1 rounded-full bg-primary-00" />
                ))}
              </button>
              <div className="h-12.5 lg:h-17.5 shrink-0 border-b border-primary-01 w-full flex flex-col items-center justify-center px-14 lg:px-4">
                <p className="hl-sm uppercase text-center">{name}</p>
              </div>
              <div className="flex flex-col lg:flex-row items-center lg:items-start">
              <div className=" w-1/2 flex justify-center items-center p-5 lg:p-8.25 lg:border-r border-primary-01">
                <div className="relative w-full aspect-198/185 lg:aspect-auto lg:h-46.25 lg:w-49.5 ">
                  <Image
                    src={variant?.catalogPhoto ?? product?.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="h-auto grid grid-cols-2 w-full lg:w-1/2 gap-px bg-primary-01 border-t lg:border-t-0 lg:border-b border-primary-01">
                {details.map(({ label, value }) => (
                  <Fragment key={label}>
                    <div className="h-auto bg-primary-03 px-2.5 py-1 ">
                      <p className="text-secondary-02 by-sm">{label}</p>
                    </div>
                    <div className="h-auto  bg-primary-03 px-2.5 py-1">
                      <p className="by-sm">{value}</p>
                    </div>
                  </Fragment>
                ))}
              </div>
              </div>
              <div className="hidden lg:flex mt-auto border-t border-primary-01">
                <Button
                  copy="Quitar de favoritos"
                  variant="primary"
                  disabled={isPending}
                  onClick={() =>
                    startTransition(() => removeFavorite(favorite.id))
                  }
                  className="bg-primary-03! border-t border-r border-primary-00! text-primary-00! hover:bg-primary-00! hover:text-primary-03!"
                />
                <Button
                  copy="Agregar a proyecto"
                  variant="primary"
                  className="bg-primary-03! border-t border-primary-00! text-primary-00! hover:bg-primary-00! hover:text-primary-03!"
                  onClick={() => openAddToProject(favorite)}
                />
              </div>
            </div>
          );
        })}
        {Array.from({ length: fillerCount }, (_, fillerIndex) => {
          const absoluteIndex = favorites.length + fillerIndex;
          const row = Math.floor(absoluteIndex / 3);
          const col = absoluteIndex % 3;

          return (
            <div key={`filler-${fillerIndex}`} className="hidden lg:block relative bg-primary-03">
              {row > 0 && col > 0 && <Cross position="top" />}
              {row === lastRow && col > 0 && <Cross position="bottom" />}
            </div>
          );
        })}
      </div>
      <div className="relative flex-1 min-h-0 overflow-hidden">
        <div className="absolute inset-0 pt-px grid grid-cols-1 lg:grid-cols-3 gap-px auto-rows-87 content-start bg-primary-01">
          {Array.from({ length: 12 }, (_, cellIndex) => (
            <div key={cellIndex} className="relative bg-primary-03">
              {cellIndex >= 3 && cellIndex % 3 > 0 && <Cross position="top" />}
            </div>
          ))}
        </div>
      </div>
      {/* Mobile: menú de opciones del favorito, desde abajo y por encima de
          todo (también del navbar), con el resto de la pantalla oscurecido. */}
      <AnimatePresence>
        {menuFavorite && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              onClick={() => setMenuFavorite(null)}
              data-lenis-prevent
              className="lg:hidden fixed inset-0 z-50 bg-primary-00/40"
            />
            <motion.div
              key="sheet"
              role="dialog"
              aria-modal="true"
              aria-label={`Opciones de ${menuFavorite.name}`}
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.35, ease: [0.76, 0, 0.24, 1] }}
              data-lenis-prevent
              className="lg:hidden fixed inset-x-0 bottom-0 z-50 bg-primary-03 border-t border-primary-00 pb-[env(safe-area-inset-bottom)]"
            >
              <p className="hl-xs text-[15px]! uppercase px-5 pt-3.5 pb-3 border-b border-primary-00 truncate">
                {menuFavorite.name}
              </p>
              {[
                {
                  label: "Agregar a proyecto",
                  onSelect: () => openAddToProject(menuFavorite.favorite),
                },
                {
                  label: "Quitar de favoritos",
                  disabled: isPending,
                  onSelect: () =>
                    startTransition(() =>
                      removeFavorite(menuFavorite.favorite.id),
                    ),
                },
              ].map(({ label, disabled, onSelect }) => (
                <button
                  key={label}
                  type="button"
                  disabled={disabled}
                  onClick={() => {
                    setMenuFavorite(null);
                    onSelect();
                  }}
                  className="w-full h-12.5 border-b border-primary-01 last:border-b-0 flex items-center px-5 btn-sm uppercase cursor-pointer disabled:text-secondary-02 disabled:cursor-default"
                >
                  {label}
                </button>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
      <AddToProjectPanel
        isOpen={isAddPanelOpen}
        favorite={addToProjectFavorite}
        projects={projects}
        catalog={catalog}
        onClose={() => setIsAddPanelOpen(false)}
      />
    </div>
  );
};

export default FavoritosSection;
