-- =========================================================
-- Primate Quest Safaris - MariaDB-safe database update
-- Target DB: primvkkn_primite
-- Compatible with phpMyAdmin / MariaDB (no CAST AS JSON)
-- Safe to re-run
-- =========================================================

USE `primvkkn_primite`;

SET NAMES utf8mb4;
SET sql_mode = '';

-- 1) Create tables (LONGTEXT + json_valid, matching existing tours style)

CREATE TABLE IF NOT EXISTS destinations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(160) NOT NULL UNIQUE,
  name VARCHAR(200) NOT NULL,
  summary TEXT,
  body LONGTEXT CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`body`)),
  highlights LONGTEXT CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`highlights`)),
  best_for LONGTEXT CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`best_for`)),
  park_match LONGTEXT CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`park_match`)),
  sort_order INT NOT NULL DEFAULT 0,
  published TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS destination_regions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(160) NOT NULL UNIQUE,
  name VARCHAR(200) NOT NULL,
  summary TEXT,
  body LONGTEXT CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`body`)),
  destination_slugs LONGTEXT CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`destination_slugs`)),
  sort_order INT NOT NULL DEFAULT 0,
  published TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS inspiration_links (
  id INT AUTO_INCREMENT PRIMARY KEY,
  label VARCHAR(220) NOT NULL,
  href VARCHAR(500) NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  published TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS inspiration_topics (
  id INT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(160) NOT NULL UNIQUE,
  title VARCHAR(220) NOT NULL,
  eyebrow VARCHAR(120) DEFAULT '',
  summary TEXT,
  body LONGTEXT CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`body`)),
  cta_label VARCHAR(160) DEFAULT '',
  cta_href VARCHAR(500) DEFAULT '/contact',
  related_post_slugs LONGTEXT CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`related_post_slugs`)),
  sort_order INT NOT NULL DEFAULT 0,
  published TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS inspiration_months (
  id INT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(40) NOT NULL UNIQUE,
  name VARCHAR(40) NOT NULL,
  climate VARCHAR(255) DEFAULT '',
  summary TEXT,
  highlights LONGTEXT CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`highlights`)),
  best_for LONGTEXT CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`best_for`)),
  sort_order INT NOT NULL DEFAULT 0,
  published TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Rename legacy Nyungwe slug if present
UPDATE destinations SET slug = 'nyungwe-national-park', name = 'Nyungwe National Park' WHERE slug = 'nyungwe-forest';

