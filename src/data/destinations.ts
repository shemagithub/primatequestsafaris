export type DestinationLink = {
  slug: string;
  name: string;
  href: string;
  summary: string;
  body: string[];
  highlights: string[];
  bestFor: string[];
  parkMatch: string[];
  popular?: boolean;
};

export type DestinationRegion = {
  slug: string;
  name: string;
  summary: string;
  body: string[];
  destinationSlugs: string[];
};

export const popularDestinations: DestinationLink[] = [
  {
    slug: "volcanoes-national-park",
    name: "Volcanoes National Park",
    href: "/destinations/volcanoes-national-park",
    summary:
      "Rwanda’s northwest Virunga slopes — mountain gorilla trekking, golden monkeys, and misted volcanic peaks.",
    body: [
      "Volcanoes National Park covers the Rwandan side of the Virunga massif near Musanze, about a 2.5-hour drive from Kigali. Habituated mountain gorilla families live in bamboo and montane forest; each trek is limited and guided by park rangers, with one carefully managed hour beside the group.",
      "Beyond gorilla trekking, the park is home to golden monkey walks, the Dian Fossey / Karisoke story, and crater views across Bisoke and Karisimbi. We arrange permits, Musanze lodge stays, and early-morning logistics so the day stays focused on the encounter.",
    ],
    highlights: [
      "Mountain gorilla trekking with RDB rangers",
      "Golden monkey walks in bamboo forest",
      "Base in Musanze with private transfers",
      "Optional cultural visits around the park",
    ],
    bestFor: ["First-time gorilla trekkers", "Photography", "Short luxury breaks"],
    parkMatch: ["Volcanoes", "Virunga", "Musanze"],
    popular: true,
  },
  {
    slug: "nyungwe-national-park",
    name: "Nyungwe National Park",
    href: "/destinations/nyungwe-national-park",
    summary:
      "UNESCO-listed Albertine Rift rainforest in southwest Rwanda — chimpanzees, 13 primates, and East Africa’s canopy walkway.",
    body: [
      "Nyungwe National Park protects about 1,019 km² of montane rainforest in Rwanda’s southwest, contiguous with Burundi’s Kibira National Park and within easy reach of Lake Kivu. It is one of Africa’s oldest rainforests and a UNESCO World Heritage Site, known for chimpanzee tracking, colobus monkeys, orchids, and nearly 300 bird species.",
      "Chimpanzee communities (including Cyamudongo, Mayebe, and Gisovu) are tracked with small groups from hubs such as Uwinka and Gisakura. The canopy walkway near Uwinka — roughly 160 m long and up to about 70 m above the forest floor — is East Africa’s signature suspended rainforest bridge. Waterfall hikes, tea-country roads, and cool highland weather (around 10–20°C) make two to three nights the ideal stay. Reach Nyungwe in about 5–6 hours by road from Kigali (~225 km) or via Kamembe Airport.",
    ],
    highlights: [
      "Chimpanzee tracking (max 8 guests per community)",
      "Canopy walkway from Uwinka (≈160 m / up to 70 m)",
      "13 primate species and Albertine Rift birdlife",
      "Easy pairing with Lake Kivu lodges",
    ],
    bestFor: ["Primate lovers", "Birders", "Forest hikers"],
    parkMatch: ["Nyungwe", "Nyungwe Forest", "Nyungwe National Park"],
    popular: true,
  },
  {
    slug: "akagera-national-park",
    name: "Akagera National Park",
    href: "/destinations/akagera-national-park",
    summary:
      "Rwanda’s only Big Five savannah park — lakes, wetlands, and game drives along the Tanzania border.",
    body: [
      "Akagera National Park sits in northeastern Rwanda along the Akagera River and the Tanzanian border. Roughly 1,122 km² of savannah, woodland, and wetlands make it Central Africa’s largest protected wetland system and Rwanda’s classic plains safari.",
      "Lions were reintroduced in 2015 and rhinos later restored the Big Five. Game drives reveal elephants, buffalo, giraffe, zebra, and antelope, while boat safaris on Lake Ihema — the park’s largest lake — bring hippos, Nile crocodiles, and rich waterbird life. The park is about a 2–2.5 hour drive from Kigali and pairs cleanly with Volcanoes or Nyungwe on a full Rwanda circuit.",
    ],
    highlights: [
      "Big Five game drives (lions & rhinos restored)",
      "Boat safari on Lake Ihema",
      "500+ bird species across wetlands and plains",
      "Short drive from Kigali",
    ],
    bestFor: ["Wildlife photography", "Family safaris", "Rwanda grand circuits"],
    parkMatch: ["Akagera"],
    popular: true,
  },
  {
    slug: "kigali",
    name: "Kigali",
    href: "/destinations/kigali",
    summary:
      "Rwanda’s hillside capital — Genocide Memorial, markets, craft, and the gateway to every park.",
    body: [
      "Kigali is where almost every Rwanda safari begins and ends: Kigali International Airport, clean hillside neighbourhoods, and a calm urban pace before the parks. A thoughtful city day often includes the Kigali Genocide Memorial, local markets, craft studios, and strong restaurants.",
      "We handle airport meets, hotel nights, and smooth transfers to Volcanoes (~2.5 hrs), Akagera (~2–2.5 hrs), or Nyungwe (~5–6 hrs / Kamembe flight) — so the capital feels like part of the journey, not only a transit stop.",
    ],
    highlights: [
      "Airport arrivals and hotel stays",
      "Kigali Genocide Memorial and cultural visits",
      "Craft markets and local dining",
      "Gateway to Volcanoes, Nyungwe & Akagera",
    ],
    bestFor: ["City add-ons", "First nights in Rwanda", "Culture-focused days"],
    parkMatch: ["Kigali", "Multiple"],
    popular: true,
  },
  {
    slug: "musanze",
    name: "Musanze",
    href: "/destinations/musanze",
    summary:
      "Gateway town to Volcanoes National Park — park HQ, lodges, and early gorilla trek departures.",
    body: [
      "Musanze (formerly Ruhengeri) sits at the foot of the Virungas in Rwanda’s Northern Province. It is the practical base for Volcanoes National Park: lodge clusters, briefing points, and short transfers to trailheads keep gorilla mornings unhurried.",
      "We match lodges to your style — intimate boutiques to higher-end retreats — and coordinate porters, golden monkey add-ons, and rest days after the trek. The drive from Kigali is scenic and typically under three hours.",
    ],
    highlights: [
      "Closest base for gorilla trekking",
      "Lodge options for every budget tier",
      "Easy golden monkey day trips",
      "Scenic drive from Kigali (~2.5 hours)",
    ],
    bestFor: ["Gorilla trek bases", "Multi-night northwest stays"],
    parkMatch: ["Volcanoes", "Musanze"],
    popular: true,
  },
  {
    slug: "lake-kivu",
    name: "Lake Kivu",
    href: "/destinations/lake-kivu",
    summary:
      "Africa’s Great Lakes shoreline — Rubavu, Karongi, and Rusizi for rest between park days.",
    body: [
      "Lake Kivu forms Rwanda’s western edge with the Democratic Republic of Congo — a deep Rift Valley lake with shoreline towns such as Rubavu (Gisenyi), Karongi (Kibuye), and Rusizi (Cyangugu / Kamembe). Lodges here offer kayaking, boat trips, and quiet evenings after forest or volcano days.",
      "It sits naturally between Nyungwe National Park and the northwest, or as a gentle close to a Rwanda circuit before returning to Kigali. Kamembe Airport also links the southwest for travellers combining Nyungwe with lakeside rest.",
    ],
    highlights: [
      "Shoreline lodges in Rubavu, Karongi & Rusizi",
      "Kayak and lake activities",
      "Natural bridge between Nyungwe and Volcanoes",
      "Relaxed pace after trekking",
    ],
    bestFor: ["Honeymoons", "Recovery days", "Scenic Rwanda circuits"],
    parkMatch: ["Kivu", "Lake Kivu", "Multiple"],
    popular: true,
  },
  {
    slug: "bwindi",
    name: "Bwindi Impenetrable National Park",
    href: "/destinations/bwindi",
    summary:
      "Uganda’s UNESCO gorilla forest — dense afromontane rainforest across the border from Rwanda.",
    body: [
      "Bwindi Impenetrable National Park in southwestern Uganda protects ancient afromontane forest and roughly half of the world’s remaining mountain gorillas. Sectors such as Buhoma, Ruhija, Rushaga, and Nkuringo offer different trail characters and lodge bases.",
      "It pairs powerfully with Rwanda’s Volcanoes National Park for travellers who want two ape encounters. We handle cross-border permits, transfers, and lodge choices so the focus stays on the forest.",
    ],
    highlights: [
      "Second gorilla trek option in Uganda",
      "UNESCO World Heritage rainforest",
      "Multiple trek sectors and lodge bases",
      "Combinable with Queen Elizabeth NP",
    ],
    bestFor: ["Multi-country gorilla trips", "Experienced trekkers"],
    parkMatch: ["Uganda", "Bwindi", "Rwanda, Uganda"],
    popular: true,
  },
  {
    slug: "queen-elizabeth",
    name: "Queen Elizabeth National Park",
    href: "/destinations/queen-elizabeth",
    summary:
      "Uganda’s classic safari park — Kazinga Channel boats, crater lakes, and Ishasha’s tree-climbing lions.",
    body: [
      "Queen Elizabeth National Park stretches across western Uganda between Lakes Edward and George. The Kazinga Channel boat safari is a signature outing for hippos, elephants, and waterbirds, while crater lakes and savannah drives fill the days.",
      "In the southern Ishasha sector, tree-climbing lions are a well-known highlight. The park sits cleanly on Rwanda–Uganda–Kenya combos after Bwindi or before a flight toward the Mara.",
    ],
    highlights: [
      "Kazinga Channel boat safari",
      "Game drives and crater lake scenery",
      "Ishasha sector tree-climbing lions",
      "Smooth East Africa routing",
    ],
    bestFor: ["Uganda extensions", "Mixed wildlife itineraries"],
    parkMatch: ["Queen Elizabeth", "Uganda", "Ishasha"],
    popular: true,
  },
  {
    slug: "masai-mara",
    name: "Maasai Mara",
    href: "/destinations/masai-mara",
    summary:
      "Kenya’s iconic plains reserve — big cats, elephants, and the Great Migration seasons.",
    body: [
      "The Maasai Mara National Reserve in southwestern Kenya is the open-sky counterpart to Rwanda’s forests: lions, cheetahs, leopards, elephant herds, and seasonal wildebeest and zebra movements across endless grassland.",
      "We connect Rwanda primate days to Mara camps with clear flights and transfers — a classic East Africa arc from Virunga mist to savannah horizons, especially strong from July through October for migration viewing.",
    ],
    highlights: [
      "Big cat and plains game viewing",
      "Seasonal Great Migration windows",
      "Fly-in or road connections from Rwanda/Uganda",
      "Ideal after gorilla and chimp days",
    ],
    bestFor: ["East Africa combos", "Classic safari dreams"],
    parkMatch: ["Masai Mara", "Maasai Mara", "Kenya", "Mara"],
    popular: true,
  },
  {
    slug: "golden-monkey-trails",
    name: "Golden Monkey Trails",
    href: "/destinations/golden-monkey-trails",
    summary:
      "Bamboo forests inside Volcanoes National Park — colourful troops and a perfect gorilla add-on.",
    body: [
      "Golden monkeys (Cercopithecus kandti) live in bamboo stands on the Virunga slopes within Volcanoes National Park. Guided walks are shorter than gorilla treks and reward patient watching with playful, brightly coloured troops.",
      "Many guests add this the morning after gorilla trekking from the same Musanze base — a fuller sense of the northwest forests without another long day on the trail.",
    ],
    highlights: [
      "Habituated golden monkey groups",
      "Bamboo forest walks in Volcanoes NP",
      "Ideal gorilla trek add-on",
      "Based from Musanze lodges",
    ],
    bestFor: ["Families", "Primate enthusiasts", "Photography"],
    parkMatch: ["Volcanoes", "Golden", "Golden monkey"],
    popular: true,
  },
  {
    slug: "gishwati-mukura",
    name: "Gishwati-Mukura National Park",
    href: "/destinations/gishwati-mukura",
    summary:
      "Rwanda’s regenerating Albertine forest corridor — chimps, hiking, and quieter trails in the west.",
    body: [
      "Gishwati-Mukura National Park protects regenerating forest fragments in Rwanda’s Western Province — a younger conservation story linking highland forests toward Lake Kivu. Chimpanzee habitat, hiking trails, and community-led experiences define visits here.",
      "It suits travellers who want a quieter forest day than Nyungwe’s busiest mornings, or a regenerative-conservation angle within a broader Rwanda itinerary between the northwest and the southwest.",
    ],
    highlights: [
      "Quieter forest trails than Nyungwe",
      "Chimpanzee and primate habitat",
      "Conservation-focused travel",
      "Link between northwest Rwanda and Lake Kivu",
    ],
    bestFor: ["Conservation travellers", "Off-the-beaten-path Rwanda"],
    parkMatch: ["Gishwati", "Mukura", "Multiple"],
    popular: true,
  },
  {
    slug: "virunga-massif",
    name: "Virunga Massif",
    href: "/destinations/virunga-massif",
    summary:
      "The volcanic chain shared by Rwanda, Uganda, and DRC — mist, peaks, and mountain gorilla habitat.",
    body: [
      "The Virunga massif is the geological and ecological spine of the region: a chain of volcanoes and cloud forest that shelters the last strongholds of mountain gorillas across Rwanda, Uganda, and the DRC.",
      "From Rwanda we experience it through Volcanoes National Park — treks, viewpoints, and lodge nights under Bisoke and Karisimbi — with optional Uganda extensions into Bwindi and the wider range.",
    ],
    highlights: [
      "Volcanic skyline and mist forests",
      "Mountain gorilla habitat across borders",
      "Multi-country Virunga itineraries",
      "Dramatic photography landscapes",
    ],
    bestFor: ["Landscape lovers", "Regional gorilla journeys"],
    parkMatch: ["Volcanoes", "Virunga"],
    popular: true,
  },
];

