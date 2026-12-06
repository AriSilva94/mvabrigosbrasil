import { connection } from "next/server";
import type { JSX } from "react";

import DatabaseDashboard from "@/components/data/database/DatabaseDashboard";
import PageHeader from "@/components/layout/PageHeader";
import JsonLd from "@/components/seo/JsonLd";
import { toDashboardDataset } from "@/lib/database/aggregations";
import { getSiteUrl } from "@/lib/site-url";
import { loadPublicDatabaseDataset } from "@/modules/public-data/publicDataServer";
import { buildMetadata, organizationRef } from "@/lib/seo";

const description =
  "Dados nacionais de abrigos de cães e gatos: entradas, saídas, adoções e tipos de abrigo, com filtros por ano e estado e gráficos interativos.";

export const metadata = buildMetadata({
  title: "Banco de Dados de Abrigos",
  description,
  canonical: "/banco-de-dados",
});

export default async function Page(): Promise<JSX.Element> {
  await connection();
  const dataset = toDashboardDataset(await loadPublicDatabaseDataset());
  const firstYear = Math.min(...dataset.years);
  const lastYear = Math.max(...dataset.years);

  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Dataset",
          name: "Banco de Dados Nacional de Abrigos de Animais",
          description,
          url: `${getSiteUrl()}/banco-de-dados`,
          creator: organizationRef,
          spatialCoverage: "Brasil",
          inLanguage: "pt-BR",
          isAccessibleForFree: true,
          ...(dataset.years.length > 0 && {
            temporalCoverage: `${firstYear}/${lastYear}`,
          }),
        }}
      />
      <PageHeader
        title="Banco de Dados de Abrigos de Animais no Brasil"
        breadcrumbs={[
          { label: "Inicial", href: "/" },
          { label: "Banco de Dados" },
        ]}
      />
      <DatabaseDashboard dataset={dataset} />
    </main>
  );
}
