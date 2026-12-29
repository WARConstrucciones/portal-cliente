import { ArrowUpRight, Bath, Building2, CircleDollarSign, KeyRound, Layers, LayoutGrid, Ruler } from "lucide-react";
import Image from "next/image";
import { areaRange, building, priceRange, typologies, unitsOf, type Typology } from "@/lib/data";
import { formatUsd } from "@/lib/utils";
import { DownloadBrochure } from "./download-brochure";
import { BuildingMap, NearbyList } from "./nearby";
import { buttonClass, Container, pillButtonClass } from "./ui";
import { UtmLink } from "./utm-link";
import { VisitButton } from "./visit-button";

const statIcons = { unidades: Building2, pisos: Layers, ambientes: LayoutGrid, entrega: KeyRound };

function Hero() {
  return (
    <section className="px-3 pt-3 md:px-5 md:pt-4">
      <div className="relative isolate flex min-h-[calc(100svh-9.75rem)] flex-col justify-end overflow-hidden rounded-[1.75rem] p-5 pb-8 md:min-h-[calc(100svh-5.25rem)] md:p-10">
        <Image
          src={building.hero.src} alt={building.hero.alt} fill preload sizes="(max-width: 767px) 300vw, 100vw"
          className="-z-20 object-cover object-[55%_50%]"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/55 via-black/15 to-black/10" />
        <p className="w-fit rounded-full border border-white/40 glass px-4 py-1.5 text-sm font-medium text-white">
          {building.neighborhood}
        </p>
        <h1 className="mt-4 text-[3.75rem] leading-none font-extrabold text-white sm:text-8xl lg:text-[7rem]">
          {building.name}
        </h1>
        <dl className="mt-6 grid grid-cols-4 rounded-[1.5rem] glass py-4 text-center text-white">
          {building.stats.map(({ key, value, label }) => {
            const Icon = statIcons[key];
            return (
              <div key={key} className="flex flex-col items-center border-white/30 px-1 not-first:border-l">
                <Icon className="mb-1 size-5" strokeWidth={1.75} aria-hidden />
                <dt className="order-last text-[0.6875rem] font-light sm:text-sm">{label}</dt>
                <dd className="text-[0.9375rem] leading-7 font-semibold sm:text-2xl lg:text-[2rem] lg:leading-10">{value}</dd>
              </div>
            );
          })}
        </dl>
        <div className="mt-5 flex gap-3.5">
          <VisitButton origen="portada" />
          <a href="#tipologias" className={buttonClass("light")}>Ver tipologías</a>
        </div>
      </div>
    </section>
  );
}

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="mb-8 text-5xl leading-none md:text-7xl">{children}</h2>
);

function Amenities() {
  return (
    <Container className="pt-20 md:pt-28">
      <SectionTitle>Amenities</SectionTitle>
      <ul className="grid gap-4 md:h-[34rem] md:grid-cols-3 md:grid-rows-2">
        {building.amenities.map(({ name, photo }) => (
          <li key={name} className="relative aspect-4/3 overflow-hidden rounded-[1.75rem] first:md:col-span-2 first:md:row-span-2 md:aspect-auto">
            <Image src={photo.src} alt="" fill sizes="(min-width: 768px) 60vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent to-45%" />
            <h3 className="absolute bottom-5 left-6 text-2xl text-white md:text-3xl">{name}</h3>
          </li>
        ))}
      </ul>
    </Container>
  );
}

function Around() {
  return (
    <Container className="pt-20 md:pt-28">
      <SectionTitle>A la vuelta</SectionTitle>
      <div className="grid gap-8 md:grid-cols-2 md:gap-10">
        <BuildingMap className="h-72 w-full rounded-[1.75rem] border border-gray-4 md:h-full md:min-h-[32rem]" />
        <NearbyList />
      </div>
    </Container>
  );
}

function TypologyCard({ typology }: { typology: Typology }) {
  const list = unitsOf(typology.id);
  const [minArea, maxArea] = areaRange(list);
  const [minPrice, maxPrice] = priceRange(list);
  const row = "flex items-center gap-2 max-md:items-start";
  const icon = "size-4 shrink-0 max-md:mt-0.5";
  return (
    <li className="flex gap-3 rounded-[1.75rem] border border-line bg-white p-3 max-md:mx-1 max-md:justify-between md:flex-col md:gap-0">
      <div className="relative aspect-3/4 w-[42%] shrink-0 self-start overflow-hidden rounded-[1.25rem] max-md:order-last md:aspect-4/5 md:w-full">
        <Image src={typology.photo.src} alt={typology.photo.alt} fill sizes="(min-width: 768px) 60rem, 120vw" className="object-cover" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col items-start py-2 pl-2 md:p-3 md:pt-6">
        <h3 className="text-[1.375rem] leading-none md:text-3xl xl:text-4xl">{typology.cardName}</h3>
        <ul className="mt-4 mb-4 space-y-2.5 text-[0.8125rem] text-gray-1 md:mb-6 md:text-sm">
          <li className={row}><Ruler className={icon} aria-hidden />{minArea} m² a {maxArea} m²</li>
          <li className={row}>
            <CircleDollarSign className={icon} aria-hidden />
            <span><strong className="font-semibold whitespace-nowrap text-ink">{formatUsd(minPrice)}</strong>{" "}
              <span className="whitespace-nowrap">a {formatUsd(maxPrice)}</span></span>
          </li>
          <li className={row}><Bath className={icon} aria-hidden />{typology.bathroomsLabel}</li>
        </ul>
        <UtmLink
          href={`/unidades?tipologia=${typology.id}`}
          className={pillButtonClass("mt-auto")}
          aria-label={`Ver unidades: ${typology.cardName}`}
        >
          Ver unidades <ArrowUpRight className="size-4" aria-hidden />
        </UtmLink>
      </div>
    </li>
  );
}

export function BuildingView() {
  return (
    <>
      <Hero />
      <Amenities />
      <Around />
      <Container id="tipologias" className="pt-20 md:pt-28">
        <SectionTitle>Tipologías</SectionTitle>
        <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {typologies.map((t) => <TypologyCard key={t.id} typology={t} />)}
        </ul>
      </Container>
      <Container className="pt-20 pb-8 md:pt-28">
        <div className="flex flex-col items-start justify-between gap-6 rounded-[1.75rem] bg-[#f2f2f2] p-7 md:flex-row md:items-center md:p-10">
          <h2 className="text-3xl md:text-4xl">Brochure en PDF</h2>
          <DownloadBrochure className={buttonClass("outline")} />
        </div>
      </Container>
    </>
  );
}
