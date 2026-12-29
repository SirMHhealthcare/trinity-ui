import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";
import { componentTagger } from "lovable-tagger";
import {
  parseFrontMatter,
  resolveTreatmentFields,
  treatmentJsonLd,
  treatmentOgImage,
  treatmentOgImagePath,
  treatmentUrl,
} from "./src/lib/treatmentMeta";

const SITE_URL = "https://trinityhomeopathy.com";
const TREATMENTS_DIR = path.resolve(__dirname, "src/content/treatments");
const IMAGE_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp"];

/** Lists treatment folders and the problems that would stop them appearing on the site. */
const scanTreatments = () => {
  const slugs: string[] = [];
  const problems: string[] = [];
  if (!fs.existsSync(TREATMENTS_DIR)) return { slugs, problems };

  for (const entry of fs.readdirSync(TREATMENTS_DIR, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const slug = entry.name;
    const dir = path.join(TREATMENTS_DIR, slug);
    const contentFile = path.join(dir, "content.md");

    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
      problems.push(`"${slug}": folder name must be lowercase letters, numbers and hyphens (it becomes the URL).`);
    }
    if (!fs.existsSync(contentFile)) {
      problems.push(`"${slug}": missing content.md.`);
    } else if (!/^﻿?---\r?\n[\s\S]*?^\s*title\s*:\s*\S/m.test(fs.readFileSync(contentFile, "utf8"))) {
      problems.push(`"${slug}": content.md needs front matter with a title (see README.md in the treatments folder).`);
    }
    if (!IMAGE_EXTENSIONS.some(ext => fs.existsSync(path.join(dir, `image${ext}`)))) {
      problems.push(`"${slug}": missing card image (image.jpg, image.jpeg, image.png or image.webp).`);
    }
    slugs.push(slug);
  }
  return { slugs: slugs.sort(), problems };
};

const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Replaces the content="" of the one <meta> tag carrying `attr` (e.g. name="description"). */
const setMeta = (html: string, attr: string, value: string) => {
  const pattern = new RegExp(`(<meta\\b[^>]*\\s${attr}[^>]*\\scontent=")[^"]*(")`);
  if (!pattern.test(html)) throw new Error(`index.html has no <meta ${attr}> tag to update`);
  return html.replace(pattern, `$1${escapeHtml(value)}$2`);
};

/**
 * Writes dist/treatment/<slug>.html (and <slug>/index.html) for every treatment, each with that
 * page's own title, description, canonical URL, share tags and structured data, so search engines
 * and link previews see the right tags without running JavaScript. In the browser, react-helmet-async
 * takes over these tags (they carry data-rh="true") rather than adding second copies.
 */
const prerenderTreatmentPages = (outDir: string) => {
  const indexPath = path.join(outDir, "index.html");
  if (!fs.existsSync(indexPath)) return 0;
  const template = fs.readFileSync(indexPath, "utf8");

  // Site-wide structured data minus the homepage-only FAQ
  const ldPattern = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/;
  const ldMatch = template.match(ldPattern);
  if (!ldMatch) throw new Error("index.html has no JSON-LD block to update");
  const siteLd = JSON.parse(ldMatch[1]);
  if (Array.isArray(siteLd["@graph"])) {
    siteLd["@graph"] = siteLd["@graph"].filter((node: { "@type"?: unknown }) => node["@type"] !== "FAQPage");
  }

  let count = 0;
  for (const slug of scanTreatments().slugs) {
    const dir = path.join(TREATMENTS_DIR, slug);
    const imageFile = IMAGE_EXTENSIONS.map((ext) => `image${ext}`).find((f) => fs.existsSync(path.join(dir, f)));
    const contentFile = path.join(dir, "content.md");
    if (!imageFile || !fs.existsSync(contentFile)) continue;

    const { data, body } = parseFrontMatter(fs.readFileSync(contentFile, "utf8"));
    const fields = resolveTreatmentFields(data, body);
    const ext = imageFile.split(".").pop() as string;
    const url = treatmentUrl(slug);
    const image = treatmentOgImage(slug, ext);

    // Publish the card image at a fixed address for link previews
    const ogPath = path.join(outDir, treatmentOgImagePath(slug, ext));
    fs.mkdirSync(path.dirname(ogPath), { recursive: true });
    fs.copyFileSync(path.join(dir, imageFile), ogPath);

    let html = template.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(fields.seoTitle)}</title>`);
    html = setMeta(html, 'name="description"', fields.seoDescription);
    html = setMeta(html, 'property="og:title"', fields.seoTitle);
    html = setMeta(html, 'property="og:description"', fields.seoDescription);
    html = setMeta(html, 'property="og:type"', "article");
    html = setMeta(html, 'property="og:url"', url);
    html = setMeta(html, 'property="og:image"', image);
    html = setMeta(html, 'name="twitter:title"', fields.seoTitle);
    html = setMeta(html, 'name="twitter:description"', fields.seoDescription);
    html = setMeta(html, 'name="twitter:image"', image);
    // The default share image's 1200x630 size doesn't apply to the card image
    html = html.replace(/[ \t]*<meta\b[^>]*property="og:image:(width|height)"[^>]*>\r?\n?/g, "");
    html = html.replace(
      /(<meta\b[^>]*\sname="description"[^>]*>)/,
      `$1\n    <link data-rh="true" rel="canonical" href="${url}" />\n    <meta data-rh="true" name="robots" content="index, follow" />`
    );

    const pageLd = treatmentJsonLd(slug, fields, image)
      .map((item) => `    <script data-rh="true" type="application/ld+json">${JSON.stringify(item)}</script>`)
      .join("\n");
    html = html.replace(
      ldPattern,
      () => `<script type="application/ld+json">${JSON.stringify(siteLd)}</script>\n${pageLd}`
    );

    const flat = path.join(outDir, "treatment", `${slug}.html`);
    fs.mkdirSync(path.dirname(flat), { recursive: true });
    fs.writeFileSync(flat, html);
    fs.mkdirSync(path.join(outDir, "treatment", slug), { recursive: true });
    fs.writeFileSync(path.join(outDir, "treatment", slug, "index.html"), html);
    count++;
  }
  return count;
};

/** Validates treatment folders adds every treatment page to the built sitemap.xml and
 * prerenders each treatment page's head tags (see prerenderTreatmentPages). */
const treatmentsPlugin = (): Plugin => {
  let outDir = "dist";
  return {
    name: "trinity-treatments",
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    buildStart() {
      const { problems } = scanTreatments();
      if (problems.length) {
        this.error(`Treatment content problems:\n  - ${problems.join("\n  - ")}`);
      }
    },
    closeBundle() {
      prerenderTreatmentPages(outDir);
      const sitemapPath = path.join(outDir, "sitemap.xml");
      if (!fs.existsSync(sitemapPath)) return;
      const entries = scanTreatments()
        .slugs.map(
          slug =>
            `  <url>\n    <loc>${SITE_URL}/treatment/${slug}</loc>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>\n`
        )
        .join("");
      const sitemap = fs
        .readFileSync(sitemapPath, "utf8")
        .replace(/[ \t]*<url>\s*<loc>[^<]*\/treatment\/[^<]*<\/loc>[\s\S]*?<\/url>\s*/g, "")
        .replace("</urlset>", `${entries}</urlset>`);
      fs.writeFileSync(sitemapPath, sitemap);
    },
  };
};

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), treatmentsPlugin(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
