import { ActionButton, EmailLayout, Paragraph } from "./components/EmailLayout";

// Al cliente, cuando la empresa aprueba la cuenta (utils/accountEmails.js).
export default function CuentaAprobada({ siteUrl }) {
  return (
    <EmailLayout
      title="Tu cuenta en Fika fue aprobada"
      preview="Ya podés ingresar con tu mail y la contraseña que elegiste al registrarte."
      siteUrl={siteUrl}
    >
      <Paragraph>
        Tu cuenta profesional fue aprobada. Ya podés ingresar con tu mail y la contraseña que
        elegiste al registrarte.
      </Paragraph>
      <Paragraph>
        Desde tu cuenta vas a poder guardar favoritos y pedir cotizaciones de tus proyectos.
      </Paragraph>
            <ActionButton href={`${siteUrl ?? "http://localhost:3000"}/ingresar`}>Ingresar</ActionButton>
    </EmailLayout>
  );
}
