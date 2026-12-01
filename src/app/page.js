import { Suspense } from "react";
import { cookies, headers } from "next/headers";
import Catalog from "@/components/catalog/Catalog";
import FormatChooser, {
  ALL_FORMATS_PARAM,
  FORMAT_CHOOSER_SEEN_COOKIE,
  formatParam,
} from "@/components/catalog/FormatChooser";
import FormatChooserPresence from "@/components/catalog/FormatChooserPresence";
import Intro from "@/components/intro/Intro";
import { getFilters, getProducts } from "@/data/catalog";

// Con esta cookie de sesión el intro no se repite.
const INTRO_SEEN_COOKIE = "fika-intro-seen";

// Carga completa de la página: las navegaciones internas de Next no son "document".
const isDocumentRequest = (requestHeaders) =>
  requestHeaders.get("sec-fetch-dest") === "document";

const isHardReload = (requestHeaders) =>
  isDocumentRequest(requestHeaders) &&
  Boolean(requestHeaders.get("cache-control")?.includes("no-cache"));

export default async function Home({ searchParams }) {
  const [{ intro }, cookieStore, requestHeaders] = await Promise.all([
    searchParams,
    cookies(),
    headers(),
  ]);
  const showIntro =
    intro !== undefined ||
    isHardReload(requestHeaders) ||
    (isDocumentRequest(requestHeaders) && !cookieStore.has(INTRO_SEEN_COOKIE));

  return (
    <>
      {showIntro && <Intro cookieName={INTRO_SEEN_COOKIE} />}
      <Suspense>
        <HomeContent searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function HomeContent({ searchParams }) {
  const [{ formato }, cookieStore, requestHeaders, products, filterOptions] = await Promise.all([
    searchParams,
    cookies(),
    headers(),
    getProducts(),
    getFilters(),
  ]);

  const formats = filterOptions.formats.filter(({ label }) =>
    products.some((product) => product.format === label),
  );
  const selectedFormat = formats.find(({ label }) => formatParam(label) === formato);

  const chooserSeen = cookieStore.has(FORMAT_CHOOSER_SEEN_COOKIE);

  const showAllFormats =
    formato === ALL_FORMATS_PARAM || (!selectedFormat && chooserSeen);
  const showChooser =
    isHardReload(requestHeaders) || (!selectedFormat && !showAllFormats);

  return (
    <>
      <FormatChooserPresence>
        {showChooser && <FormatChooser formats={formats} />}
      </FormatChooserPresence>
      {!showChooser && (
        <Catalog
          key={selectedFormat?.label ?? "todos"}
          products={products}
          filterOptions={filterOptions}
          initialFormat={selectedFormat?.label}
        />
      )}
    </>
  );
}
