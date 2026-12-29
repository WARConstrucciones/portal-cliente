"use client";

import type { VisitOrigin } from "@/lib/tracking";
import { useVisit } from "./providers";
import { buttonClass } from "./ui";

export function VisitButton({ origen, className }: { origen: VisitOrigin; className?: string }) {
  const openVisit = useVisit();
  return (
    <button type="button" onClick={() => openVisit(origen)} className={buttonClass("primary", className)}>
      Agendar visita
    </button>
  );
}
