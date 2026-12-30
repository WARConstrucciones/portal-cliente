/**
 * Datos de Gallo 716. TODO LO DE UNIDADES ES DE EJEMPLO: no son las unidades,
 * precios ni disponibilidad reales. Este repositorio es público: no cargar acá
 * los valores internos de Notion.
 *
 * Las pantallas leen solo de las funciones y constantes de este archivo, para
 * poder cambiar la fuente (por ejemplo, a Notion) sin tocar el diseño.
 */

export type TypologyId = "1-ambiente" | "2-ambientes" | "3-ambientes";
export type Facing = "Frente" | "Interno" | "Contrafrente";
export type Cardinal = "Norte" | "Sur" | "Este" | "Oeste";
export type Bathrooms = "1" | "1+T" | "2";
/** Celdas de la planta esquemática: F = fila del frente, C = fila del contrafrente. */
export type CellId = "F1" | "F2" | "F3" | "F4" | "C1" | "C2" | "C3";

export type Photo = { src: string; alt: string };

export type Unit = {
  id: string;
  code: string;
  floor: number;
  typology: TypologyId;
  covered: number;
  semiCovered: number;
  uncovered: number;
  bathrooms: Bathrooms;
  facing: Facing;
  /** Puntos cardinales a los que da. Noreste = Norte + Este. */
  cardinals: Cardinal[];
  price: number;
  cell: CellId;
  photos: Photo[];
};

export type Typology = {
  id: TypologyId;
  rooms: 1 | 2 | 3;
  /** Título de la tarjeta de la portada. */
  cardName: string;
  /** "3 Ambientes", en la ficha. */
  label: string;
  /** "3 ambientes", dentro de una frase. */
  phrase: string;
  bathroomsLabel: string;
  photo: Photo;
};

const fotos = {
  pileta: { src: "/fotos/pileta.jpg", alt: "Terraza con pileta, reposeras y parrilla" },
  gimnasio: { src: "/fotos/gimnasio.jpg", alt: "Gimnasio del edificio" },
  sum: { src: "/fotos/sum.jpg", alt: "Salón de usos múltiples" },
  living: { src: "/fotos/living.jpg", alt: "Living comedor" },
  livingCocina: { src: "/fotos/living-cocina.jpg", alt: "Living comedor con cocina integrada" },
  comedor: { src: "/fotos/comedor.jpg", alt: "Comedor y cocina con barra" },
  dormitorio: { src: "/fotos/dormitorio.jpg", alt: "Dormitorio con ventanal" },
  dormitorioEsquina: { src: "/fotos/dormitorio-esquina.jpg", alt: "Dormitorio en esquina con vista abierta" },
} satisfies Record<string, Photo>;

export const building = {
  slug: "gallo-716",
  name: "Gallo 716",
  neighborhood: "Almagro",
  address: "Gallo 716, Almagro, CABA. CP 1171.",
  hero: fotos.pileta,
  stats: [
    { key: "unidades", value: "69", label: "Unidades" },
    { key: "pisos", value: "7", label: "Pisos" },
    { key: "ambientes", value: "1 a 3", label: "Ambientes" },
    { key: "entrega", value: "Inmediata", label: "Entrega" },
  ],
  amenities: [
    { name: "Pileta y solarium", photo: fotos.pileta },
    { name: "Gimnasio", photo: fotos.gimnasio },
    { name: "SUM", photo: fotos.sum },
  ],
  nearby: [
    { name: "Shopping Abasto", detail: "Cines, supermercado y locales. Unos 8 minutos a pie." },
    { name: "Subte B · Carlos Gardel", detail: "Línea B, sobre Corrientes. Unos 10 minutos a pie." },
    { name: "Av. Corrientes", detail: "Colectivos, comercios y el movimiento del barrio." },
    { name: "Av. Córdoba", detail: "A pocas cuadras hacia el norte, con más transporte." },
    { name: "Tren Sarmiento · Once", detail: "Se llega en subte o colectivo. No está en la puerta." },
  ],
  /** Ubicación estimada a partir del mapa del boceto original. Falta verificarla. */
  map: { lat: -34.6015, lon: -58.413 },
  brochurePdf: "/brochure-gallo-716.pdf",
} as const;

export const company = {
  name: "WAR Construcciones",
  email: "info@warconstrucciones.com.ar",
  phone: "+54 9 11 6700-3847",
  office: "Oficina: Jerónimo Salguero 2731, piso 3, of. 36, Buenos Aires.",
};

/** De la memoria descriptiva del edificio. */
export const features = [
  ["Aire acondicionado", "Split frío/calor instalado"],
  ["Placards", "Completos, en melamina, con frentes espejados"],
  ["Pisos", "Porcelanato gris claro"],
  ["Griferías", "Monocomando"],
  ["Sanitarios", "Roca, Ferrum o similar"],
  ["Aberturas", "PVC blanco con DVH"],
  ["Cocina", "Mesada de cuarzo y anafe eléctrico"],
] as const;

