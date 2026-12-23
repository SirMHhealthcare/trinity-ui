import { Menu, X, Phone } from "lucide-react";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { clinic, getPrimaryDoctor } from "@/config";
import { getActivePromotion, daysLeft } from "@/lib/promotions";
import logo from "@/assets/logo.png";

const navItems = [
  { label: "Treatments", href: "#treatments" },
  { label: "How it works", href: "#how" },
  { label: "Dr. Khan", href: "#doctor" },
  { label: "Reviews", href: "#reviews" },
];

const formatEndDate = (isoDate: string) =>
  new Date(`${isoDate}T12:00:00+05:30`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === "/";
  const doctor = getPrimaryDoctor();
  const degree = doctor.degree.split(",")[0].trim();
  const promo = getActivePromotion();

  // On other pages, "#section" links go to that section of the homepage
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setIsMenuOpen(false);
    if (!isHomePage && href.startsWith("#")) {
      e.preventDefault();
      navigate("/" + href);
    }
  };

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!isHomePage) {
      e.preventDefault();
      navigate("/");
    }
  };

  const days = promo ? daysLeft(promo) : 0;

  return (
    <>
      {/* Offer strip (only while an offer with a `bar` text is live) */}
      {promo?.bar && (
        <a
          href={promo.link}
          onClick={(e) => handleNavClick(e, promo.link)}
          className="flex flex-wrap items-center justify-center gap-x-3.5 gap-y-1 px-4 py-2.5 bg-amber text-[#1F1A10] text-center text-sm md:text-[15px] no-underline"
        >
          <span className="font-bold">{promo.bar}</span>
          <span>
            Limited period · ends {formatEndDate(promo.showUntil)}
            {days > 0 && ` · ${days} ${days === 1 ? "day" : "days"} left`}
          </span>
          <span className="font-bold underline">Book now →</span>
        </a>
      )}

      <header className="sticky top-0 z-50 bg-deep text-white border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-3 flex items-center gap-3 sm:gap-6">
          <a href="#home" onClick={handleLogoClick} className="flex items-center gap-3 min-w-0">
            <img src={logo} alt="Trinity Homeopathy logo" className="h-10 w-10 sm:h-11 sm:w-11 rounded-full bg-white object-contain p-0.5 shrink-0" />
            <span className="flex flex-col leading-tight min-w-0">
              <span className="font-heading font-bold text-[15px] min-[400px]:text-base sm:text-lg md:text-xl truncate">Trinity Homeopathy</span>
              <span className="hidden min-[400px]:block text-xs text-on-deep-muted truncate">
                {doctor.name}, {degree} · {clinic.address.city}
              </span>
            </span>
          </a>

          <nav aria-label="Main" className="hidden lg:flex items-center gap-7 ml-auto text-[15px] font-medium">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="hover:text-on-deep-muted transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 ml-auto lg:ml-0 shrink-0">
            <a
              href={`tel:${clinic.contact.phone}`}
              className="hidden xl:inline text-[15px] font-semibold hover:text-on-deep-muted transition-colors"
            >
              {clinic.contact.phoneDisplay}
            </a>
            <a
              href={`tel:${clinic.contact.phone}`}
              aria-label={`Call ${clinic.contact.phoneDisplay}`}
              className="xl:hidden hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/30 hover:bg-white/10 transition-colors"
            >
              <Phone className="w-5 h-5" />
            </a>
            <a
              href="#booking"
              onClick={(e) => handleNavClick(e, "#booking")}
              className="inline-flex items-center min-h-[44px] px-3 sm:px-4 md:px-5 rounded-[10px] bg-primary text-primary-foreground font-semibold text-sm sm:text-[15px] hover:bg-primary/90 transition-colors whitespace-nowrap"
            >
              Book now
            </a>
            <button
              className="lg:hidden p-2 -mr-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          className={cn(
            "lg:hidden overflow-hidden transition-all duration-300 border-t border-white/10",
            isMenuOpen ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0 border-transparent"
          )}
        >
          <nav aria-label="Mobile" className="max-w-[1200px] mx-auto px-4 py-3 flex flex-col">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="py-3 px-2 text-base font-medium rounded-lg hover:bg-white/10"
              >
                {item.label}
              </a>
            ))}
            <a href={`tel:${clinic.contact.phone}`} className="py-3 px-2 text-base font-semibold rounded-lg hover:bg-white/10">
              Call {clinic.contact.phoneDisplay}
            </a>
          </nav>
        </div>
      </header>
    </>
  );
};

export default Header;
