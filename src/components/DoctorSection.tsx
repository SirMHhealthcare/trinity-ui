import { clinic, getPrimaryDoctor } from "@/config";

const DoctorSection = () => {
  const doctor = getPrimaryDoctor();
  const degree = doctor.degree.split(",")[0].trim();
  const chips = [
    degree,
    `${doctor.experience}+ years practice`,
    `${doctor.casesTreated} cases`,
    `Clinic in ${clinic.address.city} · Online pan-India`,
  ];

  return (
    <section id="doctor" className="bg-background scroll-mt-20">
      {/* old anchors kept so existing links still land here */}
      <span id="about" className="block relative -top-20" aria-hidden="true" />
      <span id="team" className="block relative -top-20" aria-hidden="true" />
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-16 md:py-[88px] flex flex-wrap items-center gap-12 lg:gap-14">
        <div className="flex-[1_1_380px] min-w-0 max-w-[480px] mx-auto pr-4 pb-4 md:pr-[18px] md:pb-[18px]">
          <div className="w-full aspect-square rounded-[28px] bg-cream overflow-hidden shadow-[18px_18px_0_0_hsl(var(--primary))]">
            <img
              src={doctor.image}
              alt={`${doctor.name}, ${degree}`}
              className="w-full h-full object-cover object-bottom scale-[1.25] origin-bottom"
              loading="lazy"
            />
          </div>
        </div>
        <div className="flex-[1_1_440px] min-w-0 flex flex-col gap-5">
          <p className="m-0 text-sm font-semibold tracking-[0.06em] uppercase text-primary">Meet your doctor</p>
          <h2 className="m-0 font-heading font-bold text-3xl md:text-[44px] leading-[1.12] text-foreground">
            {doctor.name}, {degree}
          </h2>
          <p className="m-0 text-[17px] text-muted-foreground">{doctor.bio.detailed}</p>
          <p className="m-0 text-[17px] text-muted-foreground">{doctor.bio.approach}</p>
          <ul className="flex flex-wrap gap-2.5 list-none p-0 m-0">
            {chips.map((c) => (
              <li key={c} className="bg-secondary text-secondary-foreground text-sm font-semibold px-3.5 py-2 rounded-full">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default DoctorSection;
