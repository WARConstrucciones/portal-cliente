"use client";

import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { buttonClass } from "./ui";

const HOURS = ["10:00", "11:30", "15:00", "16:30"];

/** Próximos cinco días hábiles. Son de ejemplo: no miran ninguna agenda. */
function nextDays() {
  const days: { short: string; long: string }[] = [];
  const date = new Date();
  while (days.length < 5) {
    date.setDate(date.getDate() + 1);
    if (date.getDay() === 0 || date.getDay() === 6) continue;
    const month = date.toLocaleDateString("es-AR", { month: "short" }).replace(".", "");
    const name = (weekday: "short" | "long") => date.toLocaleDateString("es-AR", { weekday }).replace(".", "");
    days.push({
      short: `${name("short")} ${date.getDate()} ${month}`,
      long: `${name("long")} ${date.getDate()} ${month}`,
    });
  }
  return days;
}

function Options({ label, options, value, onChange }: {
  label: string;
  options: { value: string; label: string }[];
  value: string | null;
  onChange: (value: string) => void;
}) {
  return (
    <div role="group" aria-label={label}>
      <p className="mb-2 text-sm font-semibold">{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={value === option.value}
            onClick={() => onChange(option.value)}
            className={cn(
              "h-11 rounded-full border px-4 text-sm transition-colors",
              value === option.value ? "border-brand bg-brand font-medium" : "border-gray-3 hover:border-ink",
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function VisitForm({ unitCode }: { unitCode?: string }) {
  const [days] = useState(nextDays);
  const [day, setDay] = useState<string | null>(null);
  const [hour, setHour] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <div className="flex flex-col items-start gap-6">
        <Dialog.Description className="text-gray-1" aria-live="polite">
          <span className="mb-1 block text-lg font-semibold text-ink">Horario elegido: {day}, {hour}.</span>
          Este boceto no confirma la visita ni avisa al equipo.
        </Dialog.Description>
        <Dialog.Close className={buttonClass("primary")}>Cerrar</Dialog.Close>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <Dialog.Description className="text-sm text-gray-1">
        {unitCode ? `Unidad ${unitCode}, Gallo 716.` : "Gallo 716, Almagro."} Elegí día y horario.
      </Dialog.Description>
      <Options label="Día" value={day} onChange={setDay} options={days.map((d) => ({ value: d.long, label: d.short }))} />
      <Options label="Horario" value={hour} onChange={setHour} options={HOURS.map((h) => ({ value: h, label: h }))} />
      <button
        type="button"
        disabled={!day || !hour}
        onClick={() => setDone(true)}
        className={buttonClass("primary", "disabled:cursor-not-allowed disabled:bg-gray-4 disabled:text-gray-1")}
      >
        Elegir este horario
      </button>
    </div>
  );
}

export function VisitDialog({ open, onOpenChange, unitCode }: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  unitCode?: string;
}) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm transition-opacity data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Popup className="fixed inset-x-3 bottom-3 z-50 max-h-[calc(100dvh-1.5rem)] overflow-y-auto rounded-[1.75rem] bg-white p-6 shadow-2xl transition data-ending-style:translate-y-4 data-ending-style:opacity-0 data-starting-style:translate-y-4 data-starting-style:opacity-0 sm:inset-x-auto sm:top-1/2 sm:bottom-auto sm:left-1/2 sm:w-[30rem] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:p-8">
          <div className="mb-3 flex items-start justify-between gap-4">
            <Dialog.Title className="text-3xl">Agendar visita</Dialog.Title>
            <Dialog.Close aria-label="Cerrar" className="-mt-1 -mr-2 grid size-11 place-items-center rounded-full hover:bg-[#f2f2f2]">
              <X className="size-5" />
            </Dialog.Close>
          </div>
          <VisitForm unitCode={unitCode} />
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
