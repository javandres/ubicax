import type { Metadata } from "next";

export function siteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
}

export function buildPageMetadata(input: {
  title: string;
  description: string;
  path?: string;
}): Metadata {
  const url = input.path ? `${siteUrl()}${input.path}` : siteUrl();
  return {
    title: input.title,
    description: input.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: input.title,
      description: input.description,
      siteName: "UBICA",
    },
    twitter: {
      card: "summary",
      title: input.title,
      description: input.description,
    },
  };
}

export const viewportTheme = {
  themeColor: "#f5f5f7",
  colorScheme: "light" as const,
};
