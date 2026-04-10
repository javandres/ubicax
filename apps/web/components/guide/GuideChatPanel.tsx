"use client";

import { useCallback, useRef, useState } from "react";
import { postGuideSearch } from "@/lib/directory-api";

type Props = {
  cityId: string;
  cityName: string;
  compact?: boolean;
  fullScreen?: boolean;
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

const suggestions = [
  "Restaurantes cerca",
  "Eventos hoy",
  "Cafeterías",
  "Tiendas",
];

export function GuideChatPanel({ cityId, cityName, compact, fullScreen }: Props) {
  const [input, setInput] = useState("");
  const [sessionId, setSessionId] = useState<string | undefined>();
  const [messages, setMessages] = useState<
    Array<{
      role: "user" | "assistant";
      text: string;
      items?: Array<{ id: string; type: string; title: string }>;
    }>
  >([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const send = useCallback(
    async (override?: string) => {
      const text = (override ?? input).trim();
      if (!text || loading) return;
      setLoading(true);
      setError(null);
      setInput("");
      setMessages((m) => [...m, { role: "user", text }]);
      try {
        const res = await postGuideSearch(cityId, {
          message: text,
          sessionId,
          locale: "es",
        });
        setSessionId(res.sessionId);
        setMessages((m) => [
          ...m,
          { role: "assistant", text: res.reply, items: res.items },
        ]);
      } catch (e) {
        const msg =
          e instanceof Error ? e.message : "No se pudo completar la búsqueda.";
        setError(msg);
        setMessages((m) => [
          ...m,
          { role: "assistant", text: "Error al contactar el servidor." },
        ]);
      } finally {
        setLoading(false);
        requestAnimationFrame(() => {
          listRef.current?.scrollTo({
            top: listRef.current.scrollHeight,
            behavior: "smooth",
          });
        });
      }
    },
    [cityId, input, loading, sessionId],
  );

  if (compact) {
    return (
      <div className="p-3">
        <div className="flex items-center gap-2 rounded-2xl bg-[var(--card-solid)] px-1 py-1">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") void send();
            }}
            placeholder="Escribe tu búsqueda..."
            className="min-h-[40px] flex-1 bg-transparent px-3 text-[14px] text-foreground placeholder:text-muted outline-none"
            disabled={loading}
            enterKeyHint="send"
          />
          <button
            type="button"
            onClick={() => void send()}
            disabled={loading || !input.trim()}
            className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-xl bg-accent text-white disabled:opacity-30"
            aria-label="Buscar"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M22 2L11 13M22 2l-7 20-4-9M22 2L2 9l9 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex flex-col ${fullScreen ? "h-full" : ""}`}>
      {/* Messages */}
      <div
        ref={listRef}
        className={`min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-3 sheet-scroll ${
          fullScreen ? "" : "max-h-[360px]"
        }`}
        aria-live="polite"
      >
        {messages.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center gap-4 py-8">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-accent">
                <path
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div className="text-center">
              <p className="text-[15px] font-semibold text-foreground">
                Chat de {cityName}
              </p>
              <p className="mt-1 text-[13px] text-muted">
                Pregunta lo que necesites
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => void send(s)}
                  disabled={loading}
                  className="rounded-xl bg-[var(--card-solid)] px-3.5 py-2 text-[12px] font-semibold text-accent transition active:scale-95"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((m, i) => (
            <div key={`${m.role}-${i}`} className="animate-slide-up">
              {m.role === "user" ? (
                <div className="flex justify-end">
                  <div className="max-w-[80%] rounded-2xl rounded-br-md bg-accent px-3.5 py-2 text-[14px] text-white">
                    {m.text}
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                    <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent/15">
                      <span className="text-[10px] font-bold text-accent">U</span>
                    </div>
                    <p className="max-w-[80%] text-[14px] leading-relaxed text-foreground/80">
                      {m.text}
                    </p>
                  </div>
                  {m.items && m.items.length > 0 ? (
                    <div className="space-y-1.5 pl-9">
                      {m.items.map((it) => {
                        const color = TYPE_COLORS[it.type] ?? "#4da6ff";
                        return (
                          <div
                            key={it.id}
                            className="flex items-center gap-2.5 rounded-xl bg-[var(--card-solid)] px-3 py-2.5"
                            style={{ borderLeft: `3px solid ${color}` }}
                          >
                            <div
                              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                              style={{ backgroundColor: `${color}22` }}
                            >
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                                <path
                                  d={TYPE_ICONS[it.type] ?? TYPE_ICONS.area}
                                  stroke={color}
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </div>
                            <span className="text-[14px] font-medium text-foreground">
                              {it.title}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  ) : null}
                </div>
              )}
            </div>
          ))
        )}
        {loading ? (
          <div className="flex items-center gap-2 pl-9">
            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-accent" style={{ animationDelay: "0ms" }} />
            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-accent" style={{ animationDelay: "150ms" }} />
            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-accent" style={{ animationDelay: "300ms" }} />
          </div>
        ) : null}
        {error ? <p className="text-[12px] text-red-400">{error}</p> : null}
      </div>

      {/* Input */}
      <div className="shrink-0 border-t border-foreground/[0.06] p-3">
        <div className="flex items-center gap-2 rounded-2xl bg-[var(--card-solid)] px-1 py-1">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") void send();
            }}
            placeholder="Escribe tu búsqueda..."
            className="min-h-[40px] flex-1 bg-transparent px-3 text-[14px] text-foreground placeholder:text-muted outline-none"
            disabled={loading}
            enterKeyHint="send"
          />
          <button
            type="button"
            onClick={() => void send()}
            disabled={loading || !input.trim()}
            className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-xl bg-accent text-white transition hover:bg-accent-hover disabled:opacity-30"
            aria-label="Enviar"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M22 2L11 13M22 2l-7 20-4-9M22 2L2 9l9 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
