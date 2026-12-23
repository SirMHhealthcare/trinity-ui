import { ShieldCheck, Star, MessageCircle } from "lucide-react";
import { content, clinic, getPrimaryDoctor } from "@/config";
import PromoVideo from "@/components/PromoVideo";
import { getActivePromotion } from "@/lib/promotions";

const Hero = () => {
  const doctor = getPrimaryDoctor();
  const degree = doctor.degree.split(",")[0].trim();
  const promo = getActivePromotion();
  const rating = content.testimonials.trustIndicators.rating.value;
  const followUps =
    clinic.policies.freeFollowupDays === 30 ? "1 month" : `${clinic.policies.freeFollowupDays} days`;

  return (
    <section id="home" className="bg-background overflow-hidden scroll-mt-24">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 pt-10 pb-16 md:pt-14 md:pb-20 flex flex-wrap items-center gap-10 lg:gap-14">
        {/* Text */}
        <div className="flex-[1_1_480px] min-w-0 flex flex-col gap-5 md:gap-6">
          <p className="self-start m-0 text-xs md:text-[13px] font-semibold tracking-[0.06em] uppercase text-primary-foreground bg-primary px-3.5 py-1.5 rounded-full">
            Classical homeopathy · Online across India
          </p>
          <h1 className="m-0 font-heading font-bold text-[36px] sm:text-5xl lg:text-[60px] leading-[1.06] tracking-[-0.01em] text-foreground">
            Long-standing health problems, treated <span className="text-primary">at the root.</span>
          </h1>
          <p className="m-0 text-lg text-muted-foreground max-w-[540px]">
            Personal video consultations with {doctor.name} — {doctor.experience}+ years treating chronic skin, allergy,
            digestive and lifestyle conditions.
          </p>
          <div className="flex flex-wrap gap-3 mt-1">
            <a
              href="#booking"
              className="inline-flex items-center min-h-[54px] px-7 rounded-xl bg-primary text-primary-foreground font-semibold text-[17px] hover:bg-primary/90 transition-colors"
            >
              {promo?.cta ?? "Book video consultation"}
            </a>
            <a
              href={`https://wa.me/${clinic.contact.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 min-h-[54px] px-6 rounded-xl border-[1.5px] border-border text-foreground font-semibold text-[17px] hover:border-primary hover:text-primary transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp
            </a>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-x-8 gap-y-4 mt-3 pt-6 border-t border-border">
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="font-heading font-bold text-[32px] leading-tight text-primary">{rating}</span>
                <span className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="w-4 h-4 fill-gold text-gold" aria-hidden="true" />
                  ))}
                </span>
              </div>
              <span className="text-sm text-muted-foreground">Google rating</span>
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-bold text-[32px] leading-tight text-primary">{doctor.casesTreated}</span>
              <span className="text-sm text-muted-foreground">patients treated</span>
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-bold text-[32px] leading-tight text-primary">{followUps}</span>
              <span className="text-sm text-muted-foreground">free follow-ups</span>
            </div>
          </div>
        </div>

        {/* Visual: the live offer, otherwise Dr. Khan's portrait */}
        <div className={`flex-[1_1_380px] min-w-0 max-w-[460px] mx-auto lg:mr-0 lg:ml-auto ${promo ? "order-first lg:order-none" : ""}`}>
          {promo?.video ? (
            <div id="hero-offer" className="w-full">
              <PromoVideo promo={{ ...promo, video: promo.video }} />
            </div>
          ) : promo?.image ? (
            <div className="relative pr-4 pb-4 md:pr-5 md:pb-5">
              <div aria-hidden="true" className="absolute right-0 bottom-0 top-5 left-5 rounded-[28px] bg-primary" />
              <a
                id="hero-offer"
                href={promo.link}
                className="relative block rounded-[24px] overflow-hidden border border-border bg-card shadow-elevated"
              >
                <img src={promo.image} alt={promo.title} className="w-full h-auto block" loading="eager" />
              </a>
            </div>
          ) : (
            <div className="relative pl-6 pb-6">
              <div
                aria-hidden="true"
                className="absolute -right-4 -top-4 md:-right-7 md:-top-7 w-[88%] h-[92%] rounded-t-full rounded-b-[28px] bg-primary"
              />
              <div className="relative w-full aspect-[4/5] rounded-t-full rounded-b-[28px] border-[6px] border-background bg-cream overflow-hidden">
                <img
                  src={doctor.image}
                  alt={`${doctor.name}, ${degree}`}
                  className="w-full h-full object-cover object-bottom scale-[1.3] origin-bottom"
                  loading="eager"
                />
              </div>
              <div className="absolute left-0 bottom-0 bg-white text-foreground rounded-2xl px-4 py-3.5 shadow-elevated flex items-center gap-3">
                <span className="w-[42px] h-[42px] rounded-full bg-secondary flex items-center justify-center">
                  <ShieldCheck className="w-[22px] h-[22px] text-primary" />
                </span>
                <span className="flex flex-col leading-snug">
                  <span className="font-semibold text-[15px]">
                    {doctor.name}, {degree}
                  </span>
                  <span className="text-[13px] text-muted-foreground">
                    {doctor.experience}+ years · {doctor.specialization}
                  </span>
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Hero;
