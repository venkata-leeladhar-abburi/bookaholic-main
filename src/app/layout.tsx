import type { Metadata } from "next";
import { Instrument_Serif, DM_Sans, Playfair_Display, DM_Mono } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const dmMono = DM_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Bookaholic — India's Finest E-book Collection",
  description: "From mindset to money, habits to happiness — handpicked e-books that speak to your journey. Read. Reflect. Grow.",
  keywords: ["e-books India", "curated booklists", "productivity e-books", "psychology of money", "reading habits", "bookaholic"],
  authors: [{ name: "Bookaholic Team" }],
  openGraph: {
    title: "Bookaholic — India's Finest E-book Collection",
    description: "Handpicked e-books for your personal and professional growth journey.",
    url: "https://bookaholic.in",
    siteName: "Bookaholic",
    images: [
      {
        url: "/favicon.png",
        width: 800,
        height: 600,
        alt: "Bookaholic Branding",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bookaholic — India's Finest E-book Collection",
    description: "Read. Reflect. Grow. The finest curated e-books.",
    images: ["/favicon.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png" },
    ],
    apple: [
      { url: "/favicon.png" },
    ],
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
      className={`${instrumentSerif.variable} ${playfairDisplay.variable} ${dmSans.variable} ${dmMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>{children}</body>
    </html>
  );
}
