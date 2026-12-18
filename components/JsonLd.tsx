import { content, type Lang } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

// Datos estructurados (schema.org Person) para buscadores.
export default function JsonLd({ lang }: { lang: Lang }) {
  const { profile } = content[lang];
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.title,
    url: lang === "en" ? SITE_URL : `${SITE_URL}/es`,
    address: { "@type": "PostalAddress", addressCountry: "HN" },
    sameAs: [profile.linkedin, profile.github],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
