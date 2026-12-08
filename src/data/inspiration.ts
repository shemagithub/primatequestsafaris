export type InspirationLink = {
  label: string;
  href: string;
  description?: string;
};

export type InspirationTopic = {
  slug: string;
  title: string;
  eyebrow: string;
  summary: string;
  body: string[];
  ctaLabel: string;
  ctaHref: string;
  relatedPostSlugs?: string[];
};

export type InspirationMonth = {
  slug: string;
  name: string;
  climate: string;
  summary: string;
  highlights: string[];
  bestFor: string[];
};

export const inspirationNavLinks: InspirationLink[] = [
  {
    label: "All safari stories",
    href: "/inspiration",
    description: "Guides, field notes, and trip ideas from Rwanda.",
  },
  {
    label: "How to prepare for gorilla trekking",
    href: "/inspiration/how-to-prepare-for-gorilla-trekking",
  },
  {
    label: "Short safari breaks",
    href: "/inspiration/short-breaks",
  },
  {
    label: "Trip finder",
    href: "/tours",
  },
  {
    label: "Best time to visit Rwanda",
    href: "/inspiration/best-time-to-visit",
  },
  {
    label: "Where's hot, when?",
    href: "/inspiration/when",
  },
  {
    label: "Conservation notes",
    href: "/inspiration/conservation",
  },
  {
    label: "Travel gallery",
    href: "/gallery",
  },
];

export const inspirationMonths: InspirationMonth[] = [
  {
    slug: "january",
    name: "January",
    climate: "Short dry season — warm days, clearer trails",
    summary:
      "January is a strong month for gorilla trekking: paths are firmer after the short rains, and Volcanoes National Park feels open and green.",
    highlights: [
      "Reliable gorilla and golden monkey walks",
      "Good road conditions into the Virungas",
      "Comfortable lodge availability before peak summer",
    ],
    bestFor: ["Gorilla trekking", "First-time Rwanda visits", "Photography"],
  },
  {
    slug: "february",
    name: "February",
    climate: "Warm and mostly dry",
    summary:
      "February continues the short dry season — excellent for combining primates with Akagera game drives before the March rains begin.",
    highlights: [
      "Clear mornings for forest photography",
      "Easy pairing with Akagera wildlife",
      "Slightly quieter lodges than June–August",
    ],
    bestFor: ["Primate + savannah combos", "Couples", "Short itineraries"],
  },
  {
    slug: "march",
    name: "March",
    climate: "Long rains begin — lush forests",
    summary:
      "March brings greener hills and fewer crowds. Treks still run daily; expect muddier trails and dramatic mist around the volcanoes.",
    highlights: [
      "Lush Virunga scenery",
      "Lower visitor numbers",
      "Great value on lodges",
    ],
    bestFor: ["Photographers", "Flexible travelers", "Conservation-minded trips"],
  },
  {
    slug: "april",
    name: "April",
    climate: "Peak of the long rains",
    summary:
      "April is green and intimate. Pack proper rain gear and waterproof boots — the forests are vivid and the wildlife encounters feel unhurried.",
    highlights: [
      "Quietest gorilla trekking days",
      "Lowest lodge rates of the year",
      "Birdlife especially active",
    ],
    bestFor: ["Birding", "Private treks", "Budget-conscious luxury"],
  },
  {
    slug: "may",
    name: "May",
    climate: "Rains easing — forests still lush",
    summary:
      "May sits between seasons: trails remain soft, but clear spells return. Ideal if you want green landscapes without high-season prices.",
    highlights: [
      "Beautiful post-rain light",
      "Good gorilla availability",
      "Smooth transition into dry season travel",
    ],
    bestFor: ["Family safaris", "Photography", "Extended Rwanda circuits"],
  },
  {
    slug: "june",
    name: "June",
    climate: "Long dry season begins",
    summary:
      "June opens peak season. Trails firm up, mist clears earlier, and gorilla permits are in high demand — book well ahead.",
    highlights: [
      "Excellent trekking conditions",
      "Peak wildlife viewing in Akagera",
      "Reliable logistics across parks",
    ],
    bestFor: ["Classic gorilla safaris", "Multi-park itineraries", "First-timers"],
  },
  {
    slug: "july",
    name: "July",
    climate: "Cool, dry, and popular",
    summary:
      "July is one of the busiest and most reliable months. Expect crisp mornings, firm trails, and full lodges around Volcanoes.",
    highlights: [
      "Best trail conditions of the year",
      "Clear volcano views",
      "Prime time for chimpanzee tracking too",
    ],
    bestFor: ["Peak-season travelers", "Families", "Photography workshops"],
  },
  {
    slug: "august",
    name: "August",
    climate: "Dry and busy — book early",
    summary:
      "August mirrors July: dry forests, strong demand for permits, and excellent savannah game viewing in Akagera.",
    highlights: [
      "Firm forest floors",
      "High success rates for sightings",
      "Ideal for packed 7–10 day itineraries",
    ],
    bestFor: ["Bucket-list gorilla trips", "East Africa combos", "Groups"],
  },
  {
    slug: "september",
    name: "September",
    climate: "Dry season winds down",
    summary:
      "September still offers dry-season comfort with slightly softer demand. A sweet spot for primates and Akagera big game.",
    highlights: [
      "Great weather with fewer peak crowds",
      "Strong chimpanzee tracking in Nyungwe",
      "Beautiful late-dry light",
    ],
    bestFor: ["Couples", "Mixed wildlife trips", "Repeat visitors"],
  },
  {
    slug: "october",
    name: "October",
    climate: "Short rains return",
    summary:
      "October greens the hills again. Expect occasional showers, dramatic skies, and excellent birding between primate days.",
    highlights: [
      "Lush landscapes returning",
      "Good lodge availability",
      "Soft light for forest photography",
    ],
    bestFor: ["Birders", "Photographers", "Short breaks"],
  },
  {
    slug: "november",
    name: "November",
    climate: "Short rains — green and quieter",
    summary:
      "November is quieter and vividly green. Pack layers and waterproofs; gorilla and chimp walks continue every day.",
    highlights: [
      "Fewer visitors on the trails",
      "Attractive shoulder-season rates",
      "Rich forest atmosphere",
    ],
    bestFor: ["Quiet treks", "Honeymoons", "Conservation travel"],
  },
  {
    slug: "december",
    name: "December",
    climate: "Short dry season returns late month",
    summary:
      "Early December can still be wet; later weeks dry out for festive-season travel. Permits and lodges book quickly for holidays.",
    highlights: [
      "Festive-season gorilla trips",
      "Improving trail conditions late month",
      "Combine with Kigali city time",
    ],
    bestFor: ["Holiday travel", "Families", "Year-end safaris"],
  },
];