-- 2) Destinations
INSERT INTO destinations (slug, name, summary, body, highlights, best_for, park_match, sort_order, published) VALUES
('volcanoes-national-park', 'Volcanoes National Park', 'Rwanda''s northwest Virunga slopes -- mountain gorilla trekking, golden monkeys, and misted volcanic peaks.', '["Volcanoes National Park covers the Rwandan side of the Virunga massif near Musanze, about a 2.5-hour drive from Kigali. Habituated mountain gorilla families live in bamboo and montane forest; each trek is limited and guided by park rangers.", "Beyond gorilla trekking, the park offers golden monkey walks, the Dian Fossey / Karisoke story, and crater views across Bisoke and Karisimbi."]', '["Mountain gorilla trekking with RDB rangers", "Golden monkey walks in bamboo forest", "Base in Musanze with private transfers", "Optional cultural visits around the park"]', '["First-time gorilla trekkers", "Photography", "Short luxury breaks"]', '["Volcanoes", "Virunga", "Musanze"]', 10, 1),
('nyungwe-national-park', 'Nyungwe National Park', 'UNESCO-listed Albertine Rift rainforest in southwest Rwanda -- chimpanzees, 13 primates, and East Africa''s canopy walkway.', '["Nyungwe National Park protects about 1,019 km2 of montane rainforest in Rwanda''s southwest, contiguous with Burundi''s Kibira National Park. It is a UNESCO World Heritage Site known for chimpanzee tracking, colobus monkeys, orchids, and nearly 300 bird species.", "Chimpanzee communities (Cyamudongo, Mayebe, Gisovu) are tracked in small groups from Uwinka and Gisakura. The canopy walkway near Uwinka is roughly 160 m long and up to about 70 m above the forest floor. Reach Nyungwe in about 5-6 hours by road from Kigali (~225 km) or via Kamembe Airport."]', '["Chimpanzee tracking (max 8 guests per community)", "Canopy walkway from Uwinka (about 160 m / up to 70 m)", "13 primate species and Albertine Rift birdlife", "Easy pairing with Lake Kivu lodges"]', '["Primate lovers", "Birders", "Forest hikers"]', '["Nyungwe", "Nyungwe Forest", "Nyungwe National Park"]', 20, 1),
('akagera-national-park', 'Akagera National Park', 'Rwanda''s only Big Five savannah park -- lakes, wetlands, and game drives along the Tanzania border.', '["Akagera National Park sits in northeastern Rwanda along the Akagera River (~1,122 km2). Lions were reintroduced in 2015 and rhinos restored the Big Five.", "Boat safaris on Lake Ihema reveal hippos, crocodiles, and rich waterbird life. The park is about a 2-2.5 hour drive from Kigali."]', '["Big Five game drives (lions and rhinos restored)", "Boat safari on Lake Ihema", "500+ bird species across wetlands and plains", "Short drive from Kigali"]', '["Wildlife photography", "Family safaris", "Rwanda grand circuits"]', '["Akagera"]', 30, 1),
('kigali', 'Kigali', 'Rwanda''s hillside capital -- Genocide Memorial, markets, craft, and the gateway to every park.', '["Kigali is where almost every Rwanda safari begins and ends: airport arrivals, hillside neighbourhoods, and a calm urban pace before the parks.", "Transfers: Volcanoes ~2.5 hrs, Akagera ~2-2.5 hrs, Nyungwe ~5-6 hrs (or Kamembe flight)."]', '["Airport arrivals and hotel stays", "Kigali Genocide Memorial and cultural visits", "Craft markets and local dining", "Gateway to Volcanoes, Nyungwe and Akagera"]', '["City add-ons", "First nights in Rwanda", "Culture-focused days"]', '["Kigali", "Multiple"]', 40, 1),
('musanze', 'Musanze', 'Gateway town to Volcanoes National Park -- park HQ, lodges, and early gorilla trek departures.', '["Musanze (formerly Ruhengeri) sits at the foot of the Virungas and is the practical base for gorilla trekking."]', '["Closest base for gorilla trekking", "Lodge options for every budget tier", "Easy golden monkey day trips", "Scenic drive from Kigali (~2.5 hours)"]', '["Gorilla trek bases", "Multi-night northwest stays"]', '["Volcanoes", "Musanze"]', 50, 1),
('lake-kivu', 'Lake Kivu', 'Africa''s Great Lakes shoreline -- Rubavu, Karongi, and Rusizi for rest between park days.', '["Lake Kivu forms Rwanda''s western edge with shoreline towns such as Rubavu, Karongi, and Rusizi -- ideal between Nyungwe and the northwest."]', '["Shoreline lodges in Rubavu, Karongi and Rusizi", "Kayak and lake activities", "Natural bridge between Nyungwe and Volcanoes", "Relaxed pace after trekking"]', '["Honeymoons", "Recovery days", "Scenic Rwanda circuits"]', '["Kivu", "Lake Kivu", "Multiple"]', 60, 1),
('bwindi', 'Bwindi Impenetrable National Park', 'Uganda''s UNESCO gorilla forest -- dense afromontane rainforest across the border from Rwanda.', '["Bwindi Impenetrable National Park in southwestern Uganda shelters roughly half of the world''s remaining mountain gorillas across sectors such as Buhoma, Ruhija, Rushaga, and Nkuringo."]', '["Second gorilla trek option in Uganda", "UNESCO World Heritage rainforest", "Multiple trek sectors and lodge bases", "Combinable with Queen Elizabeth NP"]', '["Multi-country gorilla trips", "Experienced trekkers"]', '["Uganda", "Bwindi", "Rwanda, Uganda"]', 70, 1),
('queen-elizabeth', 'Queen Elizabeth National Park', 'Uganda''s classic safari park -- Kazinga Channel boats, crater lakes, and Ishasha''s tree-climbing lions.', '["Queen Elizabeth National Park stretches between Lakes Edward and George. Kazinga Channel boat safaris and Ishasha''s tree-climbing lions are signature experiences."]', '["Kazinga Channel boat safari", "Game drives and crater lake scenery", "Ishasha sector tree-climbing lions", "Smooth East Africa routing"]', '["Uganda extensions", "Mixed wildlife itineraries"]', '["Queen Elizabeth", "Uganda", "Ishasha"]', 80, 1),
('masai-mara', 'Maasai Mara', 'Kenya''s iconic plains reserve -- big cats, elephants, and the Great Migration seasons.', '["The Maasai Mara National Reserve is the open-sky counterpart to Rwanda''s forests -- strong from July through October for migration viewing."]', '["Big cat and plains game viewing", "Seasonal Great Migration windows", "Fly-in or road connections from Rwanda/Uganda", "Ideal after gorilla and chimp days"]', '["East Africa combos", "Classic safari dreams"]', '["Masai Mara", "Maasai Mara", "Kenya", "Mara"]', 90, 1),
('golden-monkey-trails', 'Golden Monkey Trails', 'Bamboo forests inside Volcanoes National Park -- colourful troops and a perfect gorilla add-on.', '["Golden monkeys live in bamboo stands within Volcanoes National Park -- an excellent second morning from the same Musanze base."]', '["Habituated golden monkey groups", "Bamboo forest walks in Volcanoes NP", "Ideal gorilla trek add-on", "Based from Musanze lodges"]', '["Families", "Primate enthusiasts", "Photography"]', '["Volcanoes", "Golden", "Golden monkey"]', 100, 1),
('gishwati-mukura', 'Gishwati-Mukura National Park', 'Rwanda''s regenerating Albertine forest corridor -- chimps, hiking, and quieter trails in the west.', '["Gishwati-Mukura National Park protects regenerating forest in Western Province -- quieter trails and a regenerative-conservation angle near Lake Kivu."]', '["Quieter forest trails than Nyungwe", "Chimpanzee and primate habitat", "Conservation-focused travel", "Link between northwest Rwanda and Lake Kivu"]', '["Conservation travellers", "Off-the-beaten-path Rwanda"]', '["Gishwati", "Mukura", "Multiple"]', 110, 1),
('virunga-massif', 'Virunga Massif', 'The volcanic chain shared by Rwanda, Uganda, and DRC -- mist, peaks, and mountain gorilla habitat.', '["The Virunga massif is the ecological spine of the region. From Rwanda we experience it through Volcanoes National Park, with optional Uganda extensions."]', '["Volcanic skyline and mist forests", "Mountain gorilla habitat across borders", "Multi-country Virunga itineraries", "Dramatic photography landscapes"]', '["Landscape lovers", "Regional gorilla journeys"]', '["Volcanoes", "Virunga"]', 120, 1)
ON DUPLICATE KEY UPDATE
  name = VALUES(name),
  summary = VALUES(summary),
  body = VALUES(body),
  highlights = VALUES(highlights),
  best_for = VALUES(best_for),
  park_match = VALUES(park_match),
  sort_order = VALUES(sort_order),
  published = VALUES(published);

