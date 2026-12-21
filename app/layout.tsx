import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Background from "@/components/Background";
import SmoothScroll from "@/components/SmoothScroll";
import MotionProvider from "@/components/MotionProvider";
import WhatsAppFab from "@/components/WhatsAppFab";

// used by the hero and navbar only (var --font-inter)
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const SITE_URL = "https://portfolio-fc84f.web.app";
const TITLE = "Umar Sadiq | Flutter and Mobile App Developer in Islamabad";

const SHARE_IMAGE = `${SITE_URL}/og-image.jpg`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Umar Sadiq",
  jobTitle: "Flutter and Mobile App Developer",
  url: SITE_URL,
  image: SHARE_IMAGE,
  sameAs: [
    "https://www.linkedin.com/in/umar-sadiq-flutter-developer",
    "https://github.com/Umarsadiq112233",
  ],
  address: { "@type": "PostalAddress", addressLocality: "Islamabad", addressCountry: "Pakistan" },
  knowsAbout: ["Flutter", "Dart", "Firebase", "Supabase", "Node.js", "Next.js"],
};

const description =
  "Umar Sadiq is a Flutter and Mobile App Developer building Android and iOS apps from Islamabad, Pakistan. Published app: Bull Fitness on the App Store.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: {
    icon: { url: "/favicon.png", type: "image/png" },
    apple: "/apple-touch-icon.png",
  },
  title: TITLE,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  verification: { google: "kAozVmptbaHC0YYhAdxXRS3LLP-iWX2rJlicsIYpR6w" },
  description,
  keywords: ["Umar Sadiq Flutter Developer", "Umar Sadiq Mobile App Developer Islamabad", "Flutter Developer Pakistan", "Umar Sadiq", "Flutter developer", "Mobile app developer", "Android", "iOS", "Islamabad", "Bull Fitness"],
  authors: [{ name: "Umar Sadiq" }],
  openGraph: {
    title: TITLE,
    description,
    url: "/",
    type: "website",
    siteName: "Umar Sadiq Portfolio",
    images: [{ url: SHARE_IMAGE, width: 1200, height: 630, alt: TITLE }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description, images: [SHARE_IMAGE] },
};

export const viewport: Viewport = { themeColor: "#e8ebef", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }} />
        <Background />
        <SmoothScroll />
        <MotionProvider>{children}</MotionProvider>
        <WhatsAppFab />
      </body>
    </html>
  );
}
