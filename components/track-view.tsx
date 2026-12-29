"use client";

import { useEffect } from "react";
import { trackView, type TrackEvent } from "@/lib/tracking";

export function TrackView({ event, payload }: { event: TrackEvent; payload: Record<string, string> }) {
  const serialized = JSON.stringify(payload);
  useEffect(() => trackView(event, JSON.parse(serialized)), [event, serialized]);
  return null;
}
