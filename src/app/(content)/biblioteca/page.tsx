import type { JSX } from "react";
import { Suspense } from "react";

import PageHeader from "@/components/layout/PageHeader";
import LibraryBrowser from "@/components/content/LibraryBrowser";
import LibraryItemCard from "@/components/content/LibraryItemCard";
import { libraryItems } from "@/data/libraryItems";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Biblioteca de Medicina de Abrigos",
  description:
    "Guias, manuais, artigos científicos e informativos técnicos sobre medicina de abrigos e bem-estar de cães e gatos, com acesso gratuito.",
  canonical: "/biblioteca",
});

function LibraryGrid(): JSX.Element {
  return (
    <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {libraryItems.map((item) => (
        <LibraryItemCard
          key={item.slug}
          {...item}
          href={`/biblioteca/${item.slug}`}
        />
      ))}
    </div>
  );
}

export default function Page(): JSX.Element {
  return (
    <main>
      <PageHeader
        title="Biblioteca"
        breadcrumbs={[{ label: "Inicial", href: "/" }, { label: "Biblioteca" }]}
      />

      <section className="bg-white py-12">
        <div className="container px-6">
          <p className="max-w-4xl text-lg text-color-secondary">
            Nesse local você encontra diversos materiais relacionados à Medicina
            de Abrigos. Entendemos a importância de termos informativos técnicos
            para melhorarmos os trabalhos e práticas com o intuito de promover a
            melhor qualidade e impacto de todos os envolvidos no ambiente de
            abrigos.
          </p>

          <Suspense fallback={<LibraryGrid />}>
            <LibraryBrowser />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
