import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Parisara Associates - Expert Sourcing Consultancy",
    template: "%s | Parisara Associates"
  },
  description: "Parisara Associates specializes in sourcing consultancy for iron and steel, copper, ceramics, and silicone-based equipment serving rail, construction, and energy sectors.",
  keywords: [
    "sourcing consultancy",
    "iron and steel equipment",
    "copper sourcing",
    "ceramics equipment",
    "silicone-based equipment",
    "rail industry",
    "construction industry", 
    "energy sector",
    "manufacturing",
    "Bengaluru",
    "Karnataka"
  ],
  authors: [{ name: "Parisara Associates" }],
  creator: "Parisara Associates",
  publisher: "Parisara Associates",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://parisara.in'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "Parisara Associates - Expert Sourcing Consultancy",
    description: "Bridging manufacturers and markets with specialized expertise in iron and steel, copper, ceramics, and silicone-based equipment.",
    url: 'https://parisara.in',
    siteName: 'Parisara Associates',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: 'https://parisara.in/logo.png',
        alt: 'Parisara Associates Logo',
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
      card: 'summary',
      title: "Parisara Associates - Expert Sourcing Consultancy",
      description: "Bridging manufacturers and markets with specialized expertise in iron and steel, copper, ceramics, and silicone-based equipment.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
