"use client";

import { TjFaq } from "@/components/travel-journal/tj-faq";
import { TjTestimonials } from "@/components/travel-journal/tj-testimonials";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { travelJournalTestimonials } from "@/lib/content/travel-journal";

export function TjVoices() {
  const hasTestimonials = travelJournalTestimonials.length > 0;

  return (
    <Section id="tj-voices" className="!py-8 sm:!py-10">
      <Container>
        <div
          className={
            hasTestimonials
              ? "grid gap-10 lg:grid-cols-[minmax(0,0.55fr)_minmax(0,0.45fr)] lg:gap-12"
              : undefined
          }
        >
          {hasTestimonials ? <TjTestimonials /> : null}
          <TjFaq />
        </div>
      </Container>
    </Section>
  );
}
