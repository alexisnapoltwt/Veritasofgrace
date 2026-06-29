/**
 * Navbar — Veritas of Grace
 * Sticky nav: transparent → frosted-glass purple on scroll.
 * Includes language switcher (EN / SV / ES) and mobile hamburger menu.
 */
import { useState, useEffect } from "react";
import { useLang, type Lang } from "@/contexts/LanguageContext";
import { Menu, X } from "lucide-react";

const LOGO_URL = "/manus-storage/veritas-logo-transparent_5403bb4c.png";
const TWT_LOGO_URL = "/manus-storage/twt-logo_b0381de3.webp";
const INSTAGRAM_LOGO_URL = "/manus-storage/instagram-logo_c2f4a8b1.webp";
const FACEBOOK_LOGO_URL = "/manus-storage/facebook-logo_d1e5b9c2.webp";

const SOCIAL_LINKS = [
  { url: "https://x.com/veritasofgrace", icon: TWT_LOGO_URL, label: "X (Twitter)", name: "twitter" },
  { url: "https://instagram.com/veritasofgrace", icon: INSTAGRAM_LOGO_URL, label: "Instagram", name: "instagram" },
  { url: "https://facebook.com/veritasofgrace", icon: FACEBOOK_LOGO_URL, label: "Facebook", name: "facebook" },
];

const LANGS: { code: Lang; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "sv", label: "SV" },
  { code: "es", label: "ES" },
];

export default function Navbar() {
  const { lang, setLang, t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: t.nav.home, href: "#home" },
    { label: t.nav.about, href: "#about" },
    { label: t.nav.product, href: "#product" },
    { label: t.nav.business, href: "#who-for" },
    { label: t.nav.contact, href: "#contact" },
    { label: "Book", href: "/book" },
  ];

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    if (href.startsWith("/")) {
      window.location.href = href;
    } else {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled
          ? "oklch(0.10 0.07 290 / 0.92)"
          : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid oklch(1 0 0 / 0.06)" : "none",
      }}
    >
      <div className="container">
        <nav className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo with Image and Text */}
          <a
            href="#home"
            onClick={(e) => { e.preventDefault(); handleNavClick("#home"); }}
            className="group flex items-center gap-3"
          >
            {/* Logo Image */}
            <img
              src={LOGO_URL}
              alt="Veritas of Grace"
              className="h-10 w-10 sm:h-12 sm:w-12 object-contain"
            />
            {/* Logo Text */}
            <div className="hidden sm:block">
              <div
                className="font-display text-lg font-semibold leading-tight"
                style={{ color: "oklch(0.85 0.09 75)", letterSpacing: "0.05em" }}
              >
                VERITAS OF GRACE
              </div>
              <div className="section-label text-[0.6rem]" style={{ letterSpacing: "0.15em" }}>
                Health & Wealth
              </div>
            </div>
            <div className="sm:hidden font-display text-base font-semibold" style={{ color: "oklch(0.85 0.09 75)" }}>
              VOG
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                className="font-body text-sm font-medium transition-colors duration-200"
                style={{ color: "oklch(0.80 0.04 290)" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "oklch(0.72 0.12 75)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "oklch(0.80 0.04 290)")}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right: Social + Language Switcher + CTA */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Social Media Links */}
            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-opacity duration-200 hover:opacity-80"
                  aria-label={`Follow us on ${social.label}`}
                >
                  <img
                    src={social.icon}
                    alt={social.label}
                    className="h-5 w-5 object-contain"
                  />
                </a>
              ))}
            </div>
            {/* Language Switcher */}
            <div className="flex items-center gap-1">
              {LANGS.map((l, i) => (
                <span key={l.code} className="flex items-center">
                  <button
                    onClick={() => setLang(l.code)}
                    className="font-body text-xs font-semibold transition-colors duration-200 px-1"
                    style={{
                      color: lang === l.code ? "oklch(0.72 0.12 75)" : "oklch(0.55 0.04 290)",
                      letterSpacing: "0.1em",
                    }}
                  >
                    {l.label}
                  </button>
                  {i < LANGS.length - 1 && (
                    <span style={{ color: "oklch(0.35 0.04 290)", fontSize: "0.6rem" }}>|</span>
                  )}
                </span>
              ))}
            </div>
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); handleNavClick("#contact"); }}
              className="btn-gold text-xs py-2 px-5"
            >
              {t.hero.cta2}
            </a>
          </div>

          {/* Mobile: Language + Hamburger */}
          <div className="flex lg:hidden items-center gap-3">
            <div className="flex items-center gap-1">
              {LANGS.map((l, i) => (
                <span key={l.code} className="flex items-center">
                  <button
                    onClick={() => setLang(l.code)}
                    className="font-body text-xs font-semibold px-1"
                    style={{
                      color: lang === l.code ? "oklch(0.72 0.12 75)" : "oklch(0.55 0.04 290)",
                    }}
                  >
                    {l.label}
                  </button>
                  {i < LANGS.length - 1 && (
                    <span style={{ color: "oklch(0.35 0.04 290)", fontSize: "0.6rem" }}>|</span>
                  )}
                </span>
              ))}
            </div>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 rounded-md transition-colors"
              style={{ color: "oklch(0.80 0.04 290)" }}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className="lg:hidden border-t"
          style={{
            background: "oklch(0.10 0.07 290 / 0.97)",
            backdropFilter: "blur(16px)",
            borderColor: "oklch(1 0 0 / 0.06)",
          }}
        >
          <div className="container py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                className="font-body text-sm font-medium py-3 px-2 rounded-md transition-colors"
                style={{ color: "oklch(0.80 0.04 290)" }}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 border-t" style={{ borderColor: "oklch(1 0 0 / 0.08)" }}>
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); handleNavClick("#contact"); }}
                className="btn-gold w-full text-center text-sm"
              >
                {t.hero.cta2}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
