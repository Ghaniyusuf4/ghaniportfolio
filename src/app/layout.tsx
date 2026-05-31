import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Canonical base for absolute OG/Twitter image URLs.
// Uses the always-live stable alias so social previews work today; once the
// custom domain (connectghanivercel.app) resolves, set NEXT_PUBLIC_SITE_URL to
// it (or swap the default below) to make the custom domain canonical.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://portfolio-ghani-1386s-projects.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Ghani Yusuf — AI Solutions Architect",
  description:
    "Manager Solutions Architect at Singular. Built 5 enterprise AI tools in 4 weeks. GTM Hackathon winner. 10+ years driving SE impact with data, AI, and automation.",
  openGraph: {
    title: "Ghani Yusuf — AI Solutions Architect & Builder",
    description:
      "Most people in AI advise. I build. 5 production AI systems shipped in ~4 weeks — Cortex, now used daily across Support, Sales, Marketing & Product at Singular.",
    type: "website",
    siteName: "Ghani Yusuf",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ghani Yusuf — AI Solutions Architect & Builder",
    description: "Most people in AI advise. I build. 5 production AI systems in ~4 weeks.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
