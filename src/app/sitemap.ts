import type { MetadataRoute } from "next";
import { LABS } from "@/data/labs";

import { WRITEUPS } from "@/data/writeups";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://andrewvirya.me";

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${baseUrl}/who-am-i`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/password-tools`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/social-cards`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/writeups`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/labs`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...WRITEUPS.map(({ slug }) => ({
      url: `${baseUrl}/writeups/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...LABS.map((lab) => ({
      url: `${baseUrl}/labs/${lab.vulnSlug}/${lab.labSlug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
