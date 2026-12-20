import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.cookonstay.com"),
  title: {
    default: "CookOnStay | Homemade South Indian Takeaway in Madurai",
    template: "%s | CookOnStay",
  },
  description:
    "Order fresh homemade South Indian food, idly-dosai batter, and spice mixes for takeaway in Madurai. Pay Online or Cash on Takeaway (COT).",
  keywords: [
    "CookOnStay",
    "South Indian takeaway Madurai",
    "homemade food Madurai",
    "idly batter Madurai",
    "dosai batter Madurai",
    "takeaway Madurai",
    "homemade rice meals Madurai",
  ],
  authors: [{ name: "CookOnStay" }],
  creator: "CookOnStay",
  publisher: "CookOnStay",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.cookonstay.com",
    siteName: "CookOnStay",
    title: "CookOnStay | Homemade South Indian Takeaway in Madurai",
    description:
      "Fresh homemade South Indian meals, batter and pantry mixes for takeaway in Periyar, Madurai.",
    images: [
      {
        url: "/images/madurai-kitchen-banner.webp",
        width: 1200,
        height: 630,
        alt: "CookOnStay homemade South Indian kitchen in Madurai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CookOnStay | Homemade South Indian Takeaway in Madurai",
    description:
      "Fresh homemade South Indian takeaway in Madurai. Online Pay or Cash on Takeaway.",
    images: ["/images/madurai-kitchen-banner.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/images/cookonstay-logo.webp",
    apple: "/images/cookonstay-logo.webp",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FCF9F2",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FoodEstablishment",
    "@id": "https://www.cookonstay.com/#restaurant",
    name: "CookOnStay",
    url: "https://www.cookonstay.com",
    logo: "https://www.cookonstay.com/images/cookonstay-logo.webp",
    image: "https://www.cookonstay.com/images/madurai-kitchen-banner.webp",
    description:
      "Homemade South Indian takeaway kitchen serving fresh meals, idly-dosai batter and spice mixes in Madurai.",
    telephone: "+91-9488270932",
    email: "support@cookonstay.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Periyar",
      addressLocality: "Madurai",
      addressRegion: "Tamil Nadu",
      postalCode: "625001",
      addressCountry: "IN",
    },
    areaServed: {
      "@type": "City",
      name: "Madurai",
    },
    servesCuisine: ["South Indian", "Tamil", "Vegetarian"],
    priceRange: "₹",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "19:30",
        closes: "22:30",
      },
    ],
  };

  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
