"use client";

import { Dialog } from "@base-ui/react/dialog";
import { Tabs } from "@base-ui/react/tabs";
import { Play, Rotate3d, X } from "lucide-react";
import Image from "next/image";
import type { Photo, Unit } from "@/lib/data";
import { UnitPlan } from "./plans";

function ZoomablePhoto({ photo }: { photo: Photo }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger aria-label={`Ampliar foto: ${photo.alt}`} className="relative block aspect-4/3 w-full overflow-hidden rounded-[1.25rem]">
        <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 768px) 36rem, 100vw" className="object-cover transition-transform duration-300 hover:scale-[1.02]" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/80" />
        <Dialog.Popup className="fixed inset-0 z-50 grid place-items-center p-4 md:p-12">
          <Dialog.Title className="sr-only">{photo.alt}</Dialog.Title>
          <div className="relative size-full">
            <Image src={photo.src} alt={photo.alt} fill sizes="100vw" className="object-contain" />
          </div>
          <Dialog.Close aria-label="Cerrar foto" className="absolute top-4 right-4 grid size-11 place-items-center rounded-full bg-white">
            <X className="size-5" />
          </Dialog.Close>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function Placeholder({ photo, icon: Icon, text }: { photo: Photo; icon: typeof Play; text: string }) {
  return (
    <div className="relative grid aspect-4/3 place-items-center overflow-hidden rounded-[1.25rem] md:aspect-video">
      <Image src={photo.src} alt="" fill sizes="(min-width: 1200px) 72rem, 100vw" className="object-cover" />
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative flex max-w-xs flex-col items-center gap-4 px-4 text-center text-white">
        <span className="grid size-16 place-items-center rounded-full glass"><Icon className="size-7" aria-hidden /></span>
        <p className="font-medium">{text}</p>
      </div>
    </div>
  );
}

export function UnitMedia({ unit }: { unit: Unit }) {
  return (
    <Tabs.Root defaultValue="galeria">
      <Tabs.List className="relative grid grid-cols-4 border-b border-gray-4">
        {[["galeria", "Galería"], ["plano", "Plano"], ["tour", "Tour virtual"], ["video", "Video"]].map(([value, label]) => (
          <Tabs.Tab key={value} value={value} className="h-12 text-sm whitespace-nowrap text-gray-1 data-active:font-semibold data-active:text-ink">
            {label}
          </Tabs.Tab>
        ))}
        <Tabs.Indicator className="absolute bottom-0 left-0 h-0.5 w-(--active-tab-width) translate-x-(--active-tab-left) bg-brand transition-all" />
      </Tabs.List>
      <Tabs.Panel value="galeria" className="grid gap-4 pt-6 md:grid-cols-2">
        {unit.photos.slice(0, 4).map((photo) => <ZoomablePhoto key={photo.src} photo={photo} />)}
      </Tabs.Panel>
      <Tabs.Panel value="plano" className="pt-6">
        <UnitPlan unit={unit} className="mx-auto w-full max-w-3xl" />
      </Tabs.Panel>
      <Tabs.Panel value="tour" className="pt-6">
        <Placeholder photo={unit.photos[1]} icon={Rotate3d} text="Acá va el recorrido virtual de la unidad." />
      </Tabs.Panel>
      <Tabs.Panel value="video" className="pt-6">
        <Placeholder photo={unit.photos[0]} icon={Play} text="El video se comparte al agendar la visita." />
      </Tabs.Panel>
    </Tabs.Root>
  );
}
