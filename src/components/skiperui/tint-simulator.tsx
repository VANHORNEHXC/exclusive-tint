"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { useLocale } from "@/context/LocaleContext";

interface TintOption {
  percentage: number;
  name: string;
  category: string;
  uvRejection: string;
  irHeatRejection: string;
  glareReduction: string;
  alpha: number;
  description: string;
}

const TINT_OPTIONS: TintOption[] = [
  {
    percentage: 5,
    name: "5% Limo Black",
    category: "Máxima Privacidad",
    uvRejection: "99.9%",
    irHeatRejection: "96%",
    glareReduction: "94%",
    alpha: 0.9,
    description: "Bloqueo visual casi total del exterior hacia adentro. Máxima discreción.",
  },
  {
    percentage: 20,
    name: "20% Dark Smoke",
    category: "Factory Match",
    uvRejection: "99.5%",
    irHeatRejection: "92%",
    glareReduction: "82%",
    alpha: 0.74,
    description: "El equilibrio entre estética, visibilidad y privacidad.",
  },
  {
    percentage: 35,
    name: "35% Medium Sport",
    category: "Equilibrio Diario",
    uvRejection: "99.0%",
    irHeatRejection: "88%",
    glareReduction: "65%",
    alpha: 0.56,
    description: "Buena visibilidad nocturna con una apariencia elegante.",
  },
  {
    percentage: 50,
    name: "50% Light Neutral",
    category: "Sutil & Confort",
    uvRejection: "99.0%",
    irHeatRejection: "84%",
    glareReduction: "48%",
    alpha: 0.4,
    description: "Protección térmica con un oscurecimiento apenas perceptible.",
  },
  {
    percentage: 70,
    name: "70% Clear Nano-Ceramic",
    category: "Protección Invisible",
    uvRejection: "99.9%",
    irHeatRejection: "95%",
    glareReduction: "25%",
    alpha: 0.22,
    description: "Rechaza el calor sin alterar la visibilidad ni la estética original.",
  },
];

export function TintSimulator() {
  const { t, image, locale } = useLocale();
  const [selected, setSelected] = useState<TintOption>(TINT_OPTIONS[1]);
  const backdrop = image("simulator");

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_minmax(0,0.9fr)] lg:gap-10">
      <div data-keep-dark className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div
          className="relative aspect-[16/10] w-full bg-raised"
          style={backdrop ? {
            backgroundImage: `url("${backdrop.url}")`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          } : undefined}
          role={backdrop ? "img" : undefined}
          aria-label={backdrop?.[locale === "es" ? "alt_es" : "alt_en"]}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 transition-opacity duration-300 ease-out"
            style={{ backgroundColor: `rgb(var(--tint-veil-rgb) / ${selected.alpha})` }}
          />
          <div className="absolute left-4 top-4 rounded-md bg-surface/90 px-2.5 py-1 text-xs font-medium text-ink spec-num">
            VLT {selected.percentage}%
          </div>
          <div className="absolute inset-x-4 bottom-4">
            <p className="text-sm font-medium text-[color:var(--on-media)]">
              {t("sim.preview")} · {t(`sim.option${selected.percentage}.category`)}
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-3 divide-x divide-line border-t border-line">
          {[
            ["sim.uv", selected.uvRejection],
            ["sim.heat", selected.irHeatRejection],
            ["sim.glare", selected.glareReduction],
          ].map(([labelKey, value]) => (
            <div key={labelKey} className="px-4 py-4">
              <dt className="text-xs text-subtle">{t(labelKey)}</dt>
              <dd className="spec-num mt-1 text-xl font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="flex min-w-0 flex-col justify-between gap-6">
        <div>
          <h3 className="font-display text-2xl font-semibold tracking-tight">
            {t("sim.heading")}
          </h3>
          <p className="mt-2 max-w-[46ch] text-sm leading-relaxed text-muted">
            {t("sim.intro")}
          </p>

          <div
            className="mt-6 grid grid-cols-5 gap-2"
            role="group"
            aria-label={t("sim.selected")}
          >
            {TINT_OPTIONS.map((item) => {
              const active = selected.percentage === item.percentage;
              return (
                <button
                  key={item.percentage}
                  type="button"
                  onClick={() => setSelected(item)}
                  aria-pressed={active}
                  className={cn(
                    "rounded-lg border py-3 text-center transition-colors duration-150 ease-out",
                    active
                      ? "border-accent bg-accent-soft text-ink"
                      : "border-line text-muted hover:border-line-strong hover:text-ink"
                  )}
                >
                  <span className="spec-num block text-lg font-semibold leading-none">
                    {item.percentage}
                  </span>
                  <span className="mt-1 block text-[10px] leading-none">%</span>
                </button>
              );
            })}
          </div>

          <p className="mt-5 text-sm font-medium">{t(`sim.option${selected.percentage}.name`)}</p>
          <p className="mt-1 text-sm leading-relaxed text-muted">
            {t(`sim.option${selected.percentage}.description`)}
          </p>
        </div>

        <p className="border-t border-line pt-4 text-xs leading-relaxed text-subtle">
          {t("sim.recommendation")} {t("sim.legal")}
        </p>
      </div>
    </div>
  );
}
