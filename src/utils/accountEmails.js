import { formatDateTime, getCompanyEmails, sendEmail } from "@/utils/email";
import { getReviewUrl, getSiteUrl } from "@/utils/accountReview";

// Mails del alta de cuentas (por ahora solo texto, sin diseño):
// 1. Al registrarse: a la empresa (datos + links para aprobar o rechazar) y a
//    la persona ("cuenta en revisión").
// 2. Al aprobar: a la persona ("cuenta aprobada", ya puede ingresar).
// 3. Al rechazar: a la persona.
//
// La empresa los recibe en CUENTAS_EMAIL_TO (varios separados por coma).

const SIGNATURE = ["", "Equipo Fika"];

const firstName = (fullName, email) => (fullName?.trim().split(/\s+/)[0] || email);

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
    text: [
      `¡Hola ${firstName(data.full_name, email)}!`,
      "",
      "Recibimos tu solicitud de registro",
      "",
      "Tu cuenta está en proceso de validación por parte de nuestro equipo.",
      "",
            "Una vez aprobado el registro, recibirás una confirmación por correo electrónico para que puedas iniciar sesión y acceder a tu cuenta.",
      "",
      "Si no fuiste vos quien pidió la cuenta, respondé este mail y la damos de baja.",
                  "¡Gracias por elegirnos!",
      "",
      ...SIGNATURE,
    ].join("\n"),
  });

  return sent;
}

export async function sendAccountApprovedEmail({ email, fullName }) {
  const siteUrl = await getSiteUrl();
  return sendEmail({
    label: "cuentas",
    to: email,
    replyTo: getCompanyEmails("CUENTAS_EMAIL_TO"),
    subject: "Tu cuenta en Fika fue aprobada",
    text: [
      `¡Hola ${firstName(fullName, email)}!`,
      "",
      "Tu cuenta profesional fue aprobada. Ya podés ingresar con tu mail y la contraseña que elegiste al registrarte:",
      `${siteUrl}/ingresar`,
      "",
      "Desde tu cuenta vas a poder guardar favoritos y pedir cotizaciones de tus proyectos.",
      ...SIGNATURE,
    ].join("\n"),
  });
}

export async function sendAccountRejectedEmail({ email, fullName }) {
  return sendEmail({
    label: "cuentas",
    to: email,
    replyTo: getCompanyEmails("CUENTAS_EMAIL_TO"),
    subject: "Sobre tu solicitud de cuenta en Fika",
    text: [
      `¡Hola ${firstName(fullName, email)}!`,
      "",
      "Revisamos tu solicitud de cuenta profesional y por el momento no pudimos aprobarla.",
      "",
      "Si creés que hubo un error o querés darnos más información, respondé este mail.",
      ...SIGNATURE,
    ].join("\n"),
  });
}
