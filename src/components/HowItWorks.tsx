import { Check } from "lucide-react";
import { clinic, getPrimaryDoctor } from "@/config";

const HowItWorks = () => {
  const doctor = getPrimaryDoctor();
  const drShort = doctor.name.replace(/^Dr\.\s*(\S+\s+)?/, "Dr. ");
  const hours = clinic.policies.cancellationHours;
  const followUps =
    clinic.policies.freeFollowupDays === 30 ? "1 month" : `${clinic.policies.freeFollowupDays} days`;

  const steps = [
    { title: "Tell us your concern", text: "A short form: your details and what's troubling you." },
    { title: "Pick a time that suits you", text: `Choose a slot. Reschedule free up to ${hours} hours before.` },
    { title: `Video call with ${drShort}`, text: "An unhurried consultation and a personal treatment plan." },
  ];

  return (
    <section id="how" className="bg-secondary scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-16 md:py-20 flex flex-col gap-10">
        <div className="flex flex-col gap-2 max-w-[640px]">
          <p className="m-0 text-sm font-semibold tracking-[0.06em] uppercase text-primary">From home, anywhere in India</p>
          <h2 className="m-0 font-heading font-bold text-3xl md:text-[44px] leading-[1.12] text-foreground">
            How an online consultation works
          </h2>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-3 gap-5 list-none p-0 m-0">
          {steps.map((s, i) => (
            <li key={s.title} className="bg-white rounded-[22px] p-7 flex flex-col gap-3">
              <span className="w-14 h-16 rounded-t-full rounded-b-xl bg-deep text-white font-heading font-bold text-[30px] flex items-center justify-center pt-1.5">
                {i + 1}
              </span>
              <span className="font-semibold text-[19px] text-foreground">{s.title}</span>
              <span className="text-[15px] text-muted-foreground">{s.text}</span>
            </li>
          ))}
        </ol>

        <div className="flex flex-wrap items-center justify-between gap-5 bg-deep text-white rounded-[18px] px-6 py-5">
          <span className="flex items-center gap-2.5 text-base">
            <Check className="w-[22px] h-[22px] text-amber shrink-0" strokeWidth={2.5} />
            All follow-ups free for {followUps} after your first consultation
          </span>
          <a
            href="#booking"
            className="inline-flex items-center min-h-[48px] px-5 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
          >
            Book your slot
          </a>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
