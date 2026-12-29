import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { DEFAULT_OG_IMAGE } from "@/lib/treatmentMeta";

export const SITE_URL = "https://trinityhomeopathy.com";

interface PageMetaProps {
  title: string;
  description: string;
  /** Override the canonical URL; defaults to the current route (self-referencing). */
  url?: string;
  ogType?: "website" | "article";
  noindex?: boolean;
  /** Absolute image URL for link previews; defaults to the site-wide share image. */
  image?: string;
  children?: React.ReactNode;
}

/**
 * Single source of truth for per-page head tags.
 * Static tags in index.html carry data-rh="true", so react-helmet-async
 * replaces them instead of duplicating them on every route.
 */
const PageMeta = ({ title, description, url, ogType = "website", noindex, image, children }: PageMetaProps) => {
  const { pathname } = useLocation();
  const path = pathname !== "/" && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  const canonical = url ?? `${SITE_URL}${path}`;

  return (
    <Helmet prioritizeSeoTags>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      {noindex ? <meta name="robots" content="noindex, nofollow" /> : <meta name="robots" content="index, follow" />}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={canonical} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta property="og:image" content={image ?? DEFAULT_OG_IMAGE} />
      {!image && <meta property="og:image:width" content="1200" />}
      {!image && <meta property="og:image:height" content="630" />}
      <meta name="twitter:image" content={image ?? DEFAULT_OG_IMAGE} />
      {children}
    </Helmet>
  );
};

export default PageMeta;
