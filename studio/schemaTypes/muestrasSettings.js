import { defineField, defineType } from "sanity";

// Configuración de la sección de muestras (material box). Es un documento
// único: el Studio lo abre directo desde el menú y no deja crear otro ni
// borrarlo (ver structure.js y sanity.config.js).

export const muestrasSettings = defineType({
  name: "muestrasSettings",
  title: "Muestras",
  type: "document",
  fields: [
    defineField({
      name: "introImage",
      title: "Imagen de la pantalla inicial",
      type: "image",
      description:
        "La de /muestras. En computadora ocupa media pantalla y en celular la mitad de arriba: con el botón de recorte se puede marcar el punto que no se tiene que cortar.",
      options: { hotspot: true },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "boxPrice",
      title: "Precio del material box",
      type: "number",
      description:
        'En pesos, sin puntos ni signo $. Se muestra al completar el pedido. Vacío = "A consultar".',
      validation: (rule) => rule.min(0),
    }),
  ],
  preview: {
    select: { media: "introImage" },
    prepare: ({ media }) => ({ title: "Muestras", media }),
  },
});
