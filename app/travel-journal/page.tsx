import type { Metadata } from "next";
import { Footer } from "@/components/home/footer";
import { Navbar } from "@/components/navbar/navbar";
import { TjExperience } from "@/components/travel-journal/tj-experience";
import { TjFeatures } from "@/components/travel-journal/tj-features";
import { TjHero } from "@/components/travel-journal/tj-hero";
import { TjShowcase } from "@/components/travel-journal/tj-showcase";
import { TjSupport } from "@/components/travel-journal/tj-support";
import { TjUpdates } from "@/components/travel-journal/tj-updates";
import { TjValue } from "@/components/travel-journal/tj-value";
import { TjVoices } from "@/components/travel-journal/tj-voices";
import { dictionaries, defaultLocale } from "@/lib/i18n";

const copy = dictionaries[defaultLocale].travelJournalPage;

export const metadata: Metadata = {
  title: copy.meta.title,
  description: copy.meta.description,
};

export default function TravelJournalPage() {
  return (
    <div className="travel-journal-page min-h-full overflow-x-clip bg-background">
      <Navbar />
      <main>
        <TjHero />
        <TjValue />
        <TjFeatures />
        <TjShowcase />
        <TjExperience />
        <TjUpdates />
        <TjVoices />
        <TjSupport />
      </main>
      <Footer />
    </div>
  );
}
