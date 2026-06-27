/**
 * FloatingWhatsApp — Veritas of Grace
 * Floating WhatsApp chat widget that stays visible as users scroll.
 * Appears in the bottom-right corner with smooth animations.
 */
import { useState, useEffect } from "react";
import { MessageCircle, X } from "lucide-react";

const WHATSAPP_NUMBER = "+34644038873";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER.replace(/[^0-9]/g, "")}?text=Hello%20Veritas%20of%20Grace%2C%20I%20would%20like%20to%20learn%20more%20about%20your%20services.`;

export default function FloatingWhatsApp() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  // Hide widget on scroll down, show on scroll up
  useEffect(() => {
    let lastScrollY = 0;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Show widget if user scrolls up or is at top
      if (currentScrollY < lastScrollY || currentScrollY < 100) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 300) {
        // Hide widget if user scrolls down significantly
        setIsVisible(false);
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Floating Button */}
      <div
        className="fixed bottom-6 right-6 z-40 transition-all duration-300"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? "scale(1)" : "scale(0.8)",
          pointerEvents: isVisible ? "auto" : "none",
        }}
      >
        {/* Chat Bubble Popup */}
        {isOpen && (
          <div
            className="absolute bottom-20 right-0 mb-2 p-4 rounded-lg shadow-lg animate-in fade-in slide-in-from-bottom-2 duration-200"
            style={{
              background: "oklch(0.12 0.08 290)",
              border: "1px solid oklch(0.72 0.12 75 / 0.3)",
              width: "280px",
            }}
          >
            <div className="mb-3">
              <div
                className="font-display font-semibold text-sm mb-1"
                style={{ color: "oklch(0.72 0.12 75)" }}
              >
                Veritas of Grace
              </div>
              <p
                className="font-body text-xs leading-relaxed"
                style={{ color: "oklch(0.70 0.05 290)" }}
              >
                Hi! 👋 How can we help you today? We're here to answer any questions about our services.
              </p>
            </div>

            {/* Quick Reply Buttons */}
            <div className="space-y-2 mb-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full px-3 py-2 rounded text-center transition-all duration-200 font-body text-xs font-medium"
                style={{
                  background: "oklch(0.72 0.12 75)",
                  color: "oklch(0.97 0.01 290)",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "oklch(0.80 0.13 75)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "oklch(0.72 0.12 75)")}
              >
                Start Chat
              </a>
            </div>

            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-2 right-2 p-1 rounded transition-colors duration-200"
              style={{
                color: "oklch(0.60 0.08 290)",
                background: "oklch(0.15 0.09 290)",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "oklch(0.97 0.01 290)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "oklch(0.60 0.08 290)")}
            >
              <X size={16} />
            </button>
          </div>
        )}

        {/* Main Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-4 rounded-full shadow-lg transition-all duration-200 flex items-center justify-center"
          style={{
            background: "linear-gradient(135deg, oklch(0.72 0.12 75), oklch(0.65 0.10 60))",
            color: "oklch(0.97 0.01 290)",
            boxShadow: "0 8px 24px oklch(0.72 0.12 75 / 0.4)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.1)";
            e.currentTarget.style.boxShadow = "0 12px 32px oklch(0.72 0.12 75 / 0.5)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.boxShadow = "0 8px 24px oklch(0.72 0.12 75 / 0.4)";
          }}
          aria-label="Open WhatsApp chat"
        >
          {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
        </button>

        {/* Pulse Animation */}
        {!isOpen && (
          <div
            className="absolute inset-0 rounded-full animate-pulse"
            style={{
              background: "oklch(0.72 0.12 75 / 0.2)",
              animation: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
            }}
          />
        )}
      </div>

      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-30"
          onClick={() => setIsOpen(false)}
          style={{ background: "transparent" }}
        />
      )}
    </>
  );
}
