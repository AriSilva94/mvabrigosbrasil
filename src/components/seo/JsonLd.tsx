import type { JSX } from "react";

type JsonLdProps = {
  data: Record<string, unknown>;
};

// O React 19 escapa "</script" no texto filho, então o JSON não consegue fechar a tag.
export default function JsonLd({ data }: JsonLdProps): JSX.Element {
  return <script type="application/ld+json">{JSON.stringify(data)}</script>;
}
