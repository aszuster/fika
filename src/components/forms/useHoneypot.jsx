"use client";

import { useEffect, useRef } from "react";

// Anti-spam sin captcha para los formularios públicos (registro, muestras).
// Pone un campo de texto escondido: una persona no lo ve y lo deja vacío; un
// bot completa todo lo que encuentra. Además mide cuánto tardó en enviarse:
// nadie completa el formulario en menos de 2 segundos. El servidor lo revisa
// con isSpam (utils/spam.js).
//
// Uso: const honeypot = useHoneypot(); poner {honeypot.field} dentro del
// formulario y mandar honeypot.read() junto con los datos.
export function useHoneypot() {
  const inputRef = useRef(null);
  const startedAt = useRef(0);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  // Escondido fuera de la pantalla y no con display:none (algunos bots
  // saltean esos). tabIndex -1 y aria-hidden: ni el teclado ni los lectores
  // de pantalla llegan. Un nombre que el autocompletar del navegador no
  // conoce, así no lo llena solo.
  const field = (
    <div aria-hidden className="absolute -left-[9999px] top-0 size-px overflow-hidden">
      <label>
        No completar este campo
        <input ref={inputRef} type="text" name="sitio_confirmacion" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );

  const read = () => ({
    trap: inputRef.current?.value ?? "",
    elapsedMs: startedAt.current ? Date.now() - startedAt.current : 0,
  });

  return { field, read };
}
