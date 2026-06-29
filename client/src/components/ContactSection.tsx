/**
 * ContactSection — Veritas of Grace
 * Lead generation form with multilingual fields, validation, error handling, and UX improvements.
 */
import { useState, useEffect, useRef } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { Send, CheckCircle, Shield, Calendar, AlertCircle, Eye, EyeOff } from "lucide-react";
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

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  type?: string;
  message?: string;
  general?: string;
}

interface FormTouched {
  name?: boolean;
  email?: boolean;
  phone?: boolean;
  type?: boolean;
  message?: boolean;
}

// Validation functions
const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const validatePhone = (phone: string): boolean => {
  if (!phone) return true; // Phone is optional
  const phoneRegex = /^[\d\s\-\+\(\)]+$/;
  return phoneRegex.test(phone) && phone.replace(/\D/g, "").length >= 7;
};

const validateForm = (form: any): FormErrors => {
  const errors: FormErrors = {};

  if (!form.name.trim()) {
    errors.name = "Name is required";
  } else if (form.name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters";
  }

  if (!form.email.trim()) {
    errors.email = "Email is required";
  } else if (!validateEmail(form.email)) {
    errors.email = "Please enter a valid email address";
  }

  if (form.phone && !validatePhone(form.phone)) {
    errors.phone = "Please enter a valid phone number";
  }

  if (!form.type) {
    errors.type = "Please select a business type";
  }

  if (form.message.trim().length > 1000) {
    errors.message = "Message cannot exceed 1000 characters";
  }

  return errors;
};

