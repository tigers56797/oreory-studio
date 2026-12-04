"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { ChevronIcon } from "@/components/travel-journal/tj-icons";
import { TjPhoneFrame } from "@/components/travel-journal/tj-phone-frame";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { travelJournalMedia, travelJournalShowcaseKeys } from "@/lib/content/travel-journal";

export function TjShowcase() {
  const { dictionary } = useLocale();
  const copy = dictionary.travelJournalPage.showcase;
  const trackRef = useRef<HTMLUListElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateEdges = () => {
    const track = trackRef.current;
    if (!track) return;
    setCanPrev(track.scrollLeft > 8);
    setCanNext(track.scrollLeft < track.scrollWidth - track.clientWidth - 8);
  };

  useEffect(() => {
    updateEdges();
    const track = trackRef.current;
    if (!track) return;
    const onResize = () => updateEdges();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const scrollByCard = (direction: 1 | -1) => {
    const track = trackRef.current;
    const card = track?.querySelector("li");
    if (!track || !card) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    track.scrollBy({
      left: direction * (card.getBoundingClientRect().width + gap),
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  const controlClass =
    "inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-foreground shadow-soft transition-colors hover:border-border-strong disabled:cursor-not-allowed disabled:opacity-35";

  return (
    <Section id="tj-showcase">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.34fr)_minmax(0,0.66fr)] lg:items-center lg:gap-10">
          <div>
            <h2 className="whitespace-pre-line text-[clamp(1.45rem,2.8vw,2.1rem)] font-semibold leading-[1.3] tracking-[-0.025em] text-foreground">
              {copy.title}
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-foreground-muted">
              {copy.description}
            </p>
            <div className="mt-6 hidden gap-2 sm:flex">
              <button
                type="button"
                className={controlClass}
                onClick={() => scrollByCard(-1)}
                disabled={!canPrev}
                aria-label={copy.prev}
              >
                <ChevronIcon direction="left" className="h-4 w-4" />
              </button>
              <button
                type="button"
                className={controlClass}
                onClick={() => scrollByCard(1)}
                disabled={!canNext}
                aria-label={copy.next}
              >
                <ChevronIcon direction="right" className="h-4 w-4" />
              </button>
            </div>
          </div>

          <ul
            ref={trackRef}
            onScroll={updateEdges}
            className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-3 [-ms-overflow-style:none] [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:scroll-px-0 lg:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {travelJournalShowcaseKeys.map((key) => {
              const item = copy.items[key];
              return (
                <li
                  key={key}
                  className="w-[min(68vw,230px)] shrink-0 snap-start sm:w-[220px]"
                >
                  <article className="flex h-full flex-col items-center rounded-[1.5rem] border border-border bg-surface px-4 pt-4 pb-5 text-center shadow-soft">
                    <span className="rounded-full bg-[var(--tj-primary-soft)] px-3 py-1 text-[11px] font-medium text-[var(--tj-primary)]">
                      {item.title}
                    </span>
                    <TjPhoneFrame
                      src={travelJournalMedia.showcase[key]}
                      alt={item.title}
                      pendingLabel={copy.pending}
                      sizes="220px"
                      className="mt-4 w-full max-w-[168px]"
                    />
                    <p className="mt-4 text-[13px] leading-relaxed text-foreground-muted">
                      {item.description}
                    </p>
                  </article>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
