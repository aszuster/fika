import { permanentRedirect } from "next/navigation";
import { wordpressProductUrl } from "@/data/wordpressRedirects";

// /producto/... era la URL de cada variante en el WordPress anterior.
export default async function WordpressProduct({ params }) {
  const { slug } = await params;
  permanentRedirect(await wordpressProductUrl(slug));
}
