"use client";

import { useCallback, useRef, useState, type KeyboardEvent, type PointerEvent as ReactPointerEvent } from "react";
import { cn } from "@/lib/utils";
import { useLocale } from "@/context/LocaleContext";

interface ComparisonSliderProps {
  className?: string;
  beforeLabel?: string;
  afterLabel?: string;
}

export function ComparisonSlider({ className, beforeLabel, afterLabel }: ComparisonSliderProps) {
  const { t, image } = useLocale();
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const move = useCallback((clientX: number) => {
    const node = containerRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const percent = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(0, Math.min(100, percent)));
  }, []);

  function onPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    draggingRef.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    move(event.clientX);
  }

  function onPointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (draggingRef.current) move(event.clientX);
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    setPosition((current) =>
      Math.max(0, Math.min(100, current + (event.key === "ArrowRight" ? 2 : -2)))
    );
  }

  const before = image("compare_before");
  const after = image("compare_after");

  return (
    <div
      ref={containerRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={() => { draggingRef.current = false; }}
      onPointerCancel={() => { draggingRef.current = false; }}
      className={cn(
        "relative aspect-[16/10] w-full touch-none select-none overflow-hidden rounded-2xl border border-line bg-raised",
        className
      )}
    >
      <div
        className="absolute inset-0"
        style={before ? {
          backgroundImage: `linear-gradient(var(--media-veil), var(--media-veil)), url("${before.url}")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        } : undefined}
      >
        <div className="absolute bottom-5 left-5 max-w-[18rem]">
          <p className="text-xs text-[color:var(--on-media)]">
            {beforeLabel ?? t("compare.beforeLabel")}
          </p>
          <p className="mt-1 font-display text-lg font-semibold text-white">
            {t("compare.beforeTitle")}
          </p>
        </div>
      </div>

      <div
        className="absolute inset-0"
        style={{
          clipPath: `inset(0 0 0 ${position}%)`,
          backgroundImage: after ? `linear-gradient(var(--media-veil), var(--media-veil)), url("${after.url}")` : undefined,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute bottom-5 right-5 max-w-[18rem] text-right">
          <p className="text-xs text-[color:var(--on-media)]">
            {afterLabel ?? t("compare.afterLabel")}
          </p>
          <p className="mt-1 font-display text-lg font-semibold text-white">
            {t("compare.afterTitle")}
          </p>
        </div>
      </div>

      <div
        className="absolute inset-y-0 w-px bg-white/70"
        style={{ left: `${position}%` }}
        aria-hidden="true"
      />

      <div
        role="slider"
        tabIndex={0}
        aria-label={t("compare.heading")}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        onKeyDown={onKeyDown}
        className="absolute top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border border-white/50 bg-black/55 backdrop-blur-sm"
        style={{ left: `${position}%` }}
      >
        <span className="flex items-center gap-1" aria-hidden="true">
          <span className="h-3 w-px bg-white/80" />
          <span className="h-3 w-px bg-white/80" />
        </span>
      </div>
    </div>
  );
}