export const destinationRegions: DestinationRegion[] = [
  {
    slug: "rwanda",
    name: "Rwanda",
    summary: "Compact, well-organised safaris across volcanoes, rainforest, and savannah.",
    body: [
      "Rwanda packs extraordinary diversity into short distances: gorilla mist in Volcanoes National Park (northwest), chimpanzee rainforest in Nyungwe National Park (southwest), and Big Five savannah in Akagera (northeast) — all reachable from Kigali.",
      "We design unhurried circuits that respect park rhythms, permit timing, and lodge quality.",
    ],
    destinationSlugs: [
      "volcanoes-national-park",
      "nyungwe-national-park",
      "akagera-national-park",
      "kigali",
      "musanze",
      "lake-kivu",
      "golden-monkey-trails",
      "gishwati-mukura",
      "virunga-massif",
    ],
  },
  {
    slug: "volcanoes-northwest",
    name: "Volcanoes & Northwest",
    summary: "Gorilla and golden monkey country beneath the Virunga peaks.",
    body: [
      "The northwest is Rwanda’s primate heartland: Volcanoes National Park, Musanze lodges, and bamboo trails alive with golden monkeys.",
      "Most first-time guests spend two to four nights here for trekking and rest.",
    ],
    destinationSlugs: ["volcanoes-national-park", "musanze", "golden-monkey-trails", "virunga-massif"],
  },
  {
    slug: "nyungwe-southwest",
    name: "Nyungwe & Southwest",
    summary: "Rainforest chimps, canopy walks, tea country, and Lake Kivu shores.",
    body: [
      "Southwest Rwanda centres on Nyungwe National Park’s Albertine Rift rainforest, with Lake Kivu shoreline towns and regenerating Gishwati-Mukura corridors nearby for slower travel days.",
    ],
    destinationSlugs: ["nyungwe-national-park", "lake-kivu", "gishwati-mukura"],
  },
  {
    slug: "akagera-east",
    name: "Akagera & East",
    summary: "Big Five game drives, Lake Ihema boats, and open savannah horizons.",
    body: [
      "Eastern Rwanda’s Akagera National Park delivers classic savannah safari along the Akagera wetlands — ideal after forest treks or as a focused wildlife break from Kigali.",
    ],
    destinationSlugs: ["akagera-national-park"],
  },
  {
    slug: "uganda",
    name: "Uganda",
    summary: "Gorilla forests and classic savannah parks across the border.",
    body: [
      "Uganda extends your journey with Bwindi Impenetrable National Park and Queen Elizabeth National Park — a natural second chapter after Rwanda.",
    ],
    destinationSlugs: ["bwindi", "queen-elizabeth"],
  },
  {
    slug: "kenya",
    name: "Kenya",
    summary: "Iconic plains safaris to pair with your Rwanda primate days.",
    body: [
      "Kenya’s Maasai Mara completes many East Africa dreams: open plains after Rwanda’s misty forests.",
    ],
    destinationSlugs: ["masai-mara"],
  },
  {
    slug: "east-africa",
    name: "East Africa Combos",
    summary: "Seamless multi-country journeys across Rwanda, Uganda, and Kenya.",
    body: [
      "Combine gorilla trekking in Rwanda with Uganda forests and Kenya’s Mara for a complete primate-to-plains itinerary — one team, clear logistics.",
    ],
    destinationSlugs: [
      "volcanoes-national-park",
      "bwindi",
      "queen-elizabeth",
      "masai-mara",
      "kigali",
    ],
  },
];

