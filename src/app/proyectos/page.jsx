import Image from "next/image";
import Link from "next/link";
import { getFillerCount } from "@/components/grid/GridFillers";
import GridCross from "@/components/grid/GridCross";
import ProjectImageTransition, {
  PROJECT_OPEN_TRANSITION,
} from "@/components/transitions/ProjectImageTransition";
import { getProjects } from "@/data/projects";

const TABLET_COLS = 2;
const DESKTOP_COLS = 3;

const hoverTransition =
  "duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] motion-reduce:transition-none";

const imageHover =
  "[clip-path:inset(0_round_0)] group-hover:[clip-path:inset(calc(50%-42cqmin)_calc(50%-42cqmin)_round_42cqmin)] group-focus-visible:[clip-path:inset(calc(50%-42cqmin)_calc(50%-42cqmin)_round_42cqmin)] transition-[clip-path]";

export const metadata = {
  title: "Proyectos",
  description: "Obras de estudios y profesionales realizadas con mosaicos y revestimientos Fika.",
};

export default async function Proyectos() {
  const projects = await getProjects();
  const fillers = [
    {
      key: "tablet",
      count: getFillerCount(projects.length, TABLET_COLS),
      className: "hidden md:flex xl:hidden",
    },
    {
      key: "desktop",
      count: getFillerCount(projects.length, DESKTOP_COLS),
      className: "hidden xl:flex",
    },
  ];

  return (
    <div className="bg-primary-03 h-[calc(100%-3.125rem)]">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-px bg-primary-00 auto-rows-[70dvh] md:auto-rows-[60dvh] xl:auto-rows-[calc(100dvh-3.125rem)]">
        {projects.map(({ slug, studio, image, imagePosition }, index) => (
          <Link
            key={slug}
            href={`/proyectos/${slug}`}
            transitionTypes={[PROJECT_OPEN_TRANSITION]}
            className="group bg-primary-03 flex flex-col"
          >
            <div className="h-15 md:h-17.5 xl:h-20 shrink-0 border-b border-primary-01 w-full flex items-center justify-center px-5">
              <p className="hl-sm uppercase">{studio}</p>
            </div>
            <ProjectImageTransition slug={slug}>
              <div className="relative min-h-0 w-full flex-1 @container-size">
                {image && (
                  <Image
                    src={image}
                    alt={studio}
                    fill
                    sizes="(min-width: 1280px) 50vw, 100vw"
                    className={`object-cover ${imageHover} ${hoverTransition}`}
                    style={{ objectPosition: imagePosition }}
                    loading={index < DESKTOP_COLS ? "eager" : undefined}
                  />
                )}
                <div
                  className={`absolute top-1/2 left-1/2 size-12.5 -translate-1/2 rounded-full bg-primary-03 scale-0 group-hover:scale-100 group-focus-visible:scale-100 transition-[scale] ${hoverTransition}`}
                />
              </div>
            </ProjectImageTransition>
          </Link>
        ))}

        {fillers.flatMap(({ key, count, className }) =>
          Array.from({ length: count }, (_, index) => (
          <div key={`filler-${key}-${index}`} className={`${className} bg-primary-03 flex-col`}>
            <div className="h-17.5 xl:h-21.75 shrink-0 border-b border-primary-01 w-full" />
            <div className="min-h-0 w-full flex-1 grid grid-cols-2 grid-rows-2 gap-px bg-primary-01">
              <div className="bg-primary-03" />
              <div className="bg-primary-03" />
              <div className="bg-primary-03" />
              <div className="relative bg-primary-03">
                <GridCross />
              </div>
            </div>
          </div>
          )),
        )}
      </div>
    </div>
  );
}
