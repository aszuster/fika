"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import Button from "@/components/buttons/Button";
import { getFillerCount } from "@/components/grid/GridFillers";
import Pencil from "@/svg/Pencil";
import ScrollArea from "@/components/scrollbar/ScrollArea";
import CotizacionScreen from "@/components/account/CotizacionScreen";
import {
  createProject,
  renameProject,
  deleteProject,
} from "@/app/mi-cuenta/actions";
import useScreen from "@/hooks/useScreen";

const Cross = ({ position }) => (
  <Image
    src="/img/cross.svg"
    width={24}
    height={24}
    alt=""
    className={`hidden md:block pointer-events-none absolute left-0 z-5 -translate-x-[calc(50%+0.5px)] ${
      position === "bottom"
        ? "bottom-0 translate-y-[calc(50%+0.5px)]"
        : "top-0 -translate-y-1/2"
    }`}
  />
);

const dateFormatter = new Intl.DateTimeFormat("es-AR", {
  dateStyle: "short",
  timeStyle: "short",
});

const ProyectosSection = ({ projects, quoteRequests, catalog }) => {
  const [isPending, startTransition] = useTransition();
  const [newName, setNewName] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState("");
  const [confirmingProject, setConfirmingProject] = useState(null);
  const [justRequestedId, setJustRequestedId] = useState(null);
  const [menuProject, setMenuProject] = useState(null);
  const { isMobile, isDesktop } = useScreen();
  const cols = isDesktop ? 3 : isMobile ? 1 : 2;

  const cellCount = projects.length + (isCreating ? 1 : 0);
  const fillerCount = getFillerCount(cellCount, cols);
  const lastRow = Math.floor((cellCount + fillerCount - 1) / cols);
  const draftRow = Math.floor(projects.length / cols);
  const draftCol = projects.length % cols;

  const cancelCreating = () => {
    setIsCreating(false);
    setNewName("");
  };

  const handleCreate = () => {
    if (!newName.trim()) return;
    startTransition(async () => {
      await createProject(newName.trim());
      setNewName("");
      setIsCreating(false);
    });
  };

  const startEditing = (project) => {
    setEditingId(project.id);
    setEditingName(project.name);
  };

  const handleRename = () => {
    startTransition(async () => {
      await renameProject({ projectId: editingId, name: editingName.trim() });
      setEditingId(null);
    });
  };

  const handleQuoteRequested = (projectId) => {
    setConfirmingProject(null);
    setJustRequestedId(projectId);
    setTimeout(() => setJustRequestedId(null), 4000);
  };

  return (
    <>
        {projects.length === 0 && !isCreating ? (
      <div className="flex h-[calc(100dvh-6.25rem)] relative w-full">
        <div className="hidden md:block w-full h-full relative">
          <div className="grid grid-cols-2 grid-rows-[3fr_7fr] bg-primary-03 gap-px w-full h-full">
          </div>
        </div>
        <div className="w-full h-full flex flex-col md:border-x border-primary-01 md:w-1/2 md:shrink-0 xl:w-full xl:shrink">
          <div className="hidden md:flex h-[33%] shrink-0 flex-col justify-center items-center">
            <h2 className="hl-lg uppercase">Mis proyectos</h2>
          </div>
          <ScrollArea className="flex-1 w-full" viewportClassName="flex flex-col">
            <div className="h-full border-b md:border-t border-primary-00 flex justify-center items-center">
              <p className="by-sm text-secondary-01 font-normal! text-center max-w-70 px-5 md:px-0">
                Creá tu proyecto, sumá productos desde Favoritos y solicitá un presupuesto cuando completes tu selección.
              </p>
            </div>
            <div className="h-full flex justify-center items-end">
              <div>
              <Button
                copy="Crear proyecto"
                variant="tertiary"
                onClick={() => setIsCreating(true)}
                className="mb-12 md:mb-20 font-normal!"
              />
              </div>
            </div>
          </ScrollArea>
        </div>
        <div className="hidden md:block w-full h-full relative">
          <div className="grid grid-cols-2 grid-rows-[3fr_7fr] bg-primary-03 gap-px w-full h-full">

          </div>
        </div>
      </div>
        ) : (
          <div className="flex flex-col w-full min-h-[calc(100dvh-6.25rem)] overflow-x-clip">
            <div className="hidden md:grid h-59 shrink-0 w-full grid-cols-1 xl:grid-cols-3 gap-px bg-primary-01">
              <div className="hidden xl:block bg-primary-03 "></div>
              <div className="flex items-center justify-center bg-primary-03">
                <h2 className="hl-lg uppercase text-primary-00 z-10 ">Proyectos</h2>
              </div>
              <div className="hidden xl:block bg-primary-03 h-full "></div>
            </div>
            <div className="relative z-1 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-px bg-primary-01 border-t border-primary-01">
              {projects.map((project, index) => {
                const items = project.project_items ?? [];
                const itemCount = items.length;
                const isEditing = editingId === project.id;
                const row = Math.floor(index / cols);
                const col = index % cols;

                return (
                  <div
                    key={project.id}
                    className="relative flex flex-col h-54.25 md:h-auto bg-primary-03 ring-1 ring-primary-00"
                  >
                    {row > 0 && col > 0 && <Cross position="top" />}
                    {row === lastRow && col > 0 && <Cross position="bottom" />}
                    {!isEditing && (
                      <button
                        type="button"
                        onClick={() => setMenuProject(project)}
                        aria-label={`Opciones del proyecto ${project.name}`}
                        className="md:hidden absolute top-0 right-0 z-2 h-12.5 px-5 flex items-center gap-1 cursor-pointer"
                      >
                        {[0, 1, 2].map((dot) => (
                          <span key={dot} className="size-1 rounded-full bg-primary-00" />
                        ))}
                      </button>
                    )}
                    <div className="hidden md:flex h-17.5 shrink-0  w-full flex-col items-center justify-center px-4">

                    </div>
                    <div className="flex-1 md:flex-none flex flex-col justify-center md:justify-start gap-2 px-5 md:p-8.25 md:min-h-62.75">
                      {isEditing ? (
                        <input
                          type="text"
                          value={editingName}
                          onChange={(event) => setEditingName(event.target.value)}
                          className="hl-sm uppercase text-center border-b border-primary-00 bg-transparent py-1 outline-none w-full "
                        />
                      ) : (
                        <p className="hl-sm uppercase text-center">
                          {project.name}
                        </p>
                      )}
                      <p className="btn-sm text-primary-00 text-center">
                       ({itemCount} productos)
                      </p>
                    </div>
                    <div
                      className={`${isEditing ? "flex" : "hidden md:flex"} mt-auto shrink-0 border-t border-primary-00 h-12.5`}
                    >
                      {isEditing ? (
                        <>
                          <Button
                            copy="Cancelar"
                            variant="primary"
                            onClick={() => setEditingId(null)}
                            className="bg-primary-03! border-r border-primary-00! text-primary-00! hover:bg-primary-00! hover:text-primary-03!"
                          />
                          <Button
                            copy="Guardar"
                            variant="primary"
                            disabled={isPending || !editingName.trim()}
                            onClick={handleRename}
                            className="bg-primary-03!  border-primary-00! text-primary-00! hover:bg-primary-00! hover:text-primary-03!"
                          />
                        </>
                      ) : (
                        <>
                          <Button
                            copy="Eliminar"
                            variant="primary"
                            disabled={isPending}
                            onClick={() =>
                              startTransition(() => deleteProject(project.id))
                            }
                            className="bg-primary-03!  border-r border-primary-00! text-primary-00! hover:bg-primary-00! hover:text-primary-03!"
                          />
                          <Button
                            copy="Editar"
                            variant="primary"
                            onClick={() => startEditing(project)}
                            className="bg-primary-03!  border-r border-primary-00! text-primary-00! hover:bg-primary-00! hover:text-primary-03!"
                          />
                          <Button
                            copy="Cotizar"
                            variant="primary"
                            disabled={isPending || itemCount === 0}
                            onClick={() => setConfirmingProject(project)}
                            className="bg-primary-03! border-primary-00! text-primary-00! enabled:hover:bg-primary-00! enabled:hover:text-primary-03! disabled:text-secondary-02!"
                          />
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
              {isCreating && (
                <div className="relative flex flex-col h-54.25 md:h-auto bg-primary-03 ring-1 ring-primary-00">
                  {draftRow > 0 && draftCol > 0 && <Cross position="top" />}
                  {draftRow === lastRow && draftCol > 0 && <Cross position="bottom" />}
                  <div className="hidden md:flex h-17.5 shrink-0  w-full flex-col items-center justify-center px-4">

                  </div>
                  <div className="flex-1 md:flex-none flex flex-col items-center justify-center md:justify-start gap-2 px-5 md:p-8.25 md:min-h-62.75">
                    <div className="flex items-center gap-3 max-w-full">
                    <input
                      type="text"
                      autoFocus
                      value={newName}
                      size={Math.max(newName.length, "Nombre del proyecto".length)}
                      onChange={(event) => setNewName(event.target.value)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter") handleCreate();
                        if (event.key === "Escape") cancelCreating();
                      }}
                      placeholder="Nombre del proyecto"
                      className="hl-sm uppercase text-secondary-02 bg-transparent py-1 outline-none field-sizing-content min-w-0 max-w-full"
                    />
                    <Pencil/>
                    </div>
                    <p className="btn-sm text-secondary-02 text-center">
                      (0 productos)
                    </p>
                  </div>
                  <div className="flex mt-auto shrink-0 border-t border-primary-00 h-12.5">
                    <Button
                      copy="Cancelar"
                      variant="primary"
                      disabled={isPending}
                      onClick={cancelCreating}
                      className="bg-primary-03! border-r border-primary-00! text-primary-00! enabled:hover:bg-primary-00! enabled:hover:text-primary-03! disabled:text-secondary-02!"
                    />
                    <Button
                      copy={isPending ? "Creando..." : "Crear"}
                      variant="primary"
                      disabled={isPending || !newName.trim()}
                      onClick={handleCreate}
                      className="bg-primary-03!  border-primary-00! text-primary-00! enabled:hover:bg-primary-00! enabled:hover:text-primary-03! disabled:text-secondary-02!"
                    />
                  </div>
                </div>
              )}
              {Array.from({ length: fillerCount }, (_, fillerIndex) => {
                const absoluteIndex = cellCount + fillerIndex;
                const row = Math.floor(absoluteIndex / cols);
                const col = absoluteIndex % cols;

                return (
                  <div key={`filler-${fillerIndex}`} className="hidden relative bg-primary-03 md:flex items-end justify-center">
                    <div className="h-12.5 w-full border-t border-primary-01"></div>
                    {row > 0 && col > 0 && <Cross position="top" />}
                    {row === lastRow && col > 0 && <Cross position="bottom" />}
                  </div>
                );
              })}
            </div>
            <div className="relative flex-1 min-h-0 overflow-hidden">
              <div className="absolute inset-0 pt-px grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-px auto-rows-87 content-start bg-primary-01">
                {Array.from({ length: 12 }, (_, cellIndex) => (
                  <div key={cellIndex} className="relative bg-primary-03">
                    {cellIndex >= cols && cellIndex % cols > 0 && <Cross position="top" />}
                  </div>
                ))}
              </div>
            </div>
            <div className="h-12.5 md:h-16.25 shrink-0" />
            <div className="fixed bottom-0 inset-x-0 z-10 h-12.5 md:h-16.25 bg-primary-03 border-t border-primary-00 flex items-center justify-between gap-4 md:pl-12.5">
              <p className="hidden md:block btn-sm text-secondary-02 font-normal!">
                Tenés <span className="text-primary-00">{projects.length} {projects.length === 1 ? "proyecto" : "proyectos"} </span>
                {projects.length === 1 ? "creado" : "creados"}
              </p>
              <div className="h-full w-full md:w-auto">              <Button
                copy="Crear nuevo proyecto"
                variant="primary"
                disabled={isCreating}
                onClick={() => setIsCreating(true)}
                className="px-5 md:px-12.5 bg-primary-03! h-full md:border-l border-primary-00! text-primary-00! enabled:hover:bg-primary-00! enabled:hover:text-primary-03! disabled:text-secondary-02!"
              /></div>


            </div>
          </div>
        )}

      <AnimatePresence>
        {menuProject && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              onClick={() => setMenuProject(null)}
              data-lenis-prevent
              className="md:hidden fixed inset-0 z-50 bg-primary-00/40"
            />
            <motion.div
              key="sheet"
              role="dialog"
              aria-modal="true"
              aria-label={`Opciones del proyecto ${menuProject.name}`}
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.35, ease: [0.76, 0, 0.24, 1] }}
              data-lenis-prevent
              className="md:hidden fixed inset-x-0 bottom-0 z-50 bg-primary-03 border-t border-primary-00 pb-[env(safe-area-inset-bottom)]"
            >
              <p className="hl-xs text-[15px]! uppercase  px-5 pt-3.5 pb-3 border-b border-primary-00 truncate">
                Proyecto {menuProject.name}
              </p>
              {[
                {
                  label: "Cotizar",
                  disabled: (menuProject.project_items ?? []).length === 0,
                  onSelect: () => setConfirmingProject(menuProject),
                },
                {
                  label: "Editar nombre",
                  onSelect: () => startEditing(menuProject),
                },
                {
                  label: "Eliminar",
                  disabled: isPending,
                  onSelect: () =>
                    startTransition(() => deleteProject(menuProject.id)),
                },
              ].map(({ label, disabled, onSelect }) => (
                <button
                  key={label}
                  type="button"
                  disabled={disabled}
                  onClick={() => {
                    setMenuProject(null);
                    onSelect();
                  }}
                  className="w-full h-12.5 border-b border-primary-01 last:border-b-0 flex items-center px-5 btn-sm uppercase cursor-pointer disabled:text-secondary-02 disabled:cursor-default"
                >
                  {label}
                </button>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {confirmingProject && (
        <CotizacionScreen
          key={confirmingProject.id}
          project={confirmingProject}
          catalog={catalog}
          onClose={() => setConfirmingProject(null)}
          onRequested={handleQuoteRequested}
        />
      )}
    </>
  );
};

export default ProyectosSection;
