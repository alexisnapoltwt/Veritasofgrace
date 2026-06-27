/**
 * CommunitySection — Veritas of Grace
 * "Together We Thrive" — movement/community messaging with visual accent.
 */
import { useEffect, useRef } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { Globe, TrendingUp, Heart } from "lucide-react";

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
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);
  return ref;
}

const PILLARS = [
  { Icon: Globe, title: "Global Network", body: "Connect with health-conscious professionals and entrepreneurs worldwide." },
  { Icon: TrendingUp, title: "Wealth Opportunity", body: "Build a meaningful income stream by sharing a product that genuinely transforms lives." },
  { Icon: Heart, title: "Health First", body: "Every partnership starts with a shared commitment to authentic wellbeing." },
];

export default function CommunitySection() {
  const { t } = useLang();
  const leftRef = useReveal(0);
  const rightRef = useReveal(150);

  return (
    <section
      id="community"
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{ background: "oklch(0.13 0.10 290)" }}
    >
      {/* Top diagonal */}
      <div
        className="absolute top-0 left-0 right-0"
        style={{
          height: "80px",
          background: "oklch(0.10 0.07 290)",
          clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 0)",
        }}
      />

      {/* Glow */}
      <div
        className="absolute"
        style={{
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "700px",
          height: "700px",
          background: "radial-gradient(circle, oklch(0.30 0.16 290 / 0.12) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div className="container relative z-10 pt-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — Text */}
          <div ref={leftRef} className="reveal">
            <div className="flex items-center gap-3 mb-5">
              <div className="gold-divider w-8" style={{ opacity: 0.8 }} />
              <span className="section-label">{t.community.label}</span>
            </div>

            <h2
              className="font-display font-semibold mb-6"
              style={{
                fontSize: "clamp(1.8rem, 4vw, 3rem)",
                color: "oklch(0.97 0.01 290)",
                lineHeight: 1.2,
              }}
            >
              {t.community.h2}
            </h2>

            <p
              className="font-body leading-relaxed mb-8"
              style={{
                fontSize: "1.05rem",
                color: "oklch(0.68 0.05 290)",
                lineHeight: 1.8,
              }}
            >
              {t.community.body}
            </p>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="btn-gold"
            >
              {t.community.cta}
            </a>
          </div>

          {/* Right — Pillars */}
          <div ref={rightRef} className="reveal" style={{ transitionDelay: "0.15s" }}>
            <div className="flex flex-col gap-5">
              {PILLARS.map(({ Icon, title, body }, i) => (
                <div
                  key={title}
                  className="glow-card p-6 flex gap-5 items-start"
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center"
                    style={{
                      background: "oklch(0.22 0.13 290 / 0.6)",
                      border: "1px solid oklch(0.72 0.12 75 / 0.2)",
                    }}
                  >
                    <Icon size={20} style={{ color: "oklch(0.72 0.12 75)" }} />
                  </div>
                  <div>
                    <h3
                      className="font-display font-semibold text-lg mb-1"
                      style={{ color: "oklch(0.92 0.03 290)" }}
                    >
                      {title}
                    </h3>
                    <p
                      className="font-body text-sm leading-relaxed"
                      style={{ color: "oklch(0.60 0.05 290)" }}
                    >
                      {body}
                    </p>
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
