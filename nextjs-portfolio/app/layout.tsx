import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: "Divyanshi Mangal | Personal Portfolio",

  description:
    "The personal portfolio of Divyanshi Mangal — business administration, client engagement, professional experience and creative work.",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Divyanshi Mangal | Personal Portfolio",
    description:
      "Thoughtful things, made by hand.",
    url: "/",
    siteName: "Divyanshi Mangal | Personal Portfolio",
    type: "website",
    images: [
      {
        url: "/images/blue-pipe-cleaner-bouquet.webp",
        alt: "Handmade blue pipe-cleaner flower bouquet",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Divyanshi Mangal | Personal Portfolio",
    description: "Thoughtful things, made by hand.",
    images: ["/images/blue-pipe-cleaner-bouquet.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
