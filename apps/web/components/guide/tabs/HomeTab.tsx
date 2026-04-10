"use client";

import { useState } from "react";
import type { GuideItem } from "@/lib/directory-api";
import { ItemCard } from "./ItemCard";

const CATEGORIES = [
  { id: "all", label: "Todo", color: "#4da6ff" },
  { id: "event", label: "Eventos", color: "#ff9f0a" },
  { id: "promotion", label: "Promos", color: "#bf5af2" },
  { id: "business", label: "Negocios", color: "#4da6ff" },
  { id: "area", label: "Zonas", color: "#30d158" },
] as const;

type Props = {
  items: GuideItem[];
  events: GuideItem[];
  promos: GuideItem[];
  businesses: GuideItem[];
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedId: string | null;
  onSelect: (id: string | null) => void;
};

export function HomeTab({
  items,
  events,
  promos,
  businesses,
  searchQuery,
  onSearchChange,
  selectedId,
  onSelect,
}: Props) {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const displayed =
    activeCategory === "all"
      ? items
      : items.filter((i) => i.type === activeCategory);

  const hasEvents = events.length > 0;
  const hasPromos = promos.length > 0;
  const hasBusinesses = businesses.length > 0;
  const showSections = activeCategory === "all" && !searchQuery.trim();

  return (
    <div className="flex h-full flex-col overflow-y-auto sheet-scroll">
      {/* Search bar */}
      <div className="shrink-0 px-4 pt-3 pb-2">
        <div className="flex items-center gap-2 rounded-2xl bg-[var(--card-solid)] px-3 py-1">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="shrink-0 text-muted">
            <circle cx="10.5" cy="10.5" r="7" stroke="currentColor" strokeWidth="2" />
            <path d="M16 16l5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Buscar lugares, eventos..."
            className="min-h-[40px] flex-1 bg-transparent text-[14px] text-foreground placeholder:text-muted outline-none"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              className="flex h-6 w-6 items-center justify-center rounded-full bg-foreground/10"
              aria-label="Limpiar"
            >
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
                <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </button>
          ) : null}
        </div>
      </div>

      {/* Category chips */}
      <div className="shrink-0 flex gap-2 overflow-x-auto px-4 pb-3 no-scrollbar">
        {CATEGORIES.map((cat) => {
          const isActive = cat.id === activeCategory;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className="shrink-0 rounded-xl px-3.5 py-1.5 text-[12px] font-semibold transition-all active:scale-95"
              style={{
                backgroundColor: isActive ? cat.color : "var(--card-solid)",
                color: isActive ? "#fff" : "var(--muted)",
              }}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Content */}
      {showSections ? (
        <div className="space-y-5 pb-4">
          {hasEvents ? (
            <CardSection
              title="Próximos Eventos"
              titleColor="#ff9f0a"
              items={events}
              selectedId={selectedId}
              onSelect={onSelect}
            />
          ) : null}
          {hasPromos ? (
            <CardSection
              title="Promociones"
              titleColor="#bf5af2"
              items={promos}
              selectedId={selectedId}
              onSelect={onSelect}
            />
          ) : null}
          {hasBusinesses ? (
            <CardSection
              title="Destacados"
              titleColor="#30d158"
              items={businesses}
              selectedId={selectedId}
              onSelect={onSelect}
            />
          ) : null}
        </div>
      ) : (
        <div className="space-y-1.5 px-4 pb-4">
          {displayed.length === 0 ? (
            <p className="py-8 text-center text-[13px] text-muted">
              No se encontraron resultados
            </p>
          ) : (
            displayed.map((it) => (
              <ItemCard
                key={it.id}
                item={it}
                isSelected={it.id === selectedId}
                onSelect={onSelect}
              />
            ))
          )}
        </div>
      )}
    </div>
  );
}

function CardSection({
  title,
  titleColor,
  items,
  selectedId,
  onSelect,
}: {
  title: string;
  titleColor: string;
  items: GuideItem[];
  selectedId: string | null;
  onSelect: (id: string | null) => void;
}) {
  return (
    <section>
      <div className="flex items-center justify-between px-4 pb-2">
        <h2 className="text-[15px] font-bold" style={{ color: titleColor }}>
          {title}
        </h2>
        <span className="text-[11px] font-medium text-muted">{items.length}</span>
      </div>
      <div className="flex gap-3 overflow-x-auto px-4 pb-1 no-scrollbar">
        {items.map((it) => (
          <ItemCard
            key={it.id}
            item={it}
            isSelected={it.id === selectedId}
            onSelect={onSelect}
            horizontal
          />
        ))}
      </div>
    </section>
  );
}
