import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const baseUrl = new URL("https://decideme.app");

export const metadata: Metadata = {
  metadataBase: baseUrl,
  title: {
    default: "Decide por mí",
    template: "%s · DecideMe",
  },
  description:
    "Una ruleta minimalista y premium para decidir rápido, offline y sin fricción.",
  applicationName: "Decide por mí",
  keywords: [
    "decidir",
    "ruleta",
    "random picker",
    "decisiones",
    "pwa",
    "offline",
    "productividad",
  ],
  alternates: {
    canonical: "/",
  },
  manifest: "/manifest.json",
  icons: {
    icon: "/icons/icon-192.png",
    apple: "/icons/icon-192.png",
  },
  openGraph: {
    type: "website",
    url: "/",
    title: "Decide por mí",
    description:
      "Una ruleta minimalista y premium para decidir rápido, offline y sin fricción.",
    siteName: "Decide por mí",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Decide por mí",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Decide por mí",
    description:
      "Una ruleta minimalista y premium para decidir rápido, offline y sin fricción.",
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Decide por mí",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b0f14",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full">
      <body className="min-h-full antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
