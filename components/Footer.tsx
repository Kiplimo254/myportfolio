import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer-container border-hairline-t">
      <div className="container-custom footer-content">
        <div className="footer-left font-mono">
          <span>Nairobi, KE</span>
        </div>
        
        <div className="footer-links font-mono">
          <Link href="mailto:victor@example.com" className="footer-link">
            Email
          </Link>
          <span className="footer-separator">/</span>
          <Link href="https://github.com/victor-codes" target="_blank" rel="noopener noreferrer" className="footer-link">
            GitHub
          </Link>
          <span className="footer-separator">/</span>
          <Link href="https://linkedin.com/in/victor-placeholder" target="_blank" rel="noopener noreferrer" className="footer-link">
            LinkedIn
          </Link>
        </div>
      </div>
    </footer>
  );
}
