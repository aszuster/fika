import { Body, Button, Head, Html, Img, Preview, Text } from "react-email";

// Layout compartido de los mails a clientes: título, contenido y firma, dentro
// de la grilla con cruces. Los cambios de acá se ven en todos los mails.
// Para verlos: npm run email (http://localhost:3001).
//
// Está armado con tablas y estilos en línea porque es lo que entienden todos
// los clientes de mail (Outlook no soporta flex, grid ni position). La grilla
// son celdas con color de fondo: se ve aunque el cliente bloquee imágenes.

const INK = "#2a2a2a"; // primary-00
const GRAY = "#666666"; // secondary-01
const LINE = "#e2e2e2";
const WHITE = "#ffffff";

// Gmail y Outlook no cargan las fuentes del sitio: ahí se ven las alternativas.
const MONO = "'JetBrains Mono', Consolas, 'Courier New', monospace";
const SANS = "'Public Sans', Helvetica, Arial, sans-serif";
const FONTS_URL =
  "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300&family=Public+Sans:wght@300&display=swap";

const WIDTH = 640; // ancho máximo del mail
const ARM = 7; // largo de cada brazo de la cruz
const EDGE = 34; // del borde del mail a la cruz (en celular se achica)

// Columnas: borde | brazo | línea | brazo | contenido | brazo | línea | brazo | borde
const MOBILE_CSS = `
  @media only screen and (max-width: 480px) {
    .mail-edge { width: 9px !important; }
    .mail-section { padding: 48px 12px !important; }
    .mail-title { font-size: 20px !important; line-height: 28px !important; }
  }
`;

const Cell = ({ width, height, color = WHITE, colSpan, className }) => (
  <td
    className={className}
    colSpan={colSpan}
    width={width}
    height={height}
    bgcolor={color}
    style={{ width, height, backgroundColor: color, padding: 0, fontSize: 0, lineHeight: 0 }}
  />
);

// Mitad de arriba o de abajo de las cruces (el trazo vertical).
const CrossHalf = () => (
  <tr>
    <Cell className="mail-edge" width={EDGE} height={ARM} />
    <Cell width={ARM} height={ARM} />
    <Cell width={1} height={ARM} color={INK} />
    <Cell width={ARM} height={ARM} />
    <Cell height={ARM} />
    <Cell width={ARM} height={ARM} />
    <Cell width={1} height={ARM} color={INK} />
    <Cell width={ARM} height={ARM} />
    <Cell className="mail-edge" width={EDGE} height={ARM} />
  </tr>
);

// Línea horizontal de lado a lado con una cruz en cada punta.
const CrossLine = () => (
  <>
    <CrossHalf />
    <tr>
      <Cell className="mail-edge" width={EDGE} height={1} color={LINE} />
      <Cell colSpan={3} height={1} color={INK} />
      <Cell height={1} color={LINE} />
      <Cell colSpan={3} height={1} color={INK} />
      <Cell className="mail-edge" width={EDGE} height={1} color={LINE} />
    </tr>
    <CrossHalf />
  </>
);

// Fila entre líneas horizontales, con las dos líneas verticales.
const Row = ({ children, height, padding = 0 }) => (
  <tr>
    <Cell colSpan={2} />
    <Cell width={1} color={LINE} />
    <td
      className={children ? "mail-section" : undefined}
      colSpan={3}
      height={height}
      align="center"
      style={{ height, padding, textAlign: "center", ...(!children && { fontSize: 0, lineHeight: 0 }) }}
    >
      {children}
    </td>
    <Cell width={1} color={LINE} />
    <Cell colSpan={2} />
  </tr>
);

// Párrafo del contenido.
export const Paragraph = ({ children }) => (
  <Text
    style={{
      margin: "0 auto 20px",
      maxWidth: 320,
      color: GRAY,
      fontFamily: SANS,
      fontSize: 18,
      fontWeight: 300,
      lineHeight: "25px",
    }}
  >
    {children}
  </Text>
);

// Botón con link (por ejemplo, para ingresar al sitio).
export const ActionButton = ({ href, children }) => (
  <Button
    href={href}
    style={{
      margin: "12px 0 32px",
      padding: "14px 28px",
      backgroundColor: INK,
      color: WHITE,
      fontFamily: MONO,
      fontSize: 15,
      fontWeight: 300,
      textTransform: "uppercase",
    }}
  >
    {children}
  </Button>
);

// siteUrl: dirección del sitio, de donde sale el logo. En el visor no se pasa y
// se usa la copia de emails/static.
// preview: texto que la bandeja de entrada muestra al lado del asunto.
export function EmailLayout({ title, preview, siteUrl, children }) {
  return (
    <Html lang="es">
      <Head>
        <meta name="color-scheme" content="light" />
        <meta name="supported-color-schemes" content="light" />
        <link href={FONTS_URL} rel="stylesheet" />
        <style>{MOBILE_CSS}</style>
      </Head>
      <Body lang="es" style={{ margin: 0, padding: 0, backgroundColor: WHITE }}>
        <Preview>{preview}</Preview>
        <table
          role="presentation"
          align="center"
          width="100%"
          cellPadding={0}
          cellSpacing={0}
          border={0}
          style={{
            width: "100%",
            maxWidth: WIDTH,
            margin: "0 auto",
            borderCollapse: "collapse",
            backgroundColor: WHITE,
          }}
        >
          <tbody>
            <Row height={33} />
            <CrossLine />
            <Row padding="56px 24px">
              <h1
                className="mail-title"
                style={{
                  margin: "0 auto",
                  maxWidth: 360,
                  color: INK,
                  fontFamily: MONO,
                  fontSize: 25,
                  fontWeight: 300,
                  lineHeight: "32px",
                  textTransform: "uppercase",
                }}
              >
                {title}
              </h1>
            </Row>
            <CrossLine />
            <Row padding="96px 24px 76px">{children}</Row>
            <CrossLine />
            <Row padding="56px 24px">
              <Text
                style={{
                  margin: "0 0 8px",
                  color: INK,
                  fontFamily: MONO,
                  fontSize: 15,
                  fontWeight: 300,
                  lineHeight: "20px",
                  textTransform: "uppercase",
                }}
              >
                Equipo Fika
              </Text>
              <Img
                src={siteUrl ? `${siteUrl}/img/mail/logo.png` : "/static/logo.png"}
                alt="Fika"
                width={100}
                height={37}
                style={{ margin: "0 auto" }}
              />
            </Row>
            <CrossLine />
            <Row height={33} />
          </tbody>
        </table>
      </Body>
    </Html>
  );
}
