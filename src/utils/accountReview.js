import { createHmac, timingSafeEqual } from "node:crypto";
import { headers } from "next/headers";

// Links para aprobar o rechazar una cuenta desde el mail que recibe la
// empresa. Cada link lleva una firma (HMAC del id del usuario + la acción)
// hecha con un secreto que solo conoce el servidor: sin el secreto no se
// puede armar un link válido para otra cuenta ni cambiar "aprobar" por
// "rechazar".
//
// Variable de entorno: ACCOUNT_REVIEW_SECRET (cualquier texto largo y al azar).
//
// Los links abren una página de confirmación con el botón (no aprueban solos):
// Gmail y Outlook abren los links de los mails para revisarlos, y eso no tiene
// que alcanzar para aprobar o rechazar una cuenta.

export const REVIEW_ACTIONS = ["aprobar", "rechazar"];

const sign = (userId, action) => {
  const secret = process.env.ACCOUNT_REVIEW_SECRET;
  if (!secret) throw new Error("Falta la variable de entorno ACCOUNT_REVIEW_SECRET.");
  return createHmac("sha256", secret).update(`${action}:${userId}`).digest("base64url");
};

export const isValidReviewToken = (userId, action, token) => {
  if (!userId || !REVIEW_ACTIONS.includes(action) || typeof token !== "string") return false;
  const expected = Buffer.from(sign(userId, action));
  const received = Buffer.from(token);
  return expected.length === received.length && timingSafeEqual(expected, received);
};

// Dirección del sitio para los links de los mails. SITE_URL si está definida
// (por ejemplo https://fikarevestimientos.com); si no, la del pedido actual,
// así funciona igual en local, en staging y en producción.
export const getSiteUrl = async () => {
  if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/$/, "");
  const headerList = await headers();
  const host = headerList.get("x-forwarded-host") ?? headerList.get("host");
  const protocol =
    headerList.get("x-forwarded-proto") ?? (host?.startsWith("localhost") ? "http" : "https");
  return `${protocol}://${host}`;
};

export const getReviewUrl = async (userId, action) => {
  const params = new URLSearchParams({ u: userId, a: action, t: sign(userId, action) });
  return `${await getSiteUrl()}/cuentas/revisar?${params}`;
};
