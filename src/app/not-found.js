import Button from "@/components/buttons/Button";

// 404 de todo el sitio: URLs que no existen y notFound() (producto o proyecto
// borrado, sección de muestras apagada).
export const metadata = {
  title: "Página no encontrada",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="bg-primary-03 min-h-[calc(100dvh-3.125rem)] flex items-center justify-center px-5 py-15">
      <div className="w-full max-w-120 flex flex-col items-center text-center gap-6">
        <p className="hl-lg">404</p>
        <h1 className="hl-sm uppercase">Página no encontrada</h1>
        <p className="by-sm">
          La página que buscás no existe o cambió de dirección.
        </p>
        <div className="w-full max-w-65 pt-4">
          <Button copy="Ir al catálogo" url="/" variant="primary" />
        </div>
      </div>
    </div>
  );
}
