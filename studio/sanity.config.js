import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { esESLocale } from "@sanity/locale-es-es";
import { schemaTypes } from "./schemaTypes";
import { structure } from "./structure";

// Tipos de los que existe un solo documento (configuración de una sección).
const SINGLETONS = new Set(["muestrasSettings"]);

export default defineConfig({
  name: "default",
  title: "Fika",

  projectId: process.env.SANITY_STUDIO_PROJECT_ID,
  dataset: process.env.SANITY_STUDIO_DATASET || "production",

  plugins: [structureTool({ structure }), visionTool(), esESLocale()],

  schema: {
    types: schemaTypes,
    // Los documentos únicos no aparecen en "Crear nuevo".
    templates: (templates) =>
      templates.filter(({ schemaType }) => !SINGLETONS.has(schemaType)),
  },

  document: {
    // Ni borrar ni duplicar los documentos únicos: solo publicar y descartar.
    actions: (actions, { schemaType }) =>
      SINGLETONS.has(schemaType)
        ? actions.filter(({ action }) =>
            ["publish", "discardChanges", "restore"].includes(action),
          )
        : actions,
  },
});
