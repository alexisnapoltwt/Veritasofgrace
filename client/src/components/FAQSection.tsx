/**
 * FAQSection — Veritas of Grace
 * Collapsible FAQ accordion section with smooth animations.
 * Supports multilingual content via LanguageContext.
 */
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

export default function FAQSection() {
  const { t } = useLang();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      className="py-20 px-4"
      style={{ background: "oklch(0.10 0.07 290)" }}
    >
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div
            className="font-body text-sm font-semibold tracking-widest mb-4"
            style={{ color: "oklch(0.72 0.12 75)" }}
          >
            {t.faq.label}
          </div>
          <h2
            className="font-display text-4xl md:text-5xl font-semibold mb-4"
            style={{ color: "oklch(0.97 0.01 290)" }}
          >
            {t.faq.h2}
          </h2>
          <p
            className="font-body text-lg"
            style={{ color: "oklch(0.70 0.05 290)" }}
          >
            {t.faq.body}
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-3">
          {t.faq.items.map((item: any, index: number) => (
            <div
              key={index}
              className="rounded-lg overflow-hidden transition-all duration-300"
              style={{
                background: "oklch(0.12 0.08 290)",
                border: `1px solid oklch(0.72 0.12 75 / ${openIndex === index ? 0.5 : 0.2})`,
              }}
            >
              {/* Question Button */}
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-4 flex items-center justify-between transition-all duration-200 hover:bg-opacity-80"
                style={{
                  background: openIndex === index ? "oklch(0.15 0.09 290)" : "transparent",
                }}
              >
                <h3
                  className="font-body font-semibold text-left text-lg"
                  style={{ color: "oklch(0.97 0.01 290)" }}
                >
                  {item.q}
                </h3>
                <ChevronDown
                  size={24}
                  className="flex-shrink-0 ml-4 transition-transform duration-300"
                  style={{
                    color: "oklch(0.72 0.12 75)",
                    transform: openIndex === index ? "rotate(180deg)" : "rotate(0deg)",
                  }}
                />
              </button>

              {/* Answer Content */}
              {openIndex === index && (
                <div
                  className="px-6 py-4 border-t animate-in fade-in duration-200"
                  style={{
                    borderColor: "oklch(0.72 0.12 75 / 0.2)",
                    background: "oklch(0.12 0.08 290)",
                  }}
                >
                  <p
                    className="font-body text-base leading-relaxed"
                    style={{ color: "oklch(0.70 0.05 290)" }}
                  >
                    {item.a}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p
            className="font-body text-base mb-6"
            style={{ color: "oklch(0.70 0.05 290)" }}
          >
            Still have questions?{" "}
            <a
              href="#contact"
              className="font-semibold transition-colors duration-200"
              style={{ color: "oklch(0.72 0.12 75)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "oklch(0.80 0.13 75)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "oklch(0.72 0.12 75)")}
            >
              Contact us directly
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
