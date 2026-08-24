import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About — Victor",
  description: "Background, credentials, and software engineering philosophy of Victor.",
};

export default function About() {
  const academicFacts = [
    { label: "Degree", value: "B.S. in Computer Science" },
    { label: "Institution", value: "Karatina University, Kenya" },
    { label: "Focus", value: "Artificial Intelligence & Machine Learning" },
    { label: "Graduated", value: "2024" }
  ];

  const currentInterests = [
    "High-throughput event streaming architectures",
    "Rust compilation paths for browser environments (Wasm)",
    "Distributed consensus protocols (Raft, Paxos)",
    "Offline-first client storage synchronization patterns"
  ];

  return (
    <div>
      <header className="page-intro">
        <h1 className="page-title font-display">About</h1>
      </header>

      <section className="about-bio prose-custom font-body">
        <p style={{ fontSize: '1.15rem', color: 'var(--color-ink)', marginBottom: '1.5rem' }}>
          I am a software engineer specializing in backend systems architecture, data reliability, and web performance. I spend most of my time designing software that works reliably even under operational constraints.
        </p>
        <p style={{ marginBottom: '1.5rem' }}>
          My approach is rooted in structural simplicity: I favor clear code paths, minimal external dependencies, and thorough telemetry over complex framework configurations. When building client-facing software, I believe offline capability should be treated as a core architecture concern, not an after-thought badge.
        </p>
        <p>
          Currently, I work on systems support engineering and contract full-stack products, focusing on robust data-layer configurations, API safety protocols, and resilient networking scripts.
        </p>
      </section>

      {/* Structured facts section */}
      <section className="about-facts-section border-hairline-t pt-8">
        <div className="fact-grid">
          {/* Academics & Background */}
          <div className="fact-card">
            <h3 className="about-section-title font-mono">{"// BACKGROUND"}</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {academicFacts.map((fact) => (
                <div key={fact.label} style={{ display: 'flex', flexDirection: 'column' }}>
                  <span className="fact-label font-mono">{fact.label}</span>
                  <span className="fact-value font-body">{fact.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Currently Exploring */}
          <div className="fact-card">
            <h3 className="about-section-title font-mono">{"// CURRENTLY EXPLORING"}</h3>
            <ul className="exploring-list">
              {currentInterests.map((interest, i) => (
                <li key={i} className="exploring-item font-body">
                  <span className="exploring-bullet">●</span>
                  <span>{interest}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
