"use client";
import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Button from "../buttons/Button";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { loadClient } from "@/utils/supabase/lazyClient";
import Plus from "@/svg/Plus";
import MobileMenu, { MenuToggle } from "./MobileMenu";
import { MUESTRAS_ENABLED } from "@/data/muestras";

const navItems = [
  {
    label: "Productos",
    url: "/",
    isActive: (pathname) =>
      pathname === "/" || pathname.startsWith("/productos"),
  },
  // { label: "Colecciones", disabled: true },
  { label: "Proyectos", url: "/proyectos" },
  { label: "Distribuidores", url: "/distribuidores" },
  { label: "Nosotros", url: "/nosotros" },
  { label: "Muestras", url: "/muestras", hidden: !MUESTRAS_ENABLED },
  { label: "Descargas", url: "/descargas" },
];

const Navbar = () => {
  const pathname = usePathname();
  const [isLoggedIn, setIsLoggedIn] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setIsMenuOpen(false), []);

  useEffect(() => {
    let isCancelled = false;
    let subscription;

    loadClient().then((supabase) => {
      if (isCancelled) return;

      supabase.auth.getSession().then(({ data }) => {
        if (!isCancelled) setIsLoggedIn(Boolean(data.session));
      });

      ({ data: { subscription } } = supabase.auth.onAuthStateChange(
        (_event, session) => {
          setIsLoggedIn(Boolean(session));
        },
      ));
    });

    return () => {
      isCancelled = true;
      subscription?.unsubscribe();
    };
  }, []);

  const visibleItems = navItems.filter(
    ({ requiresAuth, hidden }) => !hidden && (!requiresAuth || isLoggedIn),
  );

  return (
    <nav className="sticky top-0 z-45 h-12.5 px-3.75 md:px-7.25 border-b border-primary-00 bg-primary-03 [view-transition-name:site-navbar]">
      <div className="flex justify-between w-full h-full items-center relative">
        <Link href="/" onClick={closeMenu}>
          <Image src="/img/logo.svg" width={67} height={25} alt="Fika logo" />
        </Link>
        <div className="hidden xl:block">
          <ul className="flex gap-10.5 absolute top-1/2 left-1/2 -translate-1/2">
            {visibleItems.map(({ label, url, isActive, disabled }) => {
              if (disabled) {
                return (
                  <li key={label} className="relative">
                    <span
                      aria-disabled="true"
                      className="inline-flex items-center btn-sm p-1 border border-transparent text-secondary-02 cursor-default select-none"
                    >
                      {label}
                    </span>
                  </li>
                );
              }

              const active = isActive ? isActive(pathname) : pathname === url;

              return (
                <li key={label} className="relative">
                  <Button copy={label} url={url} variant="secondary" />
                  {active && (
                    <div className="absolute h-1 w-[70%] bg-primary-00 -bottom-2.5 left-1/2 -translate-x-1/2"></div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
        <div className="h-full flex items-center xl:hidden">
          <MenuToggle
            isOpen={isMenuOpen}
            onClick={() => setIsMenuOpen((open) => !open)}
          />
        </div>
        <div className="h-full hidden xl:flex items-center">
          {isLoggedIn && (
            <Link
              href="/mi-cuenta?tab=favoritos"
              aria-label="Ver favoritos"
              className="pr-7.5 border-l pl-7.25 border-primary-00 h-full flex justify-center items-center"
            >
              <Plus />
            </Link>
          )}
          <div className="border-l border-primary-00 h-full flex items-center justify-center pl-7.5">
            <div className={`relative ${isLoggedIn === null ? "invisible" : ""}`}>
              <Button
                copy={isLoggedIn ? "Mi cuenta" : "Iniciar sesión"}
                url={isLoggedIn ? "/mi-cuenta" : "/ingresar"}
                variant="secondary"
                className="active:border-0! focus:border-0!"
              />
              {(pathname === "/mi-cuenta" || pathname === "/ingresar") && (
                <div className="absolute h-1 w-[70%] bg-primary-00 -bottom-2.5 left-1/2 -translate-x-1/2"></div>
              )}
            </div>
          </div>
        </div>
      </div>
      <MobileMenu
        isOpen={isMenuOpen}
        onClose={closeMenu}
        items={visibleItems}
        pathname={pathname}
        isLoggedIn={isLoggedIn}
      />
    </nav>
  );
};

export default Navbar;
