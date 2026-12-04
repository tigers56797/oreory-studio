"use client";

import { useState } from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import {
  travelJournalReleases,
  type TravelJournalRelease,
} from "@/lib/content/travel-journal";

const COLLAPSED_COUNT = 3;

function ReleaseDetails({ release }: { release: TravelJournalRelease }) {
  const { dictionary } = useLocale();
  const labels = dictionary.travelJournalPage.updates.labels;
  const groups = (["added", "improved", "fixed"] as const).filter(
    (key) => release[key]?.length,
  );

  if (!groups.length) {
    return release.summary ? (
      <p className="mt-2 text-sm leading-relaxed text-foreground-muted">{release.summary}</p>
    ) : null;
  }

  return (
    <dl className="mt-3 space-y-2.5">
      {groups.map((key) => (
        <div key={key} className="flex gap-3">
          <dt className="mt-0.5 shrink-0 rounded-full bg-white/80 px-2 py-0.5 text-[11px] font-medium text-[var(--tj-primary)]">
            {labels[key]}
          </dt>
          <dd className="min-w-0 space-y-1 text-sm leading-relaxed text-foreground-muted">
            {release[key]?.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function TjUpdates() {
  const { dictionary } = useLocale();
  const copy = dictionary.travelJournalPage.updates;
  const [expanded, setExpanded] = useState(false);
  const [latest, ...rest] = travelJournalReleases;
  const visibleRest = expanded ? rest : rest.slice(0, COLLAPSED_COUNT - 1);
  const canExpand = travelJournalReleases.length > COLLAPSED_COUNT;

  return (
    <Section id="tj-updates">
      <Container>
        <div className="rounded-[1.75rem] border border-border bg-surface p-6 shadow-soft sm:rounded-[2rem] sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
              {copy.title}
            </h2>
            {canExpand ? (
              <button
                type="button"
                onClick={() => setExpanded((value) => !value)}
                aria-expanded={expanded}
                className="text-sm text-foreground-muted transition-colors hover:text-foreground"
              >
                {expanded ? copy.collapse : copy.viewAll}
              </button>
            ) : null}
          </div>

          {!travelJournalReleases.length ? (
            <p className="mt-5 text-sm text-foreground-muted">{copy.empty}</p>
          ) : (
            <div className="mt-5 space-y-4">
              {latest ? (
                <article className="rounded-[1.25rem] border border-[var(--tj-primary-muted)] bg-[var(--tj-primary-soft)]/50 p-4 sm:p-5">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[var(--tj-primary)]">
                    {copy.latest}
                  </p>
                  <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-[0.95rem] font-semibold text-foreground">
                      {latest.version ? (
                        <span className="mr-2 text-foreground-subtle">v{latest.version}</span>
                      ) : null}
                      {latest.title}
                    </h3>
                    <time dateTime={latest.date} className="text-[12px] text-foreground-subtle">
                      {latest.date.replaceAll("-", ".")}
                    </time>
                  </div>
                  <ReleaseDetails release={latest} />
                </article>
              ) : null}

              {visibleRest.map((release) => (
                <article key={`${release.date}-${release.title}`} className="border-t border-border pt-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-[0.95rem] font-semibold text-foreground">
                      {release.version ? (
                        <span className="mr-2 text-foreground-subtle">v{release.version}</span>
                      ) : null}
                      {release.title}
                    </h3>
                    <time dateTime={release.date} className="text-[12px] text-foreground-subtle">
                      {release.date.replaceAll("-", ".")}
                    </time>
                  </div>
                  <ReleaseDetails release={release} />
                </article>
              ))}
            </div>
          )}
        </div>
      </Container>
    </Section>
  );
}
