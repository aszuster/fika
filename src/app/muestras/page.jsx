import Button from "@/components/buttons/Button";
import Image from "next/image";
import { getMuestrasSettings } from "@/data/muestrasSettings";

export const metadata = {
  title: "Muestras",
  description: "Pedí tu material box con muestras de mosaicos y revestimientos Fika.",
};

export default async function Muestras() {
  const { introImage, introImagePosition } = await getMuestrasSettings();

  return (
    <div className="bg-primary-03 w-full h-[calc(100dvh-3.125rem)] flex flex-col-reverse md:flex-row">
      <div className="md:hidden h-12.5 shrink-0 border-t border-primary-00">
        <Button
          copy="Elegir muestras"
          url="/muestras/elegir"
          variant="primary"
          className="h-full py-0! bg-primary-03 text-primary-00!"
        />
      </div>

      <div className="w-full h-1/2 md:w-1/2 md:h-full shrink-0 relative bg-primary-02">
        {introImage && (
          <Image
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
            style={{ objectPosition: introImagePosition }}
            src={introImage}
            alt=""
          />
        )}
      </div>

      <div
        data-lenis-prevent
        className="w-full flex-1 min-h-0 md:w-1/2 md:h-full overflow-y-auto no-scrollbar border-t md:border-t-0 md:border-l border-primary-01 flex flex-col "
      >
        <div className="flex-1 w-full flex flex-col justify-center pt-8 md:pt-10">
          <div className="flex flex-col items-center px-5">
            <h1 className="hl-lg text-[25px]! md:text-[20px]! uppercase text-center max-w-105">
              Material box
            </h1>
            <div className="by-sm text-primary-00 text-center max-w-82.75 flex flex-col gap-2 py-6.25">
              <p>
                Tamaño del box es de 21x21x11 cm. <br />
                Incluye hasta <span className="font-medium!">8 muestras</span> a
                elección.
              </p>
              <p className="md:hidden">
              Por favor completá tus datos para solicitar tu material box.
              </p>
            </div>
          </div>
        </div>
        <div className="hidden md:flex shrink-0 justify-center pb-8 md:pb-10">
          <Button
            copy="Elegir muestras"
            url="/muestras/elegir"
            variant="tertiary"
          />
        </div>
      </div>
    </div>
  );
}
