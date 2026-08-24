import Link from "next/link";

export default function ContactBand() {
  return (
    <section className="contact-band border-hairline-t border-hairline-b">
      <div className="contact-band-content container-custom">
        <h2 className="contact-band-heading font-display">
          Have a problem worth solving?
        </h2>
        <p className="contact-band-text font-body">
          I assist teams with systems architecture, backend engineering, and offline-first product development. Let’s collaborate to build something durable.
        </p>
        <div className="contact-band-actions">
          <Link href="/contact" className="btn-primary">
            Get in touch
          </Link>
        </div>
      </div>
    </section>
  );
}
