import { EmailLayout, Paragraph } from "./components/EmailLayout";

// Al cliente, cuando pide una cotización (app/mi-cuenta/actions.js).
export default function CotizacionRecibida({ siteUrl }) {
  return (
    <EmailLayout
      title="Recibimos tu solicitud de cotización"
      preview="Estamos procesando tu pedido."
      siteUrl={siteUrl}
    >
      <Paragraph>Estamos procesando tu pedido.</Paragraph>
      <Paragraph>
        Un representante de FIKA se pondrá en contacto con vos a la brevedad para acompañarte en
        el proceso de compra.
      </Paragraph>
    </EmailLayout>
  );
}
