/**
 * Modèle de données d'un logement.
 *
 * Les champs de TEXTE utilisent le type `Tx` : vous pouvez écrire soit une
 * simple chaîne en français, soit un objet par langue
 * `{ fr: "...", en: "...", de: "..." }`. Le français est toujours obligatoire ;
 * les autres langues sont optionnelles (on retombe sur le français si absent).
 */

export const LOCALES = ["fr", "en", "de", "es", "it"] as const;
export type Locale = (typeof LOCALES)[number];

/** Texte traduisible : chaîne FR simple, ou objet { fr, en, ... }. */
export type Tx = string | ({ fr: string } & Partial<Record<Locale, string>>);

/** Un lieu recommandé « autour de moi ». */
export interface Lieu {
  nom: string;
  desc: Tx;
  /** Coordonnées [latitude, longitude] pour le marqueur sur la carte. */
  coords?: [number, number];
  /** Lien d'itinéraire (sinon généré depuis le nom + la ville). */
  itineraire?: string;
}

/**
 * Catégories disponibles pour « Autour de moi ».
 * Pour en ajouter une : ajoutez sa clé ici, son libellé dans messages/*.json
 * (Autour.categories.*) et son icône dans components/AutourView.tsx.
 */
export type CategoryKey =
  | "culture"
  | "plages"
  | "nature"
  | "restaurants"
  | "restorapide"
  | "bars"
  | "cinema"
  | "loisirs"
  | "commerces"
  | "transports"
  | "courses"
  | "bouche"
  | "sante"
  | "laverie"
  | "stations"
  | "tabac"
  | "nocturne"
  | "tram"
  | "hopital"
  | "medecin"
  | "police";

/** Une catégorie et ses lieux. */
export interface CategorySection {
  key: CategoryKey;
  lieux: Lieu[];
}

export interface ReglementInterieur {
  capaciteMax: number;
  nonFumeur: boolean;
  animauxAcceptes: boolean;
  evenementsAutorises: boolean;
  /** Optionnel : si absent, la ligne « tournages » n'est pas affichée. */
  tournagesAutorises?: boolean;
  /** Avec `nonFumeur: false` : précise que fumer n'est autorisé qu'à l'extérieur
   *  (libellé « Fumeurs autorisés (à l'extérieur) »). */
  fumeurExterieur?: boolean;
  horairesCalme: Tx;
  texte: Tx;
}

export interface Logement {
  id: string;
  nom: string;
  adresse: string;
  /** Ville, utilisée pour les recherches d'itinéraire des lieux. */
  ville: string;
  /** Lien Google Maps vers le logement (bouton « Me rendre au logement »). */
  itineraire: string;
  /** Coordonnées du logement [latitude, longitude] (centre de la carte). */
  coords: [number, number];
  /** Chemin de la photo de couverture (dans /public). */
  cover: string;
  /** Crédit / licence de la photo de couverture (affiché discrètement). Optionnel. */
  coverCredit?: string;

  motAccueil: Tx;

  /** Vidéo de présentation du logement, affichée sur la page d'accueil sous le
   *  mot d'accueil. URL YouTube, Vimeo ou fichier /public. `portrait: true` force
   *  un cadre vertical (MP4 filmé au téléphone). */
  videoPresentation?: { url: string; portrait?: boolean };

  /** Vidéos (visite, mode d'emploi…). URL YouTube, Vimeo ou fichier /public.
   *  `portrait: true` force un cadre vertical (utile pour un MP4 filmé au
   *  téléphone ; les YouTube Shorts sont déjà détectés automatiquement). */
  videos?: { titre: Tx; url: string; portrait?: boolean }[];

  /** Visite guidée en vidéo affichée sur la page d'accueil, sous le titre
   *  « Découvrir la maison en vidéo ». Les clips sont regroupés par zone
   *  (ex. « La maison », « Le domaine ») et chaque vidéo porte le nom de la
   *  pièce ou de l'espace. `portrait: true` force un cadre vertical. */
  visiteMaison?: {
    titre: Tx;
    videos: {
      titre: Tx;
      /** Vidéo (URL YouTube/Vimeo ou fichier /public). Optionnelle. */
      url?: string;
      /** Photo (chemin /public), à la place ou en plus d'une vidéo. */
      photo?: string;
      /** Court texte affiché au-dessus de la vidéo / de la photo. */
      texte?: Tx;
      portrait?: boolean;
    }[];
  }[];

