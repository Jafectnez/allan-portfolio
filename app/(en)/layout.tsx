import type { Metadata } from "next";
import Script from "next/script";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/inter";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "../globals.css";
import { buildMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = buildMetadata("en");

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <JsonLd lang="en" />
        {children}
        <Script
          defer
          src="https://cloud.umami.is/script.js"
          data-website-id="337e4200-aa35-430e-bc76-e50981b41494"
          data-domains="myportfolio.jafectnez.dev"
        />
      </body>
    </html>
  );
}
