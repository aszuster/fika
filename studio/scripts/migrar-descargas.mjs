// Pasa las descargas cargadas con la versión vieja del Studio (lista
// "downloads", con etiqueta y archivo) a los campos que lee el sitio:
// Plano DWG (dwgFile), Ficha (sheetFile) y 3D SKP (skpFile).
//
// Uso (desde la carpeta studio, con sesión iniciada en `npx sanity login`):
//   npm run migrar-descargas -- --simular   muestra qué se pasaría
//   npm run migrar-descargas                guarda un respaldo y lo pasa
//
// No sube ni borra archivos, no toca la lista vieja y no pisa campos que ya
// tengan archivo: se puede correr más de una vez.

import { mkdirSync, writeFileSync } from "node:fs";
import { getCliClient } from "sanity/cli";

const dryRun = process.argv.includes("--simular");

// El campo sale de la extensión del archivo: las etiquetas eran texto libre.
const FIELDS = {
  dwg: { field: "dwgFile", title: "Plano DWG" },
  pdf: { field: "sheetFile", title: "Ficha" },
  skp: { field: "skpFile", title: "3D SKP" },
};

// raw: incluye los borradores. Si quedaran sin pasar, al publicarlos se
// perderían los campos nuevos.
const client = getCliClient({ apiVersion: "2026-10-01" }).withConfig({
  perspective: "raw",
  useCdn: false,
});
const products = await client.fetch('*[_type == "product"] | order(order asc, _id asc)');
const assets = new Map(
  (await client.fetch('*[_type == "sanity.fileAsset"]{ _id, extension, originalFilename }')).map(
    (asset) => [asset._id, asset],
  ),
);

const changes = [];
const warnings = [];

for (const product of products) {
  const isDraft = product._id.startsWith("drafts.");
  const name = `${product.title ?? product._id}${isDraft ? " (borrador)" : ""}`;
  const set = {};

  const collect = (owner, where, pathPrefix, allowedFields) => {
    for (const { label, file } of owner.downloads ?? []) {
      const asset = assets.get(file?.asset?._ref);
      if (!asset) {
        warnings.push(`${where}: "${label}" no tiene archivo.`);
        continue;
      }
      const target = FIELDS[asset.extension?.toLowerCase()];
      if (!target || !allowedFields.includes(target.field)) {
        warnings.push(`${where}: no se sabe dónde va ${asset.originalFilename}; cargarlo a mano.`);
        continue;
      }
      const path = `${pathPrefix}${target.field}`;
      if (owner[target.field]?.asset) {
        warnings.push(`${where}: ${target.title} ya tiene archivo, no se toca.`);
        continue;
      }
      if (set[path]) {
        warnings.push(`${where}: hay más de un ${target.title}; se usa solo el primero.`);
        continue;
      }
      set[path] = { _type: "file", asset: { _type: "reference", _ref: asset._id } };
      console.log(`  ${where.padEnd(44)} ${target.title.padEnd(10)} ${asset.originalFilename}`);
    }
  };

  collect(product, name, "", ["dwgFile"]);
  for (const variant of product.variants ?? []) {
    collect(variant, `${name} · ${variant.name}`, `variants[_key=="${variant._key}"].`, [
      "dwgFile",
      "sheetFile",
      "skpFile",
    ]);
  }
  if (Object.keys(set).length > 0) changes.push({ product, name, set });
}

const total = changes.reduce((sum, { set }) => sum + Object.keys(set).length, 0);
if (warnings.length > 0) console.log(`\nAvisos:\n  ${warnings.join("\n  ")}`);

if (dryRun || total === 0) {
  console.log(`\n${total} archivos para pasar en ${changes.length} documentos. No se guardó nada.`);
  process.exit(0);
}

const backupDir = "carga-inicial/archivos/respaldos";
const backupPath = `${backupDir}/productos-${new Date().toISOString().replace(/[:.]/g, "-")}.json`;
mkdirSync(backupDir, { recursive: true });
writeFileSync(backupPath, JSON.stringify(products, null, 2));
console.log(`\nRespaldo: studio/${backupPath}`);

// Todo junto o nada. ifRevisionId: si alguien editó un producto mientras
// tanto, falla sin guardar y se vuelve a correr.
const transaction = client.transaction();
for (const { product, set } of changes) {
  transaction.patch(product._id, (patch) => patch.set(set).ifRevisionId(product._rev));
}
await transaction.commit();
console.log(`Listo: ${total} archivos pasados en ${changes.length} documentos.`);
