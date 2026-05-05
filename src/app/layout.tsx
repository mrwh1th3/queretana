import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { SiteFooter } from "@/components/site/footer";
import { BottomNav } from "@/components/site/bottom-nav";
import { PageTransition } from "@/components/site/page-transition";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Parque La Queretana — pulmón verde de Querétaro",
    template: "%s · Parque La Queretana",
  },
  description:
    "Sitio informativo del Parque La Queretana. Senderos, ciclovía, lagos, juegos, picnic y mucho más. Entrada libre, abierto todos los días.",
  openGraph: {
    title: "Parque La Queretana",
    description:
      "Un pulmón verde de 95.5 hectáreas en Querétaro, abierto y gratuito.",
    locale: "es_MX",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-MX" className={`${inter.variable} h-full`}>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <main className="flex-1 pb-32 md:pb-12">{children}</main>
        <SiteFooter />
        <BottomNav />
        <PageTransition />
      </body>
    </html>
  );
}
