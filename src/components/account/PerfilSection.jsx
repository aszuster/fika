"use client";

import { useState, useTransition } from "react";
import { useSearchParams } from "next/navigation";
import Button from "@/components/buttons/Button";
import TabBar from "./TabBar";
import AccessDataForm from "./AccessDataForm";
import { updateProfile } from "@/app/mi-cuenta/actions";
import { PROFESSIONAL_ACTIVITIES, PROFILE_RULES } from "@/data/profile";
import Select from "@/components/forms/Select";
import ScrollArea from "@/components/scrollbar/ScrollArea";
import FieldError from "@/components/forms/FieldError";
import { useValidation } from "@/utils/useValidation";

const SUB_TABS = [
  { key: "personal-data", label: "Datos personales" },
  { key: "access-data", label: "Datos de acceso" },
];

const FIELDS = [
  { name: "full_name", label: "Nombre" },
  {
    name: "professional_activity",
    label: "Actividad profesional",
    select: true,
  },
  { name: "company", label: "Empresa" },
  { name: "website_or_instagram", label: "Web / Instagram" },
  { name: "phone", label: "Teléfono", type: "tel" },
  { name: "country", label: "País" },
  { name: "state_province", label: "Provincia" },
  { name: "city", label: "Localidad" },
];

const initialValues = (profile) =>
  Object.fromEntries(FIELDS.map(({ name }) => [name, profile?.[name] ?? ""]));

const PerfilSection = ({ profile }) => {
  const searchParams = useSearchParams();
  const requestedSubTab = searchParams.get("subtab");
  const initialSubTab = SUB_TABS.some(({ key }) => key === requestedSubTab)
    ? requestedSubTab
    : "personal-data";

  const [activeSubTab, setActiveSubTab] = useState(initialSubTab);
  const [isEditing, setIsEditing] = useState(false);
  const [values, setValues] = useState(() => initialValues(profile));
  const [isPending, startTransition] = useTransition();

  const handleChange = (name, value) =>
    setValues((prev) => ({ ...prev, [name]: value }));

  const { errors, touch, validate, reset, isValid } = useValidation(
    values,
    PROFILE_RULES,
  );

  const handleSave = () => {
    if (isPending || !validate()) return;
    const formData = new FormData();
    Object.entries(values).forEach(([key, value]) => formData.set(key, value));

    startTransition(async () => {
      await updateProfile(formData);
      setIsEditing(false);
    });
  };

  const handleCancel = () => {
    setValues(initialValues(profile));
    reset();
    setIsEditing(false);
  };

  return (
    <div className="flex h-[calc(100dvh-6.25rem)] relative w-full">
      <div className="hidden md:block w-full h-full relative">
        <div className="grid grid-cols-2 grid-rows-[3fr_7.6fr] 2xl:grid-rows-[3fr_7fr] bg-primary-01 gap-px w-full h-full">
          <div className="bg-primary-03"></div>
          <div className="bg-primary-03"></div>
          <div className="bg-primary-03"></div>
          <div className="relative bg-primary-03"></div>
        </div>
      </div>
      <div className="w-full h-full flex flex-col md:border-x border-primary-01 md:w-1/2 md:shrink-0 xl:w-full xl:shrink">
        <div className="hidden md:flex md:h-[20%] 2xl:h-[30%] shrink-0 flex-col justify-center items-center">
          <h2 className="hl-lg uppercase">Perfil</h2>
        </div>
        <ScrollArea
          className="flex-1 w-full"
          viewportClassName="flex flex-col *:shrink-0"
        >
          <div className="md:hidden h-53.25 px-5 flex justify-center items-center">
            <div className="max-w-60 flex flex-col gap-2 text-center">
              <p className="by-sm font-normal! text-secondary-01">
                Bienvenido/a a la comunidad Fika.
              </p>
              <p className="by-sm font-normal! text-secondary-01">
                Ahora podés acceder a beneficios exclusivos, guardar tus
                productos favoritos y gestionar tus consultas de manera más
                simple.
              </p>
            </div>
          </div>
          <TabBar
            tabs={SUB_TABS}
            activeTab={activeSubTab}
            onSelect={setActiveSubTab}
            fullWidth={false}
            className="border-x-0! border-t"
          />
          <div className="w-full">
            {activeSubTab === "personal-data" ? (
              <>
                {FIELDS.map(({ name, label, select, type = "text" }) => (
                  <div key={name} className="flex flex-col w-full">
                    {isEditing ? (
                      <div className="flex flex-col border-b border-primary-01">
                        {select ? (
                          <Select
                            value={values[name]}
                            onChange={(value) => handleChange(name, value)}
                            options={PROFESSIONAL_ACTIVITIES}
                            placeholder="Seleccionar..."
                            className={`by-sm py-3 px-4 font-normal! ${
                              values[name] === (profile?.[name] ?? "")
                                ? "text-secondary-02"
                                : "text-primary-00"
                            }`}
                          />
                        ) : (
                          <input
                            type={type}
                            aria-label={label}
                            value={values[name]}
                            onChange={(event) =>
                              handleChange(name, event.target.value)
                            }
                            onBlur={() => touch(name)}
                            aria-invalid={Boolean(errors[name])}
                            className={`by-sm py-3 px-5 outline-none font-normal! ${
                              values[name] === (profile?.[name] ?? "")
                                ? "text-secondary-02"
                                : "text-primary-00"
                            }`}
                          />
                        )}
                        <FieldError message={errors[name]} />
                      </div>
                    ) : (
                      <p className="by-sm py-3 px-5 border-b border-primary-01 font-normal!">
                        {values[name] || "—"}
                      </p>
                    )}
                  </div>
                ))}
              </>
            ) : (
              <AccessDataForm />
            )}
          </div>
          {activeSubTab === "personal-data" && (
            <div className="flex flex-col gap-px">
              {isEditing ? (
                <div className="flex">
                  <Button
                    copy={isPending ? "Guardando..." : "Guardar cambios"}
                    variant="primary"
                    onClick={handleSave}
                    disabled={isPending || !isValid}
                    className="bg-primary-03! border-y! border-r!  border-primary-00! text-primary-00! hover:bg-primary-00! hover:text-primary-03!"
                  />
                  <div className="w-full flex items-center justify-center">
                    <Button
                      copy="Cancelar"
                      variant="primary"
                      onClick={handleCancel}
                      disabled={isPending}
                      className="bg-primary-03! border-y!  border-primary-00! text-primary-00! hover:bg-primary-00! hover:text-primary-03!"
                    />
                  </div>
                </div>
              ) : (
                <div className="w-full flex items-center justify-center">
                  <Button
                    copy="Editar"
                    variant="primary"
                    onClick={() => setIsEditing(true)}
                    className="bg-primary-03! border-y!  border-primary-00! text-primary-00! font-normal! hover:bg-primary-00! hover:text-primary-03!"
                  />
                </div>
              )}
            </div>
          )}
        </ScrollArea>
      </div>
      <div className="hidden md:block w-full h-full relative">
        <div className="grid grid-cols-2 grid-rows-[3fr_7.6fr] 2xl:grid-rows-[3fr_7fr] bg-primary-01 gap-px w-full h-full">
          <div className="bg-primary-03"></div>
          <div className="bg-primary-03"></div>
          <div className="bg-primary-03"></div>
          <div className="relative bg-primary-03"></div>
        </div>
      </div>
    </div>
  );
};

export default PerfilSection;
