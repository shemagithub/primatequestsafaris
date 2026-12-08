import { Router } from "express";
import { query } from "../config/db.js";
import {
  asyncHandler,
  linesToArray,
  mapDestination,
  mapDestinationRegion,
  mapInspirationLink,
  mapInspirationMonth,
  mapInspirationTopic,
  slugify,
  toBool,
} from "../utils/helpers.js";

const router = Router();

function asJson(value, fallback) {
  if (Array.isArray(value) || (value && typeof value === "object")) return JSON.stringify(value);
  if (typeof value === "string" && value.trim()) {
    try {
      JSON.parse(value);
      return value;
    } catch {
      return JSON.stringify(fallback);
    }
  }
  return JSON.stringify(fallback);
}

function bodyLines(value) {
  if (Array.isArray(value)) return value.map((item) => String(item || "").trim()).filter(Boolean);
  return String(value || "")
    .split(/\n+/)
    .map((item) => item.trim())
    .filter(Boolean);
}

/** ---------- Destinations ---------- */
router.get(
  "/destinations",
  asyncHandler(async (_req, res) => {
    const rows = await query("SELECT * FROM destinations ORDER BY sort_order ASC, id ASC");
    res.json(rows.map((row) => mapDestination(row, { includeUnpublished: true })));
  }),
);

router.post(
  "/destinations",
  asyncHandler(async (req, res) => {
    const body = req.body || {};
    const slug = slugify(body.slug || body.name);
    if (!slug || !body.name) return res.status(400).json({ error: "Name is required." });
    const result = await query(
      `INSERT INTO destinations
        (slug, name, summary, body, highlights, best_for, park_match, sort_order, published)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        slug,
        String(body.name).trim(),
        body.summary || "",
        asJson(bodyLines(body.body), []),
        asJson(linesToArray(body.highlights), []),
        asJson(linesToArray(body.bestFor || body.best_for), []),
        asJson(linesToArray(body.parkMatch || body.park_match), []),
        Number(body.sortOrder || body.sort_order || 0),
        toBool(body.published ?? true) ? 1 : 0,
      ],
    );
    const rows = await query("SELECT * FROM destinations WHERE id = ?", [result.insertId]);
    res.json(mapDestination(rows[0], { includeUnpublished: true }));
  }),
);

router.put(
  "/destinations/:id",
  asyncHandler(async (req, res) => {
    const body = req.body || {};
    const existing = await query("SELECT * FROM destinations WHERE id = ? LIMIT 1", [req.params.id]);
    if (!existing[0]) return res.status(404).json({ error: "Destination not found." });
    const slug = slugify(body.slug || body.name || existing[0].slug);
    await query(
      `UPDATE destinations SET
        slug=?, name=?, summary=?, body=?, highlights=?, best_for=?, park_match=?, sort_order=?, published=?
       WHERE id=?`,
      [
        slug,
        String(body.name || existing[0].name).trim(),
        body.summary ?? existing[0].summary,
        asJson(bodyLines(body.body ?? existing[0].body), []),
        asJson(linesToArray(body.highlights ?? existing[0].highlights), []),
        asJson(linesToArray(body.bestFor || body.best_for || existing[0].best_for), []),
        asJson(linesToArray(body.parkMatch || body.park_match || existing[0].park_match), []),
        Number(body.sortOrder ?? body.sort_order ?? existing[0].sort_order ?? 0),
        toBool(body.published ?? existing[0].published) ? 1 : 0,
        req.params.id,
      ],
    );
    const rows = await query("SELECT * FROM destinations WHERE id = ?", [req.params.id]);
    res.json(mapDestination(rows[0], { includeUnpublished: true }));
  }),
);

router.delete(
  "/destinations/:id",
  asyncHandler(async (req, res) => {
    await query("DELETE FROM destinations WHERE id = ?", [req.params.id]);
    res.json({ ok: true });
  }),
);

/** ---------- Regions ---------- */
router.get(
  "/destination-regions",
  asyncHandler(async (_req, res) => {
    const rows = await query("SELECT * FROM destination_regions ORDER BY sort_order ASC, id ASC");
    res.json(rows.map((row) => mapDestinationRegion(row, { includeUnpublished: true })));
  }),
);

router.post(
  "/destination-regions",
  asyncHandler(async (req, res) => {
    const body = req.body || {};
    const slug = slugify(body.slug || body.name);
    if (!slug || !body.name) return res.status(400).json({ error: "Name is required." });
    const result = await query(
      `INSERT INTO destination_regions
        (slug, name, summary, body, destination_slugs, sort_order, published)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        slug,
        String(body.name).trim(),
        body.summary || "",
        asJson(bodyLines(body.body), []),
        asJson(linesToArray(body.destinationSlugs || body.destination_slugs), []),
        Number(body.sortOrder || 0),
        toBool(body.published ?? true) ? 1 : 0,
      ],
    );
    const rows = await query("SELECT * FROM destination_regions WHERE id = ?", [result.insertId]);
    res.json(mapDestinationRegion(rows[0], { includeUnpublished: true }));
  }),
);

