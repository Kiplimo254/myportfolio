"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AVAILABLE } from "@/lib/content";

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Work", href: "/work" },
    { label: "Notes", href: "/notes" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="header-container border-hairline-b">
      <div className="container-custom header-content">
        <div className="header-logo">
          <Link href="/" className="font-display logo-text">
            Victor.
          </Link>
        </div>

        {/* Desktop Nav */}
        <nav className="desktop-nav">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`nav-link font-mono ${isActive(link.href) ? "active" : ""}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Availability Indicator */}
        <div className="header-availability font-mono">
          {AVAILABLE && (
            <span className="availability-item">
              <span className="availability-dot">●</span> Available for work
            </span>
          )}
        </div>

        {/* Mobile menu toggle button */}
        <button
          className="mobile-menu-toggle font-mono"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? "[ Close ]" : "[ Menu ]"}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      {mobileMenuOpen && (
        <div className="mobile-nav border-hairline-b">
          <div className="container-custom mobile-nav-content">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`mobile-nav-link font-mono ${isActive(link.href) ? "active" : ""}`}
              >
                {link.label}
              </Link>
            ))}
            {AVAILABLE && (
              <div className="mobile-availability font-mono">
                <span className="availability-dot">●</span> Available for work
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
