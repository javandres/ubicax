"use client";

import { useMemo } from "react";
import Map, { Marker, NavigationControl } from "react-map-gl/maplibre";
import type { GuideItem } from "@/lib/directory-api";
import "maplibre-gl/dist/maplibre-gl.css";

type Props = {
  center: [number, number];
  zoom?: number;
  items: GuideItem[];
  compact?: boolean;
  onSelectItem?: (id: string) => void;
  selectedId?: string | null;
};

const TYPE_COLORS: Record<string, string> = {
  business: "#4da6ff",
  event: "#ff9f0a",
  promotion: "#bf5af2",
  area: "#30d158",
};

const TYPE_ICONS: Record<string, string> = {
  business: "M3 21V7l9-4 9 4v14",
  event: "M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2z",
  promotion: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
  area: "M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z",
};

export function CityMap({
  center,
  zoom = 14,
  items,
  compact,
  onSelectItem,
  selectedId,
}: Props) {
  const markers = useMemo(
    () =>
      items.filter(
        (i) =>
          i.location?.type === "Point" &&
          Array.isArray(i.location.coordinates) &&
          i.location.coordinates.length === 2,
      ),
    [items],
  );

  const heightClass = compact ? "h-48 sm:h-56" : "flex-1";

  return (
    <div className={`${heightClass} w-full overflow-hidden ${compact ? "rounded-xl" : ""}`}>
      <Map
        initialViewState={{
          longitude: center[0],
          latitude: center[1],
          zoom,
        }}
        style={{ width: "100%", height: "100%" }}
        mapStyle="https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json"
        reuseMaps
        attributionControl={false}
      >
        <NavigationControl position="top-right" showCompass />
        {markers.map((item) => {
          const [lng, lat] = item.location!.coordinates;
          const isSelected = item.id === selectedId;
          const color = TYPE_COLORS[item.type] ?? "#4da6ff";
          return (
            <Marker
              key={item.id}
              longitude={lng}
              latitude={lat}
              anchor="bottom"
              onClick={(e) => {
                e.originalEvent.stopPropagation();
                onSelectItem?.(item.id);
              }}
            >
              {isSelected ? (
                <div className="animate-fade-in flex flex-col items-center">
                  <div
                    className="rounded-lg px-2.5 py-1 text-[11px] font-bold text-white shadow-lg"
                    style={{ backgroundColor: color, boxShadow: `0 4px 20px ${color}44` }}
                  >
                    {item.title}
                  </div>
                  <svg width="12" height="8" viewBox="0 0 12 8" style={{ marginTop: -1 }}>
                    <path d="M6 8L0 0h12z" fill={color} />
                  </svg>
                </div>
              ) : (
                <div
                  className="flex h-9 w-9 items-center justify-center rounded-xl shadow-lg transition hover:scale-110"
                  style={{
                    backgroundColor: color,
                    boxShadow: `0 2px 12px ${color}55`,
                  }}
                  title={item.title}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path
                      d={TYPE_ICONS[item.type] ?? TYPE_ICONS.area}
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              )}
            </Marker>
          );
        })}
      </Map>
    </div>
  );
}
