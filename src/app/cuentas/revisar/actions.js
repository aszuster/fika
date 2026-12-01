"use server";

import { redirect } from "next/navigation";
import { createAdminClient } from "@/utils/supabase/admin";
import { isValidReviewToken } from "@/utils/accountReview";
import { sendAccountApprovedEmail, sendAccountRejectedEmail } from "@/utils/accountEmails";

// Aprueba o rechaza una cuenta pendiente (botón de la página
// /cuentas/revisar, que se abre desde el mail a la empresa).
// - Aprobar: confirma la cuenta (ya puede ingresar) y le avisa por mail.
// - Rechazar: le avisa por mail y borra la cuenta (y su perfil), así puede
//   volver a registrarse con el mismo mail si hiciera falta.
// Solo actúa sobre cuentas todavía pendientes: una cuenta ya aprobada no se
// toca desde acá.
export async function reviewAccount(formData) {
  const userId = String(formData.get("u") ?? "");
  const action = String(formData.get("a") ?? "");
  const token = String(formData.get("t") ?? "");
  const back = new URLSearchParams({ u: userId, a: action, t: token });

  if (!isValidReviewToken(userId, action, token)) redirect("/cuentas/revisar");

  const admin = createAdminClient();
  const { data, error } = await admin.auth.admin.getUserById(userId);
  const user = data?.user;
  // Ya no existe o ya está aprobada: la página muestra el estado actual.
  if (error || !user || user.email_confirmed_at) redirect(`/cuentas/revisar?${back}`);

  const fullName = user.user_metadata?.full_name;
  let result;
  if (action === "aprobar") {
    const { error: updateError } = await admin.auth.admin.updateUserById(userId, {
      email_confirm: true,
    });
    if (updateError) {
      console.error("[cuentas] Error al aprobar", updateError);
      result = "error";
    } else {
      await sendAccountApprovedEmail({ email: user.email, fullName });
      result = "aprobada";
    }
  } else {
    // El mail va antes de borrar: después ya no se tiene el mail de la persona.
    await sendAccountRejectedEmail({ email: user.email, fullName });
    const { error: deleteError } = await admin.auth.admin.deleteUser(userId);
    if (deleteError) {
      console.error("[cuentas] Error al rechazar", deleteError);
      result = "error";
    } else {
      result = "rechazada";
    }
  }

  back.set("resultado", result);
  redirect(`/cuentas/revisar?${back}`);
}