-- 3) Regions
INSERT INTO destination_regions (slug, name, summary, body, destination_slugs, sort_order, published) VALUES
('rwanda', 'Rwanda', 'Compact, beautifully organised safaris across forests, volcanoes, and savannah.', '["Rwanda packs extraordinary diversity into short distances: gorilla mist, chimpanzee rainforest, and Big Five savannah -- all reachable from Kigali."]', '["volcanoes-national-park", "nyungwe-national-park", "akagera-national-park", "kigali", "musanze", "lake-kivu", "golden-monkey-trails", "gishwati-mukura", "virunga-massif"]', 10, 1),
('volcanoes-northwest', 'Volcanoes & Northwest', 'Gorilla and golden monkey country beneath the Virunga peaks.', '["The northwest is Rwanda''s primate heartland: Volcanoes National Park and Musanze lodges."]', '["volcanoes-national-park", "musanze", "golden-monkey-trails", "virunga-massif"]', 20, 1),
('nyungwe-southwest', 'Nyungwe & Southwest', 'Rainforest chimps, canopy walks, tea country, and Lake Kivu shores.', '["Southwest Rwanda centres on Nyungwe National Park, with Lake Kivu and Gishwati-Mukura nearby."]', '["nyungwe-national-park", "lake-kivu", "gishwati-mukura"]', 30, 1),
('akagera-east', 'Akagera & East', 'Big Five game drives, Lake Ihema boats, and open savannah horizons.', '["Eastern Rwanda''s Akagera National Park delivers classic savannah safari along the wetlands."]', '["akagera-national-park"]', 40, 1),
('uganda', 'Uganda', 'Gorilla forests and classic savannah parks across the border.', '["Uganda extends your journey with Bwindi Impenetrable National Park and Queen Elizabeth National Park."]', '["bwindi", "queen-elizabeth"]', 50, 1),
('kenya', 'Kenya', 'Iconic plains safaris to pair with your Rwanda primate days.', '["Kenya''s Maasai Mara completes many East Africa dreams."]', '["masai-mara"]', 60, 1),
('east-africa', 'East Africa Combos', 'Seamless multi-country journeys across Rwanda, Uganda, and Kenya.', '["Combine gorilla trekking with Uganda forests and Kenya''s Mara."]', '["volcanoes-national-park", "bwindi", "queen-elizabeth", "masai-mara", "kigali"]', 70, 1)
ON DUPLICATE KEY UPDATE
  name = VALUES(name),
  summary = VALUES(summary),
  body = VALUES(body),
  destination_slugs = VALUES(destination_slugs),
  sort_order = VALUES(sort_order),
  published = VALUES(published);

