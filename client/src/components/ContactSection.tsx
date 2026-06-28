/**
 * ContactSection — Veritas of Grace
 * Lead generation form with multilingual fields and success state.
 */
import { useState, useEffect, useRef } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { Send, CheckCircle, Shield, Calendar } from "lucide-react";
import { trpc } from "@/lib/trpc";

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

export default function ContactSection() {
  const { t } = useLang();
  const sectionRef = useReveal(0);
  const formRef = useReveal(150);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    type: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const submitLeadMutation = trpc.leads.submit.useMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const result = await submitLeadMutation.mutateAsync({
        name: form.name,
        email: form.email,
        phone: form.phone,
        businessType: form.type,
        message: form.message,
      });
      
      if (result.success) {
        setSubmitted(true);
      } else {
        alert(result.error || "Failed to submit form");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      alert("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "0.75rem 1rem",
    background: "oklch(0.16 0.10 290 / 0.6)",
    border: "1px solid oklch(1 0 0 / 0.10)",
    borderRadius: "0.5rem",
    color: "oklch(0.92 0.03 290)",
    fontFamily: "'DM Sans', system-ui, sans-serif",
    fontSize: "0.9rem",
    outline: "none",
    transition: "border-color 0.2s",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontFamily: "'DM Sans', system-ui, sans-serif",
    fontSize: "0.75rem",
    fontWeight: 500,
    letterSpacing: "0.05em",
    color: "oklch(0.65 0.06 290)",
    marginBottom: "0.4rem",
    textTransform: "uppercase",
  };

  return (
    <section
      id="contact"
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{ background: "oklch(0.10 0.07 290)" }}
    >
      {/* Glow */}
      <div
        className="absolute"
        style={{
          top: "30%",
          right: "-5%",
          width: "500px",
          height: "500px",
          background: "radial-gradient(circle, oklch(0.28 0.15 290 / 0.15) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left — Info */}
          <div ref={sectionRef} className="reveal">
            <div className="flex items-center gap-3 mb-5">
              <div className="gold-divider w-8" style={{ opacity: 0.8 }} />
              <span className="section-label">{t.contact.label}</span>
            </div>

            <h2
              className="font-display font-semibold mb-5"
              style={{
                fontSize: "clamp(1.8rem, 4vw, 3rem)",
                color: "oklch(0.97 0.01 290)",
                lineHeight: 1.2,
              }}
            >
              {t.contact.h2}
            </h2>

            <p
              className="font-body leading-relaxed mb-10"
              style={{
                fontSize: "1.05rem",
                color: "oklch(0.68 0.05 290)",
                lineHeight: 1.8,
              }}
            >
              {t.contact.body}
            </p>

            {/* Contact info cards */}
            <div className="flex flex-col gap-4 mb-8">
              {[
                { label: "Response Time", value: "Within 24 hours" },
                { label: "Languages", value: "English · Swedish · Spanish" },
                { label: "Service", value: "Free consultation included" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-4 p-4 rounded-lg"
                  style={{
                    background: "oklch(0.15 0.09 290 / 0.6)",
                    border: "1px solid oklch(1 0 0 / 0.06)",
                  }}
                >
                  <div
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ background: "oklch(0.72 0.12 75)" }}
                  />
                  <div>
                    <div className="section-label text-[0.6rem]">{item.label}</div>
                    <div
                      className="font-body text-sm font-medium mt-0.5"
                      style={{ color: "oklch(0.85 0.04 290)" }}
                    >
                      {item.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Book Consultation Button */}
            <a
              href="https://calendar.google.com/calendar/u/0/r/eventedit?text=Consultation%20with%20Veritas%20of%20Grace&details=Schedule%20a%20consultation%20to%20discuss%20your%20health%20and%20wellness%20goals.&location=Virtual%20Meeting&trp=true"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-300 hover:shadow-lg"
              style={{
                background: "linear-gradient(135deg, oklch(0.72 0.12 75) 0%, oklch(0.68 0.10 70) 100%)",
                color: "oklch(0.10 0.07 290)",
              }}
            >
              <Calendar size={18} />
              Book a Consultation
            </a>
          </div>

          {/* Right — Form */}
          <div ref={formRef} className="reveal" style={{ transitionDelay: "0.15s" }}>
            <div className="glow-card p-8 lg:p-10">
              {submitted ? (
                <div className="text-center py-8">
                  <CheckCircle
                    size={56}
                    className="mx-auto mb-4"
                    style={{ color: "oklch(0.72 0.12 75)" }}
                  />
                  <h3
                    className="font-display text-2xl font-semibold mb-3"
                    style={{ color: "oklch(0.97 0.01 290)" }}
                  >
                    Message Received!
                  </h3>
                  <p
                    className="font-body text-sm"
                    style={{ color: "oklch(0.65 0.05 290)", lineHeight: 1.7 }}
                  >
                    Thank you for reaching out. We will be in touch within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  {/* Name */}
                  <div>
                    <label style={labelStyle}>{t.contact.fields.name} *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      style={inputStyle}
                      onFocus={(e) => (e.target.style.borderColor = "oklch(0.72 0.12 75 / 0.6)")}
                      onBlur={(e) => (e.target.style.borderColor = "oklch(1 0 0 / 0.10)")}
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label style={labelStyle}>{t.contact.fields.email} *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      style={inputStyle}
                      onFocus={(e) => (e.target.style.borderColor = "oklch(0.72 0.12 75 / 0.6)")}
                      onBlur={(e) => (e.target.style.borderColor = "oklch(1 0 0 / 0.10)")}
                    />
                  </div>

                  {/* Phone + Type row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label style={labelStyle}>{t.contact.fields.phone}</label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        style={inputStyle}
                        onFocus={(e) => (e.target.style.borderColor = "oklch(0.72 0.12 75 / 0.6)")}
                        onBlur={(e) => (e.target.style.borderColor = "oklch(1 0 0 / 0.10)")}
                      />
                    </div>
                    <div>
                      <label style={labelStyle}>{t.contact.fields.type} *</label>
                      <select
                        name="type"
                        required
                        value={form.type}
                        onChange={handleChange}
                        style={{
                          ...inputStyle,
                          appearance: "none",
                          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23888' d='M6 8L1 3h10z'/%3E%3C/svg%3E")`,
                          backgroundRepeat: "no-repeat",
                          backgroundPosition: "right 0.75rem center",
                          paddingRight: "2rem",
                        }}
                        onFocus={(e) => (e.target.style.borderColor = "oklch(0.72 0.12 75 / 0.6)")}
                        onBlur={(e) => (e.target.style.borderColor = "oklch(1 0 0 / 0.10)")}
                      >
                        <option value="" style={{ background: "#1a0a3a" }}>—</option>
                        {t.contact.fields.typeOptions.map((opt) => (
                          <option key={opt} value={opt} style={{ background: "#1a0a3a" }}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label style={labelStyle}>{t.contact.fields.message}</label>
                    <textarea
                      name="message"
                      rows={3}
                      value={form.message}
                      onChange={handleChange}
                      style={{ ...inputStyle, resize: "vertical", minHeight: "80px" }}
                      onFocus={(e) => (e.target.style.borderColor = "oklch(0.72 0.12 75 / 0.6)")}
                      onBlur={(e) => (e.target.style.borderColor = "oklch(1 0 0 / 0.10)")}
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-gold w-full justify-center mt-1"
                    style={{ opacity: loading ? 0.7 : 1 }}
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Sending...
                      </span>
                    ) : (
                      <>
                        {t.contact.cta}
                        <Send size={15} />
                      </>
                    )}
                  </button>

                  {/* Privacy note */}
                  <div className="flex items-start gap-2 mt-1">
                    <Shield size={13} style={{ color: "oklch(0.55 0.05 290)", flexShrink: 0, marginTop: "2px" }} />
                    <p
                      className="font-body text-xs"
                      style={{ color: "oklch(0.50 0.04 290)", lineHeight: 1.5 }}
                    >
                      {t.contact.fields.privacy}
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
