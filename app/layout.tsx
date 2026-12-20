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
  },
  twitter: {
    card: "summary_large_image",
    title: "OneShift Agency — Find the problem. Build the solution.",
    description: defaultDescription,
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
    icon: "/favicon.svg",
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
