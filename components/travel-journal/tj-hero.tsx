"use client";

import Image from "next/image";
import { useLocale } from "@/components/providers/locale-provider";
import { TjPhoneFrame } from "@/components/travel-journal/tj-phone-frame";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { travelJournalLinks, travelJournalMedia } from "@/lib/content/travel-journal";

export function TjHero() {
  const { dictionary } = useLocale();
  const copy = dictionary.travelJournalPage.hero;

  return (
    <section className="relative overflow-hidden pt-28 pb-14 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24">
      <Container className="relative">
        <div className="grid min-w-0 items-center gap-12 lg:grid-cols-2 lg:gap-10">
          <div className="animate-fade-up min-w-0 max-w-xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-[var(--tj-primary-muted)] bg-white/70 px-3 py-1 text-[12px] font-medium text-[var(--tj-primary)]">
              {travelJournalMedia.logo ? (
                <Image
                  src={travelJournalMedia.logo}
                  alt=""
                  width={20}
                  height={20}
                  className="h-5 w-5 rounded-[0.35rem] object-cover"
                />
              ) : (
                <span aria-hidden>✈</span>
              )}
              {copy.name}
            </p>
            <h1 className="mt-5 whitespace-pre-line text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-[1.2] tracking-[-0.03em] text-foreground">
              {copy.headline}
            </h1>
            <p className="mt-5 max-w-md text-[0.95rem] leading-7 text-foreground-muted sm:text-base sm:leading-8">
              {copy.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {travelJournalLinks.app ? (
                <Button
                  href={travelJournalLinks.app}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="!bg-[var(--tj-primary)] !text-white hover:!bg-[var(--tj-primary-hover)]"
                >
                  {copy.primaryCta}
                </Button>
              ) : (
                <Button disabled className="!bg-[var(--tj-primary)] !text-white opacity-70">
                  {copy.primaryCta}
                </Button>
              )}
              <Button href={travelJournalLinks.features} variant="secondary">
                {copy.secondaryCta}
              </Button>
            </div>

            {!travelJournalLinks.app ? (
              <p className="mt-3 text-[12px] text-foreground-subtle">{copy.primaryPending}</p>
            ) : null}

            <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2">
              {copy.highlights.map((item) => (
                <li key={item} className="text-sm text-foreground-muted">
                  <span className="mr-1.5 text-[var(--tj-primary)]">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="animate-fade-up relative min-w-0 px-2 pb-6 [animation-delay:80ms] sm:px-6 lg:px-0">
            <div
              aria-hidden
              className="absolute inset-[8%] rounded-[2rem] bg-[linear-gradient(140deg,var(--tj-peach),var(--tj-lavender),var(--tj-sky))] opacity-80 blur-2xl"
            />
            <div className="relative mx-auto w-[min(58%,220px)] sm:w-[min(52%,240px)]">
              <TjPhoneFrame
                src={travelJournalMedia.heroScreen}
                alt="Travel Journal App"
                pendingLabel={copy.screenPending}
                sizes="240px"
                priority
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
