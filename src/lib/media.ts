import heroGorilla from "@/assets/hero-gorilla.jpg";
import rwandaHills from "@/assets/rwanda-hills.jpg";
import chimpNyungwe from "@/assets/chimp-nyungwe.jpg";
import heroVolcanoes from "@/assets/hero-volcanoes.jpg";
import gorillaEyes from "@/assets/gorilla-eyes.jpg";
import goldenMonkey from "@/assets/golden-monkey.jpg";
import trekkersForest from "@/assets/trekkers-forest.jpg";
import rwandaSafari from "@/assets/rwanda-safari.jpg";
import gorillaFamily from "@/assets/gorilla-family.jpg";
import safariLodge from "@/assets/safari-lodge.jpg";
import kigaliSkyline from "@/assets/kigali-skyline.jpg";
import birding from "@/assets/birding.jpg";
import logoAsset from "@/assets/logo.png";
import akageraWildlife from "@/assets/akagera-wildlife.jpg";
import chimpanzeeFace from "@/assets/chimpanzee-face.jpg";
import forestCanopy from "@/assets/forest-canopy.jpg";
import volcanoHike from "@/assets/volcano-hike.jpg";

const rawApi = String(import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

export const API_ORIGIN = rawApi;

/** Seed/stock photos that ship with the frontend when backend /uploads is empty. */
const LOCAL_UPLOADS: Record<string, string> = {
  "hero-gorilla.jpg": heroGorilla,
  "rwanda-hills.jpg": rwandaHills,
  "chimp-nyungwe.jpg": chimpNyungwe,
  "hero-volcanoes.jpg": heroVolcanoes,
  "gorilla-eyes.jpg": gorillaEyes,
  "golden-monkey.jpg": goldenMonkey,
  "trekkers-forest.jpg": trekkersForest,
  "rwanda-safari.jpg": rwandaSafari,
  "gorilla-family.jpg": gorillaFamily,
  "safari-lodge.jpg": safariLodge,
  "kigali-skyline.jpg": kigaliSkyline,
  "birding.jpg": birding,
  "logo.png": logoAsset,
  "akagera-wildlife.jpg": akageraWildlife,
  "chimpanzee-face.jpg": chimpanzeeFace,
  "forest-canopy.jpg": forestCanopy,
  "volcano-hike.jpg": volcanoHike,
};

function uploadBasename(value: string): string | null {
  const cleaned = value.split("?")[0].split("#")[0];
  const match = cleaned.match(/\/uploads\/([^/]+)$/i);
  if (match) return decodeURIComponent(match[1]).toLowerCase();
  return null;
}

export function localUploadFallback(src?: string | null): string {
  if (!src) return "";
  const base = uploadBasename(String(src));
  if (!base) return "";
  return LOCAL_UPLOADS[base] || "";
}

export function mediaUrl(src?: string | null): string {
  if (src == null || src === "") return "";
  const value = String(src).trim();
  if (!value) return "";

  // Prefer bundled stock images over missing backend /uploads files.
  const local = localUploadFallback(value);
  if (local) return local;

  if (/^https?:\/\//i.test(value) || value.startsWith("data:") || value.startsWith("blob:")) {
    return value;
  }
  if (value.startsWith("/assets/") || value.startsWith("/logo")) {
    return value;
  }
  if (API_ORIGIN && value.startsWith("/uploads")) {
    return `${API_ORIGIN}${value}`;
  }
  return value;
}

export function withUploadUrls<T>(value: T): T {
  if (typeof value === "string") return mediaUrl(value) as T;
  if (Array.isArray(value)) return value.map((item) => withUploadUrls(item)) as T;
  if (value && typeof value === "object") {
    const next: Record<string, unknown> = {};
    for (const [key, item] of Object.entries(value as Record<string, unknown>)) {
      next[key] = withUploadUrls(item);
    }
    return next as T;
  }
  return value;
}
