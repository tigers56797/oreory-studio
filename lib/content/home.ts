/**
 * Homepage V3 / V4 content.
 * Leave values `null` / arrays empty until the real asset, URL or data is confirmed.
 */
import type { Locale } from "@/lib/i18n";
import { kodoMedia } from "@/lib/content/kodo";
import { mossMedia } from "@/lib/content/moss";
import { isProductVisible, visibleProductIds, type ProductId } from "@/lib/content/products";
import { travelJournalMedia } from "@/lib/content/travel-journal";
import { tsumuMedia } from "@/lib/content/tsumu";

export type HomeProductId = ProductId;

export const brandLogos = {
  horizontal: "/images/brand/oreory-logo-horizontal.png",
  symbol: "/images/brand/oreory-logo-symbol.png",
  horizontalRainbow: "/images/brand/oreory-logo-horizontal-rainbow.png",
  symbolRainbow: "/images/brand/oreory-logo-symbol-rainbow.png",
} as const;

export const homeProductRoutes: Record<HomeProductId, string> = {
  moss: "/moss",
  kodo: "/kodo",
  tsumu: "/tsumu",
  travelJournal: "/travel-journal",
};

const homeProductsCatalog: {
  id: HomeProductId;
  href: string;
  logo: string | null;
  image: string | null;
  imageFit: "phone" | "illustration";
}[] = [
  {
    id: "tsumu",
    href: homeProductRoutes.tsumu,
    logo: tsumuMedia.logo,
    image: tsumuMedia.mascotExplorer,
    imageFit: "illustration",
  },
  {
    id: "kodo",
    href: homeProductRoutes.kodo,
    logo: null,
    image: kodoMedia.experience.knowledge,
    imageFit: "phone",
  },
  {
    id: "travelJournal",
    href: homeProductRoutes.travelJournal,
    logo: travelJournalMedia.logo,
    image: travelJournalMedia.heroScreen,
    imageFit: "phone",
  },
  {
    id: "moss",
    href: homeProductRoutes.moss,
    logo: mossMedia.heroLogo,
    image: mossMedia.heroPhone,
    imageFit: "phone",
  },
];

/** Public homepage product cards — filtered by productVisibility */
export const homeProducts = homeProductsCatalog.filter((product) => isProductVisible(product.id));

/** Homepage hero carousel order (visible products only) */
export const homeHeroSlides: HomeProductId[] = visibleProductIds([
  "tsumu",
  "kodo",
  "travelJournal",
  "moss",
]);

export const homeLinks = {
  products: "#products",
  studio: "#studio",
  articles: "/articles",
  contact: "/contact",
  films: "/films",
  allArticles: "/articles" as string | null,
  donate: null as string | null,
  terms: null as string | null,
  privacy: null as string | null,
} as const;

export type HomeStatId = "products" | "expertise" | "services" | "users" | "updates";

export const homeStats: { id: HomeStatId; value: number | null }[] = [
  { id: "products", value: homeProducts.length },
  { id: "expertise", value: 4 },
  { id: "services", value: 5 },
  { id: "users", value: null },
  { id: "updates", value: null },
];

export type HomeTestimonial = {
  product: HomeProductId;
  quote: Record<Locale, string>;
  name: string;
  role?: Record<Locale, string>;
  avatar?: string;
};

/**
 * Content from the homepage V3 design reference — replace with verified user reviews.
 * Public surface filters by productVisibility.
 */
export const homeTestimonialsAll: HomeTestimonial[] = [
  {
    product: "moss",
    quote: {
      "zh-TW": "MOSS 讓我可以更有系統地收藏喜歡的內容，回顧時總是充滿感動！",
      en: "MOSS lets me collect what I love in an organized way — looking back always feels special!",
    },
    name: "琦椿",
    role: { "zh-TW": "偶像應援者", en: "Idol supporter" },
  },
  {
    product: "kodo",
    quote: {
      "zh-TW": "處理異常與追蹤變得更即時、清楚，團隊協作的效率也提升非常多。",
      en: "Handling and tracking issues is faster and clearer, and our team collaborates far more efficiently.",
    },
    name: "宇翔",
    role: { "zh-TW": "工程團隊成員", en: "Engineering team member" },
  },
  {
    product: "tsumu",
    quote: {
      "zh-TW": "介面很直覺，記帳與資產追蹤都很方便，讓我更有動力持續理財。",
      en: "The interface is intuitive and tracking spending and assets is easy — it keeps me motivated to manage money.",
    },
    name: "怡君",
    role: { "zh-TW": "上班族", en: "Office worker" },
  },
];

export const homeTestimonials = homeTestimonialsAll.filter((item) => isProductVisible(item.product));

export type HomeArticle = {
  slug: string;
  title: string;
  category: string;
  date?: string;
  cover?: string;
  href: string;
  /** Optional product association for visibility filtering */
  product?: HomeProductId;
};

/** Full article catalog — keep MOSS entries for future restore */
export const homeArticlesAll: HomeArticle[] = [];

export const homeArticles = homeArticlesAll.filter(
  (article) => !article.product || isProductVisible(article.product),
);
