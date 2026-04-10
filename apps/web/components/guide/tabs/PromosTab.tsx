"use client";

import type { GuideItem } from "@/lib/directory-api";
import { ItemCard } from "./ItemCard";

type Props = {
  items: GuideItem[];
  selectedId: string | null;
  onSelect: (id: string | null) => void;
};

export function PromosTab({ items, selectedId, onSelect }: Props) {
  return (
    <div className="flex h-full flex-col overflow-y-auto sheet-scroll">
      <div className="shrink-0 px-4 pt-4 pb-3">
        <h2 className="text-[18px] font-bold text-[#bf5af2]">Promociones</h2>
        <p className="text-[13px] text-muted">{items.length} promociones activas</p>
      </div>
      {items.length === 0 ? (
        <div className="flex flex-1 items-center justify-center">
          <div className="text-center">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#bf5af2]/10">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                  stroke="#bf5af2"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <p className="text-[14px] text-muted">No hay promociones activas</p>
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
