"use client";

import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";

interface PublicReview {
  id: string;
  client_name: string;
  rating: number;
  comment: string;
  vehicle_info: string | null;
  service_rendered: string | null;
  is_verified: boolean;
  likes: number;
}

export function ReviewsSection() {
  const { t } = useLocale();
  const [reviews, setReviews] = useState<PublicReview[] | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/reviews", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Reviews unavailable");
        return response.json() as Promise<{ reviews: PublicReview[] }>;
      })
      .then((data) => setReviews(data.reviews))
      .catch(() => {
        if (!controller.signal.aborted) setReviews([]);
      });
    return () => controller.abort();
  }, []);

  return (
    <section id="opiniones" className="scroll-mt-20 border-b border-line py-16 md:py-24">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-3xl font-semibold leading-tight tracking-[-0.02em] md:text-4xl">
            {t("reviews.heading")}
          </h2>
          <p className="text-sm text-subtle">
            {reviews === null
              ? t("reviews.loading")
              : reviews.length > 0
                ? t("reviews.intro")
                : t("reviews.empty")}
          </p>
        </div>

        {reviews && reviews.length > 0 && (
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {reviews.map((review) => (
              <figure
                key={review.id}
                className="flex min-w-0 flex-col justify-between rounded-2xl border border-line bg-surface/60 p-6"
              >
                <div>
                  <div className="flex items-center gap-0.5" aria-label={`${review.rating} / 5`}>
                    {Array.from({ length: review.rating }, (_, index) => (
                      <Star
                        key={index}
                        className="h-3.5 w-3.5 fill-accent text-accent"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <blockquote className="mt-4 text-sm leading-relaxed text-muted">
                    “{review.comment}”
                  </blockquote>
                </div>
                <figcaption className="mt-6 border-t border-line pt-4">
                  <p className="text-sm font-semibold">
                    {review.client_name}
                    {review.is_verified && (
                      <span className="ml-2 text-xs font-normal text-subtle">
                        {t("reviews.verified")}
                      </span>
                    )}
                  </p>
                  {(review.vehicle_info || review.service_rendered) && (
                    <p className="mt-1 text-xs text-subtle">
                      {[review.vehicle_info, review.service_rendered].filter(Boolean).join(" · ")}
                    </p>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
