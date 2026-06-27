/**
 * TestimonialsSection — Veritas of Grace
 * Displays transformation stories and testimonials from real clients.
 * Easily expandable to add more testimonials.
 */
import { useState, useEffect, useRef } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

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

interface Testimonial {
  id: string;
  name: string;
  businessType: string;
  quote: string;
  imageUrl: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Real User Testimonial",
    businessType: "Aesthetic Professional",
    quote:
      "I was stressed about this growth, to the point where it was causing major concern. As you can see in the first two photos, it was actively developing and growing. I simply sprayed the affected area twice with the 2.5pH service from this medical grade Japanese technology. The third photo shows the growth after it came off, the fourth shows the immediate cleanup, and by day three the surface was completely pristine. The transformation achieved by this technology completely blew me away and gave me incredible peace of mind. It's amazing to see such fast, powerful results when it mattered most.",
    imageUrl: "/manus-storage/testimonial-transformation_9d69a425.jpg",
    rating: 5,
  },
];

export default function TestimonialsSection() {
  const { t } = useLang();
  const sectionRef = useReveal(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
    setAutoPlay(false);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
    setAutoPlay(false);
  };

  // Auto-advance carousel
  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
    }, 8000);
    return () => clearInterval(timer);
  }, [autoPlay]);

  const current = testimonials[currentIndex];

  return (
    <section
      id="testimonials"
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{ background: "oklch(0.10 0.07 290)" }}
    >
      {/* Glow */}
      <div
        className="absolute"
        style={{
          top: "20%",
          left: "-10%",
          width: "600px",
          height: "600px",
          background: "radial-gradient(circle, oklch(0.28 0.15 290 / 0.12) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div className="container relative z-10">
        <div ref={sectionRef} className="reveal">
          {/* Header */}
          <div className="mb-12 lg:mb-16">
            <div className="flex items-center gap-3 mb-5">
              <div className="gold-divider w-8" style={{ opacity: 0.8 }} />
              <span className="section-label">{t.testimonials.label}</span>
            </div>

            <h2
              className="font-display font-semibold mb-4"
              style={{
                fontSize: "clamp(1.8rem, 4vw, 3rem)",
                color: "oklch(0.97 0.01 290)",
                lineHeight: 1.2,
              }}
            >
              {t.testimonials.h2}
            </h2>

            <p
              className="font-body leading-relaxed max-w-2xl"
              style={{
                fontSize: "1.05rem",
                color: "oklch(0.68 0.05 290)",
                lineHeight: 1.8,
              }}
            >
              {t.testimonials.body}
            </p>
          </div>

          {/* Carousel */}
          <div className="relative">
            <div className="glow-card p-8 lg:p-12 overflow-hidden">
              {/* Testimonial Content */}
              <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                {/* Image */}
                <div className="order-2 lg:order-1">
                  <img
                    src={current.imageUrl}
                    alt={current.name}
                    className="w-full rounded-lg shadow-lg"
                    style={{
                      boxShadow: "0 20px 60px oklch(0 0 0 / 0.3)",
                    }}
                  />
                </div>

                {/* Quote */}
                <div className="order-1 lg:order-2">
                  {/* Stars */}
                  <div className="flex gap-1 mb-5">
                    {Array.from({ length: current.rating }).map((_, i) => (
                      <Star
                        key={i}
                        size={18}
                        fill="oklch(0.72 0.12 75)"
                        style={{ color: "oklch(0.72 0.12 75)" }}
                      />
                    ))}
                  </div>

                  {/* Quote */}
                  <blockquote
                    className="font-display text-lg lg:text-xl font-medium mb-6 leading-relaxed italic"
                    style={{
                      color: "oklch(0.92 0.03 290)",
                      borderLeft: "4px solid oklch(0.72 0.12 75)",
                      paddingLeft: "1.5rem",
                    }}
                  >
                    "{current.quote}"
                  </blockquote>

                  {/* Author */}
                  <div>
                    <div
                      className="font-display font-semibold"
                      style={{ color: "oklch(0.85 0.09 75)" }}
                    >
                      {current.name}
                    </div>
                    <div
                      className="font-body text-sm mt-1"
                      style={{ color: "oklch(0.65 0.06 290)" }}
                    >
                      {current.businessType}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation */}
            {testimonials.length > 1 && (
              <div className="flex items-center justify-center gap-4 mt-8">
                <button
                  onClick={handlePrev}
                  className="p-2 rounded-full transition-all duration-200"
                  style={{
                    background: "oklch(0.15 0.09 290)",
                    color: "oklch(0.72 0.12 75)",
                    border: "1px solid oklch(1 0 0 / 0.06)",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "oklch(0.20 0.10 290)")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "oklch(0.15 0.09 290)")}
                >
                  <ChevronLeft size={20} />
                </button>

                {/* Dots */}
                <div className="flex gap-2">
                  {testimonials.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setCurrentIndex(idx);
                        setAutoPlay(false);
                      }}
                      className="rounded-full transition-all duration-300"
                      style={{
                        width: idx === currentIndex ? "24px" : "8px",
                        height: "8px",
                        background:
                          idx === currentIndex ? "oklch(0.72 0.12 75)" : "oklch(0.35 0.05 290)",
                      }}
                    />
                  ))}
                </div>

                <button
                  onClick={handleNext}
                  className="p-2 rounded-full transition-all duration-200"
                  style={{
                    background: "oklch(0.15 0.09 290)",
                    color: "oklch(0.72 0.12 75)",
                    border: "1px solid oklch(1 0 0 / 0.06)",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "oklch(0.20 0.10 290)")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "oklch(0.15 0.09 290)")}
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            )}

            {/* CTA */}
            <div className="text-center mt-10">
              <p
                className="font-body text-sm mb-5"
                style={{ color: "oklch(0.60 0.05 290)" }}
              >
                Have a transformation story? We'd love to feature it.
              </p>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="btn-gold inline-flex items-center gap-2"
              >
                Share Your Story
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