-- 4) Inspiration links
DELETE FROM inspiration_links
WHERE href IN (
  '/inspiration',
  '/inspiration/how-to-prepare-for-gorilla-trekking',
  '/inspiration/short-breaks',
  '/tours',
  '/inspiration/best-time-to-visit',
  '/inspiration/when',
  '/inspiration/conservation',
  '/gallery'
);

INSERT INTO inspiration_links (label, href, sort_order, published) VALUES
('All safari stories', '/inspiration', 10, 1),
('How to prepare for gorilla trekking', '/inspiration/how-to-prepare-for-gorilla-trekking', 20, 1),
('Short safari breaks', '/inspiration/short-breaks', 30, 1),
('Trip finder', '/tours', 40, 1),
('Best time to visit Rwanda', '/inspiration/best-time-to-visit', 50, 1),
('Where''s hot, when?', '/inspiration/when', 60, 1),
('Conservation notes', '/inspiration/conservation', 70, 1),
('Travel gallery', '/gallery', 80, 1);

-- 5) Inspiration topics
INSERT INTO inspiration_topics (slug, title, eyebrow, summary, body, cta_label, cta_href, related_post_slugs, sort_order, published) VALUES
('short-breaks', 'Short safari breaks in Rwanda', '3-5 day ideas', 'Rwanda is compact -- you can lock eyes with a silverback and still be back in Kigali within a long weekend.', '["A short break works best when the gorilla permit is locked in first.", "Popular shapes: 3 days focused on gorilla trekking; 4-5 days adding chimpanzees in Nyungwe National Park or Akagera."]', 'Plan a short break', '/contact', '["how-to-prepare-for-gorilla-trekking"]', 10, 1),
('best-time-to-visit', 'Best time to visit Rwanda', 'Seasons & permits', 'Gorilla trekking runs year-round. Dry months are easiest underfoot; green season rewards you with quieter trails.', '["June-September offers the firmest trails and clearest volcano views.", "December-February is another excellent window for primates and Akagera."]', 'Browse month-by-month ideas', '/inspiration/when', '["how-to-prepare-for-gorilla-trekking"]', 20, 1),
('conservation', 'Conservation notes from the mist', 'Travel that gives back', 'Every gorilla permit funds park protection and community projects.', '["Mountain gorilla tourism is one of conservation''s rare success stories.", "On every trek we follow strict distance and group-size rules and leave no trace."]', 'Talk conservation travel', '/contact', '[]', 30, 1)
ON DUPLICATE KEY UPDATE
  title = VALUES(title),
  eyebrow = VALUES(eyebrow),
  summary = VALUES(summary),
  body = VALUES(body),
  cta_label = VALUES(cta_label),
  cta_href = VALUES(cta_href),
  related_post_slugs = VALUES(related_post_slugs),
  sort_order = VALUES(sort_order),
  published = VALUES(published);

