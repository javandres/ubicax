"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

const modes = [
  {
    id: "map" as const,
    label: "Mapa",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7Z"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle cx="12" cy="9" r="2" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
  },
  {
    id: "info" as const,
    label: "Guía",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
        <path
          d="M4 6h16M4 12h16M4 18h10"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

type Props = { defaultView?: "map" | "info" };

export function ViewModeToggle({ defaultView = "info" }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const raw = searchParams.get("view");
  const current: "map" | "info" =
    raw === "map" || raw === "info" ? raw : defaultView;

  function setMode(mode: "map" | "info") {
    const next = new URLSearchParams(searchParams.toString());
    next.set("view", mode);
    router.replace(`${pathname}?${next.toString()}`, { scroll: false });
  }

  return (
    <div
      className="glass-heavy inline-flex rounded-full p-1 shadow-md"
      role="group"
      aria-label="Modo de vista"
    >
      {modes.map((m) => {
        const active = m.id === current;
        return (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id)}
            className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-4 text-[13px] font-semibold transition-all ${
              active
                ? "bg-white text-foreground shadow-sm"
                : "text-muted hover:text-foreground"
            }`}
          >
            {m.icon}
            {m.label}
          </button>
        );
      })}
    </div>
  );
}
