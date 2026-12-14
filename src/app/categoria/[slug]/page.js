import { permanentRedirect } from "next/navigation";
import { wordpressCategoryUrl } from "@/data/wordpressRedirects";

// /categoria/... era la página de cada familia en el WordPress anterior.
export default async function WordpressCategory({ params }) {
  const { slug } = await params;
  permanentRedirect(await wordpressCategoryUrl(slug));
}
