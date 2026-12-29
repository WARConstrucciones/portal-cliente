"use client";

import { Download } from "lucide-react";
import { building } from "@/lib/data";
import { track } from "@/lib/tracking";
import { useCurrentUnit } from "./providers";

export function DownloadBrochure({ className }: { className?: string }) {
  const unit = useCurrentUnit();
  const archivo = building.brochurePdf.slice(1);
  return (
    <a
      href={building.brochurePdf}
      download
      onClick={() => track("descarga_pdf", { archivo, edificio: building.slug, unidad: unit?.code })}
      className={className}
    >
      <Download className="size-4" aria-hidden />
      Descargar PDF
    </a>
  );
}
