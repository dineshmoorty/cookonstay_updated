import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CookOnStay | Homemade South Indian Food · Periyar, Madurai",
  description:
    "Serving fresh homemade South Indian tiffin, rice meals, stone-ground idly-dosai batter, and spice mixes in Periyar, Madurai since 2022. Open Mon–Sat, 7:30 PM – 10:30 PM.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FCF9F2",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
