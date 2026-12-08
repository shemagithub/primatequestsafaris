import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { api } from "@/lib/api";
import { withUploadUrls } from "@/lib/media";
import { tours as fallbackTours, customTourOption, type Tour } from "@/data/tours";
import {
  defaultFaqs,
  defaultGallery,
  defaultPosts,
  defaultSettings,
  defaultTestimonials,
  normalizePost,
  normalizeTour,
} from "@/data/content";
import {
  destinationRegions as fallbackRegions,
  popularDestinations as fallbackDestinations,
  type DestinationLink,
  type DestinationRegion,
} from "@/data/destinations";
import {
  inspirationMonths as fallbackMonths,
  inspirationNavLinks as fallbackLinks,
  inspirationTopicsList as fallbackTopics,
  type InspirationLink,
  type InspirationMonth,
  type InspirationTopic,
} from "@/data/inspiration";

type GalleryItem = { id: number; src: string; alt: string; category: string };
type Testimonial = { id: number; author: string; sub: string; text: string };
type Faq = { id: number; question: string; answer: string };
type Post = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  image: string;
  gallery?: { src: string; caption?: string }[];
  category: string;
  author: string;
  publishedAt?: string | null;
};

type SiteContextValue = {
  settings: Record<string, string>;
  tours: Tour[];
  gallery: GalleryItem[];
  testimonials: Testimonial[];
  faqs: Faq[];
  posts: Post[];
  destinations: DestinationLink[];
  destinationRegions: DestinationRegion[];
  inspirationLinks: InspirationLink[];
  inspirationTopics: InspirationTopic[];
  inspirationMonths: InspirationMonth[];
  featuredTours: Tour[];
  tourOptions: { id: string; name: string; location: string; price: string; img: string }[];
};

const SiteContext = createContext<SiteContextValue | null>(null);

const DROPPED_SETTING_KEYS = ["about_partner_title", "about_partner_body", "about_partner_cta"] as const;

