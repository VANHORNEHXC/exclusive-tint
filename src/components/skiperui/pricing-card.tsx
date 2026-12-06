import { cn } from "@/lib/utils";
import { useLocale } from "@/context/LocaleContext";
import { Check } from "lucide-react";

export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  price: string;
  popular?: boolean;
  features: string[];
  cta: string;
  ctaHref: string;
}

export function PricingCard({ plan, className }: { plan: PricingPlan; className?: string }) {
  const { t } = useLocale();

  return (
    <div
      className={cn(
        "relative flex min-w-0 flex-col rounded-2xl border p-6",
        plan.popular
          ? "border-accent bg-surface"
          : "border-line bg-surface/60",
        className
      )}
    >
      {plan.popular && (
        <p className="absolute right-6 top-6 text-xs font-medium text-accent">
          {t("pricing.recommended")}
        </p>
      )}

      <h3 className="font-display text-lg font-semibold tracking-tight">{plan.name}</h3>
      <p className="mt-1 min-h-[2.5rem] max-w-[34ch] text-sm leading-snug text-muted">
        {plan.tagline}
      </p>

      <p className="mt-6 flex flex-wrap items-baseline gap-x-1.5 border-t border-line pt-6">
        <span className="spec-num font-display text-4xl font-semibold tracking-[-0.02em]">
          {plan.price}
        </span>
        <span className="text-xs text-subtle">{t("pricing.installation")}</span>
      </p>

      <ul className="mt-6 flex-1 space-y-2.5">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5 text-sm leading-snug text-muted">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <a
        href={plan.ctaHref}
        target="_blank"
        rel="noreferrer"
        className={cn("btn mt-8 w-full", plan.popular ? "btn-primary" : "btn-ghost")}
      >
        {plan.cta}
      </a>
    </div>
  );
}
