"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Work", href: pathname === "/" ? "#work" : "/work" },
    { label: "Services", href: "/#services" },
    { label: "Research", href: "/#research" },
    { label: "Notes", href: "/notes" },
    { label: "About", href: "/#about" },
  ];

  const isActive = (href: string) => {
    if (href.startsWith("/#") || href.startsWith("#")) return false;
    return pathname.startsWith(href);
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand-wordmark">
          Kiplimo Labs
        </Link>

        <nav className="desktop-nav" aria-label="Primary">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`nav-link ${isActive(link.href) ? "active" : ""}`}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/#contact" className="nav-cta">
            Start a project
          </Link>
        </nav>

        <button
          type="button"
          className="mobile-toggle"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? "Close" : "Menu"}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="mobile-menu">
          <div className="container mobile-menu-links">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`mobile-menu-link ${isActive(link.href) ? "active" : ""}`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mobile-menu-link"
              style={{ color: "var(--text)", fontWeight: 600 }}
            >
              Start a project
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
