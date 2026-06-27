/**
 * Footer — Veritas of Grace
 * Clean footer with logo, tagline, links, social media icons, and copyright.
 */
import { useLang } from "@/contexts/LanguageContext";
import { Instagram, Facebook, Linkedin, Music } from "lucide-react";

const LOGO_URL = "/manus-storage/veritas-logo-transparent_5403bb4c.png";
const TWT_LOGO_URL = "/manus-storage/twt-logo_b0381de3.webp";

const SOCIAL_LINKS = [
  {
    name: "Instagram",
    url: "https://www.instagram.com/veritasofgrace?igh=enlnyw9ld2k4z3jv",
    icon: Instagram,
  },
  {
    name: "Facebook",
    url: "https://www.facebook.com/veritasofgrace/",
    icon: Facebook,
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/veritasofgrace",
    icon: Linkedin,
  },
  {
    name: "TikTok",
    url: "https://tiktok.com/@veritasofgrace",
    icon: Music,
  },
];

export default function Footer() {
  const { t } = useLang();

  return (
    <footer
      className="relative py-12 border-t"
      style={{
        background: "oklch(0.08 0.06 290)",
        borderColor: "oklch(1 0 0 / 0.06)",
      }}
    >
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center mb-8">
          {/* Logo + tagline */}
          <div className="flex items-center gap-3">
            <img
              src={LOGO_URL}
              alt="Veritas of Grace"
              className="w-10 h-10 object-contain"
            />
            <div>
              <div
                className="font-display text-sm font-semibold"
                style={{ color: "oklch(0.72 0.12 75)", letterSpacing: "0.08em" }}
              >
                VERITAS OF GRACE
              </div>
              <div
                className="font-body text-xs mt-0.5"
                style={{ color: "oklch(0.45 0.04 290)", letterSpacing: "0.05em" }}
              >
                {t.footer.tagline}
              </div>
            </div>
            <img
              src={TWT_LOGO_URL}
              alt="TWT Partner"
              className="w-12 h-auto object-contain ml-auto"
            />
          </div>

          {/* Links */}
          <div className="flex items-center justify-center gap-6">
            {[
              { label: t.footer.privacy, href: "#" },
              { label: t.footer.terms, href: "#" },
              { label: t.footer.contact, href: "#contact" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  if (link.href.startsWith("#")) {
                    e.preventDefault();
                    document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="font-body text-xs transition-colors duration-200"
                style={{ color: "oklch(0.45 0.04 290)" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "oklch(0.72 0.12 75)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "oklch(0.45 0.04 290)")}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-center md:text-right">
            <p
              className="font-body text-xs"
              style={{ color: "oklch(0.38 0.03 290)" }}
            >
              {t.footer.copyright}
            </p>
            <p
              className="font-body text-xs mt-1"
              style={{ color: "oklch(0.60 0.08 290)" }}
            >
              Powered by <span style={{ fontWeight: "600" }}>TWT Partner</span> · Cloudflare Hosted
            </p>
          </div>
        </div>

        {/* Social Media Icons */}
        <div className="border-t pt-8" style={{ borderColor: "oklch(1 0 0 / 0.06)" }}>
          <div className="flex justify-center items-center gap-6">
            {SOCIAL_LINKS.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="p-2 rounded-full transition-all duration-200"
                  style={{
                    color: "oklch(0.60 0.08 290)",
                    background: "oklch(0.15 0.09 290)",
                    border: "1px solid oklch(1 0 0 / 0.06)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "oklch(0.97 0.01 290)";
                    e.currentTarget.style.background = "oklch(0.72 0.12 75)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "oklch(0.60 0.08 290)";
                    e.currentTarget.style.background = "oklch(0.15 0.09 290)";
                  }}
                >
                  <Icon size={20} />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
