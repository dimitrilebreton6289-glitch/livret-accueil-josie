import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { getLogement } from "@/data/logements";
import { titreLogement } from "@/lib/titre-logement";
import Header from "@/components/Header";
import Facture from "@/components/Facture";

export default async function FacturePage({
  params,
}: {
  params: Promise<{ locale: string; logement: string }>;
}) {
  const { locale, logement: id } = await params;
  setRequestLocale(locale);

  const logement = getLogement(id);
  if (!logement) notFound();

  const t = await getTranslations("Facture");

  return (
    <>
      <Header variant="sub" base={`/${logement.id}`} title={t("titre")} />
      <Facture
        livret={logement.id}
        logement={titreLogement(logement, locale)}
        adresse={logement.adresse.includes(logement.ville) ? logement.adresse : `${logement.adresse}, ${logement.ville}`}
      />
    </>
  );
}
