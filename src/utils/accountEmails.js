import { formatDateTime, getCompanyEmails, sendEmail } from "@/utils/email";
import { getReviewUrl, getSiteUrl } from "@/utils/accountReview";
import CuentaAprobada from "@/emails/cuenta-aprobada";
import CuentaEnRevision from "@/emails/cuenta-en-revision";
import CuentaRechazada from "@/emails/cuenta-rechazada";

// Mails del alta de cuentas (los de la persona tienen su diseño en src/emails;
// el de la empresa es solo texto):
// 1. Al registrarse: a la empresa (datos + links para aprobar o rechazar) y a
//    la persona ("cuenta en revisión").
// 2. Al aprobar: a la persona ("cuenta aprobada", ya puede ingresar).
// 3. Al rechazar: a la persona.
//
// La empresa los recibe en CUENTAS_EMAIL_TO (varios separados por coma).

// Datos del formulario de registro, en el orden del formulario.
export const accountDataRows = (email, data) => [
  ["Nombre y apellido", data.full_name],
  ["Mail", email],
  ["Actividad profesional", data.professional_activity],
  ["Empresa", data.company],
  ["Web / Instagram", data.website_or_instagram],
  ["Teléfono", data.phone],
  ["País", data.country],
  ["Provincia", data.state_province],
  ["Localidad", data.city],
];

// Devuelve true si el mail a la empresa salió (el de la persona es un aviso:
// si falla, no corta el registro).
export async function sendAccountRequestEmails({ userId, email, data }) {
  const [approveUrl, rejectUrl] = await Promise.all([
    getReviewUrl(userId, "aprobar"),
    getReviewUrl(userId, "rechazar"),
  ]);

  const sent = await sendEmail({
    label: "cuentas",
    to: getCompanyEmails("CUENTAS_EMAIL_TO"),
    replyTo: email,
    subject: `Nueva solicitud de cuenta – ${data.full_name || email}`,
    text: [
      `Nueva solicitud de cuenta profesional (${formatDateTime()})`,
      "",
      ...accountDataRows(email, data).map(([label, value]) => `${label}: ${value || "-"}`),
      "",
      "Para aprobar la cuenta (la persona va a poder ingresar al sitio):",
      approveUrl,
      "",
      "Para rechazarla (se borra la solicitud y se le avisa por mail):",
      rejectUrl,
      "",
      "Cada link abre una página para confirmar antes de aplicar el cambio.",
    ].join("\n"),
  });

  await sendEmail({
    label: "cuentas",
    to: email,
    replyTo: getCompanyEmails("CUENTAS_EMAIL_TO"),
    subject: "Recibimos tu solicitud de registro",
    react: <CuentaEnRevision siteUrl={await getSiteUrl()} />,
  });

  return sent;
}

export async function sendAccountApprovedEmail({ email }) {
  return sendEmail({
    label: "cuentas",
    to: email,
    replyTo: getCompanyEmails("CUENTAS_EMAIL_TO"),
    subject: "Tu cuenta en Fika fue aprobada",
    react: <CuentaAprobada siteUrl={await getSiteUrl()} />,
  });
}

export async function sendAccountRejectedEmail({ email }) {
  return sendEmail({
    label: "cuentas",
    to: email,
    replyTo: getCompanyEmails("CUENTAS_EMAIL_TO"),
    subject: "Sobre tu solicitud de cuenta en Fika",
    react: <CuentaRechazada siteUrl={await getSiteUrl()} />,
  });
}
