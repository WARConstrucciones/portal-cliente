import { building } from "@/lib/data";

const { lat, lon } = building.map;
const box = [lon - 0.0045, lat - 0.0035, lon + 0.0045, lat + 0.0035].join("%2C");

export function BuildingMap({ className }: { className?: string }) {
  return (
    <iframe
      title={`Mapa de ${building.name}`}
      src={`https://www.openstreetmap.org/export/embed.html?bbox=${box}&layer=mapnik&marker=${lat}%2C${lon}`}
      loading="lazy"
      className={className}
    />
  );
}

export const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Gallo 716, Almagro, Buenos Aires")}`;

export function NearbyList() {
  return (
    <ol className="divide-y divide-gray-3 border-t border-gray-3">
      {building.nearby.map((place, i) => (
        <li key={place.name} className="flex gap-6 py-[22px] md:gap-12">
          <span className="w-6 shrink-0 text-lg leading-6 font-semibold text-brand">{String(i + 1).padStart(2, "0")}</span>
          <div>
            <h3 className="text-lg leading-6 font-semibold">{place.name}</h3>
            <p className="mt-1.5 text-sm font-light text-gray-1">{place.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
