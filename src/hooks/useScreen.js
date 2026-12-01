"use client";
import { useSyncExternalStore } from "react";

// Tamaño de pantalla con los mismos cortes que Tailwind (globals.css):
// mobile por debajo de `md`, tablet entre `md` y `xl` (md + lg, así entran
// tablets como el iPad Pro 13 de 1032px) y desktop desde `xl`.
// Lo usan las páginas que ya tienen versión tablet; el resto sigue con
// useIsMobile (corte en `lg`).
export const TABLET_QUERY = "(min-width: 768px)";
export const DESKTOP_QUERY = "(min-width: 1280px)";

const subscribe = (callback) => {
  const queries = [TABLET_QUERY, DESKTOP_QUERY].map((query) =>
    window.matchMedia(query),
  );
  queries.forEach((media) => media.addEventListener("change", callback));
  return () =>
    queries.forEach((media) => media.removeEventListener("change", callback));
};

const getSnapshot = () => {
  if (window.matchMedia(DESKTOP_QUERY).matches) return "desktop";
  if (window.matchMedia(TABLET_QUERY).matches) return "tablet";
  return "mobile";
};

// En el servidor no hay pantalla: se asume desktop y se corrige al hidratar.
const getServerSnapshot = () => "desktop";

const useScreen = () => {
  const screen = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return {
    screen,
    isMobile: screen === "mobile",
    isTablet: screen === "tablet",
    isDesktop: screen === "desktop",
  };
};

export default useScreen;
