import { useState } from "react";
import { Star, Play, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { testimonials, content } from "@/config";
import type { Testimonial } from "@/config/testimonials";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

const TINTS = [
  { bg: "#FBE3E4", fg: "#A3364A" },
  { bg: "#ECE4F6", fg: "#5B3E8C" },
  { bg: "#FCE4D6", fg: "#9A4520" },
  { bg: "#DDEEF7", fg: "#1F5F86" },
  { bg: "#E2EFE3", fg: "#2B6A43" },
  { bg: "#FCEBCB", fg: "#8F5406" },
];

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");

const PER_PAGE = 3;

const Testimonials = () => {
  const [page, setPage] = useState(0);
  const [activeVideo, setActiveVideo] = useState<Testimonial | null>(null);
  const rating = content.testimonials.trustIndicators.rating.value;
  const pages = Math.max(1, Math.ceil(testimonials.length / PER_PAGE));
  const visible = testimonials.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE);

  return (
    <section id="reviews" className="bg-deep text-white scroll-mt-20">
      <span id="testimonials" className="block relative -top-20" aria-hidden="true" />
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-16 md:py-20 flex flex-col gap-9">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div className="flex flex-col gap-2.5">
            <h2 className="m-0 font-heading font-bold text-3xl md:text-[44px] leading-[1.12] text-white">What patients say</h2>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-heading font-bold text-[30px] text-amber">{rating}</span>
              <span className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="w-[18px] h-[18px] fill-amber text-amber" aria-hidden="true" />
                ))}
              </span>
              <span className="text-[15px] text-on-deep-muted">Google rating</span>
            </div>
          </div>
          {pages > 1 && (
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setPage((p) => (p - 1 + pages) % pages)}
                aria-label="Previous reviews"
                className="w-12 h-12 rounded-full border-[1.5px] border-white/40 flex items-center justify-center hover:bg-white/10 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className="text-sm text-on-deep-muted tabular-nums" aria-live="polite">
                {page + 1} / {pages}
              </span>
              <button
                type="button"
                onClick={() => setPage((p) => (p + 1) % pages)}
                aria-label="Next reviews"
                className="w-12 h-12 rounded-full bg-amber text-[#1F1A10] flex items-center justify-center hover:brightness-95 transition"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[18px]">
          {visible.map((t, i) => {
            const tint = TINTS[(page * PER_PAGE + i) % TINTS.length];
            const isVideo = t.type === "facebook-video" && !!t.facebookEmbedUrl;
            return (
              <figure key={t.id} className="m-0 bg-white text-foreground rounded-[22px] p-6 md:p-[26px] flex flex-col gap-3.5">
                <span className="flex gap-0.5" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: t.rating }).map((_, k) => (
                    <Star key={k} className="w-4 h-4 fill-gold text-gold" aria-hidden="true" />
                  ))}
                </span>
                {isVideo && (
                  <button
                    type="button"
                    onClick={() => setActiveVideo(t)}
                    className="relative w-full aspect-video rounded-xl overflow-hidden bg-secondary flex items-center justify-center group"
                    aria-label={`Watch ${t.name}'s video review`}
                  >
                    {t.thumbnailUrl && <img src={t.thumbnailUrl} alt="" className="absolute inset-0 w-full h-full object-cover" />}
                    <span className="relative w-14 h-14 rounded-full bg-primary text-white flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Play className="w-6 h-6 ml-1" />
                    </span>
                  </button>
                )}
                <blockquote className="m-0 text-base leading-relaxed flex-1 line-clamp-[8]">“{t.text}”</blockquote>
                <figcaption className="flex items-center gap-3 border-t border-border pt-3.5">
                  <span
                    className="w-[42px] h-[42px] rounded-full font-semibold flex items-center justify-center shrink-0"
                    style={{ background: tint.bg, color: tint.fg }}
                  >
                    {initials(t.name)}
                  </span>
                  <span className="flex flex-col leading-snug min-w-0">
                    <span className="font-semibold text-[15px]">{t.name}</span>
                    <span className="text-[13px] text-muted-foreground">
                      {t.location}
                      {t.googleReviewUrl ? (
                        <>
                          {" · "}
                          <a href={t.googleReviewUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-primary hover:underline">
                            Google review <ExternalLink className="w-3 h-3" />
                          </a>
                        </>
                      ) : isVideo ? (
                        " · Video review"
                      ) : null}
                    </span>
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      <Dialog open={!!activeVideo} onOpenChange={(open) => !open && setActiveVideo(null)}>
        <DialogContent aria-describedby={undefined} className="max-w-lg p-4">
          <DialogTitle className="text-base">{activeVideo ? `${activeVideo.name} — video review` : "Video review"}</DialogTitle>
          {activeVideo?.facebookEmbedUrl && (
            <div className="aspect-square w-full max-w-[476px] mx-auto">
              <iframe
                src={activeVideo.facebookEmbedUrl}
                title={`${activeVideo.name} video review`}
                className="w-full h-full rounded-lg border-0"
                scrolling="no"
                allowFullScreen
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Testimonials;
