"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import type { CityDetail, GuideItem } from "@/lib/directory-api";
import { GuideChatPanel } from "./GuideChatPanel";
import { BottomTabBar, type TabId } from "./BottomTabBar";
import { HomeTab } from "./tabs/HomeTab";
import { EventsTab } from "./tabs/EventsTab";
import { PromosTab } from "./tabs/PromosTab";

const CityMap = dynamic(
  () => import("./CityMap").then((m) => m.CityMap),
  { ssr: false, loading: () => <div className="flex-1 animate-pulse bg-[#0c0c1d]" /> },
);

type Props = {
  city: CityDetail;
  items: GuideItem[];
  view: "map" | "info";
};

export function CityGuideShell({ city, items }: Props) {
  const [lng, lat] = city.center.coordinates;
  const [activeTab, setActiveTab] = useState<TabId>("home");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const events = useMemo(() => items.filter((i) => i.type === "event"), [items]);
  const promos = useMemo(() => items.filter((i) => i.type === "promotion"), [items]);
  const businesses = useMemo(() => items.filter((i) => i.type === "business"), [items]);

  const filtered = useMemo(() => {
    if (!searchQuery.trim()) return items;
    const q = searchQuery.toLowerCase();
    return items.filter(
      (i) =>
        i.title.toLowerCase().includes(q) ||
        (i.description?.toLowerCase().includes(q) ?? false) ||
        (i.addressLabel?.toLowerCase().includes(q) ?? false),
    );
  }, [items, searchQuery]);

  return (
    <div className="theme-dark flex min-h-dvh flex-col bg-[var(--background)]">
      {/* Header */}
      <header className="shrink-0 flex items-center justify-between px-4 pb-1 pt-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent/20">
            <span className="text-[13px] font-bold text-accent">U</span>
          </div>
          <div>
            <h1 className="text-[16px] font-bold leading-tight text-foreground">
              ubica <span className="font-normal text-foreground/60">{city.name}</span>
            </h1>
          </div>
        </div>
        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-xl bg-foreground/5"
          aria-label="Menú"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-foreground/60">
            <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </header>

      {/* Content area — fills between header and tab bar */}
      <div className="min-h-0 flex-1 overflow-hidden">
        {activeTab === "home" ? (
          <HomeTab
            items={filtered}
            events={events}
            promos={promos}
            businesses={businesses}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
        ) : activeTab === "events" ? (
          <EventsTab
            items={events}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
        ) : activeTab === "chat" ? (
          <GuideChatPanel cityId={city.id} cityName={city.name} fullScreen />
        ) : activeTab === "map" ? (
          <div className="flex h-full flex-col">
            <CityMap
              center={[lng, lat]}
              items={items}
              onSelectItem={(id) => setSelectedId(id === selectedId ? null : id)}
              selectedId={selectedId}
            />
            {selectedId ? (
              <SelectedItemBar
                item={items.find((i) => i.id === selectedId) ?? null}
                onClose={() => setSelectedId(null)}
              />
            ) : null}
          </div>
        ) : activeTab === "promos" ? (
          <PromosTab
            items={promos}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
        ) : null}
      </div>

      {/* Bottom tab bar */}
      <BottomTabBar active={activeTab} onChange={setActiveTab} />
    </div>
  );
}

function SelectedItemBar({
  item,
  onClose,
}: {
  item: GuideItem | null;
  onClose: () => void;
}) {
  if (!item) return null;
  const TYPE_COLORS: Record<string, string> = {
    business: "#4da6ff",
    event: "#ff9f0a",
    promotion: "#bf5af2",
    area: "#30d158",
  };
  const color = TYPE_COLORS[item.type] ?? "#4da6ff";
  return (
    <div className="animate-slide-up shrink-0 border-t border-foreground/[0.06] px-4 py-3">
      <div className="flex items-center gap-3">
        <div
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
          style={{ backgroundColor: color }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="4" fill="white" />
          </svg>
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[14px] font-semibold text-foreground">{item.title}</p>
          {item.addressLabel ? (
            <p className="truncate text-[12px] text-accent">{item.addressLabel}</p>
          ) : null}
        </div>
        <button
          type="button"
          onClick={onClose}
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-foreground/10"
          aria-label="Cerrar"
        >
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
            <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}
