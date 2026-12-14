import { notFound } from "next/navigation";
import Image from "next/image";
import Button from "@/components/buttons/Button";
import BackToTop from "@/components/buttons/BackToTop";
import Misc from "@/svg/Misc";
import Phone from "@/svg/Phone";
import Triangle from "@/svg/Triangle";

// Franja de líneas de la grilla decorativa (columnas partidas en 2).
const LinesBand = () => (
  <div className="w-full h-100 bg-primary-01 gap-px grid grid-cols-5">
    {["rows", "rows", "cols", "rows", "rows"].map((split, index) => (
      <div
        key={index}
        className={`w-full h-full grid gap-px ${
          split === "rows" ? "grid-rows-2" : "grid-cols-2 bg-primary-01"
        }`}
      >
        <div className="h-full w-full bg-primary-03"></div>
        <div className="h-full w-full bg-primary-03"></div>
      </div>
    ))}
  </div>
);

export const metadata = {
  title: "Nosotros",
};

export default async function Nosotros() {
  return (
    <div className="bg-primary-03 h-full w-full @container">
      <div className="w-full h-full flex flex-col lg:flex-row gap-px bg-primary-01 lg:border-b border-primary-01 lg:[--spacing:calc(100cqw/480)]">
        <div className="w-full lg:w-[round(down,50%,1px)] shrink-0 h-full max-lg:[--spacing:calc(100cqw/240)]">
          <div>
            <div className="w-full h-100 bg-primary-01 gap-px grid grid-cols-5">
              <div className="w-full h-full  grid grid-rows-2 gap-px">
                <div className="h-full w-full bg-primary-03"></div>
                <div className="h-full w-full bg-primary-03"></div>
              </div>
              <div className="w-full h-full  grid grid-rows-2 gap-px">
                <div className="h-full w-full bg-primary-03"></div>
                <div className="h-full w-full bg-primary-03"></div>
              </div>
              <div className="w-full h-full bg-primary-01 grid grid-cols-2 gap-px">
                <div className="w-full h-full bg-primary-03"></div>
                <div className="w-full h-full bg-primary-03"></div>
              </div>
              <div className="w-full h-full  grid grid-rows-2 gap-px">
                <div className="h-full w-full bg-primary-03"></div>
                <div className="h-full w-full bg-primary-03"></div>
              </div>
              <div className="w-full h-full  grid grid-rows-2 gap-px">
                <div className="h-full w-full bg-primary-03"></div>
                <div className="h-full w-full bg-primary-03"></div>
              </div>
            </div>
          </div>
          <div className="">
            <div className="w-full h-50 grid grid-cols-5 border-y border-primary-01">
              <div className="col-span-2 bg-primary-01 grid grid-rows-2 gap-px border-r border-primary-01">
                <div className="w-full h-full bg-primary-03"></div>
                <div className="w-full h-full bg-primary-03"></div>
              </div>
              <div className="col-span-1 bg-primary-01 grid grid-cols-2 gap-px ">
                <div className="bg-primary-03 w-full h-full">
                  <div className="relative w-full h-full rounded-full bg-primary-00 after:absolute after:left-1/2 after:top-1/2 after:-translate-1/2 after:h-6.75 after:w-6.75 after:bg-primary-03 after:rounded-full"></div>
                </div>
                <div className="bg-primary-03 w-full h-full">
                  <div className="relative w-full h-full rounded-full bg-primary-00 after:absolute after:left-1/2 after:top-1/2 after:-translate-1/2 after:h-6.75 after:w-6.75 after:bg-primary-03 after:rounded-full"></div>
                </div>
                <div className="bg-primary-03 w-full h-full">
                  <div className="relative w-full h-full rounded-full bg-primary-00 after:absolute after:left-1/2 after:top-1/2 after:-translate-1/2 after:h-6.75 after:w-6.75 after:bg-primary-03 after:rounded-full"></div>
                </div>
                <div className="bg-primary-03 w-full h-full">
                  <div className="relative w-full h-full rounded-full bg-primary-00 after:absolute after:left-1/2 after:top-1/2 after:-translate-1/2 after:h-6.75 after:w-6.75 after:bg-primary-03 after:rounded-full"></div>
                </div>
              </div>
              <div className="col-span-2 bg-primary-01 grid grid-rows-2 gap-px border-l border-primary-01">
                <div className="w-full h-full bg-primary-03"></div>
                <div className="w-full h-full bg-primary-03"></div>
              </div>
            </div>
          </div>
          <div>
            <div className="w-full h-100 bg-primary-01 gap-px grid grid-cols-5">
              <div className="w-full h-full  grid grid-rows-2 gap-px">
                <div className="h-full w-full bg-primary-03"></div>
                <div className="h-full w-full bg-primary-03"></div>
              </div>
              <div className="w-full h-full  grid grid-rows-2 gap-px">
                <div className="h-full w-full bg-primary-03"></div>
                <div className="h-full w-full bg-primary-03"></div>
              </div>
              <div className="w-full h-full bg-primary-01 grid grid-cols-2 gap-px">
                <div className="w-full h-full bg-primary-03"></div>
                <div className="w-full h-full bg-primary-03"></div>
              </div>
              <div className="w-full h-full  grid grid-rows-2 gap-px">
                <div className="h-full w-full bg-primary-03"></div>
                <div className="h-full w-full bg-primary-03"></div>
              </div>
              <div className="w-full h-full  grid grid-rows-2 gap-px">
                <div className="h-full w-full bg-primary-03"></div>
                <div className="h-full w-full bg-primary-03"></div>
              </div>
            </div>
          </div>
          <div className="hidden lg:block">
            <div className="w-full h-100 bg-primary-01 gap-px grid grid-cols-5 border-t border-primary-01">
              <div className="w-full h-full col-span-2 bg-primary-03"></div>
              <div className="w-full h-full bg-primary-01 grid grid-cols-2 gap-px">
                <div className="w-full h-full bg-primary-03"></div>
                <div className="w-full h-full bg-primary-03"></div>
              </div>
              <div className="w-full h-full col-span-2 bg-primary-03"></div>
            </div>
          </div>
          <div className="hidden lg:block">
            <div className="w-full h-50 grid grid-cols-5 border-t border-primary-01 relative">
              <div className="absolute z-10 w-5 h-5 left-1/2 top-1/2 -translate-1/2 bg-primary-00 rounded-full"></div>
              <div className="absolute z-10 w-5 h-5 left-1/2 top-0 -translate-1/2 bg-primary-00 rounded-full"></div>
              <div className="absolute z-10 w-5 h-5 left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2 bg-primary-00 rounded-full"></div>
              <div className="absolute z-10 w-1.5 h-1.5 left-1/2 top-1/2 -translate-1/2 bg-primary-03 rounded-full"></div>
              <div className="absolute z-10 w-1.5 h-1.5 left-1/2 top-0 -translate-1/2 bg-primary-03 rounded-full"></div>
              <div className="absolute z-10 w-1.5 h-1.5 left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2 bg-primary-03 rounded-full"></div>
              <div className="col-span-2 bg-primary-01 grid grid-rows-2 gap-px">
                <div className="w-full h-full bg-primary-03"></div>
                <div className="w-full h-full bg-primary-03"></div>
              </div>
              <div className="col-span-1 bg-primary-01 grid grid-cols-2 gap-px relative">
                <div className="bg-primary-03 w-full h-full"></div>
                <div className="bg-primary-03 w-full h-full"></div>
                <div className="bg-primary-03 w-full h-full"></div>
                <div className="bg-primary-03 w-full h-full"></div>
              </div>
              <div className="col-span-2 bg-primary-01 grid grid-rows-2 gap-px">
                <div className="w-full h-full bg-primary-03"></div>
                <div className="w-full h-full bg-primary-03"></div>
              </div>
            </div>
          </div>
          <div className="hidden lg:block">
            <div className="w-full h-100 bg-primary-01 gap-px grid grid-cols-5 border-t border-primary-01">
              <div className="w-full h-full col-span-2 bg-primary-03"></div>
              <div className="w-full h-full bg-primary-01 grid grid-cols-2 gap-px">
                <div className="w-full h-full bg-primary-03"></div>
                <div className="w-full h-full bg-primary-03"></div>
              </div>
              <div className="w-full h-full col-span-2 bg-primary-03"></div>
            </div>
          </div>
        </div>
        <div className="flex-1 min-w-0 h-full flex flex-col bg-primary-01 gap-px">
          <div className="hidden lg:block w-full h-[calc(var(--spacing)*50-0.5px)] bg-primary-03"></div>
          <div className="w-full lg:h-[calc(var(--spacing)*150-1px)] bg-primary-03 relative">
            <div className="px-6.25 lg:px-5 py-7.5 lg:py-0 lg:pl-17.5 lg:pr-25 font-sans leading-7.5 text-[20px] lg:leading-10 3xl:text-[24px] 3xl:leading-10 4xl:text-[30px] 4xl:leading-10 flex flex-col gap-6 lg:absolute lg:top-1/2 lg:-translate-y-1/2">
              <p>
                Fika entiende el diseño como una disciplina de precisión. Una
                práctica donde la unidad mínima se articula para dar respuesta a
                la envolvente arquitectónica: el plano de los muros y los
                pavimentos.{" "}
              </p>
              <p className="hidden lg:block">
                Desde esta mirada, Fika trasciende la herencia del mosaico para
                emerger como un especialista en revestimientos minerales. Cada
                pieza se concibe desde su materialidad intrínseca, buscando una
                síntesis entre tecnología aplicada y control del detalle
                constructivo. Proponemos una estética esencial donde la calidad
                reside en la precisión de la parte para garantizar la excelencia
                del todo. 
              </p>
            </div>
          </div>
          <div className="hidden lg:block w-full h-12.5 lg:h-[calc(var(--spacing)*50-0.5px)] bg-primary-03 relative"></div>
          <div className="w-full  aspect-24/25 lg:aspect-auto lg:h-[calc(var(--spacing)*250-1.5px)] lg:bg-primary-01 flex flex-col lg:gap-px relative">
            <div className="absolute top-0 left-0  flex flex-col gap-0">
              <div className="-scale-x-100">
                <Misc className="max-lg:w-[67.5px] max-lg:h-2.5" />
              </div>
              <p className="pl-6.25 lg:pl-0 text-[12px] lg:text-[18px] font-normal">
                2026
              </p>
            </div>
            <div className="absolute my-8 lg:my-0 left-1/2  top-1/2 -translate-1/2 w-[90%] aspect-square lg:aspect-auto lg:h-165.5 lg:w-165.5 rounded-full bg-[url('/img/nosotros/circle.webp')] bg-cover"></div>
            <div className="absolute my-8 lg:my-0 left-1/2 top-1/2 -translate-1/2 w-[13%] aspect-square lg:aspect-auto lg:h-31.25 lg:w-31.25 rounded-full bg-primary-03"></div>

            <div className="hidden lg:block absolute top-[83.1%] lg:top-[calc(50%+var(--spacing)*82.75)] left-0 -scale-x-100">
              <Misc />
            </div>

            <div className=" w-full h-full bg-primary-03"></div>
            <div className=" w-full h-full bg-primary-03"></div>
          </div>
        </div>
      </div>
      <div className="flex flex-col">
        <div className="lg:hidden bg-primary-01 flex flex-col gap-px">
          <div className="bg-primary-03  font-sans leading-7.5 text-[20px] px-6.25 py-15">
            <p>
              Desde esta mirada, Fika trasciende la herencia del mosaico para
              emerger como un especialista en revestimientos minerales. Cada
              pieza se concibe desde su materialidad intrínseca, buscando una
              síntesis entre tecnología aplicada y control del detalle
              constructivo.
            </p>
          </div>
          <div className="relative bg-primary-03 font-sans leading-7.5 text-[20px]  px-6.25 py-15">
            <div className="absolute top-1 left-1/2 -translate-1/2">
              <Triangle />
            </div>
            <p>
              Proponemos una estética esencial donde la calidad reside en la
              precisión de la parte para garantizar la excelencia del todo. 
            </p>
          </div>
          <div className="[--spacing:calc(100cqw/240)] border-b border-primary-01">
            <LinesBand />
            <div className="w-full h-50 grid grid-cols-5 border-y border-primary-01">
              <div className="col-span-2 bg-primary-01 grid grid-rows-2 gap-px border-r border-primary-01">
                <div className="w-full h-full bg-primary-03"></div>
                <div className="w-full h-full bg-primary-03"></div>
              </div>
              <div className="relative col-span-1 bg-primary-03">
                <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[15px] bg-primary-00"></div>
                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[15px] bg-primary-00"></div>
              </div>
              <div className="col-span-2 bg-primary-01 grid grid-rows-2 gap-px border-l border-primary-01">
                <div className="w-full h-full bg-primary-03"></div>
                <div className="w-full h-full bg-primary-03"></div>
              </div>
            </div>
            <LinesBand />
          </div>
        </div>
        <div className=" bg-primary-03 px-6.25 lg:px-12.5 pt-37.5 lg:pt-25 pb-7.5 lg:pb-0">
          <Image
            src="/img/logo.svg"
            width={67}
            height={25}
            className="w-full h-auto"
            alt=""
          />
        </div>
        <div className="h-full flex flex-col lg:flex-row gap-8 lg:gap-0 justify-between relative  border-t border-primary-00 lg:border-0 lg:px-12.5 lg:py-12.5">
          <div className="flex flex-col items-center lg:flex-row  lg:gap-10">
            <div className="w-full lg:w-auto h-12.5 lg:h-auto px-6.25 lg:px-0 flex lg:block flex-col items-center justify-center border-b border-primary-01 lg:border-0">
              <a target="_blank"
                href="https://www.instagram.com/fikarevestimientos/"
                className=" hl-xs underline uppercase transition-all duration-300 hover:text-secondary-01"
              >
                Instagram
              </a>
            </div>
            <div className="w-full lg:w-auto h-12.5 lg:h-auto px-6.25 lg:px-0 flex lg:block flex-col items-center justify-center border-b border-primary-01 lg:border-0">
              <a
                href="mailto:info@fikarevestimientos.com"
                target="_blank"
                className="hl-xs underline uppercase transition-all duration-300 hover:text-secondary-01"
              >
                info@fikarevestimientos.com
              </a>
            </div>
            <div className="flex items-center gap-2 h-12.5 lg:h-auto">
              <Phone />
              <a
                href="https://wa.me/5491124768416"
                target="_blank"
                rel="noopener noreferrer"
                className="hl-xs underline uppercase transition-all duration-300 hover:text-secondary-01"
              >
                +549 1124768416
              </a>
            </div>
          </div>
          <div className="hidden lg:block">
            <BackToTop className="hl-xs underline uppercase flex transition-all duration-300 hover:text-secondary-01" />
          </div>
        </div>
      </div>
    </div>
  );
}