-- 6) Inspiration months
INSERT INTO inspiration_months (slug, name, climate, summary, highlights, best_for, sort_order, published) VALUES
('january', 'January', 'Short dry season -- warm days, clearer trails', 'January is a strong month for gorilla trekking: paths are firmer after the short rains.', '["Reliable gorilla and golden monkey walks", "Good road conditions into the Virungas", "Comfortable lodge availability"]', '["Gorilla trekking", "First-time Rwanda visits", "Photography"]', 1, 1),
('february', 'February', 'Warm and mostly dry', 'February continues the short dry season -- excellent for combining primates with Akagera.', '["Clear mornings for forest photography", "Easy pairing with Akagera wildlife", "Quieter lodges than June-August"]', '["Primate + savannah combos", "Couples", "Short itineraries"]', 2, 1),
('march', 'March', 'Long rains begin -- lush forests', 'March brings greener hills and fewer crowds. Treks still run daily.', '["Lush Virunga scenery", "Lower visitor numbers", "Great value on lodges"]', '["Photographers", "Flexible travelers", "Conservation-minded trips"]', 3, 1),
('april', 'April', 'Peak of the long rains', 'April is green and intimate. Pack proper rain gear -- wildlife encounters feel unhurried.', '["Quietest gorilla trekking days", "Lowest lodge rates of the year", "Birdlife especially active"]', '["Birding", "Private treks", "Budget-conscious luxury"]', 4, 1),
('may', 'May', 'Rains easing -- forests still lush', 'May sits between seasons: trails remain soft, but clear spells return.', '["Beautiful post-rain light", "Good gorilla availability", "Smooth transition into dry season"]', '["Family safaris", "Photography", "Extended Rwanda circuits"]', 5, 1),
('june', 'June', 'Long dry season begins', 'June opens peak season. Trails firm up and gorilla permits are in high demand.', '["Excellent trekking conditions", "Peak wildlife viewing in Akagera", "Reliable logistics across parks"]', '["Classic gorilla safaris", "Multi-park itineraries", "First-timers"]', 6, 1),
('july', 'July', 'Cool, dry, and popular', 'July is one of the busiest and most reliable months for gorilla trekking.', '["Best trail conditions of the year", "Clear volcano views", "Prime chimpanzee tracking too"]', '["Peak-season travelers", "Families", "Photography workshops"]', 7, 1),
('august', 'August', 'Dry and busy -- book early', 'August mirrors July: dry forests, strong demand for permits, excellent savannah viewing.', '["Firm forest floors", "High success rates for sightings", "Ideal for packed itineraries"]', '["Bucket-list gorilla trips", "East Africa combos", "Groups"]', 8, 1),
('september', 'September', 'Dry season winds down', 'September still offers dry-season comfort with slightly softer demand.', '["Great weather with fewer peak crowds", "Strong chimpanzee tracking", "Beautiful late-dry light"]', '["Couples", "Mixed wildlife trips", "Repeat visitors"]', 9, 1),
('october', 'October', 'Short rains return', 'October greens the hills again with dramatic skies and excellent birding.', '["Lush landscapes returning", "Good lodge availability", "Soft light for forest photography"]', '["Birders", "Photographers", "Short breaks"]', 10, 1),
('november', 'November', 'Short rains -- green and quieter', 'November is quieter and vividly green. Gorilla and chimp walks continue every day.', '["Fewer visitors on the trails", "Attractive shoulder-season rates", "Rich forest atmosphere"]', '["Quiet treks", "Honeymoons", "Conservation travel"]', 11, 1),
('december', 'December', 'Short dry season returns late month', 'Early December can still be wet; later weeks dry out for festive-season travel.', '["Festive-season gorilla trips", "Improving trail conditions late month", "Combine with Kigali city time"]', '["Holiday travel", "Families", "Year-end safaris"]', 12, 1)
ON DUPLICATE KEY UPDATE
  name = VALUES(name),
  climate = VALUES(climate),
  summary = VALUES(summary),
  highlights = VALUES(highlights),
  best_for = VALUES(best_for),
  sort_order = VALUES(sort_order),
  published = VALUES(published);

-- 7) Update existing tours / posts / gallery / settings

UPDATE tours
SET park = 'Nyungwe National Park'
WHERE park IN ('Nyungwe Forest', 'Nyungwe Forest National Park')
   OR slug = 'chimp-trekking';

