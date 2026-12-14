import { product } from "./product";
import { variant } from "./variant";
import { color, material, format, application } from "./taxonomies";
import { distributor } from "./distributor";
import { project, projectProduct } from "./project";
import { siteDownload } from "./siteDownload";
import { muestrasSettings } from "./muestrasSettings";

export const schemaTypes = [
  muestrasSettings,
  product,
  variant,
  project,
  projectProduct,
  distributor,
  siteDownload,
  color,
  material,
  format,
  application,
];
