import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://ti-renovations.vercel.app/",
      priority: 1,
      changeFrequency: "yearly",
    },
  ];
}