UPDATE tours
SET long_description = REPLACE(
  REPLACE(IFNULL(long_description, ''), 'Nyungwe Forest National Park', 'Nyungwe National Park'),
  'Nyungwe Forest',
  'Nyungwe National Park'
)
WHERE IFNULL(long_description, '') LIKE '%Nyungwe Forest%';

UPDATE tours
SET highlights = REPLACE(
  REPLACE(CONVERT(highlights USING utf8mb4), 'Nyungwe Forest', 'Nyungwe National Park'),
  'Masai Mara',
  'Maasai Mara'
)
WHERE CONVERT(highlights USING utf8mb4) LIKE '%Nyungwe Forest%'
   OR CONVERT(highlights USING utf8mb4) LIKE '%Masai Mara%';

UPDATE tours
SET itinerary = REPLACE(
  REPLACE(CONVERT(itinerary USING utf8mb4), 'Nyungwe Forest', 'Nyungwe National Park'),
  'Masai Mara',
  'Maasai Mara'
)
WHERE CONVERT(itinerary USING utf8mb4) LIKE '%Nyungwe Forest%'
   OR CONVERT(itinerary USING utf8mb4) LIKE '%Masai Mara%';

UPDATE tours
SET gallery = REPLACE(
  REPLACE(CONVERT(gallery USING utf8mb4), 'Nyungwe Forest', 'Nyungwe National Park'),
  'Masai Mara',
  'Maasai Mara'
)
WHERE CONVERT(gallery USING utf8mb4) LIKE '%Nyungwe Forest%'
   OR CONVERT(gallery USING utf8mb4) LIKE '%Masai Mara%';

UPDATE tours
SET
  description = REPLACE(IFNULL(description, ''), 'Masai Mara', 'Maasai Mara'),
  long_description = REPLACE(IFNULL(long_description, ''), 'Masai Mara', 'Maasai Mara')
WHERE slug = 'east-africa-combo';

UPDATE tours
SET park = 'Nyungwe National Park & Akagera'
WHERE slug = 'birding-safari';

UPDATE tours
SET
  park = 'Nyungwe National Park',
  long_description = 'Nyungwe National Park is one of Africa''s oldest rainforests -- a UNESCO-listed Albertine Rift forest where chimpanzees, colobus monkeys, and nearly 300 bird species thrive. Follow experienced trackers through moss-covered trails as chimpanzee calls echo through the canopy. The experience is raw, immersive, and unlike anything on the savanna.',
  highlights = '["Track wild chimpanzees in ancient montane rainforest","Canopy walkway -- up to 70m above the forest floor","13 primate species including colobus monkeys","Nearly 300 bird species for enthusiasts","Tea plantation visits in surrounding highlands"]'
WHERE slug = 'chimp-trekking';

UPDATE posts
SET
  title = REPLACE(IFNULL(title, ''), 'Nyungwe Forest', 'Nyungwe National Park'),
  excerpt = REPLACE(IFNULL(excerpt, ''), 'Nyungwe Forest', 'Nyungwe National Park'),
  body = REPLACE(
    REPLACE(IFNULL(body, ''), 'Nyungwe Forest National Park', 'Nyungwe National Park'),
    'Nyungwe Forest',
    'Nyungwe National Park'
  )
WHERE IFNULL(title, '') LIKE '%Nyungwe%'
   OR IFNULL(excerpt, '') LIKE '%Nyungwe%'
   OR IFNULL(body, '') LIKE '%Nyungwe%';

UPDATE gallery_images
SET alt = REPLACE(IFNULL(alt, ''), 'Nyungwe Forest', 'Nyungwe National Park')
WHERE IFNULL(alt, '') LIKE '%Nyungwe%';

UPDATE settings
SET setting_value = 'Explore Destinations'
WHERE setting_key = 'hero_cta'
  AND setting_value IN ('Explore Our Tours', 'Explore Tours');

-- Done
SELECT 'OK: destinations' AS step, COUNT(*) AS total FROM destinations;
SELECT 'OK: regions' AS step, COUNT(*) AS total FROM destination_regions;
SELECT 'OK: inspiration_links' AS step, COUNT(*) AS total FROM inspiration_links;
SELECT slug, park FROM tours WHERE slug IN ('chimp-trekking','birding-safari','rwanda-grand');
