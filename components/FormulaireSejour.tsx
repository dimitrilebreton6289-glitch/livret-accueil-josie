"use client";

import { useState, type FormEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ExternalLink, Hourglass, KeyRound, MessageCircle } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { livretDeListing } from "@/data/hostaway";
import { lienWhatsApp } from "@/data/contact";
import { API_LIVRET } from "@/lib/sejour";
import JosieAvatar from "@/components/JosieAvatar";
import LangPuces from "@/components/LangPuces";

/**
 * Page « Retrouver mon livret » (porte-clés NFC) : le voyageur saisit le numéro
 * de sa réservation (code Airbnb, numéro Booking.com) et on ouvre son livret.
 */
export default function FormulaireSejour() {
  const t = useTranslations("Retrouver");
  const locale = useLocale();
  const [code, setCode] = useState("");
  const [etat, setEtat] = useState<"saisie" | "recherche" | "introuvable" | "trop" | "reseau">("saisie");

  async function valider(e: FormEvent) {
    e.preventDefault();
    const saisie = code.trim();
    if (saisie.length < 8) {
      setEtat("introuvable");
      return;
    }
    setEtat("recherche");
    try {
      const res = await fetch(`${API_LIVRET}/retrouver?code=${encodeURIComponent(saisie)}`, { cache: "no-store" });
      if (res.status === 429) return setEtat("trop");
      if (res.status >= 500) return setEtat("reseau");
      const j = res.ok ? await res.json() : null;
      const livret = j?.ok ? livretDeListing(String(j.listingId)) : undefined;
      if (!livret) return setEtat("introuvable");
      window.location.assign(`/${locale}/${livret}?r=${encodeURIComponent(j.r)}&c=${encodeURIComponent(j.c)}`);
    } catch {
      setEtat("reseau");
    }
  }

  const lienCarte =
    "flex min-h-12 items-center gap-3 rounded-[22px] bg-surface px-4 text-[15px] font-semibold text-ink shadow-[0_2px_14px_rgba(58,46,41,0.07)] transition-soft active:scale-[0.99]";
  const message = { introuvable: t("introuvable"), trop: t("trop"), reseau: t("reseau") } as const;

  return (
    <main className="mx-auto max-w-[430px] space-y-4 px-5 py-8">
      <LangPuces />
      <div className="flex flex-col items-center gap-3 pt-2 text-center">
        <JosieAvatar size={64} />
        <h1 className="font-display text-2xl font-semibold text-ink">{t("titre")}</h1>
        <p className="text-sm leading-relaxed text-ink/80">{t("intro")}</p>
      </div>

      <form onSubmit={valider} className="space-y-3 rounded-[22px] bg-surface p-5 shadow-[0_2px_14px_rgba(58,46,41,0.07)]">
        <label htmlFor="code-sejour" className="block text-sm font-semibold text-ink">
          {t("label")}
        </label>
        <input
          id="code-sejour"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder={t("placeholder")}
          autoComplete="off"
          autoCapitalize="characters"
          autoCorrect="off"
          spellCheck={false}
          maxLength={64}
          className="w-full rounded-tile bg-cream-deep px-4 py-3 text-[15px] text-ink outline-none ring-1 ring-ink/10 focus:ring-2 focus:ring-terracotta"
        />
        <p className="text-xs leading-relaxed text-muted">{t("aide")}</p>
        {etat !== "saisie" && etat !== "recherche" && (
          <p role="alert" className="rounded-tile bg-terracotta-soft px-3 py-2 text-sm text-terracotta-dark">
            {message[etat]}
          </p>
        )}
        <button
          type="submit"
          disabled={etat === "recherche" || code.trim().length === 0}
          className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-terracotta px-5 font-bold text-white shadow-[0_4px_14px_rgba(215,92,69,0.3)] transition-soft active:scale-[0.98] disabled:opacity-60"
        >
          <KeyRound size={18} />
          {etat === "recherche" ? t("recherche") : t("bouton")}
        </button>
      </form>

      <Link href="/options" className={lienCarte}>
        <Hourglass size={20} className="text-terracotta" />
        <span className="flex-1">{t("options")}</span>
      </Link>
      <a href={lienWhatsApp()} target="_blank" rel="noopener noreferrer" className={lienCarte}>
        <MessageCircle size={20} className="text-terracotta" />
        <span className="flex-1">{t("whatsapp")}</span>
        <ExternalLink size={16} className="text-muted" />
      </a>
    </main>
  );
}