export function getDestination(slug: string, list: DestinationLink[] = popularDestinations) {
  const key = slug.toLowerCase();
  if (key === "nyungwe-forest") {
    return (
      list.find((item) => item.slug === "nyungwe-national-park") ||
      list.find((item) => item.slug === "nyungwe-forest")
    );
  }
  return list.find((item) => item.slug === key);
}

export function getDestinationRegion(slug: string, list: DestinationRegion[] = destinationRegions) {
  return list.find((item) => item.slug === slug.toLowerCase());
}

export function destinationsForRegion(
  region: DestinationRegion,
  places: DestinationLink[] = popularDestinations,
) {
  return region.destinationSlugs
    .map((slug) => places.find((item) => item.slug === slug))
    .filter(Boolean) as DestinationLink[];
}

/** Three columns for the Destinations mega menu: places | places | regions. */
export function destinationMegaColumns(
  places: DestinationLink[] = popularDestinations,
  regions: DestinationRegion[] = destinationRegions,
) {
  const mid = Math.ceil(places.length / 2);
  return {
    placesLeft: places.slice(0, mid),
    placesRight: places.slice(mid),
    regions,
  };
}

/** Month columns for Inspiration mega menu: odd months | even months. */
export function inspirationMonthColumns<T extends { name: string }>(months: T[]) {
  const left: T[] = [];
  const right: T[] = [];
  months.forEach((month, index) => {
    if (index % 2 === 0) left.push(month);
    else right.push(month);
  });
  return { left, right };
}