// Format phone number as user types
const formatPhoneNumber = (value: string): string => {
  const cleaned = value.replace(/\D/g, "");
  if (cleaned.length <= 3) return cleaned;
  if (cleaned.length <= 6) return `${cleaned.slice(0, 3)}-${cleaned.slice(3)}`;
  return `${cleaned.slice(0, 3)}-${cleaned.slice(3, 6)}-${cleaned.slice(6, 10)}`;
};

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
    gdprConsent: false,
    honeypot: "", // Honeypot field for bot detection
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<FormTouched>({});
  const [charCount, setCharCount] = useState(0);
  const [submissionError, setSubmissionError] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;

    if (type === "checkbox") {
      setForm((prev) => ({ ...prev, [name]: (e.target as HTMLInputElement).checked }));
    } else if (name === "phone") {
      // Format phone number as user types
      const formatted = formatPhoneNumber(value);
      setForm((prev) => ({ ...prev, [name]: formatted }));
    } else if (name === "message") {
      setForm((prev) => ({ ...prev, [name]: value }));
      setCharCount(value.length);
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }

    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));

    // Validate individual field
    const fieldErrors = validateForm(form);
    if (fieldErrors[name as keyof FormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: fieldErrors[name as keyof FormErrors],
      }));
    }
  };

  const submitLeadMutation = trpc.leads.submit.useMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmissionError(null);

    // Check honeypot (bot detection)
    if (form.honeypot) {
      console.warn("Honeypot field filled - likely a bot");
      // Silently fail for bots
      setSubmitted(true);
      return;
    }

    // Validate entire form
    const formErrors = validateForm(form);
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      setTouched({
        name: true,
        email: true,
        phone: true,
        type: true,
        message: true,
      });
      return;
    }

    // Check GDPR consent
    if (!form.gdprConsent) {
      setErrors({ general: "Please accept the privacy policy to continue" });
      return;
    }

    setLoading(true);

    try {
      const result = await submitLeadMutation.mutateAsync({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        businessType: form.type,
        message: form.message.trim(),
        gdprConsent: form.gdprConsent,
      });

      if (result.success) {
        setSubmitted(true);
        // Reset form after 3 seconds
        setTimeout(() => {
          setForm({
            name: "",
            email: "",
            phone: "",
            type: "",
            message: "",
            gdprConsent: false,
            honeypot: "",
          });
          setCharCount(0);
          setErrors({});
          setTouched({});
          setSubmitted(false);
        }, 3000);
      } else {
        setSubmissionError(result.error || "Failed to submit form. Please try again.");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setSubmissionError("An error occurred. Please try again later.");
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
    transition: "border-color 0.2s, box-shadow 0.2s",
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

  const errorStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    fontSize: "0.75rem",
    color: "oklch(0.65 0.20 25)",
    marginTop: "0.3rem",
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
                  className="flex items-center gap-4 p-4 rounded-lg transition-all duration-300 hover:shadow-lg"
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
              href="/book"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-300 hover:shadow-lg active:scale-95"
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
                <div className="text-center py-8 animate-in fade-in duration-300">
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
                  {/* General error message */}
                  {(submissionError || errors.general) && (
                    <div
                      className="flex items-start gap-3 p-3 rounded-lg animate-in fade-in duration-300"
                      style={{
                        background: "oklch(0.65 0.20 25 / 0.1)",
                        border: "1px solid oklch(0.65 0.20 25 / 0.3)",
                      }}
                    >
                      <AlertCircle size={16} style={{ color: "oklch(0.65 0.20 25)", flexShrink: 0, marginTop: "2px" }} />
                      <p className="font-body text-xs" style={{ color: "oklch(0.65 0.20 25)" }}>
                        {submissionError || errors.general}
                      </p>
                    </div>
                  )}

                  {/* Honeypot field (hidden from users) */}
                  <input
                    type="text"
                    name="honeypot"
                    value={form.honeypot}
                    onChange={handleChange}
                    style={{ display: "none" }}
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  {/* Name */}
                  <div>
                    <label style={labelStyle}>{t.contact.fields.name} *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      style={{
                        ...inputStyle,
                        borderColor: touched.name && errors.name ? "oklch(0.65 0.20 25)" : "oklch(1 0 0 / 0.10)",
                        boxShadow: touched.name && errors.name ? "0 0 0 3px oklch(0.65 0.20 25 / 0.1)" : "none",
                      }}
                      onFocus={(e) => {
                        if (!errors.name) {
                          e.target.style.borderColor = "oklch(0.72 0.12 75 / 0.6)";
                        }
                      }}
                      onBlurCapture={(e) => {
                        if (!errors.name) {
                          e.target.style.borderColor = "oklch(1 0 0 / 0.10)";
                        }
                      }}
                      placeholder="Your full name"
                    />
                    {touched.name && errors.name && (
                      <div style={errorStyle}>
                        <AlertCircle size={14} />
                        {errors.name}
                      </div>
                    )}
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
                      onBlur={handleBlur}
                      style={{
                        ...inputStyle,
                        borderColor: touched.email && errors.email ? "oklch(0.65 0.20 25)" : "oklch(1 0 0 / 0.10)",
                        boxShadow: touched.email && errors.email ? "0 0 0 3px oklch(0.65 0.20 25 / 0.1)" : "none",
                      }}
                      onFocus={(e) => {
                        if (!errors.email) {
                          e.target.style.borderColor = "oklch(0.72 0.12 75 / 0.6)";
                        }
                      }}
                      onBlurCapture={(e) => {
                        if (!errors.email) {
                          e.target.style.borderColor = "oklch(1 0 0 / 0.10)";
                        }
                      }}
                      placeholder="your@email.com"
                    />
                    {touched.email && errors.email && (
                      <div style={errorStyle}>
                        <AlertCircle size={14} />
                        {errors.email}
                      </div>
                    )}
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
                        onBlur={handleBlur}
                        style={{
                          ...inputStyle,
                          borderColor: touched.phone && errors.phone ? "oklch(0.65 0.20 25)" : "oklch(1 0 0 / 0.10)",
                          boxShadow: touched.phone && errors.phone ? "0 0 0 3px oklch(0.65 0.20 25 / 0.1)" : "none",
                        }}
                        onFocus={(e) => {
                          if (!errors.phone) {
                            e.target.style.borderColor = "oklch(0.72 0.12 75 / 0.6)";
                          }
                        }}
                        onBlurCapture={(e) => {
                          if (!errors.phone) {
                            e.target.style.borderColor = "oklch(1 0 0 / 0.10)";
                          }
                        }}
                        placeholder="+1-555-0123"
                      />
                      {touched.phone && errors.phone && (
                        <div style={errorStyle}>
                          <AlertCircle size={14} />
                          {errors.phone}
                        </div>
                      )}
                    </div>
                    <div>
                      <label style={labelStyle}>{t.contact.fields.type} *</label>
                      <select
                        name="type"
                        required
                        value={form.type}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        style={{
                          ...inputStyle,
                          appearance: "none",
                          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23888' d='M6 8L1 3h10z'/%3E%3C/svg%3E")`,
                          backgroundRepeat: "no-repeat",
                          backgroundPosition: "right 0.75rem center",
                          paddingRight: "2rem",
                          borderColor: touched.type && errors.type ? "oklch(0.65 0.20 25)" : "oklch(1 0 0 / 0.10)",
                          boxShadow: touched.type && errors.type ? "0 0 0 3px oklch(0.65 0.20 25 / 0.1)" : "none",
                        }}
                        onFocus={(e) => {
                          if (!errors.type) {
                            e.target.style.borderColor = "oklch(0.72 0.12 75 / 0.6)";
                          }
                        }}
                        onBlurCapture={(e) => {
                          if (!errors.type) {
                            e.target.style.borderColor = "oklch(1 0 0 / 0.10)";
                          }
                        }}
                      >
                        <option value="">— Select one —</option>
                        {t.contact.fields.typeOptions.map((opt) => (
                          <option key={opt} value={opt} style={{ background: "#1a0a3a" }}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      {touched.type && errors.type && (
                        <div style={errorStyle}>
                          <AlertCircle size={14} />
                          {errors.type}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label style={labelStyle}>{t.contact.fields.message}</label>
                      <span
                        className="text-xs"
                        style={{
                          color: charCount > 900 ? "oklch(0.65 0.20 25)" : "oklch(0.55 0.05 290)",
                        }}
                      >
                        {charCount}/1000
                      </span>
                    </div>
                    <textarea
                      name="message"
                      rows={3}
                      value={form.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      style={{
                        ...inputStyle,
                        resize: "vertical",
                        minHeight: "80px",
                        borderColor: touched.message && errors.message ? "oklch(0.65 0.20 25)" : "oklch(1 0 0 / 0.10)",
                        boxShadow: touched.message && errors.message ? "0 0 0 3px oklch(0.65 0.20 25 / 0.1)" : "none",
                      }}
                      onFocus={(e) => {
                        if (!errors.message) {
                          e.target.style.borderColor = "oklch(0.72 0.12 75 / 0.6)";
                        }
                      }}
                      onBlurCapture={(e) => {
                        if (!errors.message) {
                          e.target.style.borderColor = "oklch(1 0 0 / 0.10)";
                        }
                      }}
                      placeholder="Tell us about your needs..."
                    />
                    {touched.message && errors.message && (
                      <div style={errorStyle}>
                        <AlertCircle size={14} />
                        {errors.message}
                      </div>
                    )}
                  </div>

                  {/* GDPR Consent Checkbox */}
                  <div className="flex items-start gap-3 p-3 rounded-lg" style={{ background: "oklch(0.15 0.09 290 / 0.4)" }}>
                    <input
                      type="checkbox"
                      name="gdprConsent"
                      id="gdprConsent"
                      checked={form.gdprConsent}
                      onChange={handleChange}
                      className="mt-1"
                      style={{
                        width: "16px",
                        height: "16px",
                        cursor: "pointer",
                        accentColor: "oklch(0.72 0.12 75)",
                      }}
                    />
                    <label
                      htmlFor="gdprConsent"
                      className="font-body text-xs cursor-pointer"
                      style={{ color: "oklch(0.65 0.05 290)", lineHeight: 1.5 }}
                    >
                      I agree to the{" "}
                      <a
                        href="/privacy"
                        className="underline hover:opacity-80 transition-opacity"
                        style={{ color: "oklch(0.72 0.12 75)" }}
                      >
                        privacy policy
                      </a>{" "}
                      and consent to receive communications about my inquiry.
                    </label>
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={loading || !form.gdprConsent}
                    className="btn-gold w-full justify-center mt-1 transition-all duration-300 active:scale-95"
                    style={{
                      opacity: loading || !form.gdprConsent ? 0.6 : 1,
                      cursor: loading || !form.gdprConsent ? "not-allowed" : "pointer",
                    }}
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
