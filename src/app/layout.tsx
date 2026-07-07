import type { Metadata } from "next";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Parque La Queretana — El pulmón verde de Querétaro",
  description:
    "95 hectáreas de lagos, senderos y deporte en Jurica Poniente. Entrada libre, todos los días de 7:00 a 20:00 h.",
  openGraph: {
    title: "Parque La Queretana",
    description:
      "95 hectáreas de lagos, senderos y deporte en Jurica Poniente. Entrada libre, todos los días.",
    locale: "es_MX",
    type: "website",
    images: [{ url: "/assets/aerea.jpg", width: 1400, height: 1071 }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-MX">
      <body>{children}</body>
    </html>
  );
}
