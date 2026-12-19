import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About",
  description:
    "Kiplimo Labs is a software studio in Kenya building web apps, payment integrations and health-tech systems.",
};

export default function About() {
  return (
    <div className="container" style={{ paddingBottom: "var(--section-pad)" }}>
      <header className="page-header">
        <h1 className="page-title">About</h1>
        <p className="page-subtitle">
          Software studio in Kenya building web apps, payment integrations and health-tech systems.
        </p>
      </header>

      <section className="section" style={{ paddingTop: "3rem" }}>
        <div className="split-grid">
          <div>
            <div className="about-profile">
              <Image
                src="/assets/brand/brandlogo.jpeg"
                alt="Kiplimo Labs logo"
                width={64}
                height={64}
                className="about-avatar"
              />
              <div>
                <strong style={{ color: "var(--text)", display: "block" }}>
                  Kiplimo Labs
                </strong>
                <span style={{ fontSize: "0.9375rem", color: "var(--text-muted)" }}>
                  @kiplimolabs · Kenya
                </span>
              </div>
            </div>

            <div className="about-gif-wrap">
              <Image
                src="/assets/brand/brandgif.gif"
                alt="Kiplimo Labs monochrome mark"
                width={360}
                height={360}
                unoptimized
                className="about-gif"
              />
            </div>
          </div>

          <div className="prose">
            <p style={{ color: "var(--text)", marginBottom: "1.25rem" }}>
              We build web applications, payment integrations and health-tech systems tailored to local operating conditions.
            </p>
            <p style={{ marginBottom: "1.25rem" }}>
              Our background covers a BSc in Computer Science, fintech systems (forex platforms, M-Pesa integrations and POS systems), health-tech software and an earlier ICT attachment at Eldoret International Airport.
            </p>
            <p style={{ marginBottom: "1.25rem" }}>
              Our core stack is Django, React and Laravel.
            </p>
            <p>
              Every product is built for mobile-first users and M-Pesa as the default way to pay.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
