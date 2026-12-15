import { EmailLayout, Paragraph } from "./components/EmailLayout";

// Al cliente, cuando la empresa rechaza la cuenta (utils/accountEmails.js).
export default function CuentaRechazada({ siteUrl }) {
  return (
    <EmailLayout
      title="Sobre tu solicitud de cuenta en Fika"
      preview="Revisamos tu solicitud de cuenta profesional."
      siteUrl={siteUrl}
    >
      <Paragraph>
        Revisamos tu solicitud de cuenta profesional y por el momento no pudimos aprobarla.
      </Paragraph>
      <Paragraph>
        Si creés que hubo un error o querés darnos más información, respondé este mail.
      </Paragraph>
    </EmailLayout>
  );
}
