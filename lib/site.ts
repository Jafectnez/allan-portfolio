// Dominio público del sitio. Cámbialo con NEXT_PUBLIC_SITE_URL si usas otro (por ejemplo el apex).
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://myportfolio.jafectnez.dev"
).replace(/\/$/, "");
