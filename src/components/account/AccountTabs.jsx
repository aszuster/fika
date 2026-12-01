"use client";

import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence } from "motion/react";
import Button from "@/components/buttons/Button";
import { createClient } from "@/utils/supabase/client";
import ScrollArea from "@/components/scrollbar/ScrollArea";
import TabBar from "./TabBar";
import PerfilSection from "./PerfilSection";
import FavoritosSection from "./FavoritosSection";
import ProyectosSection from "./ProyectosSection";
import CuentaIntro from "./CuentaIntro";

const TABS = [
  { key: "perfil", label: "Perfil" },
  { key: "favoritos", label: "Favoritos" },
  { key: "proyectos", label: "Proyectos" },
];

const INTRO_SEEN_KEY = "fika-cuenta-intro-visto";
const INTRO_PHASE_2_AT = 2000;
const INTRO_PHASE_3_AT = 4700;

const subscribeNoop = () => () => {};
const getPlayIntroServer = () => null;
const getPlayIntro = () =>
  !sessionStorage.getItem(INTRO_SEEN_KEY) &&
  window.matchMedia("(max-width: 767.98px)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const AccountTabs = ({
  profile,
  favorites,
  projects,
  quoteRequests,
  catalog,
}) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestedTab = searchParams.get("tab");
  const activeTab = TABS.some(({ key }) => key === requestedTab)
    ? requestedTab
    : null;

  const setActiveTab = (key) => {
    window.history.pushState(null, "", `?tab=${key}`);
  };

  const playIntro = useSyncExternalStore(
    subscribeNoop,
    getPlayIntro,
    getPlayIntroServer,
  );
  const [introPhase, setIntroPhase] = useState(1);
  const isIntroRunning = !activeTab && playIntro && introPhase < 3;

  useEffect(() => {
    if (activeTab || !playIntro) return;
    const timers = [
      setTimeout(() => setIntroPhase(2), INTRO_PHASE_2_AT),
      setTimeout(() => setIntroPhase(3), INTRO_PHASE_3_AT),
    ];
    return () => timers.forEach(clearTimeout);
  }, [activeTab, playIntro]);

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  };

  if (!activeTab) {
    return (
      <div className="bg-primary-03 h-[calc(100dvh-3.125rem)] flex flex-col">
        <div
          className={`transition-opacity duration-600 ease-in-out ${
            playIntro === null || isIntroRunning
              ? "max-md:opacity-0 max-md:pointer-events-none"
              : ""
          }`}
        >
          <TabBar
            tabs={TABS}
            activeTab={activeTab}
            onSelect={setActiveTab}
            mobileLabel="Mi cuenta"
          />
        </div>

        <div className="flex flex-1 relative">
          <div className="w-full h-px bg-primary-01 absolute top-[calc(50%-1.5625rem)] md:top-1/2 -translate-y-20 md:-translate-y-16.25 z-40"></div>
          <div className="w-full h-px bg-primary-01 absolute bottom-[calc(50%+1.5625rem)] md:bottom-1/2 translate-y-20 md:translate-y-16.25 z-40"></div>
          <div className="hidden md:block w-full h-full relative">
            <div className="grid grid-cols-2 bg-primary-01 gap-x-px w-full h-full relative">
              <div className="h-full w-px bg-primary-01 left-1/2 -translate-x-16.25 z-40 absolute"></div>
              <div className="h-full w-px bg-primary-01 left-1/2 translate-x-16.25 z-40 absolute"></div>
              <div className="h-32.5 w-5 bg-primary-00 left-1/2 top-1/2 -translate-1/2 z-40 absolute"></div>

              <div className="bg-primary-03"></div>
              <div className="bg-primary-03"></div>
              <div className="bg-primary-03"></div>
              <div className="relative bg-primary-03"></div>
            </div>
          </div>

          <div className="bg-primary-03 h-full w-full md:border-x border-primary-01 md:w-1/2 md:shrink-0 xl:w-full xl:shrink flex flex-col items-center justify-center gap-10 relative">
            <div
              aria-hidden="true"
              className="md:hidden absolute inset-x-0 top-0 h-[calc(50%-6.5625rem)]"
            >
              <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-primary-01" />
              <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-primary-01" />
              <Image
                src="/img/cross.svg"
                width={24}
                height={24}
                alt=""
                className="absolute top-1/2 left-1/2 -translate-1/2"
              />
            </div>
            <p className="hidden md:block hl-lg text-center w-full uppercase px-5 absolute top-1/2 left-1/2 -translate-1/2">
              Hola{profile?.full_name ? ` ${profile.full_name}` : ""}
            </p>
            <div className="h-full flex flex-col justify-end md:justify-between items-center px-5 pt-12 pb-12 md:px-0 md:pb-21 md:pt-33">
              <div className="w-[calc(100%-2.5rem)] max-w-60 flex flex-col gap-2 text-center absolute top-[calc(50%-1.5625rem)] left-1/2 -translate-1/2 md:static md:w-auto md:translate-none">
                <p className="by-sm font-normal! text-secondary-01">
                  Bienvenido/a a la comunidad Fika.{" "}
                </p>
                <p className="by-sm font-normal! text-secondary-01">
                  Ahora podés acceder a beneficios exclusivos, guardar tus
                  productos favoritos y gestionar tus consultas de manera más
                  simple.
                </p>
              </div>
              <Button
                copy="Cerrar sesión"
                variant="tertiary"
                onClick={handleSignOut}
              />
            </div>
          </div>

          {playIntro === null && (
            <div className="md:hidden absolute inset-x-0 -top-12.5 bottom-0 z-40 bg-primary-03" />
          )}
          <AnimatePresence
            onExitComplete={() => sessionStorage.setItem(INTRO_SEEN_KEY, "1")}
          >
            {isIntroRunning && (
              <CuentaIntro phase={introPhase} name={profile?.full_name} />
            )}
          </AnimatePresence>
          <div className="hidden md:block w-full h-full relative">
            <div className="grid grid-cols-2 bg-primary-01 gap-x-px w-full h-full relative">
              <div className="h-full w-px bg-primary-01 left-1/2 -translate-x-16.25 z-40 absolute"></div>
              <div className="h-full w-px bg-primary-01 left-1/2 translate-x-16.25 z-40 absolute"></div>
              <div className="h-32.5 w-5 bg-primary-00 left-1/2 top-1/2 -translate-1/2 z-40 absolute"></div>

              <div className="bg-primary-03"></div>
              <div className="bg-primary-03"></div>
              <div className="bg-primary-03"></div>
              <div className="relative bg-primary-03"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-primary-03 h-[calc(100dvh-3.125rem)] flex flex-col">
      <TabBar
        tabs={TABS}
        activeTab={activeTab}
        onSelect={setActiveTab}
        mobileLabel="Mi cuenta"
      />

      <ScrollArea className="flex-1" lenisOptions={{ orientation: "vertical" }}>
        {activeTab === "perfil" && <PerfilSection profile={profile} />}
        {activeTab === "favoritos" && (
          <FavoritosSection
            favorites={favorites}
            projects={projects}
            catalog={catalog}
          />
        )}
        {activeTab === "proyectos" && (
          <ProyectosSection
            projects={projects}
            quoteRequests={quoteRequests}
            catalog={catalog}
          />
        )}
      </ScrollArea>
    </div>
  );
};

export default AccountTabs;
