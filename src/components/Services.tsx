import { Link } from "react-router-dom";
import { treatments } from "@/lib/treatments";

const Services = () => (
  <section id="treatments" className="bg-peach scroll-mt-20">
    <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-16 md:py-20">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-9">
        <div className="flex flex-col gap-2 max-w-[620px]">
          <p className="m-0 text-sm font-semibold tracking-[0.06em] uppercase text-primary">Conditions</p>
          <h2 className="m-0 font-heading font-bold text-3xl md:text-[44px] leading-[1.12] text-foreground">What we treat</h2>
          <p className="m-0 text-[17px] text-muted-foreground">
            Chronic and recurring problems that haven't settled with other treatment.
          </p>
        </div>
        <a href="#booking" className="font-semibold text-[15px] text-primary hover:underline">
          Not sure? Ask Dr. Khan →
        </a>
      </div>

      <ul className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 list-none p-0 m-0">
        {treatments.map((t) => (
          <li key={t.id}>
            <Link
              to={`/treatment/${t.id}`}
              onClick={() => window.scrollTo(0, 0)}
              className="group h-full flex flex-col bg-white border border-border rounded-2xl sm:rounded-[20px] overflow-hidden shadow-card hover:border-primary/40 hover:-translate-y-0.5 transition-all"
            >
              <span className="block aspect-[3/2] overflow-hidden bg-muted">
                <img
                  src={t.image}
                  alt={`${t.title} — homeopathic treatment at Trinity Homeopathy`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </span>
              <span className="flex flex-col flex-1 gap-1.5 p-3.5 sm:p-5">
                <span className="font-semibold text-[15px] sm:text-[17px] leading-snug text-foreground line-clamp-2 sm:line-clamp-1" title={t.title}>
                  {t.title}
                </span>
                <span className="text-[13px] sm:text-sm text-muted-foreground leading-[1.45] line-clamp-2">
                  {t.summary}
                </span>
                <span className="mt-auto pt-1 text-[13px] sm:text-sm font-semibold text-primary">Read more →</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Services;