function asStringArray(value: unknown): string[] {
  if (Array.isArray(value)) return value.map((item) => String(item || "").trim()).filter(Boolean);
  if (typeof value === "string" && value.trim()) {
    return value
      .split(/\r?\n/)
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
}

function normalizeDestination(row: any): DestinationLink {
  let slug = String(row.slug || "").toLowerCase();
  let name = String(row.name || "");
  if (slug === "nyungwe-forest" || /nyungwe forest/i.test(name)) {
    slug = "nyungwe-national-park";
    name = "Nyungwe National Park";
  }
  if (slug === "bwindi" && /impenetrable forest$/i.test(name) && !/national park/i.test(name)) {
    name = "Bwindi Impenetrable National Park";
  }
  if (slug === "gishwati-mukura" && !/national park/i.test(name)) {
    name = "Gishwati-Mukura National Park";
  }
  if (slug === "masai-mara" && /^masai mara$/i.test(name)) {
    name = "Maasai Mara";
  }
  return {
    slug,
    name,
    href: `/destinations/${slug}`,
    summary: String(row.summary || ""),
    body: asStringArray(row.body),
    highlights: asStringArray(row.highlights),
    bestFor: asStringArray(row.bestFor || row.best_for),
    parkMatch: asStringArray(row.parkMatch || row.park_match),
    popular: Boolean(row.popular),
  };
}

function normalizeRegion(row: any): DestinationRegion {
  return {
    slug: String(row.slug || "").toLowerCase(),
    name: String(row.name || ""),
    summary: String(row.summary || ""),
    body: asStringArray(row.body),
    destinationSlugs: asStringArray(row.destinationSlugs || row.destination_slugs).map((item) => {
      const slug = item.toLowerCase();
      return slug === "nyungwe-forest" ? "nyungwe-national-park" : slug;
    }),
  };
}

function normalizeInspirationLink(row: any): InspirationLink {
  return {
    label: String(row.label || ""),
    href: String(row.href || "/inspiration"),
    description: row.description ? String(row.description) : undefined,
  };
}

function normalizeInspirationTopic(row: any): InspirationTopic {
  return {
    slug: String(row.slug || "").toLowerCase(),
    title: String(row.title || ""),
    eyebrow: String(row.eyebrow || ""),
    summary: String(row.summary || ""),
    body: asStringArray(row.body),
    ctaLabel: String(row.ctaLabel || row.cta_label || "Plan your trip"),
    ctaHref: String(row.ctaHref || row.cta_href || "/contact"),
    relatedPostSlugs: asStringArray(row.relatedPostSlugs || row.related_post_slugs),
  };
}

function normalizeInspirationMonth(row: any): InspirationMonth {
  return {
    slug: String(row.slug || "").toLowerCase(),
    name: String(row.name || ""),
    climate: String(row.climate || ""),
    summary: String(row.summary || ""),
    highlights: asStringArray(row.highlights),
    bestFor: asStringArray(row.bestFor || row.best_for),
  };
}

function mergeSettings(data: Record<string, string> = {}) {
  const merged = { ...defaultSettings, ...data };
  for (const key of DROPPED_SETTING_KEYS) delete merged[key];
  if (/Rwanda Development Board|RDB Partner|\bRDB\b/i.test(merged.conservation_body || "")) {
    merged.conservation_body = defaultSettings.conservation_body;
  }
  return merged;
}

export function SiteProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState(defaultSettings);
  const [tours, setTours] = useState<Tour[]>(fallbackTours);
  const [gallery, setGallery] = useState<GalleryItem[]>(defaultGallery);
  const [testimonials, setTestimonials] = useState<Testimonial[]>(defaultTestimonials);
  const [faqs, setFaqs] = useState<Faq[]>(defaultFaqs);
  const [posts, setPosts] = useState<Post[]>(defaultPosts);
  const [destinations, setDestinations] = useState<DestinationLink[]>(fallbackDestinations);
  const [destinationRegions, setDestinationRegions] = useState<DestinationRegion[]>(fallbackRegions);
  const [inspirationLinks, setInspirationLinks] = useState<InspirationLink[]>(fallbackLinks);
  const [inspirationTopics, setInspirationTopics] = useState<InspirationTopic[]>(fallbackTopics);
  const [inspirationMonths, setInspirationMonths] = useState<InspirationMonth[]>(fallbackMonths);

  useEffect(() => {
    api.settings().then((data) => setSettings(mergeSettings(withUploadUrls(data)))).catch(() => {});
    api.tours().then((data) => {
      if (Array.isArray(data) && data.length) setTours(data.map((tour) => withUploadUrls(normalizeTour(tour))));
    }).catch(() => {});
    api.gallery().then((data) => {
      if (Array.isArray(data) && data.length) setGallery(withUploadUrls(data));
    }).catch(() => {});
    api.testimonials().then((data) => {
      if (Array.isArray(data) && data.length) setTestimonials(data);
    }).catch(() => {});
    api.faqs().then((data) => {
      if (Array.isArray(data) && data.length) setFaqs(data);
    }).catch(() => {});
    api.posts().then((data) => {
      if (Array.isArray(data)) setPosts(data.map((post) => withUploadUrls(normalizePost(post))));
    }).catch(() => {});
    api.destinations().then((data) => {
      if (Array.isArray(data) && data.length) setDestinations(data.map(normalizeDestination));
    }).catch(() => {});
    api.destinationRegions().then((data) => {
      if (Array.isArray(data) && data.length) setDestinationRegions(data.map(normalizeRegion));
    }).catch(() => {});
    api.inspirationLinks().then((data) => {
      if (Array.isArray(data) && data.length) setInspirationLinks(data.map(normalizeInspirationLink));
    }).catch(() => {});
    api.inspirationTopics().then((data) => {
      if (Array.isArray(data) && data.length) setInspirationTopics(data.map(normalizeInspirationTopic));
    }).catch(() => {});
    api.inspirationMonths().then((data) => {
      if (Array.isArray(data) && data.length) setInspirationMonths(data.map(normalizeInspirationMonth));
    }).catch(() => {});
  }, []);

  const value = useMemo<SiteContextValue>(() => {
    const featuredTours = tours.filter((tour) => tour.featured).slice(0, 2);
    return {
      settings,
      tours,
      gallery,
      testimonials,
      faqs,
      posts,
      destinations,
      destinationRegions,
      inspirationLinks,
      inspirationTopics,
      inspirationMonths,
      featuredTours: featuredTours.length ? featuredTours : tours.slice(0, 2),
      tourOptions: [
        ...tours.map((tour) => ({
          id: tour.id,
          name: tour.title,
          location: tour.park,
          price: tour.price.replace("/person (Permit)", "").replace("/person", ""),
          img: tour.image,
        })),
        customTourOption,
      ],
    };
  }, [
    settings,
    tours,
    gallery,
    testimonials,
    faqs,
    posts,
    destinations,
    destinationRegions,
    inspirationLinks,
    inspirationTopics,
    inspirationMonths,
  ]);

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error("useSite must be used within SiteProvider");
  return ctx;
}
