
import type { MetadataRoute } from "next";

const siteUrl = "https://brooklynbusiness.club";

const pages = [
  { path: "", priority: 1, frequency: "monthly" as const },
  { path: "about", priority: 0.8, frequency: "monthly" as const },
  { path: "join", priority: 0.8, frequency: "monthly" as const },
  { path: "contact", priority: 0.7, frequency: "monthly" as const },
  { path: "privacy-policy", priority: 0.4, frequency: "yearly" as const },
  { path: "terms-and-conditions", priority: 0.4, frequency: "yearly" as const },
  { path: "cookie-policy", priority: 0.4, frequency: "yearly" as const },
  { path: "community-guidelines", priority: 0.4, frequency: "yearly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap(({ path, priority, frequency }) => {
    const enUrl = path
      ? `${siteUrl}/${path}`
      : siteUrl;

    const ruUrl = path
      ? `${siteUrl}/ru/${path}`
      : `${siteUrl}/ru`;

    const languages = {
      en: enUrl,
      ru: ruUrl,
    };

    return [
      {
        url: enUrl,
        changeFrequency: frequency,
        priority,
        alternates: { languages },
      },
      {
        url: ruUrl,
        changeFrequency: frequency,
        priority: Number(Math.max(priority - 0.1, 0.3).toFixed(1)),
        alternates: { languages },
      },
    ];
  });
}
