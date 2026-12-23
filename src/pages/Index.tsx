import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import HowItWorks from "@/components/HowItWorks";
import BookingSection from "@/components/BookingSection";
import Testimonials from "@/components/Testimonials";
import DoctorSection from "@/components/DoctorSection";
import Footer from "@/components/Footer";
import WhatsAppChat from "@/components/WhatsAppChat";
import SEOSchema from "@/components/SEOSchema";

const Index = () => {
  const { hash } = useLocation();

  // Arriving from another page with a #section link (e.g. /#doctor): scroll to that section
  useEffect(() => {
    if (!hash) return;
    const timer = window.setTimeout(() => {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
    return () => window.clearTimeout(timer);
  }, [hash]);

  return (
    <div className="min-h-screen bg-background">
      <SEOSchema />
      <Header />
      <main>
        <Hero />
        <Services />
        <HowItWorks />
        <DoctorSection />
        <Testimonials />
        <BookingSection />
      </main>
      <Footer />
      <WhatsAppChat phoneNumber="919782301786" keepClearOfId="hero-offer" />
    </div>
  );
};

export default Index;
