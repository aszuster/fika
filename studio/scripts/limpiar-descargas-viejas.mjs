// Borra la lista vieja de descargas ("downloads") de productos y variantes,
// la que hace aparecer "Campo desconocido" en el Studio. Va después de
// migrar-descargas.
//
// Uso (desde la carpeta studio, con sesión iniciada en `npx sanity login`):
//   npm run limpiar-descargas -- --simular   muestra qué se borraría
//   npm run limpiar-descargas                guarda un respaldo y lo borra
//
// Solo borra una lista si todos sus archivos ya están en los campos nuevos
// del mismo producto o variante. Los archivos en sí no se borran.

import { mkdirSync, writeFileSync } from "node:fs";
import { getCliClient } from "sanity/cli";

const dryRun = process.argv.includes("--simular");
const NEW_FIELDS = ["dwgFile", "sheetFile", "skpFile"];

// raw: incluye los borradores.
const client = getCliClient({ apiVersion: "2026-10-01" }).withConfig({
  perspective: "raw",
  useCdn: false,
});
const products = await client.fetch('*[_type == "product"] | order(order asc, _id asc)');

const changes = [];
const skipped = [];

for (const product of products) {
  const isDraft = product._id.startsWith("drafts.");
  const name = `${product.title ?? product._id}${isDraft ? " (borrador)" : ""}`;
  const unset = [];

  const check = (owner, where, path) => {
    if (owner.downloads === undefined) return;
    const migrated = new Set(NEW_FIELDS.map((field) => owner[field]?.asset?._ref).filter(Boolean));
    const refs = (owner.downloads ?? []).map(({ file }) => file?.asset?._ref).filter(Boolean);
    if (refs.some((ref) => !migrated.has(ref))) {
      skipped.push(`${where}: tiene archivos que no están en los campos nuevos.`);
      return;
    }
    unset.push(path);
    console.log(`  ${where.padEnd(44)} ${refs.length} archivo(s), ya pasados`);
  };

  check(product, name, "downloads");
  for (const variant of product.variants ?? []) {
    check(variant, `${name} · ${variant.name}`, `variants[_key=="${variant._key}"].downloads`);
  }
  if (unset.length > 0) changes.push({ product, unset });
}

const total = changes.reduce((sum, { unset }) => sum + unset.length, 0);
if (skipped.length > 0) console.log(`\nNo se tocan:\n  ${skipped.join("\n  ")}`);

if (dryRun || total === 0) {
  console.log(`\n${total} listas viejas para borrar en ${changes.length} documentos. No se guardó nada.`);
  process.exit(0);
}

const backupDir = "carga-inicial/archivos/respaldos";
const backupPath = `${backupDir}/productos-${new Date().toISOString().replace(/[:.]/g, "-")}.json`;
mkdirSync(backupDir, { recursive: true });
writeFileSync(backupPath, JSON.stringify(products, null, 2));
console.log(`\nRespaldo: studio/${backupPath}`);

// Todo junto o nada; si alguien editó un producto mientras tanto, falla sin
// guardar y se vuelve a correr.
const transaction = client.transaction();
for (const { product, unset } of changes) {
  transaction.patch(product._id, (patch) => patch.unset(unset).ifRevisionId(product._rev));
}
await transaction.commit();
console.log(`Listo: ${total} listas viejas borradas en ${changes.length} documentos.`);
