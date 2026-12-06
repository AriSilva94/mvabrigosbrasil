import type { JSX } from "react";

import PageHeader from "@/components/layout/PageHeader";
import { TeamMembersSection } from "@/components/institutional/team";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Equipe de veterinários",
  description:
    "Conheça a equipe da Medicina de Abrigos Brasil: médicos veterinários, pesquisadores e profissionais de dados e tecnologia que apoiam abrigos de animais.",
  canonical: "/equipe-mv",
});

export default function Page(): JSX.Element {
  return (
    <main>
      <PageHeader
        title="Equipe Medicina de Abrigos Brasil"
        breadcrumbs={[{ label: "Inicial", href: "/" }, { label: "Equipe" }]}
      />
      <TeamMembersSection />
    </main>
  );
}