router.put(
  "/destination-regions/:id",
  asyncHandler(async (req, res) => {
    const body = req.body || {};
    const existing = await query("SELECT * FROM destination_regions WHERE id = ? LIMIT 1", [req.params.id]);
    if (!existing[0]) return res.status(404).json({ error: "Region not found." });
    const slug = slugify(body.slug || body.name || existing[0].slug);
    await query(
      `UPDATE destination_regions SET
        slug=?, name=?, summary=?, body=?, destination_slugs=?, sort_order=?, published=?
       WHERE id=?`,
      [
        slug,
        String(body.name || existing[0].name).trim(),
        body.summary ?? existing[0].summary,
        asJson(bodyLines(body.body ?? existing[0].body), []),
        asJson(
          linesToArray(body.destinationSlugs || body.destination_slugs || existing[0].destination_slugs),
          [],
        ),
        Number(body.sortOrder ?? existing[0].sort_order ?? 0),
        toBool(body.published ?? existing[0].published) ? 1 : 0,
        req.params.id,
      ],
    );
    const rows = await query("SELECT * FROM destination_regions WHERE id = ?", [req.params.id]);
    res.json(mapDestinationRegion(rows[0], { includeUnpublished: true }));
  }),
);

router.delete(
  "/destination-regions/:id",
  asyncHandler(async (req, res) => {
    await query("DELETE FROM destination_regions WHERE id = ?", [req.params.id]);
    res.json({ ok: true });
  }),
);

/** ---------- Inspiration links ---------- */
router.get(
  "/inspiration-links",
  asyncHandler(async (_req, res) => {
    const rows = await query("SELECT * FROM inspiration_links ORDER BY sort_order ASC, id ASC");
    res.json(rows.map((row) => mapInspirationLink(row, { includeUnpublished: true })));
  }),
);

router.post(
  "/inspiration-links",
  asyncHandler(async (req, res) => {
    const body = req.body || {};
    if (!body.label || !body.href) return res.status(400).json({ error: "Label and link URL are required." });
    const result = await query(
      `INSERT INTO inspiration_links (label, href, sort_order, published) VALUES (?, ?, ?, ?)`,
      [
        String(body.label).trim(),
        String(body.href).trim(),
        Number(body.sortOrder || 0),
        toBool(body.published ?? true) ? 1 : 0,
      ],
    );
    const rows = await query("SELECT * FROM inspiration_links WHERE id = ?", [result.insertId]);
    res.json(mapInspirationLink(rows[0], { includeUnpublished: true }));
  }),
);

router.put(
  "/inspiration-links/:id",
  asyncHandler(async (req, res) => {
    const body = req.body || {};
    const existing = await query("SELECT * FROM inspiration_links WHERE id = ? LIMIT 1", [req.params.id]);
    if (!existing[0]) return res.status(404).json({ error: "Link not found." });
    await query(
      `UPDATE inspiration_links SET label=?, href=?, sort_order=?, published=? WHERE id=?`,
      [
        String(body.label || existing[0].label).trim(),
        String(body.href || existing[0].href).trim(),
        Number(body.sortOrder ?? existing[0].sort_order ?? 0),
        toBool(body.published ?? existing[0].published) ? 1 : 0,
        req.params.id,
      ],
    );
    const rows = await query("SELECT * FROM inspiration_links WHERE id = ?", [req.params.id]);
    res.json(mapInspirationLink(rows[0], { includeUnpublished: true }));
  }),
);

router.delete(
  "/inspiration-links/:id",
  asyncHandler(async (req, res) => {
    await query("DELETE FROM inspiration_links WHERE id = ?", [req.params.id]);
    res.json({ ok: true });
  }),
);

/** ---------- Inspiration topics ---------- */
router.get(
  "/inspiration-topics",
  asyncHandler(async (_req, res) => {
    const rows = await query("SELECT * FROM inspiration_topics ORDER BY sort_order ASC, id ASC");
    res.json(rows.map((row) => mapInspirationTopic(row, { includeUnpublished: true })));
  }),
);

