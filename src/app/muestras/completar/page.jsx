import CompletarPedido from "@/components/muestras/CompletarPedido";
import { getMuestrasSettings } from "@/data/muestrasSettings";

export default async function CompletarPedidoPage() {
  const { boxPrice } = await getMuestrasSettings();
  return <CompletarPedido boxPrice={boxPrice ?? null} />;
}
