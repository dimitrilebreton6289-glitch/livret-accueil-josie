"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { API_LIVRET, chargerInfo } from "@/lib/sejour";
import FormulaireSejour from "@/components/FormulaireSejour";
import { livretDeListing } from "@/data/hostaway";

/** Pages du livret qu'un lien de séjour peut ouvrir directement (…&page=depart). */
const PAGES = ["arrivee", "depart", "pratique", "autour", "numeros", "services", "facture"];

/**
 * La facture reste accessible un an après le départ, alors que le séjour
 * expire le lendemain : on demande le logement à la route de la facture.
 */
function chargerFacture(r: string, c: string): Promise<{ listingId: string } | null> {
  return fetch(`${API_LIVRET}/facture?r=${encodeURIComponent(r)}&c=${encodeURIComponent(c)}`, { cache: "no-store" })
    .then((res) => (res.ok ? res.json() : null))
    .catch(() => null);
}

/** Retrouve le livret de la réservation (lien universel Hostaway) et l'ouvre. */
export default function RedirectionSejour() {
  const t = useTranslations("Sejour");
  const locale = useLocale();
  const [erreur, setErreur] = useState(false);
  // Sans numéros dans l'adresse (ex. porte-clés NFC) : on propose de saisir son numéro de réservation.
  const [formulaire, setFormulaire] = useState(false);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const r = p.get("r") ?? "";
    const c = p.get("c") ?? "";
    const demande = p.get("page") ?? "";
    const page = PAGES.includes(demande) ? `/${demande}` : "";
    if (!r || !c) {
      setFormulaire(true);
      return;
    }
    (demande === "facture" ? chargerFacture(r, c) : chargerInfo(r, c)).then((info) => {
      const livret = info ? livretDeListing(String(info.listingId)) : undefined;
      if (!livret) {
        setErreur(true);
        return;
      }
      window.location.replace(
        `/${locale}/${livret}${page}?r=${encodeURIComponent(r)}&c=${encodeURIComponent(c)}`,
      );
    });
  }, [locale]);

  if (formulaire) return <FormulaireSejour />;

  return (
    <main className="mx-auto max-w-[430px] px-6 py-24 text-center">
      <p className="font-display text-lg font-semibold text-ink">
        {erreur ? t("lienInvalideTitre") : t("chargement")}
      </p>
      {erreur && <p className="mt-2 text-sm text-muted">{t("lienInvalideTexte")}</p>}
    </main>
  );
}
