import { pickUtm } from "./utm";

/**
 * Únicos siete eventos del portal (flujo "Lead Tibio"). No agregar otros sin acordarlo.
 * Por ahora no salen a ningún servicio: van a la consola y a window.dataLayer.
 */
export const TRACK_EVENTS = [
  "brochure_digital",
  "descarga_pdf",
  "agenda_visita",
  "tiempo_en_pagina",
  "tipologia_vista",
  "unidad_vista",
  "view_price",
] as const;

export type TrackEvent = (typeof TRACK_EVENTS)[number];
export type VisitOrigin = "header" | "barra" | "portada" | "ficha" | "cierre" | "tipologia";
type Payload = Record<string, string | number | undefined>;

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function track(event: TrackEvent, payload: Payload = {}, ruta = window.location.pathname) {
  const own = Object.fromEntries(Object.entries(payload).filter(([, v]) => v !== undefined));
  const data = { ruta, ...own, ...pickUtm(new URLSearchParams(window.location.search)) };
  (window.dataLayer ??= []).push({ event, ...data });
  console.log("[tracking]", event, data);
}

const lastView = new Map<string, number>();

/** Para eventos de vista: ignora repeticiones idénticas dentro de 1 s (modo estricto de React). */
export function trackView(event: TrackEvent, payload: Payload) {
  const key = `${event}:${window.location.pathname}:${JSON.stringify(payload)}`;
  const now = Date.now();
  if (now - (lastView.get(key) ?? 0) < 1000) return;
  lastView.set(key, now);
  track(event, payload);
}
