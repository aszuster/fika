import { Fragment } from "react";
import { notFound } from "next/navigation";
import { getProjects, getProjectBySlug } from "@/data/projects";
import { BASE_OPEN_GRAPH } from "@/utils/siteUrl";
import Image from "next/image";
import Link from "next/link";
import Arrow from "@/svg/Arrow";
import Carousel from "@/components/carousel/Carousel";
import BackToTop from "@/components/buttons/BackToTop";
import RichText from "@/components/project/RichText";
import ProjectImageTransition from "@/components/transitions/ProjectImageTransition";

export async function generateStaticParams() {
  return (await getProjects()).map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return {};

  const { title, studio, location, image } = project;
  const description = [
    `${title}${studio ? `, de ${studio}` : ""}${location ? ` (${location})` : ""}.`,
    "Proyecto realizado con revestimientos Fika.",
  ].join(" ");

  return {
    title,
    description,
    alternates: { canonical: `/proyectos/${slug}` },
    openGraph: {
      ...BASE_OPEN_GRAPH,
      title,
      description,
      // Foto en el tamaño que piden WhatsApp, Facebook, etc. (Sanity la recorta).
      ...(image && { images: [`${image}?w=1200&h=630&fit=crop&fm=jpg`] }),
    },
  };
}

export default async function ProyectoPage({ params }) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const {
    studio,
    title,
    image,
    imagePosition,
    description,
    gallery,
    products,
  } = project;

  const details = [
    { label: "Estudio", value: studio },
    { label: "Profesionales", value: project.professionals },
    { label: "Tipo", value: project.type },
    { label: "Lugar", value: project.location },
    { label: "Año", value: project.year },
    { label: "Créditos", value: project.credits },
  ].filter(({ value }) => value);

  const mobileImages = image ? [image, ...gallery] : gallery;

  return (
    <>
      <div className="bg-primary-03 h-[calc(100dvh-3.125rem)] flex flex-col xl:flex-row shrink-0">
        <ProjectImageTransition slug={slug}>
          <div className="relative w-full h-[55%] shrink-0 pb-7.5 xl:pb-0 xl:shrink xl:w-auto xl:flex-1 xl:min-w-0 xl:h-full border-b border-primary-00 xl:border-none">
            {mobileImages.length > 0 && (
              <div className="relative h-full w-full xl:hidden ">
                <Carousel
                  images={mobileImages}
                  sizes="(min-width: 1280px) 50vw, 100vw"
                  dotsClassName="absolute -bottom-7.5 left-1/2 -translate-x-1/2 h-7.5 items-center"
                />
              </div>
            )}
            {image && (
              <Image
                src={image}
                alt=""
                fill
                sizes="(min-width: 1280px) 50vw, 100vw"
                loading="eager"
                className="object-cover hidden xl:block"
                style={{ objectPosition: imagePosition }}
              />
            )}
          </div>
        </ProjectImageTransition>
        <div className="max-xl:order-first flex-1 min-h-0 min-w-0 xl:h-full bg-primary-03 flex flex-col items-center justify-between shrink-0 px-5 md:px-13 xl:px-0">
          <div className="flex flex-col h-full gap-6 md:gap-10 xl:gap-25 justify-center">
            <h2 className="text-center hl-xl max-md:text-[2.5rem]! max-md:leading-12! md:max-xl:text-[3.5rem]! md:max-xl:leading-16! uppercase mx-auto max-w-151">
              {studio}
            </h2>
            {title && (
              <p className="text-center mx-auto max-w-73.5 md:max-w-120 xl:max-w-73.5 text-[32px] md:text-[44px] xl:text-[60px] font-mono uppercase border border-primary-00 rounded-sm px-2 tracking-[-1px] xl:tracking-[-1.8px] font-light leading-10 md:leading-14 xl:leading-18">
                {title}
              </p>
            )}
          </div>
          <div className="hidden xl:block h-25">
            <div className="rotate-90">
              <Arrow className="mx-auto " />
            </div>
          </div>
        </div>
      </div>
      {description?.length > 0 && (
        <div className="flex shrink-0 ">
          <div className="hidden md:block relative w-13 border-r border-primary-00 py-20 xl:py-33.75">
            <div className="absolute top-20 xl:top-38.25 left-7 w-10 h-10 rounded-full flex justify-center items-center bg-primary-00">
              <div className="h-2.5 w-2.5 rounded-full bg-primary-03"></div>
            </div>
          </div>
          <div className="w-full min-w-0 py-10 md:py-20 xl:py-33.75 flex flex-col gap-[1em] font-sans text-[24px] md:text-[32px] xl:text-[50px] font-light">
            <RichText value={description} className="w-full px-5 md:px-12 xl:max-w-449 xl:mx-auto" />
          </div>
          <div className="hidden md:block w-13 py-20 xl:py-33.75"></div>
        </div>
      )}
      <div className="flex shrink-0 border-y border-primary-00">
        <div className="hidden md:block relative w-13 border-r border-primary-00 "></div>
        <div className="w-full min-w-0 flex flex-col md:flex-row">
          <div className="flex-1 min-w-0">
            <div className="h-12.5 flex justify-center items-center border-b border-primary-01">
              <p className="hl-xs uppercase">Ficha técnica</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-primary-01 max-md:border-b-0 border-b border-primary-01">
              {details.map(({ label, value }) => (
                <Fragment key={label}>
                  <div className="md:pl-5.25 py-1 flex flex-col md:flex-row items-center bg-primary-03">
                    <p className="text-secondary-02 md:text-primary-00 by-sm">{label}</p>
                  </div>
                  <div className="md:pl-5.25 md:pr-2 py-1 md:py-0 flex flex-col md:flex-row items-center bg-primary-03">
                    <p className="by-sm">{value}</p>
                  </div>
                </Fragment>
              ))}
            </div>
          </div>
          <div className="flex-1 min-w-0 border-t md:border-t-0 md:border-l border-primary-00">
            <div className="h-12.5 flex justify-center items-center border-b border-primary-01 px-5">
              <p className="hl-xs uppercase text-center">
                Productos Fika utilizados
                <span className="hidden xl:inline"> en el proyecto</span>
              </p>
            </div>
            {products.map(({ key, label, href, image }) => (
              <div
                key={key}
                className="border-b border-primary-01 xl:pl-5.25 xl:py-0.5 flex flex-col items-center xl:flex-row xl:items-center"
              >
                <Link href={href} className="flex flex-col items-center py-5 xl:p-0 xl:inline">
                  {image && (
                    <div className="py-2.5  xl:hidden">
                      <div className="relative h-35.25 w-35.25">
                        <Image
                          src={image}
                          alt=""
                          fill
                          sizes="141px"
                          className="object-cover"
                        />
                      </div>
                    </div>
                  )}
                  <p className="by-sm underline py-0.5 xl:p-0 text-center">{label}</p>
                </Link>
              </div>
            ))}
          </div>
        </div>
        <div className="hidden md:block w-13  border-l border-primary-00"></div>
      </div>
      {gallery.length > 0 && (
        <div className="hidden xl:flex shrink-0 h-225.75">
          <div className="relative w-13 border-r border-primary-00 py-7.5"></div>
          <div className="w-full py-7.5 ">
            <div className="relative h-full w-full">
              <Carousel
                images={gallery}
                sizes="100vw"
                dotsClassName="absolute -bottom-7.5 left-1/2 -translate-x-1/2 h-7.5 items-center"
              />
            </div>
          </div>
          <div className="w-13 py-7.5 border-l border-primary-00"></div>
        </div>
      )}
      <div className="flex shrink-0 h-12.5 md:h-30 xl:h-57.5 border-b md:border-y border-primary-00">
        <div className="hidden md:block relative w-13 border-r border-primary-00 py-7.5"></div>
        <Link
          href="/proyectos"
          className="group w-full xl:py-7.5 flex justify-center items-center gap-3 md:gap-4 xl:gap-5.75 bg-primary-03  duration-300 ease-in-out"
        >
          <p className="font-mono text-[15px] md:text-[28px] xl:text-[40px] font-light uppercase group-hover:text-secondary-01 transition-all duration-300 ease-in-out">
            Ver todos los proyectos
          </p>
          <Arrow
            color="currentColor"
            className="max-md:size-4.5 group-hover:translate-x-1.5 transition-all duration-300 ease-in-out"
          />
        </Link>
        <div className="hidden md:block w-13 py-7.5 border-l border-primary-00"></div>
      </div>
      <div className="mt-16 md:mt-20 xl:mt-32.5 mb-10.5 flex flex-col md:flex-row md:flex-wrap gap-8 md:gap-x-9.5 md:gap-y-6 justify-between px-5 md:px-13">
        <div className="flex flex-col md:flex-row md:flex-wrap gap-4 md:gap-x-9.5 hl-xs uppercase font-light underline">
          <a href="https://www.instagram.com/fikarevestimientos/" className="" target="_blank">Instagram</a>
          <a href="mailto:info@fikarevestimientos.com" className="">info@fikarevestimientos.com</a>
          <div className="flex items-center gap-2">
            <Image width={18} height={18} src="/img/whatsapp.svg" alt="" />
            <a href="https://wa.me/5491124768416" target="_blank" rel="noopener noreferrer" className="hl-xs underline uppercase transition-all duration-300 hover:text-secondary-01">+549 1124768416</a>
          </div>
        </div>
        <div className="hl-xs uppercase font-light underline">
          <BackToTop/>
        </div>
      </div>
    </>
  );
}
