import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Imagen que aparece al compartir un link del sitio (WhatsApp, Facebook,
// LinkedIn…). Productos y proyectos usan su propia foto (generateMetadata).
export const alt = "Fika Revestimientos";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const LINE = "#d2d2d1"; // primary-01, el color de la grilla del sitio

export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public/img/logo.svg"), "base64");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          background: "#ffffff",
        }}
      >
        {/* Cruz de la grilla, como en el intro. */}
        <div style={{ position: "absolute", left: 599, top: 0, width: 2, height: 630, background: LINE }} />
        <div style={{ position: "absolute", top: 314, left: 0, width: 1200, height: 2, background: LINE }} />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "60px 80px",
            background: "#ffffff",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse solo acepta <img> */}
          <img src={`data:image/svg+xml;base64,${logo}`} width={402} height={150} alt="" />
        </div>
      </div>
    ),
    size,
  );
}
