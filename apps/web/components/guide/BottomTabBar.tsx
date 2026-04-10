"use client";

export type TabId = "home" | "events" | "chat" | "map" | "promos";

type Tab = {
  id: TabId;
  label: string;
  icon: (active: boolean) => React.ReactNode;
};

const tabs: Tab[] = [
  {
    id: "home",
    label: "Inicio",
    icon: (a) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path
          d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1m-2 0h2"
          stroke="currentColor"
          strokeWidth={a ? "2.2" : "1.8"}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill={a ? "currentColor" : "none"}
          fillOpacity={a ? 0.15 : 0}
        />
      </svg>
    ),
  },
  {
    id: "events",
    label: "Eventos",
    icon: (a) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <rect
          x="3" y="4" width="18" height="18" rx="2"
          stroke="currentColor"
          strokeWidth={a ? "2.2" : "1.8"}
          fill={a ? "currentColor" : "none"}
          fillOpacity={a ? 0.15 : 0}
        />
        <path d="M16 2v4M8 2v4M3 10h18" stroke="currentColor" strokeWidth={a ? "2.2" : "1.8"} strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "chat",
    label: "Chat",
    icon: (a) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path
          d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
          stroke="currentColor"
          strokeWidth={a ? "2.2" : "1.8"}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill={a ? "currentColor" : "none"}
          fillOpacity={a ? 0.15 : 0}
        />
      </svg>
    ),
  },
  {
    id: "map",
    label: "Mapa",
    icon: (a) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
          stroke="currentColor"
          strokeWidth={a ? "2.2" : "1.8"}
          fill={a ? "currentColor" : "none"}
          fillOpacity={a ? 0.15 : 0}
        />
        <circle cx="12" cy="9" r="2.5" stroke="currentColor" strokeWidth={a ? "2" : "1.5"} />
      </svg>
    ),
  },
  {
    id: "promos",
    label: "Promos",
    icon: (a) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
          stroke="currentColor"
          strokeWidth={a ? "2.2" : "1.8"}
          strokeLinejoin="round"
          fill={a ? "currentColor" : "none"}
          fillOpacity={a ? 0.15 : 0}
        />
      </svg>
    ),
  },
];

type Props = {
  active: TabId;
  onChange: (id: TabId) => void;
};

export function BottomTabBar({ active, onChange }: Props) {
  return (
    <nav
      className="shrink-0 border-t border-foreground/[0.06] bg-[var(--card-solid)] pb-[env(safe-area-inset-bottom)]"
      aria-label="Navegación principal"
    >
      <div className="flex items-stretch">
        {tabs.map((tab) => {
          const isActive = tab.id === active;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChange(tab.id)}
              className={`flex flex-1 flex-col items-center gap-0.5 pb-1.5 pt-2 transition-colors ${
                isActive ? "text-accent" : "text-muted hover:text-foreground/60"
              }`}
              aria-current={isActive ? "page" : undefined}
            >
              {tab.icon(isActive)}
              <span className="text-[10px] font-medium leading-tight">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
