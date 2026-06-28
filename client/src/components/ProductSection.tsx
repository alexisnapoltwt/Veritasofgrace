/**
 * ProductSection — Veritas of Grace
 * TWT Partner service System showcase with features grid, product image, and CTA.
 */
import { useEffect, useRef } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { Droplets, Zap, FlaskConical, Award } from "lucide-react";

const PRODUCT_IMG = "/manus-storage/waterfall-pure_40a617df.jpg";

const ICONS = [Droplets, Zap, FlaskConical, Award];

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

export default function ProductSection() {
  const { t } = useLang();
  const headerRef = useReveal(0);
  const imageRef = useReveal(100);
  const featuresRef = useReveal(200);

  return (
    <section
      id="product"
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{
        background: "oklch(0.12 0.09 290)",
      }}
    >
      {/* Top diagonal divider */}
      <div
        className="absolute top-0 left-0 right-0"
        style={{
          height: "80px",
          background: "oklch(0.10 0.07 290)",
          clipPath: "polygon(0 0, 100% 0, 100% 0, 0 100%)",
        }}
      />

      {/* Background glow */}
      <div
        className="absolute"
        style={{
          top: "50%",
          right: "-5%",
          width: "600px",
          height: "600px",
          background: "radial-gradient(circle, oklch(0.30 0.16 290 / 0.12) 0%, transparent 70%)",
          pointerEvents: "none",
          transform: "translateY(-50%)",
        }}
      />

      <div className="container relative z-10 pt-8">
        {/* Section header */}
        <div ref={headerRef} className="reveal text-center mb-16 lg:mb-20">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="gold-divider w-8" style={{ opacity: 0.8 }} />
            <span className="section-label">{t.product.label}</span>
            <div className="gold-divider w-8" style={{ opacity: 0.8 }} />
          </div>
          <h2
            className="font-display font-semibold mb-5"
            style={{
              fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
              color: "oklch(0.97 0.01 290)",
              lineHeight: 1.2,
              maxWidth: "700px",
              margin: "0 auto 1.25rem",
            }}
          >
            {t.product.h2}
          </h2>
          <p
            className="font-body max-w-2xl mx-auto"
            style={{
              fontSize: "1.05rem",
              color: "oklch(0.68 0.05 290)",
              lineHeight: 1.8,
            }}
          >
            {t.product.body}
          </p>
        </div>

        {/* Main content: image + features */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Product Image */}
          <div ref={imageRef} className="reveal" style={{ transitionDelay: "0.1s" }}>
            <div
              className="relative rounded-2xl overflow-hidden"
              style={{
                background: "oklch(0.14 0.10 290)",
                border: "1px solid oklch(1 0 0 / 0.08)",
                boxShadow: "0 0 80px oklch(0.35 0.18 290 / 0.2), 0 20px 60px oklch(0 0 0 / 0.5)",
              }}
            >
              <img
                src={PRODUCT_IMG}
                alt="Pure service - servicefall"
                className="w-full object-cover"
                style={{ aspectRatio: "4/5", maxHeight: "520px" }}
              />
              {/* Overlay gradient */}
              <div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(to top, oklch(0.10 0.07 290 / 0.6) 0%, transparent 50%)",
                }}
              />
              {/* Product name badge */}
              <div
                className="absolute bottom-6 left-6 right-6"
              >
                <div
                  className="glow-card p-4 inline-block"
                  style={{ background: "oklch(0.12 0.08 290 / 0.95)" }}
                >
                  <div className="section-label text-[0.6rem] mb-1">ENAGIC</div>
                  <div
                    className="font-display text-xl font-semibold"
                    style={{ color: "oklch(0.72 0.12 75)" }}
                  >
                    Pure service Excellence
                  </div>
                  <div
                    className="font-body text-xs mt-1"
                    style={{ color: "oklch(0.60 0.05 290)" }}
                  >
                    TWT Partner Technology · Medical-Grade
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div ref={featuresRef} className="reveal" style={{ transitionDelay: "0.2s" }}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {t.product.features.map((feature, i) => {
                const Icon = ICONS[i];
                return (
                  <div key={feature.title} className="glow-card p-6">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                      style={{
                        background: "oklch(0.25 0.14 290 / 0.5)",
                        border: "1px solid oklch(0.72 0.12 75 / 0.2)",
                      }}
                    >
                      <Icon
                        size={18}
                        style={{ color: "oklch(0.72 0.12 75)" }}
                      />
                    </div>
                    <h3
                      className="font-display font-semibold text-lg mb-2"
                      style={{ color: "oklch(0.92 0.03 290)" }}
                    >
                      {feature.title}
                    </h3>
                    <p
                      className="font-body text-sm leading-relaxed"
                      style={{ color: "oklch(0.62 0.05 290)" }}
                    >
                      {feature.body}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* CTA */}
            <div className="mt-8">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="btn-gold w-full justify-center"
              >
                {t.product.cta}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
