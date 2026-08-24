import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — Victor",
  description: "Get in touch with Victor for systems and full-stack software inquiries.",
};

export default function Contact() {
  const contactLinks = [
    { label: "Email", href: "mailto:victor@example.com", display: "creativenetme@gmail.com" },
    { label: "GitHub", href: "https://github.com/victor-codes", display: "github.com/Kiplimo254" },
    { label: "LinkedIn", href: "https://linkedin.com/in/victor-placeholder", display: "linkedin.com/in/victor-placeholder" }
  ];

  return (
    <div>
      <header className="page-intro">
        <h1 className="page-title font-display">Contact</h1>
        <p className="page-subtitle font-body">
          If you have a problem worth solving, want to collaborate on systems engineering, or are looking to consult on backend products, get in touch.
        </p>
      </header>

      <section className="contact-section border-hairline-t pt-8">
        <div className="contact-list">
          {contactLinks.map((link) => (
            <div key={link.label} className="contact-item">
              <span className="contact-label font-mono">{link.label}</span>
              <div>
                <Link href={link.href} className="contact-value-link font-mono">
                  {link.display}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
