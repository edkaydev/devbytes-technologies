import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://devbytes.technologies"),
  title: "DevBytes Technologies — Digital solutions for ambitious businesses",
  description:
    "DevBytes Technologies builds websites, business management systems, automation and data solutions that help businesses save time, simplify operations and work more efficiently.",
  openGraph: {
    title: "DevBytes Technologies — Your business deserves more time",
    description:
      "We build digital solutions that take unnecessary work off your hands, simplify everyday operations and help your business move forward.",
    type: "website",
    siteName: "DevBytes Technologies",
  },
  twitter: {
    card: "summary_large_image",
    title: "DevBytes Technologies — Your business deserves more time",
    description:
      "Digital solutions that simplify operations and help your business move forward.",
  },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}