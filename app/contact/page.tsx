import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Start a project",
  description:
    "Get in touch with Kiplimo Labs for web applications, M-Pesa integrations and health-tech systems.",
};

export default function Contact() {
  return (
    <div className="container" style={{ paddingBottom: "var(--section-pad)" }}>
      <header className="page-header">
        <h1 className="page-title">Start a project</h1>
        <p className="page-subtitle">
          Tell us what you&apos;re building. We&apos;ll reply within two working days.
        </p>
      </header>

      <section className="contact-list">
        <div className="contact-row">
          <span className="contact-label">Email</span>
          <a href="mailto:creativenetme@gmail.com" className="contact-value">
            creativenetme@gmail.com
          </a>
        </div>

        <div className="contact-row">
          <span className="contact-label">GitHub</span>
          <div className="actions">
            <a
              href="https://github.com/kiplimolabs"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-value"
            >
              github.com/kiplimolabs
            </a>
            <a
              href="https://github.com/Kiplimo254"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-value"
            >
              github.com/Kiplimo254
            </a>
          </div>
        </div>

        <div className="contact-row">
          <span className="contact-label">X</span>
          <a
            href="https://x.com/kiplimolabs"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-value"
          >
            @kiplimolabs
          </a>
        </div>

        <div className="contact-row">
          <span className="contact-label">LinkedIn</span>
          <span className="contact-value" style={{ color: "var(--text-muted)" }}>
            TODO: add LinkedIn URL
          </span>
        </div>
      </section>
    </div>
  );
}