router.post(
  "/inspiration-topics",
  asyncHandler(async (req, res) => {
    const body = req.body || {};
    const slug = slugify(body.slug || body.title);
    if (!slug || !body.title) return res.status(400).json({ error: "Title is required." });
    const result = await query(
      `INSERT INTO inspiration_topics
        (slug, title, eyebrow, summary, body, cta_label, cta_href, related_post_slugs, sort_order, published)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        slug,
        String(body.title).trim(),
        body.eyebrow || "",
        body.summary || "",
        asJson(bodyLines(body.body), []),
        body.ctaLabel || body.cta_label || "",
        body.ctaHref || body.cta_href || "/contact",
        asJson(linesToArray(body.relatedPostSlugs || body.related_post_slugs), []),
        Number(body.sortOrder || 0),
        toBool(body.published ?? true) ? 1 : 0,
      ],
    );
    const rows = await query("SELECT * FROM inspiration_topics WHERE id = ?", [result.insertId]);
    res.json(mapInspirationTopic(rows[0], { includeUnpublished: true }));
  }),
);

router.put(
  "/inspiration-topics/:id",
  asyncHandler(async (req, res) => {
    const body = req.body || {};
    const existing = await query("SELECT * FROM inspiration_topics WHERE id = ? LIMIT 1", [req.params.id]);
    if (!existing[0]) return res.status(404).json({ error: "Topic not found." });
    const slug = slugify(body.slug || body.title || existing[0].slug);
    await query(
      `UPDATE inspiration_topics SET
        slug=?, title=?, eyebrow=?, summary=?, body=?, cta_label=?, cta_href=?, related_post_slugs=?, sort_order=?, published=?
       WHERE id=?`,
      [
        slug,
        String(body.title || existing[0].title).trim(),
        body.eyebrow ?? existing[0].eyebrow,
        body.summary ?? existing[0].summary,
        asJson(bodyLines(body.body ?? existing[0].body), []),
        body.ctaLabel || body.cta_label || existing[0].cta_label,
        body.ctaHref || body.cta_href || existing[0].cta_href,
        asJson(
          linesToArray(body.relatedPostSlugs || body.related_post_slugs || existing[0].related_post_slugs),
          [],
        ),
        Number(body.sortOrder ?? existing[0].sort_order ?? 0),
        toBool(body.published ?? existing[0].published) ? 1 : 0,
        req.params.id,
      ],
    );
    const rows = await query("SELECT * FROM inspiration_topics WHERE id = ?", [req.params.id]);
    res.json(mapInspirationTopic(rows[0], { includeUnpublished: true }));
  }),
);

router.delete(
  "/inspiration-topics/:id",
  asyncHandler(async (req, res) => {
    await query("DELETE FROM inspiration_topics WHERE id = ?", [req.params.id]);
    res.json({ ok: true });
  }),
);

/** ---------- Inspiration months ---------- */
router.get(
  "/inspiration-months",
  asyncHandler(async (_req, res) => {
    const rows = await query("SELECT * FROM inspiration_months ORDER BY sort_order ASC, id ASC");
    res.json(rows.map((row) => mapInspirationMonth(row, { includeUnpublished: true })));
  }),
);

router.post(
  "/inspiration-months",
  asyncHandler(async (req, res) => {
    const body = req.body || {};
    const slug = slugify(body.slug || body.name);
    if (!slug || !body.name) return res.status(400).json({ error: "Month name is required." });
    const result = await query(
      `INSERT INTO inspiration_months
        (slug, name, climate, summary, highlights, best_for, sort_order, published)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        slug,
        String(body.name).trim(),
        body.climate || "",
        body.summary || "",
        asJson(linesToArray(body.highlights), []),
        asJson(linesToArray(body.bestFor || body.best_for), []),
        Number(body.sortOrder || 0),
        toBool(body.published ?? true) ? 1 : 0,
      ],
    );
    const rows = await query("SELECT * FROM inspiration_months WHERE id = ?", [result.insertId]);
    res.json(mapInspirationMonth(rows[0], { includeUnpublished: true }));
  }),
);

router.put(
  "/inspiration-months/:id",
  asyncHandler(async (req, res) => {
    const body = req.body || {};
    const existing = await query("SELECT * FROM inspiration_months WHERE id = ? LIMIT 1", [req.params.id]);
    if (!existing[0]) return res.status(404).json({ error: "Month not found." });
    const slug = slugify(body.slug || body.name || existing[0].slug);
    await query(
      `UPDATE inspiration_months SET
        slug=?, name=?, climate=?, summary=?, highlights=?, best_for=?, sort_order=?, published=?
       WHERE id=?`,
      [
        slug,
        String(body.name || existing[0].name).trim(),
        body.climate ?? existing[0].climate,
        body.summary ?? existing[0].summary,
        asJson(linesToArray(body.highlights ?? existing[0].highlights), []),
        asJson(linesToArray(body.bestFor || body.best_for || existing[0].best_for), []),
        Number(body.sortOrder ?? existing[0].sort_order ?? 0),
        toBool(body.published ?? existing[0].published) ? 1 : 0,
        req.params.id,
      ],
    );
    const rows = await query("SELECT * FROM inspiration_months WHERE id = ?", [req.params.id]);
    res.json(mapInspirationMonth(rows[0], { includeUnpublished: true }));
  }),
);

router.delete(
  "/inspiration-months/:id",
  asyncHandler(async (req, res) => {
    await query("DELETE FROM inspiration_months WHERE id = ?", [req.params.id]);
    res.json({ ok: true });
  }),
);

export default router;
