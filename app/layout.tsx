import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "WindCycle Logistics | Wind Turbine Blade Recycling Coordination",
    template: "%s | WindCycle Logistics"
  },
  description: site.description,
  applicationName: site.name,
  keywords: site.keywords,
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  alternates: {
    canonical: "/"
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: site.name,
    title: "WindCycle Logistics",
    description: site.description,
    images: [
      {
        url: "/images/windcycle-hero.png",
        width: 1672,
        height: 941,
        alt: "Wind turbine blade sections staged near a wind farm for recycling coordination"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "WindCycle Logistics",
    description: site.description,
    images: ["/images/windcycle-hero.png"]
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/windcycle-mark.png"
  },
  manifest: "/site.webmanifest"
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    url: site.url,
    email: site.email,
    telephone: site.phone,
    description: site.description,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Camas",
      addressRegion: "WA",
      addressCountry: "US"
    },
    areaServed: [
      {
        "@type": "State",
        name: "Wyoming"
      },
      {
        "@type": "Place",
        name: "Western United States"
      }
    ],
    founder: site.founders.map((founder) => ({
      "@type": "Person",
      name: founder
    })),
    knowsAbout: site.keywords
  };

  return (
    <html lang="en">
      <body>
        <script
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
          type="application/ld+json"
        />
        <a className="skip-link focus-ring" href="#main-content">
          Skip to content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
