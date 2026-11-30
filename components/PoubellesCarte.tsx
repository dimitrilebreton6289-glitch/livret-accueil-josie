import { Trash2 } from "lucide-react";
import { pick } from "@/lib/content";
import type { Logement } from "@/data/types";
import InfoCard from "@/components/InfoCard";
import VideoEmbed from "@/components/VideoEmbed";

/** Consigne poubelles (texte, photo, vidéo) : pages Départ et Infos pratiques. */
export default function PoubellesCarte({
  pratique,
  locale,
  titre,
}: {
  pratique: Logement["pratique"];
  locale: string;
  titre: string;
}) {
  if (!pratique.poubelles) return null;
  return (
    <div id="poubelles" className="scroll-mt-20">
      <InfoCard icon={Trash2} title={titre}>
        <p className="whitespace-pre-line">{pick(pratique.poubelles, locale)}</p>
        {pratique.poubellesPhoto && (
          <div className="mt-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={pratique.poubellesPhoto}
              alt=""
              className="w-full rounded-tile object-cover shadow-[0_2px_12px_rgba(58,46,41,0.08)]"
            />
          </div>
        )}
        {pratique.poubellesVideo && (
          <div className="mt-3">
            <VideoEmbed url={pratique.poubellesVideo} title={titre} portrait={pratique.poubellesVideoPortrait} />
          </div>
        )}
      </InfoCard>
    </div>
  );
}
