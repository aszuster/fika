// Unidad en la que se muestran el precio y la cantidad de cada producto.
//
// PROVISORIO: los productos de formato Mosaik se muestran por "MALLA".
// Para volver a M2 en todos, poner MOSAIK_UNIT = "M2".
const DEFAULT_UNIT = "M2";
const MOSAIK_UNIT = "MALLA";

export const getPriceUnit = (format) =>
  format === "Mosaik" ? MOSAIK_UNIT : DEFAULT_UNIT;