  arrivee: {
    horaire: Tx;
    /** Points d'accès, en liste à puces. */
    checkinExpress: string[];
    /** Code de la boîte à clé (affiché en évidence). Optionnel. */
    codeBoite?: string;
    /** Guide d'arrivée illustré : étapes numérotées avec photo optionnelle. */
    etapes?: { texte: string; photo?: string; /** Vidéo affichée sous l'étape (MP4 ou YouTube). */ video?: string; videoPortrait?: boolean }[];
    /** Vidéo d'accès au logement (URL YouTube/Vimeo/MP4), affichée dans le check-in. */
    video?: string;
    /** Force le cadre vertical pour `video` (MP4 filmé au téléphone). */
    videoPortrait?: boolean;
    /**
     * Arrivée anticipée optionnelle : un texte d'explication + un lien de
     * paiement (ex. Stripe). Affiché en bloc cliquable sur la page Arrivée.
     * Si absent, la section n'apparaît pas. Sans `url`, seul le texte
     * s'affiche (arrivée anticipée sur demande, sans lien de paiement).
     */
    arriveeAnticipee?: {
      texte: Tx;
      url?: string;
    };
    parking: Tx;
    bagages: Tx;
    /**
     * Contenu de chaque espace, en listes courtes.
     * `etage2` (optionnel) : quand il est renseigné, l'étage est scindé en deux
     * blocs distincts « 1er étage » (`etage`) et « 2e étage » (`etage2`).
     */
    decouverte: { rdc: string[]; etage: string[]; etage2?: string[]; exterieur: string[] };
  };

  wifi: { reseau: string; motDePasse: string };

  pratique: {
    /** Points « à savoir », en liste à puces. */
    aSavoir: string[];
    /**
     * Variante « à savoir » en sous-parties dépliables (accordéon) : chaque
     * entrée a un titre cliquable et son contenu. Si renseignée, elle remplace
     * la liste à puces `aSavoir` sur la page Infos pratiques.
     * `video` (optionnel) affiche un lecteur sous le texte (mode d'emploi) ;
     * `videoPortrait` force le cadre vertical pour un MP4 filmé au téléphone.
     * `photos` (optionnel) affiche une série d'images sous le texte (ex. mode
     * d'emploi illustré pas à pas), chemins dans /public.
     */
    aSavoirSections?: {
      titre: Tx;
      contenu: Tx;
      video?: string;
      videoPortrait?: boolean;
      photos?: string[];
      /** Ajoute le bouton « calendrier du jacuzzi » (lien de séjour requis). */
      action?: "jacuzzi";
    }[];
    /** Électroménager, en étiquettes. */
    electromenager: string[];
    reglementInterieur: ReglementInterieur;
    /** Consigne poubelles affichée sur la page Départ. Optionnel : si absent (ex.
     * quand un accordéon « Local poubelles » le détaille déjà), la carte n'apparaît pas. */
    poubelles?: Tx;
    /** Photo optionnelle du point de collecte (conteneurs de rue, local…). */
    poubellesPhoto?: string;
    /** Vidéo optionnelle (ex. chemin jusqu'au local poubelles), affichée sur la page Départ. */
    poubellesVideo?: string;
    poubellesVideoPortrait?: boolean;
    animaux: Tx;
  };

  equipements: string[];
  menageEnSejour: Tx;

  depart: {
    horaire: Tx;
    instructions: Tx[];
    /** Photo affichée sous la checklist de départ (ex. boîte aux lettres où déposer les clés). */
    instructionsPhoto?: string;
    /** Légende de la photo de départ (optionnelle). */
    instructionsPhotoLegende?: Tx;
    /**
     * Départ tardif optionnel : un texte d'explication + des options horaires
     * avec leur lien de paiement (ex. Stripe). Affiché en bloc cliquable sur la
     * page Départ. Si absent, la section n'apparaît pas. Avec `options: []`,
     * seul le texte s'affiche (départ tardif sur demande, sans lien).
     */
    departTardif?: {
      texte: Tx;
      options: { heure: string; url: string }[];
    };
  };

  quartier: {
    aPied: string[];
    note: Tx;
  };

  autourDeMoi: {
    /** Catégories affichées dans l'ordre du tableau. */
    categories: CategorySection[];
    coupDeCoeur: Tx;
  };

  numerosUtiles: {
    contact: { nom: string; tel: string };
    note: Tx;
    urgences: { samu: string; police: string; pompiers: string; europeen: string };
  };
}
