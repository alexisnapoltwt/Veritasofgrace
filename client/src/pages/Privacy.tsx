/**
 * Privacy — Privacy Policy Page
 * Comprehensive privacy policy for Veritas of Grace
 */
export default function Privacy() {
  return (
    <div style={{ minHeight: "100vh", background: "oklch(0.10 0.07 290)" }}>
      {/* Header */}
      <div
        style={{
          borderBottom: "1px solid oklch(1 0 0 / 0.10)",
          background: "oklch(0.12 0.08 290)",
          padding: "3rem 1rem",
        }}
      >
        <div className="container">
          <h1
            style={{
              fontSize: "2.5rem",
              fontWeight: 600,
              color: "oklch(0.97 0.01 290)",
              marginBottom: "0.5rem",
            }}
          >
            Privacy Policy
          </h1>
          <p style={{ color: "oklch(0.65 0.05 290)" }}>
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="container py-12">
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <div style={{ color: "oklch(0.85 0.04 290)", lineHeight: 1.8 }}>
            {/* Introduction */}
            <section style={{ marginBottom: "2rem" }}>
              <h2
                style={{
                  fontSize: "1.5rem",
                  fontWeight: 600,
                  color: "oklch(0.97 0.01 290)",
                  marginBottom: "1rem",
                }}
              >
                Introduction
              </h2>
              <p>
                Veritas of Grace ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our services.
              </p>
            </section>

            {/* Information We Collect */}
            <section style={{ marginBottom: "2rem" }}>
              <h2
                style={{
                  fontSize: "1.5rem",
                  fontWeight: 600,
                  color: "oklch(0.97 0.01 290)",
                  marginBottom: "1rem",
                }}
              >
                Information We Collect
              </h2>
              <h3 style={{ fontSize: "1.1rem", fontWeight: 500, color: "oklch(0.92 0.03 290)", marginBottom: "0.5rem" }}>
                Personal Information
              </h3>
              <p style={{ marginBottom: "1rem" }}>
                When you submit our contact form or book a consultation, we collect:
              </p>
              <ul style={{ marginLeft: "1.5rem", marginBottom: "1rem" }}>
                <li>Full name</li>
                <li>Email address</li>
                <li>Phone number</li>
                <li>Business type</li>
                <li>Message content</li>
              </ul>

              <h3 style={{ fontSize: "1.1rem", fontWeight: 500, color: "oklch(0.92 0.03 290)", marginBottom: "0.5rem" }}>
                Automatically Collected Information
              </h3>
              <p style={{ marginBottom: "1rem" }}>
                We automatically collect certain information about your device and how you interact with our website:
              </p>
              <ul style={{ marginLeft: "1.5rem", marginBottom: "1rem" }}>
                <li>IP address</li>
                <li>Browser type and version</li>
                <li>Operating system</li>
                <li>Referring URL</li>
                <li>Pages visited and time spent</li>
                <li>Cookies and similar tracking technologies</li>
              </ul>
            </section>

            {/* How We Use Your Information */}
            <section style={{ marginBottom: "2rem" }}>
              <h2
                style={{
                  fontSize: "1.5rem",
                  fontWeight: 600,
                  color: "oklch(0.97 0.01 290)",
                  marginBottom: "1rem",
                }}
              >
                How We Use Your Information
              </h2>
              <p>We use the information we collect to:</p>
              <ul style={{ marginLeft: "1.5rem", marginBottom: "1rem" }}>
                <li>Respond to your inquiries and provide customer support</li>
                <li>Process and manage consultation bookings</li>
                <li>Send you relevant communications about our services</li>
                <li>Improve our website and services</li>
                <li>Prevent fraud and enhance security</li>
                <li>Comply with legal obligations</li>
              </ul>
            </section>

            {/* Information Sharing */}
            <section style={{ marginBottom: "2rem" }}>
              <h2
                style={{
                  fontSize: "1.5rem",
                  fontWeight: 600,
                  color: "oklch(0.97 0.01 290)",
                  marginBottom: "1rem",
                }}
              >
                Information Sharing
              </h2>
              <p style={{ marginBottom: "1rem" }}>
                We do not sell, trade, or rent your personal information to third parties. We may share your information with:
              </p>
              <ul style={{ marginLeft: "1.5rem", marginBottom: "1rem" }}>
                <li>Service providers who assist us in operating our website and conducting our business</li>
                <li>Law enforcement when required by law</li>
                <li>Business partners with your explicit consent</li>
              </ul>
            </section>

            {/* Data Security */}
            <section style={{ marginBottom: "2rem" }}>
              <h2
                style={{
                  fontSize: "1.5rem",
                  fontWeight: 600,
                  color: "oklch(0.97 0.01 290)",
                  marginBottom: "1rem",
                }}
              >
                Data Security
              </h2>
              <p>
                We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet is 100% secure.
              </p>
            </section>

            {/* Your Rights */}
            <section style={{ marginBottom: "2rem" }}>
              <h2
                style={{
                  fontSize: "1.5rem",
                  fontWeight: 600,
                  color: "oklch(0.97 0.01 290)",
                  marginBottom: "1rem",
                }}
              >
                Your Rights (GDPR & CCPA)
              </h2>
              <p style={{ marginBottom: "1rem" }}>
                Depending on your location, you may have the following rights:
              </p>
              <ul style={{ marginLeft: "1.5rem", marginBottom: "1rem" }}>
                <li><strong>Right to Access:</strong> You can request a copy of your personal data</li>
                <li><strong>Right to Rectification:</strong> You can request correction of inaccurate data</li>
                <li><strong>Right to Erasure:</strong> You can request deletion of your data</li>
                <li><strong>Right to Restrict Processing:</strong> You can limit how we use your data</li>
                <li><strong>Right to Data Portability:</strong> You can request your data in a portable format</li>
                <li><strong>Right to Object:</strong> You can object to certain processing activities</li>
              </ul>
            </section>

            {/* Cookies */}
            <section style={{ marginBottom: "2rem" }}>
              <h2
                style={{
                  fontSize: "1.5rem",
                  fontWeight: 600,
                  color: "oklch(0.97 0.01 290)",
                  marginBottom: "1rem",
                }}
              >
                Cookies and Tracking Technologies
              </h2>
              <p>
                We use cookies and similar tracking technologies to enhance your experience on our website. You can control cookie settings through your browser preferences. Please note that disabling cookies may affect the functionality of our website.
              </p>
            </section>

            {/* Data Retention */}
            <section style={{ marginBottom: "2rem" }}>
              <h2
                style={{
                  fontSize: "1.5rem",
                  fontWeight: 600,
                  color: "oklch(0.97 0.01 290)",
                  marginBottom: "1rem",
                }}
              >
                Data Retention
              </h2>
              <p>
                We retain your personal information for as long as necessary to provide our services and fulfill the purposes outlined in this Privacy Policy. You can request deletion of your data at any time by contacting us.
              </p>
            </section>

            {/* Third-Party Links */}
            <section style={{ marginBottom: "2rem" }}>
              <h2
                style={{
                  fontSize: "1.5rem",
                  fontWeight: 600,
                  color: "oklch(0.97 0.01 290)",
                  marginBottom: "1rem",
                }}
              >
                Third-Party Links
              </h2>
              <p>
                Our website may contain links to third-party websites. We are not responsible for the privacy practices of these external sites. We encourage you to review their privacy policies before providing any personal information.
              </p>
            </section>

            {/* Contact Us */}
            <section style={{ marginBottom: "2rem" }}>
              <h2
                style={{
                  fontSize: "1.5rem",
                  fontWeight: 600,
                  color: "oklch(0.97 0.01 290)",
                  marginBottom: "1rem",
                }}
              >
                Contact Us
              </h2>
              <p>
                If you have questions about this Privacy Policy or our privacy practices, please contact us at:
              </p>
              <div style={{ marginTop: "1rem", padding: "1rem", background: "oklch(0.15 0.09 290 / 0.4)", borderRadius: "0.5rem" }}>
                <p style={{ margin: "0.5rem 0" }}>
                  <strong>Email:</strong> contact@veritasofgrace.com
                </p>
                <p style={{ margin: "0.5rem 0" }}>
                  <strong>Phone:</strong> +1 (555) 123-4567
                </p>
              </div>
            </section>

            {/* Policy Changes */}
            <section>
              <h2
                style={{
                  fontSize: "1.5rem",
                  fontWeight: 600,
                  color: "oklch(0.97 0.01 290)",
                  marginBottom: "1rem",
                }}
              >
                Changes to This Privacy Policy
              </h2>
              <p>
                We may update this Privacy Policy from time to time. We will notify you of any significant changes by updating the "Last updated" date at the top of this page. Your continued use of our website constitutes your acceptance of the updated Privacy Policy.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
