"use client";

import { useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

/** Petit sélecteur de langue (FR · EN · DE · ES · IT) pour les pages hors livret. */
export default function LangPuces() {
  const locale = useLocale();
  const pathname = usePathname();
  return (
    <nav aria-label="Langue" className="flex justify-center gap-1.5">
      {routing.locales.map((l) => (
        <Link
          key={l}
          href={pathname}
          locale={l}
          aria-current={l === locale ? "true" : undefined}
          className={`rounded-full px-3 py-1 text-xs font-bold uppercase transition-soft ${
            l === locale ? "bg-terracotta text-white" : "bg-cream-deep text-ink/70"
          }`}
        >
          {l}
        </Link>
      ))}
    </nav>
  );
}
