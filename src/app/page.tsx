"use client";

import { useEffect, type MouseEvent } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { whatsappUrl } from "@/lib/contact";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageSwitcher } from "@/components/language-switcher";
import { TintSimulator } from "@/components/skiperui/tint-simulator";
import { ComparisonSlider } from "@/components/skiperui/comparison-slider";
import { PricingCard, type PricingPlan } from "@/components/skiperui/pricing-card";
import { ReviewsSection } from "@/components/skiperui/reviews-section";

const navItems = [
  { key: "nav.simulador", href: "#simulador" },
  { key: "nav.servicios", href: "#servicios" },
  { key: "nav.tecnologia", href: "#comparativa" },
  { key: "nav.precios", href: "#precios" },
  { key: "nav.opiniones", href: "#opiniones" },
] as const;

const serviceRows = [
  { id: "tint", slot: "service_tint", href: "#simulador" },
  { id: "ppf", slot: "service_ppf", href: null },
  { id: "coating", slot: "service_coating", href: null },
  { id: "cut", slot: "service_cut", href: "#simulador" },
  { id: "wrap", slot: "service_wrap", href: null },
] as const;

const heroStats = [
  ["hero.statUv", "hero.statUvLabel"],
  ["hero.statIr", "hero.statIrLabel"],
  ["hero.statWarranty", "hero.statWarrantyLabel"],
] as const;

const sectionHeading = "font-display text-3xl font-semibold leading-tight tracking-[-0.02em] md:text-4xl";
const sectionIntro = "mt-3 max-w-[52ch] text-base leading-relaxed text-muted";

