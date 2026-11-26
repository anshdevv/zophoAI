import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/config";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#FFFFFF",
};

const title = `${siteConfig.name} — ${siteConfig.tagline}`;
const description =
  "AI and software studio for growing companies in the UAE, UK and beyond. Website revamps, apps, AI agents for WhatsApp, automation and AI product photoshoots. Start with a free website audit.";

const sameAs = Object.values(siteConfig.socials).filter(Boolean);

export const metadata: Metadata = {
  title: {
    default: title,
    template: `%s — ${siteConfig.name}`,
  },
  description,
  keywords: [
    "ZophoAI",
    "Zopho AI",
    "AI agency UAE",
    "AI agency UK",
    "website revamp",
    "WhatsApp AI agent",
    "AI chatbot Arabic",
    "business automation",
    "AI product photography",
    "web and mobile app development",
    "free website audit",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: siteConfig.url,
    title,
    description,
    siteName: siteConfig.name,
    images: [{ url: siteConfig.logoUrl || "/logo.png", width: 512, height: 512, alt: siteConfig.name }],
  },
  twitter: {
    card: "summary",
    title,
    description,
    images: [siteConfig.logoUrl || "/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  metadataBase: new URL(siteConfig.url),
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      url: siteConfig.url,
      logo: `${siteConfig.url}${siteConfig.logoUrl || "/logo.png"}`,
      description,
      email: siteConfig.contactEmail,
      ...(siteConfig.whatsappDisplay ? { telephone: siteConfig.whatsappDisplay } : {}),
      founder: { "@type": "Person", name: siteConfig.founderName },
      areaServed: ["United Arab Emirates", "United Kingdom"],
      ...(sameAs.length ? { sameAs } : {}),
      knowsAbout: [
        "Website development",
        "Mobile app development",
        "AI agents",
        "Business process automation",
        "Data dashboards",
        "AI product photography",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      url: siteConfig.url,
      name: siteConfig.name,
      publisher: { "@id": `${siteConfig.url}/#organization` },
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={jakarta.variable}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="bg-white text-ink antialiased">{children}</body>
    </html>
  );
}
