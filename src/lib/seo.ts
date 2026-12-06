import type { Metadata } from "next";

import { getSiteUrl } from "@/lib/site-url";

const siteName = "Medicina de Abrigos Brasil";
const defaultDescription =
  "Plataforma nacional de mapeamento de abrigos de animais, transparência de dados e conteúdos técnicos.";
const defaultOgImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: siteName,
};
const defaultTwitterImage = "/twitter-image";

export const siteDisplayName = siteName;
export const organizationRef = { "@id": `${getSiteUrl()}/#organization` };
export const defaultSiteDescription = defaultDescription;

type BuildMetadataParams = {
  title: string;
  description?: string;
  canonical?: string;
  image?:
    | string
    | {
        url: string;
        alt?: string;
        width?: number;
        height?: number;
      };
};

const MAX_TITLE_LENGTH = 60;
const MAX_DESCRIPTION_LENGTH = 155;

export function truncateDescription(text: string): string {
  const normalized = text.replace(/\s+/g, " ").trim();
  if (normalized.length <= MAX_DESCRIPTION_LENGTH) {
    return normalized;
  }
  const cut = normalized.slice(0, MAX_DESCRIPTION_LENGTH - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 0 ? cut.slice(0, lastSpace) : cut).replace(/[\s,;:.–-]+$/, "")}…`;
}

export function buildMetadata({
  title,
  description: rawDescription = defaultDescription,
  canonical = "/",
  image,
}: BuildMetadataParams): Metadata {
  const description = truncateDescription(rawDescription);
  const suffixedTitle = `${title} | ${siteName}`;
  const fitsSuffix =
    title !== siteName && suffixedTitle.length <= MAX_TITLE_LENGTH;
  const fullTitle = fitsSuffix ? suffixedTitle : title;
  const ogImage =
    typeof image === "string"
      ? { ...defaultOgImage, url: image }
      : image
        ? { ...defaultOgImage, ...image }
        : defaultOgImage;
  const twitterImage = ogImage?.url ?? defaultTwitterImage;

  return {
    title: fitsSuffix ? title : { absolute: title },
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonical,
      type: "website",
      siteName,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [twitterImage],
    },
  };
}
