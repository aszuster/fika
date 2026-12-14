import { JetBrains_Mono } from "next/font/google";
import { Public_Sans } from "next/font/google";
import "./globals.css";
import {ReactLenis} from "@/utils/lenis"
import Navbar from "@/components/navbar/Navbar";
import Scrollbar from "@/components/scrollbar/Scrollbar";
import LenisAutoResize from "@/components/lenis/LenisAutoResize";
import PageTransition from "@/components/transitions/PageTransition";
import { BASE_OPEN_GRAPH, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/utils/siteUrl";



const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});
const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  // Cada página pone su título y queda "Productos | Fika Revestimientos".
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  openGraph: BASE_OPEN_GRAPH,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="es"
      className={`${jetBrainsMono.variable} ${publicSans.variable} h-full antialiased no-scrollbar`}
    >
      <ReactLenis root>
      <body className="min-h-full flex flex-col">
        <Navbar />
        <PageTransition>{children}</PageTransition>
        {/* Scroll de la página: va de --page-scrollbar-top a --page-scrollbar-bottom (globals.css). */}
        <Scrollbar className="page-scrollbar fixed top-(--page-scrollbar-top) right-0 h-[calc(100dvh-var(--page-scrollbar-top)-var(--page-scrollbar-bottom))] [view-transition-name:page-scrollbar]" />
        <LenisAutoResize />
      </body>
      </ReactLenis>
    </html>
  );
}
