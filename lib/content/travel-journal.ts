/**
 * Travel Journal product content.
 * Leave a value as `null` until the official asset / URL is confirmed.
 */
export const travelJournalLinks = {
  /** Official Travel Journal app URL — pending */
  app: null as string | null,
  /** Privacy policy page — pending */
  privacy: null as string | null,
  features: "#tj-features",
  support: "/contact",
} as const;

export const travelJournalValueKeys = ["organize", "collaborate", "memories"] as const;

export const travelJournalFeatureKeys = [
  "trips",
  "itinerary",
  "flights",
  "expense",
  "collab",
  "journal",
] as const;

export const travelJournalShowcaseKeys = [
  "home",
  "itinerary",
  "transport",
  "expense",
  "journal",
  "map",
] as const;

export type TravelJournalShowcaseKey = (typeof travelJournalShowcaseKeys)[number];

export const travelJournalMedia = {
  logo: "/images/travel-journal/logo.png",
  /** Hero / product card — 旅程首頁 */
  heroScreen: "/images/travel-journal/home.png",
  /** Extra screen for magazine / experience layouts */
  tickets: "/images/travel-journal/tickets.png",
  showcase: {
    home: "/images/travel-journal/home.png",
    itinerary: "/images/travel-journal/itinerary.png",
    /** 旅程總覽（航班資訊） */
    transport: "/images/travel-journal/trip-overview.png",
    expense: "/images/travel-journal/expense.png",
    /** 目前以「我的票券」畫面呈現；旅行日誌正式截圖待補後再替換 */
    journal: "/images/travel-journal/tickets.png",
    /** 世界地圖截圖待補 */
    map: null,
  } as Record<TravelJournalShowcaseKey, string | null>,
} as const;

export type TravelJournalRelease = {
  version?: string;
  date: string;
  title: string;
  added?: string[];
  improved?: string[];
  fixed?: string[];
  summary?: string;
};

/** Official release notes only — keep empty until confirmed */
export const travelJournalReleases: TravelJournalRelease[] = [];

export type TravelJournalTestimonial = {
  name: string;
  quote: string;
  rating?: number;
  date?: string;
  avatar?: string;
};

/** Verified reviews only — section hides while empty */
export const travelJournalTestimonials: TravelJournalTestimonial[] = [];

export const travelJournalReviewSummary: { rating: number; total: number } | null = null;

export const travelJournalFaqKeys = [
  "free",
  "collab",
  "devices",
  "photos",
  "share",
  "storage",
] as const;
