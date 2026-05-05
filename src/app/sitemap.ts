import type { MetadataRoute } from "next";

const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

const routes = [
  { path: "/", priority: 1 },
  { path: "/atracciones", priority: 0.9 },
  { path: "/como-llegar", priority: 0.9 },
  { path: "/actividades", priority: 0.8 },
  { path: "/reportar", priority: 0.6 },
  { path: "/galeria", priority: 0.4 },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return routes.map(({ path, priority }) => ({
    url: `${baseUrl}${path}`,
    lastModified,
    changeFrequency: "weekly",
    priority,
  }));
}
