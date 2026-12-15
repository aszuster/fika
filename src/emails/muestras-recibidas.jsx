import { EmailLayout, Paragraph } from "./components/EmailLayout";

// Al cliente, cuando pide muestras (app/muestras/actions.js).
export default function MuestrasRecibidas({ siteUrl }) {
  return (
    <EmailLayout
      title="Recibimos tu solicitud de muestras"
      preview="Tu selección de muestras FIKA fue recibida correctamente."
      siteUrl={siteUrl}
    >
      <Paragraph>Tu selección de muestras FIKA fue recibida correctamente.</Paragraph>
      <Paragraph>
        Nos pondremos en contacto con vos a la brevedad para gestionar el pago y coordinar los
        datos de envío.
      </Paragraph>
    </EmailLayout>
  );
}
