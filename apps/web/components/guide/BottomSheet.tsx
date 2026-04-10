"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

type SnapPoint = "collapsed" | "half" | "full";

const SNAP_RATIOS: Record<SnapPoint, number> = {
  collapsed: 0.15,
  half: 0.52,
  full: 0.88,
};

type Props = {
  children: (renderProps: {
    snap: SnapPoint;
    setSnap: (s: SnapPoint) => void;
    scrollable: boolean;
  }) => ReactNode;
  initialSnap?: SnapPoint;
};

export function BottomSheet({ children, initialSnap = "half" }: Props) {
  const sheetRef = useRef<HTMLDivElement>(null);
  const [snap, setSnap] = useState<SnapPoint>(initialSnap);
  const [dragging, setDragging] = useState(false);
  const [translateY, setTranslateY] = useState(0);
  const dragStart = useRef<{ y: number } | null>(null);
  const [viewportH, setViewportH] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const update = () => {
      setViewportH(window.innerHeight);
      setIsDesktop(window.innerWidth >= 1024);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const sheetHeight = useCallback(
    (s: SnapPoint) => Math.round(viewportH * SNAP_RATIOS[s]),
    [viewportH],
  );

  const closestSnap = useCallback(
    (currentH: number): SnapPoint => {
      const points: SnapPoint[] = ["collapsed", "half", "full"];
      let best: SnapPoint = "half";
      let bestDist = Infinity;
      for (const p of points) {
        const dist = Math.abs(currentH - sheetHeight(p));
        if (dist < bestDist) {
          bestDist = dist;
          best = p;
        }
      }
      return best;
    },
    [sheetHeight],
  );

  const onPointerDown = useCallback(
    (e: React.PointerEvent) => {
      if (isDesktop) return;
      const el = sheetRef.current;
      if (!el) return;
      el.setPointerCapture(e.pointerId);
      dragStart.current = { y: e.clientY };
      setDragging(true);
    },
    [isDesktop],
  );

  const onPointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!dragStart.current || !dragging) return;
      setTranslateY(e.clientY - dragStart.current.y);
    },
    [dragging],
  );

  const onPointerUp = useCallback(
    (e: React.PointerEvent) => {
      if (!dragStart.current || !dragging) return;
      const dy = e.clientY - dragStart.current.y;
      const currentH = sheetHeight(snap) - dy;
      const next = closestSnap(currentH);

      if (Math.abs(dy) > 50) {
        const order: SnapPoint[] =
          dy > 0
            ? ["full", "half", "collapsed"]
            : ["collapsed", "half", "full"];
        const idx = order.indexOf(snap);
        setSnap(order[Math.min(idx + 1, order.length - 1)]);
      } else {
        setSnap(next);
      }

      setTranslateY(0);
      setDragging(false);
      dragStart.current = null;
    },
    [snap, dragging, closestSnap, sheetHeight],
  );

  if (viewportH === 0) return null;

  const scrollable = snap !== "collapsed";

  if (isDesktop) {
    return (
      <div className="pointer-events-none fixed bottom-4 right-4 top-[60px] z-40 w-[360px]">
        <div className="pointer-events-auto glass flex h-full flex-col overflow-hidden rounded-2xl shadow-xl">
          <div className="min-h-0 flex-1 sheet-scroll">
            {children({ snap: "full", setSnap, scrollable: true })}
          </div>
        </div>
      </div>
    );
  }

  const height = sheetHeight(snap);

  return (
    <div className="fixed inset-x-0 bottom-0 z-40">
      <div
        ref={sheetRef}
        className="pointer-events-auto glass overflow-hidden rounded-t-[20px] shadow-xl"
        style={{
          height,
          transform: dragging ? `translateY(${translateY}px)` : undefined,
          transition: dragging
            ? "none"
            : "height 0.32s cubic-bezier(0.32, 0.72, 0, 1)",
          willChange: dragging ? "transform" : "height",
        }}
      >
        {/* Drag handle */}
        <div
          className="flex cursor-grab touch-none justify-center py-2 active:cursor-grabbing"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
        >
          <div className="h-[5px] w-10 rounded-full bg-foreground/20" />
        </div>

        <div
          className={`flex h-[calc(100%-24px)] flex-col ${
            scrollable ? "overflow-y-auto sheet-scroll" : "overflow-hidden"
          }`}
        >
          {children({ snap, setSnap, scrollable })}
        </div>
      </div>
    </div>
  );
}
