import type { Metadata } from "next";
import "./globals.css";
import { siteUrl } from "./site";

export const metadata: Metadata = {
  title: "Dieora | Colecciona, haz match y compra",
  description:
    "Landing oficial de Dieora para coleccionistas de Hot Wheels.",
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: "Dieora | Colecciona, haz match y compra",
    description:
      "Gestiona tu colección, activa tu wishlist y encuentra oportunidades reales para comprar o intercambiar.",
    url: siteUrl,
    siteName: "Dieora",
    locale: "es_ES",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1024,
        height: 1024,
        alt: "Símbolo de Dieora"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Dieora | Colecciona, haz match y compra",
    description:
      "Gestiona tu colección, activa tu wishlist y encuentra oportunidades reales para comprar o intercambiar.",
    images: ["/og-image.png"]
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png"
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
