import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import type { Promotion } from "@/lib/promotions";

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/** Offer video for the hero: plays silently on loop, links to booking, with a sound toggle. */
const PromoVideo = ({ promo }: { promo: Promotion & { video: string } }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [reducedMotion] = useState(prefersReducedMotion);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reducedMotion) return;
    video.muted = true; // required for autoplay on mobile browsers
    video.play().catch(() => {
      /* autoplay blocked: the poster stays visible */
    });
  }, [reducedMotion]);

  const toggleSound = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
    if (!video.muted) video.play().catch(() => {});
  };

  return (
    <div className="relative w-full max-w-xl rounded-3xl overflow-hidden shadow-elevated border border-border bg-card">
      <a href={promo.link} aria-label={promo.title} className="block">
        <video
          ref={videoRef}
          src={promo.video}
          poster={promo.videoPoster}
          className="w-full aspect-video object-cover"
          muted
          loop
          playsInline
          autoPlay={!reducedMotion}
          controls={reducedMotion}
          preload="auto"
          aria-label={promo.title}
        />
      </a>
      {!reducedMotion && (
        <button
          type="button"
          onClick={toggleSound}
          className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 text-xs font-medium text-white backdrop-blur hover:bg-black/75 transition-colors"
          aria-label={muted ? "Turn sound on" : "Turn sound off"}
        >
          {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          {muted ? "Sound" : "Mute"}
        </button>
      )}
    </div>
  );
};

export default PromoVideo;
