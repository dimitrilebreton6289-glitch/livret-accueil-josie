"use client";

import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { HOSTAWAY } from "@/data/hostaway";
import { API_LIVRET, lireIdentifiants } from "@/lib/sejour";
import {
  EMETTEUR,
  dateLongue,
  montant,
  nombreNuits,
  telechargerPdf,
  type ContenuFacture,
  type DonneesFacture,
} from "@/lib/facture";

const CHAMPS = ["nom", "societe", "adresse", "ville", "pays", "tva"] as const;
type Champs = Record<(typeof CHAMPS)[number], string>;

const CARTE = "rounded-tile bg-white p-4 shadow-[0_2px_12px_rgba(58,46,41,0.08)]";

/** Facture préremplie depuis la réservation ; le voyageur corrige ses coordonnées. */
export default function Facture({ livret, logement, adresse }: { livret: string; logement: string; adresse: string }) {
  const t = useTranslations("Facture");
  const locale = useLocale();
  const [etat, setEtat] = useState<"chargement" | "absent" | "erreur" | "ok">("chargement");
  const [donnees, setDonnees] = useState<DonneesFacture | null>(null);
  const [champs, setChamps] = useState<Champs>({ nom: "", societe: "", adresse: "", ville: "", pays: "", tva: "" });
  const [manque, setManque] = useState(false);

  useEffect(() => {
    let actif = true;
    (async () => {
      const ids = lireIdentifiants(livret);
      if (!ids) return setEtat("absent");
      try {
        const res = await fetch(
          `${API_LIVRET}/facture?r=${encodeURIComponent(ids.r)}&c=${encodeURIComponent(ids.c)}`,
          { cache: "no-store" },
        );
        if (!actif) return;
        if (res.status === 404) return setEtat("absent");
        const j = (await res.json()) as DonneesFacture & { ok: boolean };
        if (!j.ok || !(HOSTAWAY[livret] ?? []).includes(String(j.listingId))) return setEtat("absent");
        setDonnees(j);
        setChamps((c) => ({ ...c, nom: j.nom, adresse: j.adresse, ville: j.ville, pays: /^[A-Z]{2}$/.test(j.pays) ? (new Intl.DisplayNames([locale], { type: "region" }).of(j.pays) ?? j.pays) : j.pays }));
        setEtat("ok");
      } catch {
        if (actif) setEtat("erreur");
      }
    })();
    return () => {
      actif = false;
    };
  }, [livret, locale]);

  if (etat !== "ok" || !donnees) {
    return (
      <div className="px-4 py-4">
        <p className={`${CARTE} text-muted`}>{t(etat === "ok" ? "chargement" : etat)}</p>
      </div>
    );
  }

  const d = donnees;
  const nuits = nombreNuits(d.arrivee, d.depart);
  const euros = (v: number) => montant(v, d.devise, locale);
  const autres = d.autres ?? [];
  const hebergement = autres.reduce((reste, l) => reste - l.montant, d.total - d.menage - d.taxe);
  const client = [
    champs.societe,
    champs.nom,
    champs.adresse,
    champs.ville,
    champs.pays,
    champs.tva.trim() ? `${t("tvaClient")} ${champs.tva}` : "",
  ].filter((l) => l.trim());

  const contenu: ContenuFacture = {
    titre: t("numero", { numero: d.numero }),
    date: dateLongue(new Date().toISOString().slice(0, 10), locale),
    emisePar: t("emisePar"),
    factureeA: t("factureeA"),
    client,
    sejour: [
      logement,
      adresse,
      `${dateLongue(d.arrivee, locale)} – ${dateLongue(d.depart, locale)} · ${t("nuits", { n: nuits })}` +
        (d.voyageurs ? ` · ${t("voyageurs", { n: d.voyageurs })}` : ""),
      t("reservation", { numero: d.reservation }),
    ],
    lignes: [
      { libelle: `${t("hebergement")} (${t("nuits", { n: nuits })})`, montant: euros(hebergement) },
      ...(d.menage > 0 ? [{ libelle: t("menage"), montant: euros(d.menage) }] : []),
      ...(d.taxe > 0 ? [{ libelle: t("taxe"), montant: euros(d.taxe) }] : []),
      ...autres.map((l) => ({ libelle: l.libelle, montant: euros(l.montant) })),
    ],
    total: { libelle: t("total"), montant: euros(d.total) },
    fichier: `facture-${d.numero}.pdf`,
  };

  const telecharger = async () => {
    const incomplet = !champs.nom.trim() || !champs.adresse.trim() || !champs.ville.trim();
    setManque(incomplet);
    if (!incomplet) await telechargerPdf(contenu);
  };

  return (
    <div className="animate-fade-rise space-y-3 px-4 py-4">
      <div className={`${CARTE} space-y-3`}>
        <p className="text-sm text-muted">{t("intro")}</p>
        {CHAMPS.map((k) => (
          <label key={k} className="block">
            <span className="mb-1 block text-sm text-muted">{t(`champs.${k}`)}</span>
            <input
              value={champs[k]}
              onChange={(e) => {
                setChamps({ ...champs, [k]: e.target.value });
                setManque(false);
              }}
              className="w-full rounded-lg border border-cream-deep bg-cream px-3 py-2 text-base text-ink"
            />
          </label>
        ))}
      </div>

      <div className={`${CARTE} space-y-3 text-sm`}>
        <div>
          <p className="font-display text-lg font-semibold text-ink">{contenu.titre}</p>
          <p className="text-muted">{contenu.date}</p>
        </div>
        <div>
          <p className="font-bold">{contenu.emisePar}</p>
          {EMETTEUR.map((l) => (
            <p key={l}>{l}</p>
          ))}
        </div>
        <div>
          <p className="font-bold">{contenu.factureeA}</p>
          {client.map((l, i) => (
            <p key={i}>{l}</p>
          ))}
        </div>
        <div className="border-t border-cream-deep pt-3">
          {contenu.sejour.map((l, i) => (
            <p key={i}>{l}</p>
          ))}
        </div>
        <div className="space-y-1 border-t border-cream-deep pt-3">
          {contenu.lignes.map((l) => (
            <p key={l.libelle} className="flex justify-between gap-3">
              <span>{l.libelle}</span>
              <span className="shrink-0">{l.montant}</span>
            </p>
          ))}
          <p className="flex justify-between gap-3 pt-1 text-base font-bold">
            <span>{contenu.total.libelle}</span>
            <span className="shrink-0">{contenu.total.montant}</span>
          </p>
        </div>
      </div>

      {manque && <p className="text-center text-sm text-terracotta-dark">{t("manque")}</p>}
      <button
        type="button"
        onClick={telecharger}
        className="flex w-full items-center justify-center gap-2 rounded-tile bg-terracotta px-4 py-3 font-bold text-white transition-soft active:scale-95"
      >
        <Download size={18} />
        {t("telecharger")}
      </button>
    </div>
  );
}
