import { render } from "react-email";

// Envío de mails con Resend (https://resend.com/docs/api-reference/emails/send-email).
// Solo se usa en el servidor (server actions).
//
// Variables de entorno:
//   RESEND_API_KEY        clave de Resend
//   EMAIL_FROM            remitente (dominio verificado en Resend). Mientras no
//                         haya dominio, se usa "Fika <onboarding@resend.dev>",
//                         que solo puede mandar al mail de la cuenta de Resend.
//   MUESTRAS_EMAIL_TO     mail(s) de la empresa para pedidos de muestras
//   COTIZACIONES_EMAIL_TO mail(s) de la empresa para pedidos de cotización
//   CUENTAS_EMAIL_TO      mail(s) de la empresa para solicitudes de cuenta
//   (varios mails separados por coma; para probar, se puede poner uno propio)
//
// Los mails a clientes van al mail que cargaron: el del formulario en
// muestras, el de su cuenta en cotizaciones y cuentas.
//
// Si falta la clave o el destinatario, el mail no se envía: se muestra en la
// consola del servidor, para poder probar los flujos antes de tenerlos.
//
// Mails que manda el sitio:
//   muestras      app/muestras/actions.js     pedido → empresa + confirmación al cliente
//   cotizaciones  app/mi-cuenta/actions.js    pedido → empresa + confirmación al cliente
//   cuentas       utils/accountEmails.js      solicitud → empresa (con links para
//                                             aprobar/rechazar) + "en revisión" al
//                                             cliente; después "aprobada" o "rechazada"
// El diseño de los mails a clientes está en src/emails; para verlos sin enviar
// nada: npm run email (http://localhost:3001).
// Recuperar contraseña y cambio de mail los sigue mandando Supabase.

const DEFAULT_FROM = "Fika <onboarding@resend.dev>";

export const escapeHtml = (value) =>
  String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

// Mails de la empresa guardados en una variable de entorno ("a@x.com, b@x.com").
export const getCompanyEmails = (envName) =>
  (process.env[envName] ?? "")
    .split(",")
    .map((email) => email.trim())
    .filter(Boolean);

export const formatDateTime = (date = new Date()) =>
  new Intl.DateTimeFormat("es-AR", {
    dateStyle: "short",
    timeStyle: "short",
    timeZone: "America/Argentina/Buenos_Aires",
  }).format(date);

// El contenido va en `react` (un mail de src/emails: de ahí salen el HTML y la
// versión en texto) o directamente en `text` y `html`.
// Devuelve true si se envió (o si no hay configuración y solo se registró en
// la consola); false si Resend falló.
export async function sendEmail({ to, replyTo, subject, react, text, html, label = "mail" }) {
  const recipients = (Array.isArray(to) ? to : [to]).filter(Boolean);
  const { RESEND_API_KEY, EMAIL_FROM } = process.env;

  if (react) {
    try {
      html = await render(react);
      // Las filas de la grilla dejan muchos renglones vacíos en la versión en texto.
      text = (await render(react, { plainText: true })).replace(/\s*\n\s*\n\s*/g, "\n\n").trim();
    } catch (error) {
      console.error(`[${label}] Error al armar el mail`, error);
      return false;
    }
  }

  if (!RESEND_API_KEY || recipients.length === 0) {
    console.warn(
      `[${label}] Mail no configurado (falta RESEND_API_KEY o el destinatario). ` +
        `Se hubiera enviado a: ${recipients.join(", ") || "(sin destinatario)"}\n` +
        `Asunto: ${subject}\n${text}`,
    );
    return true;
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: EMAIL_FROM || DEFAULT_FROM,
        to: recipients,
        ...(replyTo && { reply_to: replyTo }),
        subject,
        text,
        html,
      }),
    });
    if (!response.ok) {
      console.error(`[${label}] Resend respondió`, response.status, await response.text());
      return false;
    }
    return true;
  } catch (error) {
    console.error(`[${label}] Error al enviar el mail`, error);
    return false;
  }
}
