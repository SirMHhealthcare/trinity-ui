import { Phone, Mail, MapPin, Clock, Facebook, Instagram } from "lucide-react";
import { Link } from "react-router-dom";
import { clinic, getPrimaryDoctor } from "@/config";
import { treatments } from "@/lib/treatments";

const explore = [
  { label: "Treatments", href: "/#treatments" },
  { label: "How it works", href: "/#how" },
  { label: "Dr. Khan", href: "/#doctor" },
  { label: "Reviews", href: "/#reviews" },
  { label: "Book a consultation", href: "/#booking" },
];

const Footer = () => {
  const doctor = getPrimaryDoctor();
  const degree = doctor.degree.split(",")[0].trim();
  const year = new Date().getFullYear();
  const socials = [
    { href: clinic.socialLinks.facebook, label: "Facebook", Icon: Facebook },
    { href: clinic.socialLinks.instagram, label: "Instagram", Icon: Instagram },
  ].filter((s) => s.href && s.href !== "#");

  return (
    <footer id="contact" className="bg-deepest text-on-deep-muted">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 pt-14 pb-8 flex flex-col gap-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_0.8fr_1.2fr]">
          <div className="flex flex-col gap-2.5 max-w-[360px]">
            <span className="font-heading font-bold text-[22px] text-white">Trinity Homeopathy</span>
            <span className="text-[15px]">
              Classical homeopathy by {doctor.name}, {degree}. Clinic in {clinic.address.city}, consultations online across
              India.
            </span>
            {socials.length > 0 && (
              <div className="flex gap-2.5 mt-2">
                {socials.map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-primary text-white flex items-center justify-center transition-colors"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col gap-2.5 text-[15px]">
            <span className="font-semibold text-amber">Contact</span>
            <a href={`tel:${clinic.contact.phone}`} className="flex items-center gap-2 hover:text-white">
              <Phone className="w-4 h-4 shrink-0" /> {clinic.contact.phoneDisplay}
            </a>
            <a href={`mailto:${clinic.contact.email}`} className="flex items-center gap-2 hover:text-white break-all">
              <Mail className="w-4 h-4 shrink-0" /> {clinic.contact.email}
            </a>
            <span className="flex items-start gap-2">
              <MapPin className="w-4 h-4 shrink-0 mt-1" /> {clinic.address.full}
            </span>
            <span className="flex items-start gap-2">
              <Clock className="w-4 h-4 shrink-0 mt-1" />
              <span>
                {clinic.hours.weekdays}
                <br />
                {clinic.hours.sunday}
              </span>
            </span>
          </div>

          <div className="flex flex-col gap-2.5 text-[15px]">
            <span className="font-semibold text-amber">Explore</span>
            {explore.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-white">
                {l.label}
              </a>
            ))}
            {treatments.slice(0, 3).map((t) => (
              <Link key={t.id} to={`/treatment/${t.id}`} onClick={() => window.scrollTo(0, 0)} className="hover:text-white">
                {t.title}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-2.5">
            <span className="font-semibold text-amber text-[15px]">Find the clinic</span>
            <div className="rounded-xl overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3491.589820223908!2d75.73735111099718!3d26.95357657652535!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db39aeefdc6c9%3A0xb3c77cca614f40fe!2sTrinity%20Homeopathy!5e1!3m2!1sen!2suk!4v1768347829005!5m2!1sen!2suk"
                width="100%"
                height="170"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Trinity Homeopathy Clinic location"
              />
            </div>
          </div>
        </div>

        <p className="m-0 text-[13px] border-t border-white/15 pt-5">
          Homeopathic treatment complements, and does not replace, emergency or specialist medical care. Individual results
          vary. © {year} Trinity Homeopathy.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
