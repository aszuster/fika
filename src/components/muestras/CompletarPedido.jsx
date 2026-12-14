"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Button from "@/components/buttons/Button";
import Arrow from "@/svg/Arrow";
import ScrollArea from "@/components/scrollbar/ScrollArea";
import MuestrasForm, { initialForm } from "@/components/muestras/MuestrasForm";
import { MaterialBoxList } from "@/components/muestras/MaterialBoxPanel";
import {
  MAX_MUESTRAS,
  MUESTRAS_CONTACTO_KEY,
  MUESTRAS_PEDIDO_KEY,
  MUESTRAS_SELECCION_KEY,
  CONTACT_RULES,
} from "@/data/muestras";
import { sendMuestrasOrder } from "@/app/muestras/actions";
import { useValidation } from "@/utils/useValidation";
import { useHoneypot } from "@/components/forms/useHoneypot";
import { priceFormatter } from "@/utils/price";

const readJson = (key) => {
  try {
    const raw = sessionStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const subscribe = () => () => {};
const getSelectionSnapshot = () => {
  try {
    return sessionStorage.getItem(MUESTRAS_SELECCION_KEY);
  } catch {
    return null;
  }
};
const getServerSnapshot = () => undefined;

export default function CompletarPedido({ boxPrice }) {
  const router = useRouter();
  const rawSelection = useSyncExternalStore(
    subscribe,
    getSelectionSnapshot,
    getServerSnapshot,
  );

  let chips = [];
  try {
    chips = rawSelection ? JSON.parse(rawSelection) : [];
  } catch {}
  if (!Array.isArray(chips)) chips = [];
  const hasChips = chips.length > 0;

  useEffect(() => {
    if (rawSelection !== undefined && !hasChips)
      router.replace("/muestras/elegir");
  }, [rawSelection, hasChips, router]);

  if (!hasChips) {
    return <div className="bg-primary-03 w-full h-[calc(100dvh-3.125rem)]" />;
  }
  return <CompletarPedidoContent chips={chips} boxPrice={boxPrice} />;
}

function CompletarPedidoContent({ chips: initialChips, boxPrice }) {
  const router = useRouter();
  const [chips, setChips] = useState(initialChips);

  const removeChip = (key) => {
    const next = chips.filter((chip) => chip.key !== key);
    setChips(next);
    try {
      sessionStorage.setItem(MUESTRAS_SELECCION_KEY, JSON.stringify(next));
    } catch {}
    if (next.length === 0) router.replace("/muestras/elegir");
  };
  const [form, setForm] = useState(() => ({
    ...initialForm,
    ...readJson(MUESTRAS_CONTACTO_KEY),
  }));
  const [isSending, setIsSending] = useState(false);
  const [mobileStep, setMobileStep] = useState(1);
  const [sendError, setSendError] = useState(null);
  const honeypot = useHoneypot();

  const { errors, touch, validate, isValid } = useValidation(
    form,
    CONTACT_RULES,
  );

  const handleChange = (name, value) =>
    setForm((prev) => {
      const next = { ...prev, [name]: value };
      try {
        sessionStorage.setItem(MUESTRAS_CONTACTO_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });

  const goToStep2 = () => {
    if (!validate()) return;
    setMobileStep(2);
  };

  const submitOrder = async () => {
    if (isSending || !validate()) return;

    const order = {
      date: new Date().toISOString(),
      contact: form,
      chips: chips.map(
        ({ productSlug, variantSlug, productTitle, variantName }) => ({
          productSlug,
          variantSlug,
          productTitle,
          variantName,
        }),
      ),
    };

    setIsSending(true);
    setSendError(null);
    let result;
    try {
      result = await sendMuestrasOrder({ ...order, honeypot: honeypot.read() });
    } catch {
      result = {
        ok: false,
        error: "No pudimos enviar el pedido. Intentá de nuevo.",
      };
    }
    if (!result.ok) {
      setSendError(result.error);
      setIsSending(false);
      return;
    }

    try {
      sessionStorage.setItem(MUESTRAS_PEDIDO_KEY, JSON.stringify(order));
    } catch {}
    router.push("/muestras/enviado");
  };

  return (
    <div className="bg-primary-03 w-full max-md:fixed max-md:inset-0 max-md:z-50 h-dvh md:h-[calc(100dvh-3.125rem)] flex flex-col">
      {honeypot.field}
      <div className="h-12.5 shrink-0 border-b border-primary-00 flex items-center px-3.75 md:px-7.25">
        {mobileStep === 2 && (
          <div className="md:hidden">
            <button
              aria-label="Volver a tus datos"
              disabled={isSending}
              onClick={() => setMobileStep(1)}
              className=" md:hidden!"
            >
              <Arrow className="rotate-180 w-5 -mb-2" />
            </button>
          </div>
        )}
        <div className={mobileStep === 2 ? "hidden md:block" : ""}>
          <Button
            copy="Volver a muestras"
            url="/muestras/elegir"
            variant="tertiary"
            className="hidden! md:block!"
          />
          <button
            aria-label="Volver a muestras"
            type="button"
            onClick={() => router.push("/muestras/elegir")}
            className=" md:hidden! h-6 -mb-2  pb-2"
          >
            <Arrow className="rotate-180 w-5 -mb-2" />
          </button>
        </div>
      </div>
      <div
        data-lenis-prevent
        className="flex-1 min-h-0 flex flex-col md:flex-row overflow-y-auto md:overflow-visible no-scrollbar"
      >
        <div
          data-lenis-prevent
          className={`w-full md:w-1/2 md:h-full shrink-0 md:shrink md:overflow-y-auto no-scrollbar flex flex-col ${
            mobileStep === 2 ? "max-md:hidden" : ""
          }`}
        >
          <div className="my-auto w-full flex flex-col py-10">
            <div className="flex flex-col items-center px-5 pb-10 md:pb-15">
              <h1 className="hl-lg text-[25px]! md:text-[40px]! uppercase text-center max-w-105">
                Completar pedido
              </h1>
              <p className="by-sm text-secondary-02 text-center max-w-60 md:max-w-75 md:py-6.25">
                Por favor completá tus datos para el envío del material box.
              </p>
            </div>
            <MuestrasForm
              form={form}
              errors={errors}
              onChange={handleChange}
              onBlur={touch}
              onSubmit={() =>
                window.matchMedia("(min-width: 768px)").matches
                  ? submitOrder()
                  : goToStep2()
              }
            />
          </div>
        </div>
        <div
          className={`w-full md:w-1/2 md:h-full shrink-0 md:shrink md:border-l border-primary-00 flex flex-col ${
            mobileStep === 1 ? "max-md:hidden" : ""
          }`}
        >
          <div className="h-12.5 md:h-18 shrink-0 border-b border-primary-00 flex items-center justify-center px-5 md:px-7.5">
            <p className="hl-xs text-[25px]! text-center! uppercase">
              Tu material box
            </p>
          </div>

          <div className="md:hidden flex flex-col">
            <MaterialBoxList chips={chips} readOnly />
            <div className="px-5 h-12.5 flex items-center justify-between border-t border-primary-00">
              <p className="font-mono uppercase">Material box</p>
              <div>
                <p className="font-sans">
                  {boxPrice != null
                    ? priceFormatter.format(boxPrice)
                    : "A consultar"}
                </p>
              </div>
            </div>
            <div className="px-5 h-12.5 flex items-center justify-between border-y border-b-border-primary-00 border-t-primary-01">
              <p className="font-mono uppercase">Envío</p>
              <div>
                <p className="font-sans">A coordinar</p>
              </div>
            </div>
          </div>

          <ScrollArea
            className="hidden md:block md:flex-1"
            viewportClassName="flex flex-col"
          >
            {chips.map((chip, index) => (
              <div
                key={chip.key}
                className="h-20 shrink-0 border-b border-primary-01 grid grid-cols-[auto_1fr_auto]  items-center justify-between px-5 md:px-7.5"
              >
                <div className="flex items-center gap-5">
                  <p className="hl-xs text-primary-00">{index + 1}</p>
                  <div className="min-w-0 flex gap-5 items-center">
                    <div className="relative size-12.5 shrink-0">
                      {chip.image && (
                        <Image
                          src={chip.image}
                          alt=""
                          fill
                          sizes="50px"
                          className="object-contain"
                        />
                      )}
                    </div>
                    <p className="hl-xs uppercase flex-1 min-w-0 truncate">
                      {chip.productTitle} {chip.variantName}
                    </p>
                  </div>
                </div>
                <div className="justify-self-end">
                  <Button
                    copy="Quitar"
                    variant="tertiary"
                    disabled={isSending}
                    onClick={() => removeChip(chip.key)}
                  />
                </div>
              </div>
            ))}
            <div className="px-5 h-12.5 flex items-center justify-between border-t border-primary-00">
              <p className="font-mono uppercase">Material box</p>
              <div>
                <p className="font-sans">
                  {boxPrice != null
                    ? priceFormatter.format(boxPrice)
                    : "A consultar"}
                </p>
              </div>
            </div>
            <div className="px-5 h-12.5 flex items-center justify-between border-y border-b-border-primary-00 border-t-primary-01">
              <p className="font-mono uppercase">Envío</p>
              <div>
                <p className="font-sans">A coordinar</p>
              </div>
            </div>
          </ScrollArea>
          <div className="hidden md:flex h-16.25 shrink-0 border-t border-primary-00 items-center justify-between gap-6">
            <div className="min-w-0 flex items-center gap-4 pl-5 md:pl-7.5">
              <p className="hl-xs text-[14px]! uppercase shrink-0">
                {chips.length}{" "}
                {chips.length === 1 ? "chip agregado" : "chips agregados"}
              </p>
              {sendError && (
                <p className="by-sm text-[14px]! text-[#A20000] truncate">
                  {sendError}
                </p>
              )}
            </div>
            <div className="w-1/3 h-full shrink-0 flex">
              <Button
                copy={isSending ? "Enviando..." : "Solicitar"}
                variant="primary"
                disabled={
                  !isValid ||
                  isSending ||
                  chips.length === 0 ||
                  chips.length > MAX_MUESTRAS
                }
                onClick={submitOrder}
                className="flex-1 h-full py-0! border-l border-primary-00"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="md:hidden shrink-0 border-t border-primary-00">
        {mobileStep === 2 && sendError && (
          <p className="by-sm text-[14px]! text-[#A20000] px-5 py-2 border-b border-primary-00">
            {sendError}
          </p>
        )}
        <div className="h-12.5 md:h-16.25">
          {mobileStep === 1 ? (
            <Button
              copy="Continuar"
              variant="primary"
              disabled={!isValid}
              onClick={goToStep2}
              className="h-full py-0!"
            />
          ) : (
            <Button
              copy={isSending ? "Enviando..." : "Solicitar"}
              variant="primary"
              disabled={
                !isValid ||
                isSending ||
                chips.length === 0 ||
                chips.length > MAX_MUESTRAS
              }
              onClick={submitOrder}
              className="h-full py-0!"
            />
          )}
        </div>
      </div>
    </div>
  );
}
