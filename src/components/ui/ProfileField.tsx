import type { JSX } from "react";
import { LockKeyhole } from "lucide-react";

import { Heading } from "@/components/ui/typography";

type ProfileFieldProps = {
  label: string;
  value?: string | number | null;
  fallback?: string;
  lockedMask?: string;
};

export default function ProfileField({
  label,
  value,
  fallback = "Não informado",
  lockedMask,
}: ProfileFieldProps): JSX.Element {
  return (
    <div>
      <Heading as="h3" className="text-base font-semibold text-brand-primary">
        {label}
      </Heading>
      {lockedMask ? (
        <p className="mt-1 flex items-center gap-2 text-base text-[#68707b]">
          <LockKeyhole aria-hidden className="h-4 w-4 shrink-0 text-brand-primary" />
          <span aria-hidden className="select-none blur-[3px]">
            {lockedMask}
          </span>
          <span className="sr-only">Disponível após entrar na sua conta</span>
        </p>
      ) : (
        <p className="mt-1 text-base text-[#68707b]">{value || fallback}</p>
      )}
    </div>
  );
}
