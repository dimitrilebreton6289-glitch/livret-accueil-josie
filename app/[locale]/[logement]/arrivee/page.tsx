import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Clock, KeyRound, Car, Luggage, Sofa, BedDouble, Trees, Hourglass, ExternalLink } from "lucide-react";
import { getLogement } from "@/data/logements";
import { pick, pickList } from "@/lib/content";
import Header from "@/components/Header";
import HighlightCard from "@/components/HighlightCard";
import InfoCard from "@/components/InfoCard";
import SectionHeader from "@/components/SectionHeader";
import CopyButton from "@/components/CopyButton";
import Bullets from "@/components/Bullets";
import Chips from "@/components/Chips";
import VideoEmbed from "@/components/VideoEmbed";
import SejourBlocs from "@/components/SejourBlocs";

export default async function ArriveePage({
  params,
}: {
  params: Promise<{ locale: string; logement: string }>;
}) {
  const { locale, logement: id } = await params;
  setRequestLocale(locale);

  const logement = getLogement(id);
  if (!logement) notFound();

  const t = await getTranslations("Arrivee");
  const { arrivee, equipements } = logement;
  const base = `/${logement.id}`;

  // Logement d'un seul niveau (studio, appartement de plain-pied…) : on
  // n'étiquette pas la partie « Rez-de-chaussée » mais simplement
  // « L'appartement » — sinon un appartement à l'étage serait annoncé comme
  // étant au rez-de-chaussée. L'extérieur a sa propre carte et n'entre pas
  // dans ce calcul.
  const espaceUnique = arrivee.decouverte.etage.length === 0;

  return (
    <>
      <Header variant="sub" base={base} title={t("title")} />

      <div className="animate-fade-rise space-y-3 px-4 py-4">
        {/* Livret connecté : codes d'accès pendant le séjour */}
        <SejourBlocs livret={logement.id} montrer={["pret", "codes"]} />

        {/* Heure d'arrivée, en évidence */}
        <HighlightCard
          icon={Clock}
          label={t("horaire")}
          value={pick(arrivee.horaire, locale)}
        />

        {/* Accès : points clés (checkin express) + code + guide illustré pas à pas */}
        <InfoCard icon={KeyRound} title={t("checkin")}>
          {arrivee.checkinExpress.length > 0 && (
            <div
              className={
                arrivee.codeBoite ||
                (arrivee.etapes && arrivee.etapes.length > 0) ||
                arrivee.video
                  ? "mb-4"
                  : ""
              }
            >
              <Bullets items={pickList(arrivee.checkinExpress, locale)} />
            </div>
          )}

          {arrivee.codeBoite && (
            <div className="flex items-center justify-between gap-3 rounded-tile bg-cream-deep p-4">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                  {t("code")}
                </p>
                <p className="font-mono text-3xl font-extrabold tracking-[0.25em] text-terracotta-dark">
                  {arrivee.codeBoite}
                </p>
              </div>
              <CopyButton value={arrivee.codeBoite} />
            </div>
          )}

          {arrivee.etapes && arrivee.etapes.length > 0 && (
            <ol className="mt-4 space-y-4">
              {arrivee.etapes.map((e, i) => (
                <li key={i}>
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-terracotta text-sm font-bold text-white">
                      {i + 1}
                    </span>
                    <p className="pt-0.5">{pick(e.texte, locale)}</p>
                  </div>
                  {e.photo && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={e.photo}
                      alt=""
                      className="mt-2 w-full rounded-tile object-cover shadow-[0_2px_12px_rgba(58,46,41,0.08)]"
                    />
                  )}
                  {e.video && (
                    <div className="mt-2">
                      <VideoEmbed url={e.video} title={pick(e.texte, locale)} portrait={e.videoPortrait} />
                    </div>
                  )}
                </li>
              ))}
            </ol>
          )}

          {/* Vidéo d'accès au logement */}
          {arrivee.video && (
            <div className="mt-4">
              <VideoEmbed
                url={arrivee.video}
                title={t("checkin")}
                portrait={arrivee.videoPortrait}
              />
            </div>
          )}
        </InfoCard>

        {/* Arrivée anticipée : explication + lien de paiement */}
        {arrivee.arriveeAnticipee && (
          <InfoCard icon={Hourglass} title={t("arriveeAnticipee")}>
            <p className={arrivee.arriveeAnticipee.url ? "mb-3" : undefined}>
              {pick(arrivee.arriveeAnticipee.texte, locale)}
            </p>
            {arrivee.arriveeAnticipee.url && (
              <a
                href={arrivee.arriveeAnticipee.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 items-center justify-between gap-3 rounded-tile bg-terracotta px-4 font-bold text-white shadow-[0_4px_14px_rgba(215,92,69,0.3)] transition-soft active:scale-[0.98]"
              >
                <span>{t("arriveeAnticipeeCta")}</span>
                <ExternalLink size={18} className="shrink-0" />
              </a>
            )}
          </InfoCard>
        )}

        {/* Stationnement (en liste) */}
        <InfoCard icon={Car} title={t("parking")}>
          <Bullets
            items={pick(arrivee.parking, locale)
              .split("\n")
              .map((s) => s.trim())
              .filter(Boolean)}
          />
        </InfoCard>

        {/* Bagages */}
        <InfoCard icon={Luggage} title={t("bagages")}>
          {pick(arrivee.bagages, locale)}
        </InfoCard>

        {/* Découverte du logement, pièce par pièce (on masque les espaces vides) */}
        {(arrivee.decouverte.rdc.length > 0 ||
          arrivee.decouverte.etage.length > 0 ||
          arrivee.decouverte.exterieur.length > 0) && (
          <>
            <SectionHeader>{t("decouverte")}</SectionHeader>
            {arrivee.decouverte.rdc.length > 0 && (
              <InfoCard icon={Sofa} title={espaceUnique ? t("logement") : t("rdc")}>
                <Bullets items={pickList(arrivee.decouverte.rdc, locale)} />
              </InfoCard>
            )}
            {arrivee.decouverte.etage.length > 0 && (
              <InfoCard
                icon={BedDouble}
                title={
                  arrivee.decouverte.etage2 && arrivee.decouverte.etage2.length > 0
                    ? t("etage1")
                    : t("etage")
                }
              >
                <Bullets items={pickList(arrivee.decouverte.etage, locale)} />
              </InfoCard>
            )}
            {arrivee.decouverte.etage2 && arrivee.decouverte.etage2.length > 0 && (
              <InfoCard icon={BedDouble} title={t("etage2")}>
                <Bullets items={pickList(arrivee.decouverte.etage2, locale)} />
              </InfoCard>
            )}
            {arrivee.decouverte.exterieur.length > 0 && (
              <InfoCard icon={Trees} title={t("exterieur")}>
                <Bullets items={pickList(arrivee.decouverte.exterieur, locale)} />
              </InfoCard>
            )}
          </>
        )}

        {/* Équipements */}
        <SectionHeader>{t("inventaire")}</SectionHeader>
        <InfoCard>
          <Chips items={pickList(equipements, locale)} />
        </InfoCard>
      </div>
    </>
  );
}
