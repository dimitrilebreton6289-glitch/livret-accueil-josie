"use client";

import { useEffect } from "react";
import { lireIdentifiants } from "@/lib/sejour";

/**
 * Garde le séjour en mémoire quelle que soit la page d'entrée du livret
 * (ex. lien ouvert directement sur la page départ).
 */
export default function MemoSejour({ livret }: { livret: string }) {
  useEffect(() => {
    lireIdentifiants(livret);
  }, [livret]);
  return null;
}
