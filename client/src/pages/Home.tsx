/**
 * Home — Veritas of Grace
 * Main landing page assembling all sections.
 * Design: Luminous Sovereignty — deep purple, gold accents, Cormorant Garamond display.
 */
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ProductSection from "@/components/ProductSection";
import WhoForSection from "@/components/WhoForSection";
import CommunitySection from "@/components/CommunitySection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen" style={{ background: "oklch(0.10 0.07 290)" }}>
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ProductSection />
      <WhoForSection />
      <CommunitySection />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