export default function Home() {
  const { t, image, locale } = useLocale();

  useEffect(() => {
    void fetch("/api/analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ event: "page_view" }),
      keepalive: true,
    }).catch(() => {});
  }, []);

  function trackWhatsApp(event: MouseEvent<HTMLDivElement>) {
    const target = event.target as HTMLElement;
    if (target.closest('a[href*="wa.me"]')) {
      void fetch("/api/analytics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ event: "whatsapp_click" }),
        keepalive: true,
      }).catch(() => {});
    }
  }

  const plans: PricingPlan[] = ([
    { id: "ceramic", count: 6 },
    { id: "carbon", count: 5 },
    { id: "ppf", count: 5 },
  ] as const).map(({ id, count }) => ({
    id,
    name: t(`plan.${id}.name`),
    tagline: t(`plan.${id}.tagline`),
    price: t(`plan.${id}.price`),
    popular: id === "ceramic",
    features: Array.from({ length: count }, (_, index) => t(`plan.${id}.feature${index + 1}`)),
    cta: t(`plan.${id}.cta`),
    ctaHref: whatsappUrl(`${t("whatsapp.message.quote")}: ${t(`plan.${id}.name`)}`),
  }));

  return (
    <div onClick={trackWhatsApp} className="min-h-screen bg-canvas text-ink">
      <header className="sticky top-0 z-50 border-b border-line bg-canvas/85 backdrop-blur-md">
        <div className="container-page flex h-16 items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-accent text-sm font-semibold text-accent-ink">
              ET
            </span>
            <span className="font-display text-[15px] font-semibold tracking-tight">
              {t("brand.name")}
            </span>
          </Link>

          <nav className="hidden items-center gap-6 text-sm text-muted md:flex" aria-label="Principal">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition-colors duration-150 hover:text-ink"
              >
                {t(item.key)}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <LanguageSwitcher />
            <a
              href={whatsappUrl(t("whatsapp.message.quote"))}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary hidden h-9 px-4 text-sm sm:inline-flex"
            >
              {t("cta.agendar")}
            </a>
          </div>
        </div>
      </header>

      <section className="border-b border-line">
        <div className="container-page grid items-center gap-10 py-12 lg:grid-cols-[1.05fr_minmax(0,0.95fr)] lg:gap-16 lg:py-20">
          <div className="min-w-0">
            <h1 className="font-display text-[clamp(2.75rem,6vw,4.6rem)] font-semibold leading-[0.96] tracking-[-0.03em]">
              {t("hero.heading")}
            </h1>
            <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-muted">
              {t("hero.sub")}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappUrl(t("whatsapp.message.book"))}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                {t("whatsapp.cta")}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href="#simulador" className="btn btn-ghost">
                {t("cta.probar")}
              </a>
            </div>

            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-line pt-6">
              {heroStats.map(([valueKey, labelKey]) => (
                <div key={valueKey}>
                  <dd className="spec-num text-2xl font-semibold tracking-tight">
                    {t(valueKey)}
                  </dd>
                  <dt className="mt-1 text-xs leading-snug text-subtle">{t(labelKey)}</dt>
                </div>
              ))}
            </dl>
          </div>

          <figure className="relative overflow-hidden rounded-2xl border border-line bg-surface">
            <video
              data-keep-dark
              className="aspect-[4/5] w-full object-cover lg:aspect-auto lg:h-[540px]"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster={image("hero")?.url}
              aria-hidden="true"
              tabIndex={-1}
            >
              <source src="/videos/hero-wrap-install.mp4" type="video/mp4" media="(prefers-reduced-motion: no-preference)" />
            </video>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24"
              style={{ background: "linear-gradient(to top, var(--media-veil), transparent)" }}
            />
            <figcaption className="absolute bottom-3 left-4 text-[11px] text-[color:var(--on-media)]">
              {t("hero.caption")}
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="simulador" className="scroll-mt-20 border-b border-line py-16 md:py-24">
        <div className="container-page">
          <TintSimulator />
        </div>
      </section>

      <section id="comparativa" className="scroll-mt-20 border-b border-line py-16 md:py-24">
        <div className="container-page">
          <div className="max-w-xl">
            <h2 className={sectionHeading}>{t("compare.heading")}</h2>
            <p className={sectionIntro}>{t("compare.intro")}</p>
          </div>
          <div className="mt-10">
            <ComparisonSlider />
          </div>
        </div>
      </section>

      <section id="servicios" className="scroll-mt-20 border-b border-line py-16 md:py-24">
        <div className="container-page">
          <h2 className={sectionHeading}>{t("services.heading")}</h2>

          <div className="mt-10 border-t border-line">
            {serviceRows.map(({ id, slot, href }, index) => {
              const uploaded = image(slot);
              const link = href ?? whatsappUrl(`${t("whatsapp.message.quote")}: ${t(`service.${id}.name`)}`);
              const external = href === null;
              return (
                <a
                  key={id}
                  href={link}
                  {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="group grid grid-cols-[4.5rem_minmax(0,1fr)_auto] items-center gap-4 border-b border-line py-5 transition-colors duration-150 hover:bg-surface md:grid-cols-[3rem_5.5rem_minmax(0,1fr)_auto] md:gap-6"
                >
                  <span className="spec-num hidden text-sm text-subtle md:block">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    className="block h-14 w-[4.5rem] overflow-hidden rounded-md bg-raised md:h-[4.25rem] md:w-[5.5rem]"
                    style={uploaded ? {
                      backgroundImage: `url("${uploaded.url}")`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    } : undefined}
                    role={uploaded ? "img" : undefined}
                    aria-label={uploaded?.[locale === "es" ? "alt_es" : "alt_en"]}
                  />
                  <span className="min-w-0">
                    <span className="block font-display text-lg font-semibold tracking-tight md:text-xl">
                      {t(`service.${id}.name`)}
                    </span>
                    <span className="mt-1 block max-w-[56ch] text-sm leading-relaxed text-muted">
                      {t(`service.${id}.description`)}
                    </span>
                  </span>
                  <span className="hidden items-center gap-1.5 text-sm font-medium text-muted transition-colors duration-150 group-hover:text-accent sm:flex">
                    {t(`service.${id}.cta`)}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </a>
              );
            })}
          </div>
          <p className="mt-4 text-xs text-subtle">{t("services.photoNote")}</p>
        </div>
      </section>

      <section id="precios" className="scroll-mt-20 border-b border-line py-16 md:py-24">
        <div className="container-page">
          <div className="max-w-xl">
            <h2 className={sectionHeading}>{t("pricing.heading")}</h2>
            <p className={sectionIntro}>{t("pricing.intro")}</p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {plans.map((plan) => (
              <PricingCard key={plan.id} plan={plan} />
            ))}
          </div>
        </div>
      </section>

      <ReviewsSection />

      <section className="border-b border-line py-16 md:py-24">
        <div className="container-page flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className={sectionHeading}>{t("banner.title")}</h2>
            <p className={sectionIntro}>{t("banner.sub")}</p>
          </div>
          <a
            href={whatsappUrl(t("whatsapp.message.banner"))}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary shrink-0"
          >
            {t("banner.cta")}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      <footer className="py-10">
        <div className="container-page flex flex-col gap-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display font-semibold text-ink">{t("brand.name")}</p>
            <p className="mt-1 text-xs text-subtle">{t("brand.tagline")}</p>
          </div>
          <nav className="flex flex-wrap items-center gap-5 text-xs" aria-label="Pie de página">
            <a href="#simulador" className="transition-colors duration-150 hover:text-ink">
              {t("nav.simulador")}
            </a>
            <a href="#servicios" className="transition-colors duration-150 hover:text-ink">
              {t("nav.servicios")}
            </a>
            <a href="#precios" className="transition-colors duration-150 hover:text-ink">
              {t("nav.precios")}
            </a>
          </nav>
          <p className="text-xs text-subtle">{t("footer.copy")}</p>
        </div>
      </footer>
    </div>
  );
}
