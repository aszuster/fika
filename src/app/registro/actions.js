"use server";

import { createAdminClient } from "@/utils/supabase/admin";
import { PROFESSIONAL_ACTIVITIES } from "@/data/profile";
import { getErrors } from "@/utils/validation";
import { sendAccountRequestEmails } from "@/utils/accountEmails";
import { isSpam } from "@/utils/spam";

// Solicitud de cuenta profesional. La cuenta se crea sin confirmar: Supabase
// no la deja ingresar hasta que la empresa la aprueba desde el link del mail
// (ver app/cuentas/revisar). Se crea con la API de administrador, que no
// manda el mail de confirmación de Supabase: los mails los manda el sitio.
//
// Requiere en Supabase: Authentication → Sign In / Providers → Email →
// "Confirm email" ACTIVADO (si no, una cuenta sin confirmar podría ingresar).

const REGISTER_RULES = {
  fullName: { required: true },
  email: { required: true, type: "email" },
  password: { required: true, type: "password" },
  professionalActivity: {
    required: true,
    validate: (value) =>
      PROFESSIONAL_ACTIVITIES.includes(value) ? null : "Elegí una actividad de la lista",
  },
  phone: { required: true, type: "phone" },
  country: { required: true },
  stateProvince: { required: true },
  city: { required: true },
};

const clean = (value) => (typeof value === "string" ? value.trim() : "");

export async function requestAccount(form, honeypot) {
  // Bot: se le contesta como si hubiera salido bien, así no prueba otra cosa,
  // pero no se crea nada ni se manda ningún mail.
  if (isSpam(honeypot)) {
    console.warn("[cuentas] Solicitud descartada por anti-spam");
    return { ok: true };
  }

  // El formulario ya valida, pero esto llega desde afuera.
  const values = Object.fromEntries(
    [...Object.keys(REGISTER_RULES), "company", "websiteOrInstagram"].map((name) => [
      name,
      name === "password" ? String(form?.[name] ?? "") : clean(form?.[name]),
    ]),
  );
  if (Object.keys(getErrors(values, REGISTER_RULES)).length > 0) {
    return { ok: false, error: "Revisá los datos del formulario." };
  }

  const email = values.email.toLowerCase();
  // Mismos nombres que usa el trigger que crea la fila de profiles.
  const data = {
    full_name: values.fullName,
    professional_activity: values.professionalActivity,
    company: values.company || null,
    website_or_instagram: values.websiteOrInstagram || null,
    phone: values.phone,
    country: values.country,
    state_province: values.stateProvince,
    city: values.city,
  };

  const admin = createAdminClient();
  const { data: created, error } = await admin.auth.admin.createUser({
    email,
    password: values.password,
    email_confirm: false,
    user_metadata: data,
  });

  if (error) {
    if (error.code === "email_exists" || /already been registered/i.test(error.message)) {
      return { ok: false, error: "Ya existe una cuenta con ese email." };
    }
    console.error("[cuentas] Error al crear la cuenta", error);
    return { ok: false, error: "No pudimos crear tu cuenta. Intentá de nuevo." };
  }

  // Sin el mail a la empresa nadie se enteraría de la solicitud y la cuenta
  // quedaría pendiente para siempre: en ese caso se deshace el alta.
  const sent = await sendAccountRequestEmails({ userId: created.user.id, email, data });
  if (!sent) {
    await admin.auth.admin.deleteUser(created.user.id);
    return { ok: false, error: "No pudimos enviar tu solicitud. Intentá de nuevo." };
  }

  return { ok: true };
}
