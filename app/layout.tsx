import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site, siteUrl } from "@/lib/site";

const defaultTitle = "OneShift Agency — Business Solutions Agency in Uganda";
const defaultDescription =
  "OneShift Agency helps businesses in Uganda identify challenges, improve operations and unlock growth through practical growth, systems and AI automation.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: `%s | ${site.name}`,
  },
  description: defaultDescription,
  applicationName: site.name,
  category: "Business",
  keywords: [
    "OneShift Agency",
    "business solutions agency Uganda",
    "business systems Uganda",
    "custom business software",
    "CRM implementation",
    "business automation",
    "WhatsApp automation",
    "AI customer support",
    "digital growth Kampala",
    "website design and development",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  formatDetection: { telephone: false },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_UG",
    url: "/",
    siteName: site.name,
    title: "OneShift Agency — Find the problem. Build the solution.",
    description: defaultDescription,
    images: [
      {
        url: "/brand/social/oneshift-agency-og-image-1200x630.png",
        width: 1200,
        height: 630,
        alt: "OneShift Agency — Find the problem. Build the solution.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "OneShift Agency — Find the problem. Build the solution.",
    description: defaultDescription,
    images: [
      {
        url: "/brand/social/oneshift-agency-twitter-image-1200x630.png",
        width: 1200,
        height: 630,
        alt: "OneShift Agency — Find the problem. Build the solution.",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#09090B",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
