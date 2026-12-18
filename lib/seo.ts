import type { Metadata } from "next";
import { content, type Lang } from "./content";
import { SITE_URL } from "./site";

const path: Record<Lang, string> = { en: "/", es: "/es" };
const ogLocale: Record<Lang, string> = { en: "en_US", es: "es_LA" };

export function buildMetadata(lang: Lang): Metadata {
  const { title, description } = content[lang].meta;
  const other: Lang = lang === "en" ? "es" : "en";
  const name = content[lang].profile.name;
  const image = `/og-${lang}.png`;

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    authors: [{ name, url: SITE_URL }],
    alternates: {
      canonical: path[lang],
      languages: { en: path.en, es: path.es, "x-default": path.en },
    },
    openGraph: {
      type: "website",
      url: path[lang],
      siteName: name,
      title,
      description,
      locale: ogLocale[lang],
      alternateLocale: [ogLocale[other]],
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    robots: { index: true, follow: true },
  };
}
