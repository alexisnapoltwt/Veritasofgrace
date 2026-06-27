/**
 * WhoForSection — Veritas of Grace
 * Industry segments grid with hover-reveal cards.
 */
import { useEffect, useRef } from "react";
import { useLang } from "@/contexts/LanguageContext";
import {
  Sparkles,
  Flower2,
  Scissors,
  Hotel,
  HeartPulse,
  Home,
  Users,
  Star,
} from "lucide-react";

const SEGMENT_ICONS = [Sparkles, Flower2, Scissors, Hotel, HeartPulse, Home, Users, Star];

function useReveal(delay = 0) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => el.classList.add("visible"), delay);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);
  return ref;
}

export default function WhoForSection() {
  const { t } = useLang();
  const headerRef = useReveal(0);
  const gridRef = useReveal(150);

  return (
    <section
      id="who-for"
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{ background: "oklch(0.10 0.07 290)" }}
    >
      {/* Background glow */}
      <div
        className="absolute"
        style={{
          bottom: "10%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "800px",
          height: "400px",
          background: "radial-gradient(ellipse, oklch(0.22 0.12 290 / 0.12) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div className="container relative z-10">
        {/* Header */}
        <div ref={headerRef} className="reveal text-center mb-14 lg:mb-18">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="gold-divider w-8" style={{ opacity: 0.8 }} />
            <span className="section-label">{t.whoFor.label}</span>
            <div className="gold-divider w-8" style={{ opacity: 0.8 }} />
          </div>
          <h2
            className="font-display font-semibold mb-4"
            style={{
              fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
              color: "oklch(0.97 0.01 290)",
              lineHeight: 1.2,
            }}
          >
            {t.whoFor.h2}
          </h2>
          <p
            className="font-body max-w-xl mx-auto"
            style={{ color: "oklch(0.65 0.05 290)", fontSize: "1.05rem", lineHeight: 1.7 }}
          >
            {t.whoFor.intro}
          </p>
        </div>

        {/* Segments Grid */}
        <div
          ref={gridRef}
          className="reveal grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {t.whoFor.segments.map((seg, i) => {
            const Icon = SEGMENT_ICONS[i];
            return (
              <div
                key={seg.title}
                className="glow-card p-6 group"
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
                  style={{
                    background: "oklch(0.20 0.12 290 / 0.6)",
                    border: "1px solid oklch(0.72 0.12 75 / 0.15)",
                  }}
                >
                  <Icon
                    size={20}
                    style={{ color: "oklch(0.72 0.12 75)" }}
                  />
                </div>

                <h3
                  className="font-display font-semibold text-lg mb-2"
                  style={{ color: "oklch(0.92 0.03 290)" }}
                >
                  {seg.title}
                </h3>
                <p
                  className="font-body text-sm leading-relaxed"
                  style={{ color: "oklch(0.60 0.05 290)" }}
                >
                  {seg.body}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
