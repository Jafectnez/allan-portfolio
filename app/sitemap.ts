import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const languages = { en: `${SITE_URL}/`, es: `${SITE_URL}/es` };

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, alternates: { languages } },
    { url: `${SITE_URL}/es`, alternates: { languages } },
  ];
}
