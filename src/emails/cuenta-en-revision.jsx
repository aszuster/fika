import { EmailLayout, Paragraph } from "./components/EmailLayout";

// Al cliente, cuando se registra (utils/accountEmails.js).
export default function CuentaEnRevision({ siteUrl }) {
  return (
    <EmailLayout
      title="Recibimos tu solicitud de registro"
      preview="Tu cuenta está en proceso de validación por parte de nuestro equipo."
      siteUrl={siteUrl}
    >
      <Paragraph>Tu cuenta está en proceso de validación por parte de nuestro equipo.</Paragraph>
      <Paragraph>
        Una vez aprobado el registro, recibirás una confirmación por correo electrónico para que
        puedas iniciar sesión y acceder a tu cuenta.
      </Paragraph>
      <Paragraph>
        Si no fuiste vos quien pidió la cuenta, respondé este mail y la damos de baja.
      </Paragraph>
      <Paragraph>¡Gracias por elegirnos!</Paragraph>
    </EmailLayout>
  );
}
