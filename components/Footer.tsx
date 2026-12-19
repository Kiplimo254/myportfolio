import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-meta">
          © {new Date().getFullYear()} Kiplimo Labs · @kiplimolabs · Kenya
        </div>

        <div className="footer-links">
          <Link href="mailto:creativenetme@gmail.com">Email</Link>
          <a
            href="https://github.com/kiplimolabs"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub Org
          </a>
          <a
            href="https://github.com/Kiplimo254"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://x.com/kiplimolabs"
            target="_blank"
            rel="noopener noreferrer"
          >
            X
          </a>
          <Link href="/rss.xml">RSS</Link>
        </div>
      </div>
    </footer>
  );
}
