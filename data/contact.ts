/**
 * Contact et liens de paiement communs à tous les logements (page « Options »,
 * lien du porte-clés NFC). Les mêmes liens Stripe servent dans chaque livret.
 */
export const WHATSAPP_NUMERO = "33677551548";

export function lienWhatsApp(texte?: string): string {
  return `https://wa.me/${WHATSAPP_NUMERO}${texte ? `?text=${encodeURIComponent(texte)}` : ""}`;
}

export const LIENS_PAIEMENT = {
  arriveeAnticipee: "https://buy.stripe.com/8x2eVeef67fzgtB3qd7ss0i",
  departTardif: [
    { heure: "12h", url: "https://buy.stripe.com/fZebKA7IW4Oc7egeUU" },
    { heure: "13h", url: "https://buy.stripe.com/28E9AU4Ew57rfpxgcZ7ss0b" },
    { heure: "14h", url: "https://buy.stripe.com/dRmeVe8UMgQ95OX4uh7ss0c" },
  ],
} as const;
