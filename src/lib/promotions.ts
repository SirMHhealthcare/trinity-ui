/**
 * Promotion (offer) loader.
 *
 * Every folder in src/content/promotions/ is one offer. A folder can contain:
 *   promo.md          – front matter: title, showUntil (YYYY-MM-DD), optional showFrom and link
 *   video.mp4         – shown in the homepage hero in place of the logo (plays silently, sound button)
 *   video-poster.jpg  – optional still frame shown before the video starts
 *   image.jpg         – shown as a pop-up when someone opens the homepage (once per visit)
 *
 * An offer only appears between showFrom and the end of showUntil (India time), then
 * disappears automatically. See src/content/promotions/README.md.
 */
import { parseFrontMatter } from "@/lib/treatments";

export interface Promotion {
  id: string;
  title: string;
  link: string;
  showFrom?: string;
  showUntil: string;
  video?: string;
  videoPoster?: string;
  image?: string;
}

const promoFiles = import.meta.glob("/src/content/promotions/*/promo.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const media = (pattern: Record<string, string>) =>
  Object.fromEntries(Object.entries(pattern).map(([path, url]) => [path.split("/").slice(-2, -1)[0], url]));

const videos = media(
  import.meta.glob("/src/content/promotions/*/video.{mp4,webm}", { import: "default", eager: true }) as Record<string, string>
);
const posters = media(
  import.meta.glob("/src/content/promotions/*/video-poster.{jpg,jpeg,png,webp}", { import: "default", eager: true }) as Record<string, string>
);
const images = media(
  import.meta.glob("/src/content/promotions/*/image.{jpg,jpeg,png,webp}", { import: "default", eager: true }) as Record<string, string>
);

const DATE = /^\d{4}-\d{2}-\d{2}$/;

export const promotions: Promotion[] = Object.entries(promoFiles)
  .map(([path, raw]): Promotion | null => {
    const id = path.split("/").slice(-2, -1)[0];
    const { data } = parseFrontMatter(raw);
    const str = (key: string) => (data[key] === undefined ? "" : String(data[key]).trim());
    const showUntil = str("showUntil");
    const showFrom = str("showFrom");
    if (!DATE.test(showUntil) || (showFrom && !DATE.test(showFrom))) {
      console.error(`[promotions] Skipping "${id}": showUntil/showFrom must be dates like 2026-12-31.`);
      return null;
    }
    if (!videos[id] && !images[id]) {
      console.error(`[promotions] Skipping "${id}": add a video.mp4 and/or image.jpg.`);
      return null;
    }
    return {
      id,
      title: str("title") || "Special offer",
      link: str("link") || "#booking",
      showFrom: showFrom || undefined,
      showUntil,
      video: videos[id],
      videoPoster: posters[id],
      image: images[id],
    };
  })
  .filter((p): p is Promotion => p !== null)
  .sort((a, b) => a.showUntil.localeCompare(b.showUntil));

/** Dates are whole days in India time: showFrom from 00:00, showUntil until 23:59:59. */
const isActive = (p: Promotion, now: Date) =>
  (!p.showFrom || now >= new Date(`${p.showFrom}T00:00:00+05:30`)) &&
  now <= new Date(`${p.showUntil}T23:59:59+05:30`);

/** The offer to show right now (the one ending soonest), or undefined. */
export const getActivePromotion = (now = new Date()) => promotions.find(p => isActive(p, now));

/* ---- Pop-up coordination (so other pop-ups, e.g. WhatsApp, can wait for the offer) ---- */

export const PROMO_SEEN_KEY = "trinity-promo-seen";
export const PROMO_POPUP_CLOSED_EVENT = "trinity:promo-popup-closed";

/** True when the homepage will show the offer pop-up on this visit. */
export const shouldShowPromoPopup = (now = new Date()) => {
  const promo = getActivePromotion(now);
  if (!promo?.image) return false;
  try {
    return sessionStorage.getItem(PROMO_SEEN_KEY) !== promo.id;
  } catch {
    return true;
  }
};
