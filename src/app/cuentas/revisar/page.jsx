import Button from "@/components/buttons/Button";
import { createAdminClient } from "@/utils/supabase/admin";
import { isValidReviewToken } from "@/utils/accountReview";
import { accountDataRows } from "@/utils/accountEmails";
import { reviewAccount } from "./actions";

// Página que abren los links "aprobar" / "rechazar" del mail que recibe la
// empresa por cada solicitud de cuenta. Muestra los datos y el botón para
// confirmar (el link solo no aprueba ni rechaza nada: ver utils/accountReview).

export const metadata = {
  title: "Revisar solicitud de cuenta",
  robots: { index: false, follow: false },
};

const RESULT_MESSAGES = {
  aprobada: "Listo: la cuenta fue aprobada y le avisamos por mail. Ya puede ingresar al sitio.",
  rechazada: "Listo: la solicitud fue rechazada y le avisamos por mail.",
  error: "No pudimos aplicar el cambio. Probá de nuevo en unos minutos.",
};

const Message = ({ title, children }) => (
  <div className="bg-primary-03 min-h-[calc(100dvh-3.125rem)] flex items-center justify-center px-5 py-15">
    <div className="w-full max-w-120 flex flex-col items-center text-center gap-6">
      <h1 className="hl-sm uppercase">{title}</h1>
      {children}
    </div>
  </div>
);

export default async function RevisarCuentaPage({ searchParams }) {
  const { u: userId, a: action, t: token, resultado } = await searchParams;

  if (!isValidReviewToken(userId, action, token)) {
    return (
      <Message title="Link no válido">
        <p className="by-sm">
          El link está incompleto o no es válido. Abrilo de nuevo desde el mail de la
          solicitud.
        </p>
      </Message>
    );
  }

  if (resultado && RESULT_MESSAGES[resultado]) {
    return (
      <Message title={resultado === "error" ? "Algo salió mal" : "Solicitud revisada"}>
        <p className="by-sm">{RESULT_MESSAGES[resultado]}</p>
      </Message>
    );
  }

  const admin = createAdminClient();
  const { data } = await admin.auth.admin.getUserById(userId);
  const user = data?.user;

  if (!user) {
    return (
      <Message title="Solicitud no encontrada">
        <p className="by-sm">
          Esta solicitud ya no existe: puede que ya se haya rechazado o que la cuenta se
          haya borrado.
        </p>
      </Message>
    );
  }

  if (user.email_confirmed_at) {
    return (
      <Message title="Cuenta ya aprobada">
        <p className="by-sm">
          La cuenta de {user.email} ya está aprobada. Si hay que darla de baja, se hace
          desde Supabase (Authentication → Users).
        </p>
      </Message>
    );
  }

  const { data: profile } = await admin.from("profiles").select("*").eq("id", userId).maybeSingle();
  const rows = accountDataRows(user.email, profile ?? user.user_metadata ?? {});
  const approving = action === "aprobar";

  return (
    <Message title={approving ? "Aprobar cuenta" : "Rechazar solicitud"}>
      <p className="by-sm">
        {approving
          ? "Al aprobarla, la persona va a poder ingresar al sitio y le avisamos por mail."
          : "Al rechazarla, se borra la solicitud y le avisamos por mail."}
      </p>
      <dl className="w-full grid grid-cols-[auto_1fr] text-left border-t border-primary-01">
        {rows.map(([label, value]) => (
          <div key={label} className="contents">
            <dt className="by-sm text-secondary-02 py-2 pr-5 border-b border-primary-01">
              {label}
            </dt>
            <dd className="by-sm py-2 border-b border-primary-01 break-words">{value || "-"}</dd>
          </div>
        ))}
      </dl>
      <form action={reviewAccount} className="w-full">
        <input type="hidden" name="u" value={userId} />
        <input type="hidden" name="a" value={action} />
        <input type="hidden" name="t" value={token} />
        <Button
          copy={approving ? "Aprobar cuenta" : "Rechazar solicitud"}
          type="submit"
          variant="primary"
        />
      </form>
    </Message>
  );
}
