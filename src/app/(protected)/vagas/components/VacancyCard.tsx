"use client";

import type { JSX } from "react";
import Link from "next/link";
import { MessageCircle } from "lucide-react";

import { Heading } from "@/components/ui/typography";
import type { VacancyCard as VacancyCardType } from "@/types/vacancy.types";
import { normalizeWorkload } from "@/app/(protected)/minhas-vagas/constants";
import { openChatWidget } from "@/components/chat-widget";

type VacancyCardProps = {
  vacancy: VacancyCardType;
  from?: string;
  threadId?: string;
};

export default function VacancyCard({
  vacancy,
  from,
  threadId,
}: VacancyCardProps): JSX.Element {
  return (
    <article className="relative rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-sm transition hover:-translate-y-px hover:shadow-[0_12px_30px_rgba(16,130,89,0.08)]">
      <div className="flex items-start justify-between gap-2">
        <Heading as="h3" className="text-[18px] font-semibold text-brand-primary">
          {vacancy.title}
        </Heading>
        {threadId && (
          <button
            type="button"
            onClick={() => openChatWidget({ threadId })}
            title="Abrir conversa"
            aria-label="Abrir conversa"
            className="relative z-10 shrink-0 cursor-pointer rounded-full p-1.5 text-brand-primary transition hover:bg-brand-primary/10"
          >
            <MessageCircle className="h-5 w-5" />
          </button>
        )}
      </div>
      {(vacancy.period || vacancy.workload) && (
        <p className="mt-1 text-sm text-[#6b7280]">
          {[vacancy.period, normalizeWorkload(vacancy.workload)]
            .filter(Boolean)
            .join(" · ")}
        </p>
      )}
      {vacancy.location && (
        <p className="mt-1 text-sm text-[#6b7280]">{vacancy.location}</p>
      )}
      <Link
        href={`/vaga/${vacancy.slug}${from ? `?from=${from}` : ""}`}
        className="mt-3 inline-block text-sm font-semibold text-brand-primary underline-offset-2 after:absolute after:inset-0 after:rounded-xl after:content-[''] hover:underline"
      >
        Ver Vaga
      </Link>
    </article>
  );
}
