/**
 * AboutSection — Veritas of Grace
 * Founder story with asymmetric layout, quote highlight, and scroll reveal.
 */
import { useEffect, useRef } from "react";
import { useLang } from "@/contexts/LanguageContext";

const FOUNDER_PHOTO_URL = "/manus-storage/founder-photo-clean_51005d4f.png";

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

export default function AboutSection() {
  const { t } = useLang();
  const leftRef = useReveal();
  const rightRef = useReveal();

  return (
    <section
      id="about"
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{ background: "oklch(0.10 0.07 290)" }}
    >
      {/* Subtle background glow */}
      <div
        className="absolute"
        style={{
          top: "20%",
          left: "-10%",
          width: "500px",
          height: "500px",
          background: "radial-gradient(circle, oklch(0.25 0.14 290 / 0.15) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left — Visual */}
          <div
            ref={leftRef}
            className="reveal order-2 lg:order-1"
            style={{ transitionDelay: "0.1s" }}
          >
            <div className="relative">
              {/* Main card */}
              <div
                className="glow-card p-8 lg:p-10"
                style={{
                  background: "oklch(0.14 0.10 290 / 0.9)",
                }}
              >
                {/* Founder Photo */}
                <div className="flex justify-center mb-8">
                  <div
                    className="relative"
                    style={{
                      width: "200px",
                      height: "280px",
                      background: "linear-gradient(135deg, oklch(0.72 0.12 75 / 0.3) 0%, oklch(0.25 0.14 290 / 0.2) 100%)",
                      borderRadius: "0.5rem",
                      padding: "8px",
                      boxShadow: "0 20px 60px oklch(0 0 0 / 0.3)",
                    }}
                  >
                    <img
                      src={FOUNDER_PHOTO_URL}
                      alt="Founder - Certified Aesthetic Engineer"
                      className="w-full h-full object-cover rounded"
                      style={{ opacity: 0.95 }}
                    />
                  </div>
                </div>

                {/* Quote */}
                <blockquote className="relative">
                  <div
                    className="absolute -top-2 -left-2 font-display text-6xl leading-none"
                    style={{ color: "oklch(0.72 0.12 75 / 0.4)" }}
                  >
                    "
                  </div>
                  <p
                    className="font-display italic text-xl lg:text-2xl leading-relaxed pl-6 pt-2"
                    style={{ color: "oklch(0.90 0.04 290)" }}
                  >
                    {t.about.quote}
                  </p>
                  <footer className="mt-4 pl-6">
                    <div className="gold-divider mb-3" style={{ width: "40px", display: "inline-block" }} />
                    <p className="section-label text-[0.65rem]">{t.about.quoteAuthor}</p>
                  </footer>
                </blockquote>
              </div>

              {/* Floating accent card */}
              <div
                className="absolute -bottom-6 -right-6 hidden lg:block glow-card p-5"
                style={{
                  background: "oklch(0.18 0.12 290 / 0.95)",
                  width: "200px",
                }}
              >
                <div className="section-label text-[0.6rem] mb-2">CERTIFIED</div>
                <div
                  className="font-display text-sm font-semibold"
                  style={{ color: "oklch(0.90 0.04 290)" }}
                >
                  Aesthetic Engineer
                </div>
                <div
                  className="font-body text-xs mt-1"
                  style={{ color: "oklch(0.60 0.05 290)" }}
                >
                  Health & Wealth Specialist
                </div>
              </div>
            </div>
          </div>

          {/* Right — Text */}
          <div
            ref={rightRef}
            className="reveal order-1 lg:order-2"
            style={{ transitionDelay: "0.2s" }}
          >
            {/* Label */}
            <div className="flex items-center gap-3 mb-5">
              <div className="gold-divider w-8" style={{ opacity: 0.8 }} />
              <span className="section-label">{t.about.label}</span>
            </div>

            <h2
              className="font-display font-semibold mb-6"
              style={{
                fontSize: "clamp(2rem, 4vw, 3rem)",
                color: "oklch(0.97 0.01 290)",
                lineHeight: 1.2,
              }}
            >
              {t.about.h2}
            </h2>

            <p
              className="font-body mb-5 leading-relaxed"
              style={{
                fontSize: "1rem",
                color: "oklch(0.72 0.05 290)",
                lineHeight: 1.8,
              }}
            >
              {t.about.body1}
            </p>

            <p
              className="font-body leading-relaxed"
              style={{
                fontSize: "1rem",
                color: "oklch(0.72 0.05 290)",
                lineHeight: 1.8,
              }}
            >
              {t.about.body2}
            </p>

            {/* Stats row */}
            <div
              className="grid grid-cols-3 gap-4 mt-10 pt-8 border-t"
              style={{ borderColor: "oklch(1 0 0 / 0.08)" }}
            >
              {[
                { value: "TWT Partner", label: "service System" },
                { value: "3", label: "Languages" },
                { value: "8+", label: "Industries Served" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div
                    className="font-display font-bold text-2xl lg:text-3xl"
                    style={{ color: "oklch(0.72 0.12 75)" }}
                  >
                    {stat.value}
                  </div>
                  <div
                    className="font-body text-xs mt-1"
                    style={{ color: "oklch(0.55 0.05 290)", letterSpacing: "0.05em" }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
