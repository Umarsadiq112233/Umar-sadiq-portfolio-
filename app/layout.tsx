import type { Metadata, Viewport } from "next";
import "./globals.css";
import Background from "@/components/Background";
import SmoothScroll from "@/components/SmoothScroll";
import MotionProvider from "@/components/MotionProvider";
import WhatsAppFab from "@/components/WhatsAppFab";

const SITE_URL = "https://portfolio-fc84f.web.app";
const TITLE = "Umar Sadiq | Flutter and Mobile App Developer in Islamabad";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Umar Sadiq",
  jobTitle: "Flutter and Mobile App Developer",
  url: SITE_URL,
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
  },
  twitter: { card: "summary_large_image", title: TITLE, description },
};

export const viewport: Viewport = { themeColor: "#e8ebef", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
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
