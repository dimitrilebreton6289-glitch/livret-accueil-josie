import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { DoorOpen, ExternalLink, Hourglass, KeyRound, MessageCircle } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { LIENS_PAIEMENT, lienWhatsApp } from "@/data/contact";
import JosieAvatar from "@/components/JosieAvatar";
import LangPuces from "@/components/LangPuces";

export const metadata: Metadata = { robots: { index: false, follow: false } };

/**
 * Page « Options » (lien du porte-clés NFC) : arrivée anticipée et départ tardif,
 * identiques pour tous les logements. Le paiement se fait par les liens Stripe
 * déjà utilisés dans les livrets, puis le voyageur écrit sur WhatsApp.
 */
export default async function OptionsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Options");
  const tServices = await getTranslations("Services");
  const tDepart = await getTranslations("Depart");

  const carte = "rounded-[22px] bg-surface p-5 shadow-[0_2px_14px_rgba(58,46,41,0.07)]";
  const bouton =
    "flex min-h-12 items-center justify-between gap-3 rounded-full bg-terracotta px-5 font-bold text-white shadow-[0_4px_14px_rgba(215,92,69,0.3)] transition-soft active:scale-[0.98]";
  const titre = (Icon: typeof DoorOpen, txt: string) => (
    <div className="mb-2 flex items-center gap-3">
      <span className="flex size-10 items-center justify-center rounded-2xl bg-terracotta-soft text-terracotta-dark">
        <Icon size={20} />
      </span>
      <h2 className="font-display text-lg font-semibold text-ink">{txt}</h2>
    </div>
  );

  return (
    <main className="mx-auto max-w-[430px] space-y-3 px-4 py-8">
      <LangPuces />
      <div className="flex flex-col items-center gap-3 pb-2 pt-2 text-center">
        <JosieAvatar size={64} />
        <h1 className="font-display text-2xl font-semibold text-ink">{t("titre")}</h1>
        <p className="text-sm text-muted">{tServices("intro")}</p>
      </div>

      <section className={carte}>
        {titre(DoorOpen, tServices("arriveeAnticipee"))}
        <p className="text-[15px] leading-relaxed text-ink/80">{t("arriveeTexte")}</p>
        <a href={LIENS_PAIEMENT.arriveeAnticipee} target="_blank" rel="noopener noreferrer" className={`${bouton} mt-3`}>
          <span>{tServices("reserver")}</span>
          <ExternalLink size={18} />
        </a>
      </section>

      <section className={carte}>
        {titre(Hourglass, tDepart("departTardif"))}
        <p className="text-[15px] leading-relaxed text-ink/80">{t("departTexte")}</p>
        <div className="mt-3 space-y-2">
          {LIENS_PAIEMENT.departTardif.map((o) => (
            <a key={o.heure} href={o.url} target="_blank" rel="noopener noreferrer" className={bouton}>
              <span>{tDepart("departTardifOption", { heure: o.heure })}</span>
              <ExternalLink size={18} />
            </a>
          ))}
        </div>
      </section>

      <section className={carte}>
        {titre(MessageCircle, t("apresTitre"))}
        <p className="text-[15px] leading-relaxed text-ink/80">{t("apresTexte")}</p>
        <a
          href={lienWhatsApp(t("whatsappMessage"))}
          target="_blank"
          rel="noopener noreferrer"
          className={`${bouton} mt-3`}
        >
          <span>{t("whatsappBouton")}</span>
          <ExternalLink size={18} />
        </a>
      </section>

      <p className="px-1 text-center text-xs text-muted">{t("vacherie")}</p>

      <Link
        href="/sejour"
        className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-cream-deep px-5 text-[15px] font-semibold text-ink transition-soft active:scale-[0.98]"
      >
        <KeyRound size={18} className="text-terracotta" />
        {t("retrouver")}
      </Link>
    </main>
  );
}
