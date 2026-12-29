"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import type { Photo } from "@/lib/data";
import { cn } from "@/lib/utils";

/** Foto con flechas y miniaturas. La portada queda elegida de entrada. */
export function UnitGallery({ photos, name }: { photos: Photo[]; name: string }) {
  const [index, setIndex] = useState(0);
  const single = photos.length < 2;
  const move = (step: number) => setIndex((i) => (i + step + photos.length) % photos.length);
  const arrow =
    "absolute top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-white/75 backdrop-blur-md transition-colors hover:bg-white disabled:opacity-40";

  return (
    <div>
      <div className="relative aspect-3/2 overflow-hidden rounded-[1.25rem]">
        <Image src={photos[index].src} alt={photos[index].alt} fill sizes="(min-width: 1024px) 22rem, 100vw" className="object-cover" />
        <button type="button" aria-label={`Foto anterior de ${name}`} disabled={single} onClick={() => move(-1)} className={cn(arrow, "left-3")}>
          <ChevronLeft className="size-4" />
        </button>
        <button type="button" aria-label={`Foto siguiente de ${name}`} disabled={single} onClick={() => move(1)} className={cn(arrow, "right-3")}>
          <ChevronRight className="size-4" />
        </button>
      </div>
      <div className="mt-2 grid grid-cols-5 gap-1.5">
        {photos.map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            aria-label={`Ver foto ${i + 1} de ${name}: ${photo.alt}`}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
            className={cn("relative aspect-square overflow-hidden rounded-lg border-2", i === index ? "border-brand" : "border-transparent")}
          >
            <Image src={photo.src} alt="" fill sizes="64px" className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
