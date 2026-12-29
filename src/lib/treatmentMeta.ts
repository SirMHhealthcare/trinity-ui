/**
 * Plain, dependency-free helpers shared by the browser (src/lib/treatments.ts)
 * and the build (vite.config.ts), so a treatment page's title, description and
 * structured data are worked out the same way in both places.
 */

export const SITE_URL = "https://trinityhomeopathy.com";
export const SITE_NAME = "Trinity Homeopathy";

/** Minimal front matter parser: `key: value` lines between --- markers. */
export const parseFrontMatter = (raw: string) => {
  const match = raw.match(/^\uFEFF?---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { data: {} as Record<string, string | number>, body: raw };

  const data: Record<string, string | number> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const field = line.match(/^\s*([A-Za-z][\w-]*)\s*:\s*(.*?)\s*$/);
    if (!field) continue;
    const [, key, value] = field;
    if (value.startsWith('"')) {
      try {
        data[key] = JSON.parse(value);
        continue;
      } catch {
        /* fall through to plain text */
      }
    }
    if (/^-?\d+(\.\d+)?$/.test(value)) data[key] = Number(value);
    else data[key] = value.replace(/^'(.*)'$/, "$1").replace(/^"(.*)"$/, "$1");
  }
  return { data, body: match[2] };
};

/** Markdown inline formatting removed: **bold**, *italic*, [text](link). */
const plain = (text: string) =>
  text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*\s][^*]*)\*/g, "$1")
    .replace(/\s+/g, " ")
    .trim();

/** First normal paragraph of a Markdown body (skips headings and lists). */
const firstParagraph = (body: string) => {
  for (const block of body.split(/\r?\n\s*\r?\n/)) {
    const text = block.trim();
    if (text && !/^(#|[-*•]\s|\d+[.)]\s)/.test(text)) return plain(text);
  }
  return "";
};

/** Cut to at most `max` characters at a word boundary, adding "…" when shortened. */
const clip = (text: string, max = 158) => {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return cut.slice(0, Math.max(cut.lastIndexOf(" "), 40)).replace(/[\s,;:.–-]+$/, "") + "…";
};

/** Descriptions shorter than this fall back to the page's opening paragraph. */
const MIN_DESCRIPTION = 90;

export interface TreatmentFields {
  title: string;
  order: number;
  summary: string;
  cardDetail: string;
  pageTitle: string;
  seoTitle: string;
  seoDescription: string;
  body: string;
}

/** Turns a content.md's front matter + body into the fields the site uses. */
export const resolveTreatmentFields = (data: Record<string, string | number>, rawBody: string): TreatmentFields => {
  const str = (key: string) => (data[key] === undefined ? "" : String(data[key]).trim());
  const title = str("title");
  const summary = str("summary");
  const pageTitle = str("pageTitle") || title;
  const body = rawBody.trim();

  let seoDescription = str("seoDescription");
  if (!seoDescription) {
    seoDescription = summary.length >= MIN_DESCRIPTION ? summary : firstParagraph(body) || summary;
  }

  return {
    title,
    order: typeof data.order === "number" ? data.order : 999,
    summary,
    cardDetail: str("cardDetail") || summary,
    pageTitle,
    seoTitle: str("seoTitle") || `${pageTitle} | ${SITE_NAME}`,
    seoDescription: clip(plain(seoDescription)),
    body,
  };
};

export const treatmentUrl = (id: string) => `${SITE_URL}/treatment/${id}`;

/** Where the build publishes a treatment's card image for link previews. */
export const treatmentOgImagePath = (id: string, ext: string) => `/og/treatment-${id}.${ext.toLowerCase()}`;
export const treatmentOgImage = (id: string, ext: string) => `${SITE_URL}${treatmentOgImagePath(id, ext)}`;

export const DEFAULT_OG_IMAGE = `${SITE_URL}/assets/og-image.jpg`;

/** Structured data for a treatment page: the page itself plus its breadcrumb trail. */
export const treatmentJsonLd = (id: string, f: Pick<TreatmentFields, "pageTitle" | "seoDescription">, imageUrl?: string) => {
  const url = treatmentUrl(id);
  return [
    {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      "@id": `${url}#webpage`,
      name: f.pageTitle,
      description: f.seoDescription,
      url,
      inLanguage: "en-IN",
      ...(imageUrl ? { primaryImageOfPage: imageUrl } : {}),
      about: { "@type": "MedicalCondition", name: f.pageTitle.split(":")[0].trim() },
      isPartOf: { "@type": "WebSite", name: SITE_NAME, url: `${SITE_URL}/` },
      publisher: { "@id": `${SITE_URL}/#business` },
      reviewedBy: { "@id": `${SITE_URL}/#doctor` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Treatments", item: `${SITE_URL}/#treatments` },
        { "@type": "ListItem", position: 3, name: f.pageTitle, item: url },
      ],
    },
  ];
};
