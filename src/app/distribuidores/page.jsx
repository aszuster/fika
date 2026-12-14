import DistribuidoresPanel from "@/components/distribuidores/DistribuidoresPanel";
import { getProvinciasConDistribuidores } from "@/data/distribuidores";

export const metadata = {
  title: "Distribuidores",
  description: "Dónde comprar productos Fika: distribuidores por provincia y localidad.",
};

export default async function Distribuidores() {
  const provincias = await getProvinciasConDistribuidores();

  return (
    <div className="bg-primary-03 h-[calc(100dvh-3.125rem)] relative">
        <div className="md:grid md:grid-cols-5 xl:grid-cols-4 grid-rows-1 h-full relative">
            <DistribuidoresPanel provincias={provincias} />
        </div>
    </div>
  );
}