export const typologies: Typology[] = [
  {
    id: "1-ambiente", rooms: 1, cardName: "Monoambientes", label: "1 Ambiente", phrase: "1 ambiente",
    bathroomsLabel: "Baño completo", photo: fotos.living,
  },
  {
    id: "2-ambientes", rooms: 2, cardName: "2 ambientes", label: "2 Ambientes", phrase: "2 ambientes",
    bathroomsLabel: "Baño completo y toilette", photo: fotos.dormitorio,
  },
  {
    id: "3-ambientes", rooms: 3, cardName: "3 ambientes", label: "3 Ambientes", phrase: "3 ambientes",
    bathroomsLabel: "2 baños completos", photo: fotos.dormitorioEsquina,
  },
];

const f = fotos;

/**
 * 3A, 6A y 1A repiten los valores del boceto original. Del resto solo se
 * conocían los rangos por tipología; los valores puntuales son supuestos
 * dentro de esos rangos.
 */
export const units: Unit[] = [
  {
    id: "1a", code: "1A", floor: 1, typology: "1-ambiente", covered: 38, semiCovered: 4, uncovered: 0,
    bathrooms: "1", facing: "Frente", cardinals: ["Norte", "Este"], price: 106700, cell: "F1",
    photos: [f.living, f.comedor, f.gimnasio, f.sum, f.pileta],
  },
  {
    id: "7a", code: "7A", floor: 7, typology: "1-ambiente", covered: 40, semiCovered: 6, uncovered: 0,
    bathrooms: "1", facing: "Frente", cardinals: ["Norte"], price: 124000, cell: "F4",
    photos: [f.livingCocina, f.living, f.pileta, f.gimnasio, f.sum],
  },
  {
    id: "4c", code: "4C", floor: 4, typology: "1-ambiente", covered: 35, semiCovered: 3, uncovered: 0,
    bathrooms: "1", facing: "Contrafrente", cardinals: ["Oeste"], price: 98500, cell: "C1",
    photos: [f.comedor, f.living, f.gimnasio, f.sum, f.pileta],
  },
  {
    id: "2a", code: "2A", floor: 2, typology: "2-ambientes", covered: 52, semiCovered: 5, uncovered: 0,
    bathrooms: "1+T", facing: "Frente", cardinals: ["Este"], price: 168000, cell: "F2",
    photos: [f.dormitorio, f.livingCocina, f.gimnasio, f.sum, f.pileta],
  },
  {
    id: "5b", code: "5B", floor: 5, typology: "2-ambientes", covered: 54, semiCovered: 6, uncovered: 0,
    bathrooms: "1+T", facing: "Contrafrente", cardinals: ["Oeste"], price: 178500, cell: "C2",
    photos: [f.livingCocina, f.dormitorio, f.comedor, f.gimnasio, f.sum],
  },
  {
    id: "6b", code: "6B", floor: 6, typology: "2-ambientes", covered: 56, semiCovered: 8, uncovered: 0,
    bathrooms: "1+T", facing: "Contrafrente", cardinals: ["Sur", "Oeste"], price: 189000, cell: "C2",
    photos: [f.living, f.dormitorio, f.pileta, f.gimnasio, f.sum],
  },
  {
    id: "3a", code: "3A", floor: 3, typology: "3-ambientes", covered: 72, semiCovered: 8, uncovered: 0,
    bathrooms: "2", facing: "Frente", cardinals: ["Norte", "Este"], price: 248000, cell: "F3",
    photos: [f.dormitorio, f.living, f.gimnasio, f.sum, f.dormitorioEsquina],
  },
  {
    id: "6a", code: "6A", floor: 6, typology: "3-ambientes", covered: 78, semiCovered: 9, uncovered: 0,
    bathrooms: "2", facing: "Frente", cardinals: ["Norte"], price: 275000, cell: "F3",
    photos: [f.dormitorioEsquina, f.pileta, f.living, f.gimnasio, f.livingCocina],
  },
];

export const totalArea = (u: Unit) => u.covered + u.semiCovered + u.uncovered;

export const getUnit = (id: string) => units.find((u) => u.id === id);
export const isTypologyId = (id: string | null): id is TypologyId => typologies.some((t) => t.id === id);
export const getTypology = (id: TypologyId) => typologies.find((t) => t.id === id)!;

const range = (values: number[]): [number, number] => [Math.min(...values), Math.max(...values)];
export const areaRange = (list: Unit[]) => range(list.map(totalArea));
export const priceRange = (list: Unit[]) => range(list.map((u) => u.price));
export const unitsOf = (id: TypologyId) => units.filter((u) => u.typology === id);

export const bathroomsLabel = (b: Bathrooms) =>
  ({ "1": "1 baño", "1+T": "1 baño y toilette", "2": "2 baños" })[b];

/** ["Norte","Este"] → "Noreste". */
export function cardinalLabel(cardinals: Cardinal[]) {
  if (cardinals.length === 1) return cardinals[0];
  const [ns, eo] = cardinals;
  return (ns === "Norte" ? "Nor" : "Sud") + eo.toLowerCase();
}
export const orientationLabel = (u: Unit) => `${u.facing} · ${cardinalLabel(u.cardinals)}`;