export const inspirationTopics: Record<string, InspirationTopic> = {
  "short-breaks": {
    slug: "short-breaks",
    title: "Short safari breaks in Rwanda",
    eyebrow: "3–5 day ideas",
    summary:
      "Rwanda is compact — you can lock eyes with a silverback and still be back in Kigali within a long weekend.",
    body: [
      "A short break works best when the gorilla permit is locked in first. From there we build around Volcanoes National Park, with an optional golden monkey walk or a night in Kigali.",
      "Popular shapes: 3 days focused on gorilla trekking; 4–5 days adding chimpanzees in Nyungwe National Park or a quick Akagera game drive if time allows.",
      "Tell us your travel window and fitness level — we will propose a clear, unhurried itinerary with lodge options that match your style.",
    ],
    ctaLabel: "Plan a short break",
    ctaHref: "/contact",
    relatedPostSlugs: ["how-to-prepare-for-gorilla-trekking"],
  },
  "best-time-to-visit": {
    slug: "best-time-to-visit",
    title: "Best time to visit Rwanda",
    eyebrow: "Seasons & permits",
    summary:
      "Gorilla trekking runs year-round. Dry months are easiest underfoot; green season rewards you with quieter trails and lush forests.",
    body: [
      "The long dry season (June–September) offers the firmest trails and clearest volcano views — and the highest demand for permits.",
      "The short dry season (December–February) is another excellent window, especially for combining primates with Akagera.",
      "March–May and October–November bring rain and mud, but also fewer people, vivid landscapes, and often better lodge rates. We trek in all seasons with the right kit.",
    ],
    ctaLabel: "Browse month-by-month ideas",
    ctaHref: "/inspiration/when",
    relatedPostSlugs: ["how-to-prepare-for-gorilla-trekking"],
  },
  conservation: {
    slug: "conservation",
    title: "Conservation notes from the mist",
    eyebrow: "Travel that gives back",
    summary:
      "Every gorilla permit funds park protection and community projects. We travel in a way that keeps forests and livelihoods intact.",
    body: [
      "Mountain gorilla tourism is one of conservation’s rare success stories. Permit fees support rangers, research, and local livelihoods around Volcanoes National Park.",
      "On every trek we follow strict distance and group-size rules, leave no trace on the trail, and work with local guides, porters, and drivers.",
      "If you want your journey to go further, ask us about community visits and how your itinerary can support grassroots projects.",
    ],
    ctaLabel: "Talk conservation travel",
    ctaHref: "/contact",
  },
};

export const inspirationTopicsList: InspirationTopic[] = Object.values(inspirationTopics);

export function getInspirationMonth(slug: string, list: InspirationMonth[] = inspirationMonths) {
  return list.find((month) => month.slug === slug.toLowerCase());
}

export function getInspirationTopic(slug: string, list: InspirationTopic[] = inspirationTopicsList) {
  const key = slug.toLowerCase();
  return list.find((topic) => topic.slug === key) || inspirationTopics[key];
}

export const monthHubSummary =
  "Choose a month to see climate notes, trek conditions, and what Rwanda feels like then — then shape a trip around it.";
