import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://ti-renovations.ch/",
      priority: 1,
      changeFrequency: "yearly",
    },
  ];
}
