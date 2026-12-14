import CompletarPedido from "@/components/muestras/CompletarPedido";
import { getMuestrasSettings } from "@/data/muestrasSettings";

export const metadata = {
  title: "Completar pedido de muestras",
  robots: { index: false },
};

export default async function CompletarPedidoPage() {
  const { boxPrice } = await getMuestrasSettings();
  return <CompletarPedido boxPrice={boxPrice ?? null} />;
}
