/**
 * HeroSection — Veritas of Grace
 * Full-viewport hero with dark purple background, crystalline service imagery,
 * asymmetric layout, and animated entrance.
 */
import { useEffect, useRef } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { ArrowRight, ChevronDown } from "lucide-react";

const HERO_BG = "/manus-storage/hero-bg_467eb4a8.jpg";
const LOGO_URL = "/manus-storage/veritas-logo_f18560f5.png";

export default function HeroSection() {
  const { t } = useLang();
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    const timer = setTimeout(() => {
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToProduct = () => {
    document.querySelector("#product")?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollDown = () => {
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: "oklch(0.10 0.07 290)" }}
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${HERO_BG})`,
          opacity: 0.45,
        }}
      />

      {/* Gradient overlays */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.08 0.07 290 / 0.95) 0%, oklch(0.12 0.10 290 / 0.7) 50%, oklch(0.08 0.07 290 / 0.85) 100%)",
        }}
      />
      {/* Left edge darkening for text readability */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, oklch(0.07 0.06 290 / 0.8) 0%, transparent 60%)",
        }}
      />
      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32"
        style={{
          background:
            "linear-gradient(to bottom, transparent, oklch(0.10 0.07 290))",
        }}
      />

      {/* Radial glow */}
      <div
        className="absolute"
        style={{
          top: "30%",
          right: "20%",
          width: "500px",
          height: "500px",
          background:
            "radial-gradient(circle, oklch(0.35 0.18 290 / 0.25) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Content */}
      <div className="container relative z-10 pt-24 pb-20">
        <div className="max-w-3xl">
          <div
            ref={contentRef}
            style={{
              opacity: 0,
              transform: "translateY(40px)",
              transition: "opacity 0.8s cubic-bezier(0.23,1,0.32,1), transform 0.8s cubic-bezier(0.23,1,0.32,1)",
            }}
          >
            {/* Label */}
            <div className="flex items-center gap-3 mb-6">
              <div className="gold-divider w-8" style={{ opacity: 0.8 }} />
              <span className="section-label">{t.hero.label}</span>
            </div>

            {/* H1 */}
            <h1
              className="font-display font-semibold leading-tight mb-6"
              style={{
                fontSize: "clamp(2.8rem, 6vw, 5rem)",
                color: "oklch(0.97 0.01 290)",
                lineHeight: 1.1,
              }}
            >
              {t.hero.h1}
            </h1>

            {/* Subheadline */}
            <p
              className="font-body mb-10 max-w-xl"
              style={{
                fontSize: "clamp(1rem, 1.8vw, 1.2rem)",
                color: "oklch(0.75 0.05 290)",
                lineHeight: 1.7,
              }}
            >
              {t.hero.sub}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button onClick={scrollToProduct} className="btn-gold">
                {t.hero.cta1}
                <ArrowRight size={16} />
              </button>
              <a href="/book" className="btn-ghost-gold inline-flex items-center justify-center">
                {t.hero.cta2}
              </a>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center gap-6 mt-12">
              {[
                "ISO 9001 Certified",
                "Medical-Grade Technology",
                "TWT Partner Authorized",
              ].map((badge) => (
                <div key={badge} className="flex items-center gap-2">
                  <div
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ background: "oklch(0.72 0.12 75)" }}
                  />
                  <span
                    className="font-body text-xs font-medium"
                    style={{ color: "oklch(0.60 0.05 290)", letterSpacing: "0.05em" }}
                  >
                    {badge}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Floating logo servicemark — right side */}
        <div
          className="absolute hidden lg:block"
          style={{
            right: "5%",
            top: "50%",
            transform: "translateY(-50%)",
            opacity: 0.12,
            width: "380px",
            pointerEvents: "none",
          }}
        >
          <img src={LOGO_URL} alt="" className="w-full" />
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollDown}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 transition-opacity hover:opacity-80"
        style={{ color: "oklch(0.55 0.06 290)" }}
        aria-label="Scroll down"
      >
        <span className="font-body text-xs" style={{ letterSpacing: "0.15em" }}>
          SCROLL
        </span>
        <ChevronDown size={16} className="animate-bounce" />
      </button>
    </section>
  );
}
