"use client";

import type { ComponentType, SVGProps } from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { CollabIcon, MemoryIcon, OrganizeIcon } from "@/components/travel-journal/tj-icons";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { travelJournalValueKeys } from "@/lib/content/travel-journal";

const icons: Record<
  (typeof travelJournalValueKeys)[number],
  ComponentType<SVGProps<SVGSVGElement>>
> = {
  organize: OrganizeIcon,
  collaborate: CollabIcon,
  memories: MemoryIcon,
};

export function TjValue() {
  const { dictionary } = useLocale();
  const copy = dictionary.travelJournalPage.value;

  return (
    <Section id="tj-value">
      <Container>
        <h2 className="mx-auto max-w-2xl text-center text-[clamp(1.45rem,2.8vw,2rem)] font-semibold tracking-[-0.025em] text-foreground">
          {copy.title}
        </h2>
        <ul className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 md:grid-cols-3">
          {travelJournalValueKeys.map((key) => {
            const item = copy.items[key];
            const Icon = icons[key];
            return (
              <li key={key}>
                <article className="card-lift flex h-full flex-col rounded-[1.5rem] border border-border bg-surface p-6 shadow-soft">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--tj-primary-soft)] text-[var(--tj-primary)]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-base font-semibold tracking-tight text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                    {item.description}
                  </p>
                </article>
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
