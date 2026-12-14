import { createClient } from "@supabase/supabase-js";

// Cliente de Supabase con la service role key: puede crear, confirmar y
// borrar usuarios saltándose RLS. SOLO en el servidor (server actions y
// páginas del servidor), nunca en componentes del navegador. Si se importara
// desde el navegador no funcionaría igual: la variable no tiene NEXT_PUBLIC_,
// así que Next no la manda al navegador.
//
// Variable de entorno: SUPABASE_SERVICE_ROLE_KEY (Supabase → Project Settings
// → API Keys → service_role / secret). Sin "NEXT_PUBLIC_": no tiene que llegar
// nunca al navegador.
export function createAdminClient() {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key) throw new Error("Falta la variable de entorno SUPABASE_SERVICE_ROLE_KEY.");

  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
