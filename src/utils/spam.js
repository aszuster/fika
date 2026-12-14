// Revisa lo que manda useHoneypot (components/forms/useHoneypot.jsx): el
// campo escondido tiene que llegar vacío y el formulario tiene que haber
// estado abierto al menos MIN_FILL_MS. Si falta el dato, también es un bot
// (el formulario del sitio siempre lo manda).
const MIN_FILL_MS = 2000;

export const isSpam = (honeypot) => {
  const elapsed = Number(honeypot?.elapsedMs);
  return (
    typeof honeypot?.trap !== "string" ||
    honeypot.trap !== "" ||
    !Number.isFinite(elapsed) ||
    elapsed < MIN_FILL_MS
  );
};
