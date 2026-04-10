"use client";

import type { GuideItem } from "@/lib/directory-api";

const TYPE_LABELS: Record<string, string> = {
  business: "Negocio",
  event: "Evento",
  promotion: "Promo",
  area: "Zona",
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

type Props = {
  item: GuideItem;
  isSelected: boolean;
  onSelect: (id: string | null) => void;
  horizontal?: boolean;
};

export function ItemCard({ item, isSelected, onSelect, horizontal }: Props) {
  const color = TYPE_COLORS[item.type] ?? "#4da6ff";

  if (horizontal) {
    return (
      <button
        type="button"
        onClick={() => onSelect(isSelected ? null : item.id)}
        className="flex w-[160px] shrink-0 flex-col gap-2 rounded-2xl bg-[var(--card-solid)] p-3 text-left transition active:scale-[0.97]"
        style={{
          borderLeft: `3px solid ${color}`,
        }}
      >
        <div
          className="flex h-9 w-9 items-center justify-center rounded-xl"
          style={{ backgroundColor: `${color}22` }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path
              d={TYPE_ICONS[item.type] ?? TYPE_ICONS.area}
              stroke={color}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div className="min-w-0">
          <p className="line-clamp-2 text-[13px] font-semibold leading-snug text-foreground">
            {item.title}
          </p>
          {item.addressLabel ? (
            <p className="mt-0.5 truncate text-[11px] text-accent">{item.addressLabel}</p>
          ) : null}
        </div>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onSelect(isSelected ? null : item.id)}
      className="flex w-full items-center gap-3 rounded-2xl bg-[var(--card-solid)] px-3 py-3 text-left transition active:scale-[0.98]"
      style={{
        borderLeft: `3px solid ${color}`,
      }}
    >
      <div
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
        style={{ backgroundColor: `${color}22` }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path
            d={TYPE_ICONS[item.type] ?? TYPE_ICONS.area}
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[14px] font-semibold text-foreground">
          {item.title}
        </p>
        <p className="text-[12px] text-muted">
          {TYPE_LABELS[item.type] ?? item.type}
          {item.addressLabel ? ` · ${item.addressLabel}` : ""}
        </p>
      </div>
    </button>
  );
}
