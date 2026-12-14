import { notFound } from "next/navigation";
import { MUESTRAS_ENABLED } from "@/data/muestras";

// Con la sección deshabilitada, /muestras y todas sus páginas (elegir,
// completar, enviado) dan 404.
export default function MuestrasLayout({ children }) {
  if (!MUESTRAS_ENABLED) notFound();
  return children;
}
