import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Divyanshi Mangal | Personal Portfolio",
  description:
    "The personal portfolio of Divyanshi Mangal — business administration, client engagement, professional experience and creative work.",
  openGraph: {
    title: "Divyanshi Mangal | Personal Portfolio",
    description: "Thoughtful things, made by hand.",
    type: "website",
    images: ["/images/blue-pipe-cleaner-bouquet.webp"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
