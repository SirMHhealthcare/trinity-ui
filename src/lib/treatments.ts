/**
 * Treatment content loader.
 *
 * Every folder in src/content/treatments/ is one treatment page. A folder needs:
 *   content.md   – front matter (title, summary, ...) + page body in Markdown
 *   image.jpg    – card image (.jpg, .jpeg, .png or .webp)
 *   hero.jpg     – optional banner for the treatment page (falls back to the default)
 *
 * The folder name becomes the URL: src/content/treatments/asthma -> /treatment/asthma
 * Nothing in the code needs editing to add, remove or reorder treatments.
 * See src/content/treatments/README.md for the full format.
 */

import { parseFrontMatter, resolveTreatmentFields, treatmentOgImage } from "@/lib/treatmentMeta";

export { parseFrontMatter };

export interface Treatment {
  /** URL slug, taken from the folder name */
  id: string;
  /** Short name used on cards, breadcrumbs, footer and related links */
  title: string;
  /** Position on the homepage (lower first) */
  order: number;
  /** One-line description shown on the homepage card */
  summary: string;
  /** Extra text shown when a homepage card is expanded */
  cardDetail: string;
  /** Main heading on the treatment page */
  pageTitle: string;
  /** Browser tab / Google title */
  seoTitle: string;
  /** Google / social description */
  seoDescription: string;
  /** Page content in Markdown */
  body: string;
  /** Card image URL */
  image: string;
  /** Optional banner image URL for the treatment page */
  hero?: string;
  /** Absolute URL of the card image used in link previews (copied to /og/ at build time) */
  ogImage: string;
}

const contentFiles = import.meta.glob("/src/content/treatments/*/content.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const imageFiles = import.meta.glob("/src/content/treatments/*/image.{jpg,jpeg,png,webp}", {
  import: "default",
  eager: true,
}) as Record<string, string>;

const heroFiles = import.meta.glob("/src/content/treatments/*/hero.{jpg,jpeg,png,webp}", {
  import: "default",
  eager: true,
}) as Record<string, string>;

const folderOf = (path: string) => path.split("/").slice(-2, -1)[0];

const byFolder = (files: Record<string, string>) =>
  Object.fromEntries(Object.entries(files).map(([path, url]) => [folderOf(path), url]));

const images = byFolder(imageFiles);
const imageExt = Object.fromEntries(
  Object.keys(imageFiles).map((path) => [folderOf(path), path.split(".").pop() as string])
);
const heroes = byFolder(heroFiles);

export const treatments: Treatment[] = Object.entries(contentFiles)
  .map(([path, raw]): Treatment | null => {
    const id = folderOf(path);
    const { data, body } = parseFrontMatter(raw);
    const fields = resolveTreatmentFields(data, body);

    if (!fields.title || !images[id]) {
      console.error(
        `[treatments] Skipping "${id}": ${!fields.title ? "content.md has no title" : "no image.jpg/png/webp in the folder"}.`
      );
      return null;
    }

    return {
      id,
      ...fields,
      image: images[id],
      hero: heroes[id],
      ogImage: treatmentOgImage(id, imageExt[id]),
    };
  })
  .filter((t): t is Treatment => t !== null)
  .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));

export const getTreatment = (id: string | undefined) => treatments.find(t => t.id === id);
