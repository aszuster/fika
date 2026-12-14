import { createClient } from "@supabase/supabase-js";

// Supabase pausa los proyectos gratuitos después de ~7 días sin actividad.
// Vercel Cron llama a esta ruta una vez por día (ver vercel.json) y hace una
// consulta mínima a la base para que el proyecto nunca quede "inactivo".
//
// Vercel manda automáticamente `Authorization: Bearer <CRON_SECRET>` si la
// variable CRON_SECRET existe en el proyecto: sin ese secreto, nadie de afuera
// puede llamar a esta ruta.
export async function GET(request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) {
    return Response.json({ message: "Falta CRON_SECRET" }, { status: 500 });
  }

  if (request.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ message: "No autorizado" }, { status: 401 });
  }

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    { auth: { persistSession: false } }
  );

  // Por RLS, con la clave anónima esto devuelve 0 filas — no importa: la
  // consulta igual llega a Postgres, y eso es lo que cuenta como actividad.
  const { error } = await supabase.from("profiles").select("id").limit(1);

  if (error) {
    return Response.json({ ok: false, message: error.message }, { status: 500 });
  }

  return Response.json({ ok: true, now: Date.now() });
}
