"use client";

import Link from "next/link";
import { useLocale } from "@/components/providers/locale-provider";
import { Container } from "@/components/ui/container";

export function MossUnpublished() {
  const { dictionary } = useLocale();
  const copy = dictionary.mossPage.unpublished;

  return (
    <section className="pt-32 pb-24 sm:pt-36 sm:pb-28">
      <Container>
        <div className="mx-auto max-w-xl rounded-[2rem] border border-border bg-surface px-6 py-14 text-center shadow-soft sm:px-10">
          <p className="text-[11px] font-semibold tracking-[0.2em] text-foreground-subtle">MOSS</p>
          <h1 className="mt-3 text-[clamp(1.6rem,3vw,2.2rem)] font-semibold tracking-tight text-foreground">
            {copy.title}
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-foreground-muted">
            {copy.description}
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-white shadow-soft transition-opacity hover:opacity-85"
          >
            {copy.backHome}
          </Link>
        </div>
      </Container>
    </section>
  );
}
