import { cache } from "react";
import { sanityFetch } from "@/data/sanity";

// Configuración de la sección de muestras desde Sanity (documento único
// "Muestras" del Studio). Solo servidor: data/muestras.js tiene lo que usan
// también los componentes del navegador.

const muestrasSettingsQuery = `*[_id == "muestrasSettings"][0] {
  boxPrice,
  "introImage": introImage.asset->url,
  "introHotspot": introImage.hotspot { x, y }
}`;

export const getMuestrasSettings = cache(async () => {
  const { introHotspot, ...settings } = (await sanityFetch(muestrasSettingsQuery)) ?? {};
  return {
    ...settings,
    // Punto de la imagen que no se tiene que cortar (marcado en el Studio).
    introImagePosition: introHotspot
      ? `${Math.round(introHotspot.x * 100)}% ${Math.round(introHotspot.y * 100)}%`
      : undefined,
  };
});
