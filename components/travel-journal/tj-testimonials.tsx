"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale } from "@/components/providers/locale-provider";
import { siteContact } from "@/lib/contact";
import {
  travelJournalLinks,
  travelJournalReviewSummary,
  travelJournalTestimonials,
} from "@/lib/content/travel-journal";

export function TjTestimonials() {
  const { dictionary } = useLocale();
  const copy = dictionary.travelJournalPage.testimonials;

  if (!travelJournalTestimonials.length) return null;

  return (
    <div id="tj-testimonials" className="min-w-0">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
            {copy.title}
          </h2>
          {travelJournalReviewSummary ? (
            <p className="mt-1 text-sm text-foreground-muted">
              {travelJournalReviewSummary.rating.toFixed(1)} / 5.0
              <span className="mx-1.5 text-foreground/25">·</span>
              {travelJournalReviewSummary.total} {copy.totalLabel}
            </p>
          ) : null}
        </div>
      </div>

      <ul className="mt-6 grid grid-cols-1 gap-4">
        {travelJournalTestimonials.map((item) => (
          <li key={`${item.name}-${item.quote}`}>
            <article className="flex h-full flex-col rounded-[1.5rem] border border-border bg-surface p-5 shadow-soft">
              <div className="flex items-center gap-3">
                <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-[var(--tj-primary-soft)] text-sm font-semibold text-[var(--tj-primary)]">
                  {item.avatar ? (
                    <Image src={item.avatar} alt="" fill className="object-cover" sizes="40px" />
                  ) : (
                    item.name.slice(0, 1)
                  )}
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">{item.name}</p>
                  {item.rating ? (
                    <p className="text-[12px] text-[var(--tj-primary)]">
                      {"★".repeat(item.rating)}
                    </p>
                  ) : null}
                </div>
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground-muted">
                {item.quote}
              </p>
            </article>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
        <a
          href={`${siteContact.mailto}?subject=${encodeURIComponent(copy.shareSubject)}`}
          className="font-medium text-[var(--tj-primary)] transition-opacity hover:opacity-70"
        >
          {copy.shareCta}
        </a>
        <Link
          href={travelJournalLinks.support}
          className="font-medium text-foreground-muted transition-opacity hover:opacity-70"
        >
          {copy.feedbackCta}
        </Link>
      </div>
    </div>
  );
}
