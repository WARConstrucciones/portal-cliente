type Params = { entries(): IterableIterator<[string, string]> };

/** Solo los utm_*: ningún otro parámetro (por ejemplo `tipologia`) pasa de una página a otra. */
export function pickUtm(params: Params): Record<string, string> {
  return Object.fromEntries([...params.entries()].filter(([key]) => key.startsWith("utm_")));
}

/** Agrega los utm_* a un link interno, respetando la query y el #ancla que ya tenga. */
export function withUtm(href: string, params: Params): string {
  const [rest, hash] = href.split("#");
  const [path, query] = rest.split("?");
  const next = new URLSearchParams(query);
  for (const [key, value] of Object.entries(pickUtm(params))) next.set(key, value);
  const qs = next.toString();
  return path + (qs ? `?${qs}` : "") + (hash ? `#${hash}` : "");
}

/** Convierte el `searchParams` de una página del servidor en URLSearchParams. */
export function toParams(input: Record<string, string | string[] | undefined>) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(input)) {
    const first = Array.isArray(value) ? value[0] : value;
    if (first !== undefined) params.set(key, first);
  }
  return params;
}
