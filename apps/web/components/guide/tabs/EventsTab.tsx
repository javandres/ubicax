"use client";

import type { GuideItem } from "@/lib/directory-api";
import { ItemCard } from "./ItemCard";

type Props = {
  items: GuideItem[];
  selectedId: string | null;
  onSelect: (id: string | null) => void;
};

export function EventsTab({ items, selectedId, onSelect }: Props) {
  return (
    <div className="flex h-full flex-col overflow-y-auto sheet-scroll">
      <div className="shrink-0 px-4 pt-4 pb-3">
        <h2 className="text-[18px] font-bold text-[#ff9f0a]">Próximos Eventos</h2>
        <p className="text-[13px] text-muted">{items.length} eventos disponibles</p>
      </div>
      {items.length === 0 ? (
        <div className="flex flex-1 items-center justify-center">
          <div className="text-center">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#ff9f0a]/10">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="4" width="18" height="18" rx="2" stroke="#ff9f0a" strokeWidth="2" />
                <path d="M16 2v4M8 2v4M3 10h18" stroke="#ff9f0a" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <p className="text-[14px] text-muted">No hay eventos por ahora</p>
          </div>
        </div>
      ) : (
        <div className="space-y-1.5 px-4 pb-4">
          {items.map((it) => (
            <ItemCard
              key={it.id}
              item={it}
              isSelected={it.id === selectedId}
              onSelect={onSelect}
            />
          ))}
        </div>
      )}
    </div>
  );
}
