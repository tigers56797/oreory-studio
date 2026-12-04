"use client";

import Image from "next/image";
import { useLocale } from "@/components/providers/locale-provider";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { travelJournalMedia } from "@/lib/content/travel-journal";

export function TjExperience() {
  const { dictionary } = useLocale();
  const copy = dictionary.travelJournalPage.experience;
  const leftScreen = travelJournalMedia.tickets;
  const rightScreen = travelJournalMedia.showcase.itinerary;

  return (
    <Section id="tj-experience" className="!py-8 sm:!py-12">
      <Container>
        <div className="relative isolate overflow-hidden rounded-[2rem] border border-[#ead9c8] bg-[linear-gradient(120deg,#fffaf3_0%,#fff1e8_45%,#efe4f4_100%)] px-6 py-10 shadow-soft sm:rounded-[2.5rem] sm:px-10 sm:py-14 lg:px-14">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-10 top-0 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(255,220,190,0.55),transparent_70%)] blur-2xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute bottom-0 left-0 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(210,220,255,0.5),transparent_70%)] blur-2xl"
          />

          <div className="relative grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[var(--tj-primary)]">
                {copy.eyebrow}
              </p>
              <h2 className="mt-3 text-[clamp(1.5rem,3vw,2.2rem)] font-semibold leading-[1.3] tracking-[-0.03em] text-foreground">
                {copy.title}
              </h2>
              <p className="mt-4 max-w-xl text-[0.95rem] leading-7 text-foreground-muted">
                {copy.description}
              </p>
              <ul className="mt-6 space-y-2.5">
                {copy.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-foreground">
                    <span className="mt-0.5 text-[var(--tj-primary)]">✓</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] border border-white/70 bg-white/55 shadow-soft backdrop-blur-md">
                {leftScreen ? (
                  <Image
                    src={leftScreen}
                    alt=""
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 1024px) 40vw, 220px"
                  />
                ) : null}
              </div>
              <div className="relative mt-8 aspect-[4/5] overflow-hidden rounded-[1.5rem] border border-white/70 bg-[linear-gradient(160deg,#fff7ef,#efe4f4)] shadow-soft">
                {rightScreen ? (
                  <Image
                    src={rightScreen}
                    alt=""
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 1024px) 40vw, 220px"
                  />
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
