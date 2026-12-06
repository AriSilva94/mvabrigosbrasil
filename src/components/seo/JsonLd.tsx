import type { JSX } from "react";

type JsonLdProps = {
  data: Record<string, unknown>;
};

export default function JsonLd({ data }: JsonLdProps): JSX.Element {
  return <script type="application/ld+json">{JSON.stringify(data)}</script>;
}
