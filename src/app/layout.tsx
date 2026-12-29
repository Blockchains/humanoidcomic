import type { Metadata } from "next";
import { Bangers, Patrick_Hand, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const bangers = Bangers({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bangers",
  display: "swap",
});

const patrickHand = Patrick_Hand({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-patrick-hand",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://humanoidcomic.com"),
  title: {
    default: "HUMANOID COMIC — Build the future. Panel by panel.",
    template: "%s | HUMANOID COMIC",
  },
  description:
    "The world's first comic made for the people who design and build humanoid robots. Read Issue #1: First Steps free with interactive Dev Mode engineering notes.",
  alternates: {
    canonical: "https://humanoidcomic.com/",
    types: {
      "application/rss+xml": "https://humanoidcomic.com/feed.xml",
    },
  },
  openGraph: {
    type: "website",
    url: "https://humanoidcomic.com/",
    siteName: "HUMANOID COMIC",
    title: "HUMANOID COMIC — Build the future. Panel by panel.",
    description:
      "The world's first comic for the people who build humanoids. Read Issue #1: First Steps free with Dev Mode engineering annotations.",
    images: [
      {
        url: "https://humanoidcomic.com/og-cover.jpg",
        width: 1200,
        height: 630,
        alt: "HUMANOID COMIC Issue #1 Cover: six-person robotics engineering team around humanoid prototype ORI on a gantry.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HUMANOID COMIC — Build the future. Panel by panel.",
    description:
      "Torque, tears, and tolerances. Read Issue #1: First Steps free with interactive Dev Mode engineering notes.",
    images: ["https://humanoidcomic.com/og-cover.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/manifest.webmanifest",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://humanoidcomic.com/#organization",
      name: "HUMANOID COMIC",
      url: "https://humanoidcomic.com/",
      logo: "https://humanoidcomic.com/icon-512.png",
      slogan: "Build the future. Panel by panel.",
    },
    {
      "@type": "WebSite",
      "@id": "https://humanoidcomic.com/#website",
      url: "https://humanoidcomic.com/",
      name: "HUMANOID COMIC",
      publisher: { "@id": "https://humanoidcomic.com/#organization" },
    },
    {
      "@type": "ComicSeries",
      "@id": "https://humanoidcomic.com/#series",
      name: "HUMANOID COMIC",
      url: "https://humanoidcomic.com/",
      description:
        "Serialized graphic novel for humanoid roboticists, mechatronics engineers, controls & RL researchers, and industrial designers.",
      image: "https://humanoidcomic.com/og-cover.jpg",
      publisher: { "@id": "https://humanoidcomic.com/#organization" },
      hasPart: [
        {
          "@type": "ComicIssue",
          issueNumber: "1",
          name: "First Steps",
          url: "https://humanoidcomic.com/#reader",
          datePublished: "2026-12-29",
          image: "https://humanoidcomic.com/art/p01-cover-issue1.jpg",
        },
        {
          "@type": "ComicIssue",
          issueNumber: "2",
          name: "Hands Down",
          url: "https://humanoidcomic.com/issue-2/",
          datePublished: "2026-12-29",
          image: "https://humanoidcomic.com/art/i2-panel-12-egg-lifted.jpg",
        },
        {
          "@type": "ComicIssue",
          issueNumber: "3",
          name: "Two Speeds",
          url: "https://humanoidcomic.com/issue-3/",
          datePublished: "2026-12-29",
          image: "https://humanoidcomic.com/art/i3-panel-12-bowl-delivered.jpg",
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${bangers.variable} ${patrickHand.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
