import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/projects", "/lab", "/shop", "/about", "/contact", "/blog"];
  return routes.map((route) => ({ url: `https://kundu.tech${route}`, lastModified: new Date(), changeFrequency: route === "" ? "weekly" : "monthly", priority: route === "" ? 1 : 0.7 }));
}
