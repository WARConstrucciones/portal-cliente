"use client";

import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { getUnit } from "@/lib/data";
import { track, type VisitOrigin } from "@/lib/tracking";
import { VisitDialog } from "./visit-dialog";

const VisitContext = createContext<(origen: VisitOrigin) => void>(() => {});
export const useVisit = () => useContext(VisitContext);

/** Unidad de la ficha abierta, si la hay. */
export function useCurrentUnit() {
  const [, section, id] = usePathname().split("/");
  return section === "unidad" && id ? getUnit(id) : undefined;
}

function useTimeOnPage() {
  const pathname = usePathname();
  useEffect(() => {
    const start = Date.now();
    let lastSent = 0;
    const send = () => {
      const seconds = Math.round((Date.now() - start) / 1000);
      if (seconds <= 1 || seconds === lastSent) return;
      lastSent = seconds;
      track("tiempo_en_pagina", { seconds_on_page: seconds }, pathname);
    };
    const timer = setInterval(send, 15_000);
    window.addEventListener("pagehide", send);
    return () => {
      clearInterval(timer);
      window.removeEventListener("pagehide", send);
      send();
    };
  }, [pathname]);
}

export function Providers({ children }: { children: React.ReactNode }) {
  const unit = useCurrentUnit();
  const [open, setOpen] = useState(false);
  useTimeOnPage();

  const openVisit = useCallback(
    (origen: VisitOrigin) => {
      track("agenda_visita", { origen, unidad: unit?.code });
      setOpen(true);
    },
    [unit],
  );

  return (
    <VisitContext value={openVisit}>
      {children}
      <VisitDialog open={open} onOpenChange={setOpen} unitCode={unit?.code} />
    </VisitContext>
  );
}
