# Portal de cliente · Gallo 716

Landing tipo brochure digital de WAR Construcciones para el edificio Gallo 716 (Almagro, CABA). Recorrido: edificio → tipologías → unidades → ficha. El objetivo es que el visitante agende una visita.

**Estado: boceto.** Los datos de unidades y precios son de ejemplo, el modal de visita no avisa a nadie y nada está conectado a servicios externos.

## Correrlo

```bash
npm install
npm run dev      # http://localhost:43123
```

`npm run lint` y `npm run build` revisan el código y arman la versión de producción.

## Dónde está cada cosa

| Qué | Dónde |
|---|---|
| Datos del edificio, tipologías y unidades | `lib/data.ts` |
| Eventos de medición | `lib/tracking.ts` |
| Portada, listado y ficha | `components/building-view.tsx`, `units-board.tsx`, `unit-view.tsx` |
| Filtros del listado | `components/unit-filters.tsx` |
| Colores de marca y efecto vidrio | `app/globals.css` |
| PDF que se descarga | `public/brochure-gallo-716.pdf` (fuente: `scripts/brochure.html`) |

## Rutas

`/` va a `/edificio`. `/unidades` acepta `?tipologia=1-ambiente`, `2-ambientes` o `3-ambientes`. `/tipologia/<id>` redirige a ese listado. `/unidad/<id>` es la ficha (`3a`, `1a`, …). Todos los links internos conservan los `utm_*`.

## Medición

Solo existen siete eventos: `brochure_digital`, `descarga_pdf`, `agenda_visita`, `tiempo_en_pagina`, `tipologia_vista`, `unidad_vista` y `view_price`. Se escriben en la consola con el prefijo `[tracking]` y en `window.dataLayer`, siempre con la ruta y los `utm_*`.
