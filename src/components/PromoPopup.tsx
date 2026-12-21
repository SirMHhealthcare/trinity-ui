import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { getActivePromotion, shouldShowPromoPopup, PROMO_SEEN_KEY, PROMO_POPUP_CLOSED_EVENT } from "@/lib/promotions";

const DELAY_MS = 1500;

/** Shows the active offer's poster once per visit, a moment after the homepage opens. */
const PromoPopup = () => {
  const promo = getActivePromotion();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!shouldShowPromoPopup()) return;
    const timer = window.setTimeout(() => setOpen(true), DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [promo?.id, promo?.image]);

  if (!promo?.image) return null;

  const close = () => {
    setOpen(false);
    try {
      sessionStorage.setItem(PROMO_SEEN_KEY, promo.id);
    } catch {
      /* ignore */
    }
    window.dispatchEvent(new Event(PROMO_POPUP_CLOSED_EVENT));
  };

  return (
    <Dialog open={open} onOpenChange={next => (next ? setOpen(true) : close())}>
      <DialogContent aria-describedby={undefined} className="w-[92vw] max-w-md p-0 overflow-hidden border-0 bg-transparent shadow-none [&>button:last-child]:hidden">
        <DialogTitle className="sr-only">{promo.title}</DialogTitle>
        <a href={promo.link} onClick={close} className="block rounded-2xl overflow-hidden shadow-elevated">
          <img src={promo.image} alt={promo.title} className="w-full h-auto max-h-[85vh] object-contain bg-card" />
        </a>
        <button
          type="button"
          onClick={close}
          className="absolute top-2 right-2 rounded-full bg-black/60 p-1.5 text-white hover:bg-black/75 transition-colors"
          aria-label="Close offer"
        >
          <X className="w-5 h-5" />
        </button>
      </DialogContent>
    </Dialog>
  );
};

export default PromoPopup;
