/** Facture du voyageur : émetteur, lignes et fabrication du PDF. */

export const EMETTEUR = [
  "Morphée Conciergerie (Josie)",
  "EURL au capital de 1 000 €",
  "46 rue Caponière, 14000 Caen",
  "SIRET 949 396 550 00012",
  "TVA FR02949396550",
  "bonjour@josie-conciergerie.fr · 06 77 55 15 48",
];

export type DonneesFacture = {
  numero: string;
  reservation: string;
  listingId: string;
  canal: string | null;
  arrivee: string; // AAAA-MM-JJ
  depart: string;
  voyageurs: number | null;
  nom: string;
  adresse: string;
  ville: string;
  pays: string;
  total: number;
  menage: number;
  taxe: number;
  autres?: { libelle: string; montant: number }[];
  devise: string;
};

export type Ligne = { libelle: string; montant: string };

/** Montant lisible, avec des espaces simples (le PDF n'a pas les espaces fines). */
export function montant(valeur: number, devise: string, locale: string): string {
  return new Intl.NumberFormat(locale, { style: "currency", currency: devise })
    .format(valeur)
    .replace(/[\u00a0\u202f]/g, " ");
}

export function dateLongue(iso: string, locale: string): string {
  return new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${iso}T12:00:00Z`),
  );
}

export function nombreNuits(arrivee: string, depart: string): number {
  return Math.round((Date.parse(depart) - Date.parse(arrivee)) / 86_400_000);
}

export type ContenuFacture = {
  titre: string;
  date: string;
  emisePar: string;
  factureeA: string;
  client: string[];
  sejour: string[];
  lignes: Ligne[];
  total: Ligne;
  fichier: string;
};

/** Fabrique le PDF (A4) et le télécharge. La bibliothèque n'est chargée qu'au clic. */
export async function telechargerPdf(f: ContenuFacture): Promise<void> {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const gauche = 18;
  const droite = 192;
  let y = 24;

  const texte = (t: string, x: number, opts: { gras?: boolean; taille?: number; aDroite?: boolean } = {}) => {
    doc.setFont("helvetica", opts.gras ? "bold" : "normal");
    doc.setFontSize(opts.taille ?? 10);
    doc.text(t, x, y, opts.aDroite ? { align: "right" } : undefined);
  };
  const paragraphe = (t: string, largeur: number) => {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    for (const l of doc.splitTextToSize(t, largeur) as string[]) {
      doc.text(l, gauche, y);
      y += 5;
    }
  };
  const trait = () => {
    doc.setDrawColor(215, 92, 69);
    doc.line(gauche, y, droite, y);
  };

  doc.setTextColor(58, 46, 41);
  texte(f.titre, gauche, { gras: true, taille: 16 });
  texte(f.date, droite, { aDroite: true });
  y += 6;
  trait();
  y += 8;

  texte(f.emisePar, gauche, { gras: true });
  y += 6;
  for (const l of EMETTEUR) paragraphe(l, 170);
  y += 5;
  texte(f.factureeA, gauche, { gras: true });
  y += 6;
  for (const l of f.client) paragraphe(l, 170);
  y += 5;
  trait();
  y += 8;

  for (const l of f.sejour) paragraphe(l, 170);
  y += 5;
  trait();
  y += 8;

  for (const l of f.lignes) {
    texte(l.libelle, gauche);
    texte(l.montant, droite, { aDroite: true });
    y += 7;
  }
  trait();
  y += 8;
  texte(f.total.libelle, gauche, { gras: true, taille: 13 });
  texte(f.total.montant, droite, { gras: true, taille: 13, aDroite: true });

  doc.save(f.fichier);
}
