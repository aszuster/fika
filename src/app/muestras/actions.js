"use server";

import { CONTACT_RULES, MAX_MUESTRAS, MUESTRAS_ENABLED } from "@/data/muestras";
import { getErrors } from "@/utils/validation";
import { isSpam } from "@/utils/spam";
import {
  escapeHtml,
  formatDateTime,
  getCompanyEmails,
  sendEmail,
} from "@/utils/email";
import { getSiteUrl } from "@/utils/accountReview";
import MuestrasRecibidas from "@/emails/muestras-recibidas";

// Envía el pedido de muestras por mail a la empresa (MUESTRAS_EMAIL_TO) y una
// confirmación a la persona que lo pidió. Configuración en utils/email.js.

const CONTACT_FIELDS = [
  ["fullName", "Nombre y Apellido"],
  ["email", "Mail de contacto"],
  ["phone", "Teléfono"],
  ["instagram", "Instagram del profesional / empresa / estudio"],
  ["province", "Provincia"],
  ["address", "Dirección"],
  ["postalCode", "Código Postal"],
];

const clean = (value) => (typeof value === "string" ? value.trim() : "");

export async function sendMuestrasOrder({ contact, chips, honeypot }) {
  // Sección deshabilitada: no se aceptan pedidos aunque llamen directo.
  if (!MUESTRAS_ENABLED) {
    return { ok: false, error: "Los pedidos de muestras no están disponibles." };
  }
  // Bot: se le contesta como si hubiera salido bien, pero no se manda nada.
  if (isSpam(honeypot)) {
    console.warn("[muestras] Pedido descartado por anti-spam");
    return { ok: true };
  }
  // Validación: el navegador ya valida, pero esto llega desde afuera.
  const data = Object.fromEntries(
    CONTACT_FIELDS.map(([name]) => [name, clean(contact?.[name])]),
  );
  const errors = getErrors(data, CONTACT_RULES);
  if (Object.keys(errors).length > 0) {
    return { ok: false, error: "Revisá los datos de contacto." };
  }

  const items = (Array.isArray(chips) ? chips : [])
    .map((chip) => `${clean(chip?.productTitle)} ${clean(chip?.variantName)}`.trim())
    .filter(Boolean);
  if (items.length === 0 || items.length > MAX_MUESTRAS) {
    return { ok: false, error: "La selección de muestras no es válida." };
  }

  const date = formatDateTime();
  const companyEmails = getCompanyEmails("MUESTRAS_EMAIL_TO");

  // 1) El pedido a la empresa: si falla, el pedido no se envió.
  const sent = await sendEmail({
    label: "muestras",
    to: companyEmails,
    replyTo: data.email,
    subject: `Pedido de material box – ${data.fullName}`,
    text: [
      `Pedido de material box (${date})`,
      "",
      "Datos de contacto",
      ...CONTACT_FIELDS.map(([name, label]) => `${label}: ${data[name] || "-"}`),
      "",
      `Muestras (${items.length}/${MAX_MUESTRAS})`,
      ...items.map((item, index) => `${index + 1}. ${item}`),
    ].join("\n"),
    html: `
      <h2>Pedido de material box</h2>
      <p>${escapeHtml(date)}</p>
      <h3>Datos de contacto</h3>
      <table cellpadding="4">
        ${CONTACT_FIELDS.map(
          ([name, label]) =>
            `<tr><td><strong>${escapeHtml(label)}</strong></td><td>${escapeHtml(data[name] || "-")}</td></tr>`,
        ).join("")}
      </table>
      <h3>Muestras (${items.length}/${MAX_MUESTRAS})</h3>
      <ol>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ol>
    `,
  });
  if (!sent) {
    return { ok: false, error: "No pudimos enviar el pedido. Intentá de nuevo." };
  }

  // 2) La confirmación a la persona: si falla, el pedido igual llegó, así que
  // no se muestra error (queda registrado en la consola del servidor).
  await sendEmail({
    label: "muestras",
    to: data.email,
    replyTo: companyEmails,
    subject: "Recibimos tu solicitud de muestras",
    react: <MuestrasRecibidas siteUrl={await getSiteUrl()} />,
  });

  return { ok: true };
}
