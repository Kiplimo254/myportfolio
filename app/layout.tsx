import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://kiplimolabs.com"),
  title: {
    default: "Kiplimo Labs — Software Studio in Kenya",
    template: "%s — Kiplimo Labs",
  },
  description:
    "Software studio in Kenya building web apps, payment integrations and health-tech systems.",
  alternates: {
    canonical: "https://kiplimolabs.com",
    types: {
      "application/rss+xml": "https://kiplimolabs.com/rss.xml",
    },
  },
  openGraph: {
    title: "Kiplimo Labs — Software Studio in Kenya",
    description:
      "Software studio in Kenya building web apps, payment integrations and health-tech systems.",
    url: "https://kiplimolabs.com",
    siteName: "Kiplimo Labs",
    locale: "en_KE",
    type: "website",
    images: [
      {
        url: "/assets/brand/brandlogo.jpeg",
        width: 1200,
        height: 630,
        alt: "Kiplimo Labs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kiplimo Labs — Software Studio in Kenya",
    description:
      "Software studio in Kenya building web apps, payment integrations and health-tech systems.",
    creator: "@kiplimolabs",
    images: ["/assets/brand/brandlogo.jpeg"],
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Kiplimo Labs",
  url: "https://kiplimolabs.com",
  logo: "https://kiplimolabs.com/assets/brand/brandlogo.jpeg",
  description:
    "Software studio in Kenya building web apps, payment integrations and health-tech systems.",
  sameAs: [
    "https://github.com/kiplimolabs",
    "https://github.com/Kiplimo254",
    "https://x.com/kiplimolabs",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </body>
    </html>
  );
}
