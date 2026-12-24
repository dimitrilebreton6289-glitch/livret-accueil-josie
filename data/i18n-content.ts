/**
 * Traductions du CONTENU des logements (textes rédigés en français).
 *
 * Clé = le texte français EXACT tel qu'écrit dans data/logements/*.ts
 * Valeur = ses traductions. Si une langue manque, le français est affiché.
 *
 * Les noms propres (Edulis, Lidl, Le Sélect…) ne sont pas traduits :
 * il suffit de ne pas les lister ici.
 */
import { STYQR_CONTENT } from "./i18n-styqr";

export type Tr = { en?: string; de?: string; es?: string; it?: string };

export const BASE_CONTENT: Record<string, Tr> = {
  "En cas d'oubli des clés, le déplacement ou l'intervention d'un serrurier vous sera facturé.": {
    en: "If you forget the keys, the call-out or the locksmith's work will be charged to you.",
    de: "Wenn Sie die Schlüssel vergessen, wird Ihnen die Anfahrt oder der Einsatz eines Schlüsseldienstes berechnet.",
    es: "Si olvida las llaves, se le facturará el desplazamiento o la intervención de un cerrajero.",
    it: "Se dimenticate le chiavi, l'uscita o l'intervento di un fabbro vi saranno addebitati.",
  },
  // ------------------------------------------ Houlgate 1 — étapes d'arrivée
  "Rendez-vous au 23 rue des Bains, à Houlgate.": {
    en: "Meet at 23 rue des Bains, in Houlgate.",
    de: "Treffpunkt: 23 rue des Bains, in Houlgate.",
    es: "Punto de encuentro: 23 rue des Bains, en Houlgate.",
    it: "Appuntamento al 23 rue des Bains, a Houlgate.",
  },
  "Poussez la porte bleue à côté du restaurant. Il n'y a ni clé ni badge pour cette porte : il suffit de la pousser pour entrer.": {
    en: "Push open the blue door next to the restaurant. There is no key or badge for this door — just push it to enter.",
    de: "Drücken Sie die blaue Tür neben dem Restaurant auf. Für diese Tür gibt es weder Schlüssel noch Chip — einfach aufdrücken und eintreten.",
    es: "Empuje la puerta azul junto al restaurante. No hay llave ni tarjeta para esta puerta: basta con empujarla para entrar.",
    it: "Spingete la porta blu accanto al ristorante. Non serve né chiave né badge per questa porta: basta spingerla per entrare.",
  },
  "Dirigez-vous au fond du couloir, puis montez au 2ᵉ étage.": {
    en: "Go to the end of the hallway, then up to the 2nd floor.",
    de: "Gehen Sie bis zum Ende des Flurs und dann hinauf in den 2. Stock.",
    es: "Diríjase al fondo del pasillo y suba a la 2.ª planta.",
    it: "Andate in fondo al corridoio, poi salite al 2° piano.",
  },
  "Dirigez-vous au fond du couloir, puis montez au 3ᵉ étage.": {
    en: "Go to the end of the hallway, then up to the 3rd floor.",
    de: "Gehen Sie bis zum Ende des Flurs und dann hinauf in den 3. Stock.",
    es: "Diríjase al fondo del pasillo y suba a la 3.ª planta.",
    it: "Andate in fondo al corridoio, poi salite al 3° piano.",
  },
  "Au 3ᵉ étage, dirigez-vous vers la porte numéro 3.": {
    en: "On the 3rd floor, head to door number 3.",
    de: "Gehen Sie im 3. Stock zur Tür Nummer 3.",
    es: "En la 3.ª planta, diríjase a la puerta número 3.",
    it: "Al 3° piano, dirigetevi verso la porta numero 3.",
  },
  "Au 3ᵉ étage, dirigez-vous vers la porte numéro 4.": {
    en: "On the 3rd floor, head to door number 4.",
    de: "Gehen Sie im 3. Stock zur Tür Nummer 4.",
    es: "En la 3.ª planta, diríjase a la puerta número 4.",
    it: "Al 3° piano, dirigetevi verso la porta numero 4.",
  },
  "Au 2ᵉ étage, dirigez-vous vers la porte numéro 1.": {
    en: "On the 2nd floor, head to door number 1.",
    de: "Gehen Sie im 2. Stock zur Tür Nummer 1.",
    es: "En la 2.ª planta, diríjase a la puerta número 1.",
    it: "Al 2° piano, dirigetevi verso la porta numero 1.",
  },
  "Au 2ᵉ étage, dirigez-vous vers la porte numéro 2.": {
    en: "On the 2nd floor, head to door number 2.",
    de: "Gehen Sie im 2. Stock zur Tür Nummer 2.",
    es: "En la 2.ª planta, diríjase a la puerta número 2.",
    it: "Al 2° piano, dirigetevi verso la porta numero 2.",
  },
  "Une boîte à clés se trouve à côté de cette porte. Composez le code reçu par message dans la conversation, puis ouvrez-la comme le montre la vidéo ci-dessous et prenez la clé.": {
    en: "A key box is next to this door. Enter the code sent to you by message in the conversation, then open it as shown in the video below and take the key.",
    de: "Neben dieser Tür befindet sich ein Schlüsselkasten. Geben Sie den Code ein, den Sie per Nachricht im Chat erhalten haben, öffnen Sie ihn wie im Video unten gezeigt und nehmen Sie den Schlüssel.",
    es: "Junto a esta puerta hay una caja de llaves. Introduzca el código recibido por mensaje en la conversación, ábrala como se muestra en el vídeo de abajo y coja la llave.",
    it: "Accanto a questa porta si trova una cassetta delle chiavi. Componete il codice ricevuto tramite messaggio nella conversazione, apritela come mostrato nel video qui sotto e prendete la chiave.",
  },
  "Ouvrez la porte avec la clé.": {
    en: "Open the door with the key.",
    de: "Öffnen Sie die Tür mit dem Schlüssel.",
    es: "Abra la puerta con la llave.",
    it: "Aprite la porta con la chiave.",
  },
  "Bienvenue et bon séjour ! 🌊": {
    en: "Welcome, and enjoy your stay! 🌊",
    de: "Willkommen und einen schönen Aufenthalt! 🌊",
    es: "¡Bienvenido y feliz estancia! 🌊",
    it: "Benvenuti e buon soggiorno! 🌊",
  },
  // ---------------------------------------------------- Houlgate (compléments)
  "Les conteneurs à déchets se trouvent au bord de la rue, devant le Square Claude Debussy, à environ 2 minutes à pied du logement (voir la photo ci-dessous). Merci d'y déposer vos déchets ménagers, en sac fermé, pendant et à la fin de votre séjour.\n🍷 Le verre ne se met pas dans ces conteneurs : déposez-le dans la borne à verre située rue d'Axbridge, à environ 2 minutes à pied (vers le haut de la rue des Bains, côté mer).": {
    en: "The waste containers are on the roadside, in front of Square Claude Debussy, about a 2-minute walk from the flat (see the photo below). Please dispose of your household waste there, in a closed bag, during and at the end of your stay.\n🍷 Glass does not go in these containers: drop it in the glass bank on Rue d'Axbridge, about a 2-minute walk away (toward the top of Rue des Bains, on the sea side).",
    de: "Die Abfallcontainer stehen am Straßenrand, vor dem Square Claude Debussy, etwa 2 Gehminuten von der Wohnung entfernt (siehe Foto unten). Bitte entsorgen Sie dort Ihren Hausmüll in einem geschlossenen Beutel, während und am Ende Ihres Aufenthalts.\n🍷 Glas gehört nicht in diese Container: Werfen Sie es in den Glascontainer in der Rue d'Axbridge, etwa 2 Gehminuten entfernt (Richtung oberes Ende der Rue des Bains, zur Meerseite).",
    es: "Los contenedores de residuos están al borde de la calle, frente al Square Claude Debussy, a unos 2 minutos a pie del alojamiento (vea la foto de abajo). Deposite allí sus residuos domésticos, en una bolsa cerrada, durante y al final de su estancia.\n🍷 El vidrio no va en estos contenedores: deposítelo en el contenedor de vidrio de la Rue d'Axbridge, a unos 2 minutos a pie (hacia la parte alta de la Rue des Bains, del lado del mar).",
    it: "I contenitori dei rifiuti si trovano a bordo strada, davanti allo Square Claude Debussy, a circa 2 minuti a piedi dall'alloggio (vedi la foto qui sotto). Depositate lì i vostri rifiuti domestici, in un sacchetto chiuso, durante e alla fine del soggiorno.\n🍷 Il vetro non va in questi contenitori: gettatelo nella campana del vetro in Rue d'Axbridge, a circa 2 minuti a piedi (verso la parte alta della Rue des Bains, lato mare).",
  },
  "Église Saint-Aubin (~4 min)": {
    en: "Saint-Aubin church (~4 min)",
    de: "Kirche Saint-Aubin (~4 Min.)",
    es: "Iglesia Saint-Aubin (~4 min)",
    it: "Chiesa Saint-Aubin (~4 min)",
  },
  "📶 WiFi": {
    en: "📶 Wi-Fi",
    de: "📶 WLAN",
    es: "📶 Wifi",
    it: "📶 Wi-Fi",
  },
  "🚶 2ᵉ étage sans ascenseur": {
    en: "🚶 2nd floor, no lift",
    de: "🚶 2. Stock ohne Aufzug",
    es: "🚶 2ª planta sin ascensor",
    it: "🚶 2º piano senza ascensore",
  },
  "🚶 3ᵉ étage sans ascenseur": {
    en: "🚶 3rd floor, no lift",
    de: "🚶 3. Stock ohne Aufzug",
    es: "🚶 3ª planta sin ascensor",
    it: "🚶 3º piano senza ascensore",
  },
  "🛁 Salle d'eau": {
    en: "🛁 Shower room",
    de: "🛁 Duschbad",
    es: "🛁 Cuarto de baño",
    it: "🛁 Bagno",
  },
  "Congélateur": {
    en: "Freezer",
    de: "Gefrierschrank",
    es: "Congelador",
    it: "Congelatore",
  },
  "Canapé-lit (140 × 190)": {
    en: "Sofa bed (140 × 190)",
    de: "Schlafsofa (140 × 190)",
    es: "Sofá cama (140 × 190)",
    it: "Divano letto (140 × 190)",
  },
  "Canapé-lit d'appoint (140 × 190)": {
    en: "Extra sofa bed (140 × 190)",
    de: "Zusätzliches Schlafsofa (140 × 190)",
    es: "Sofá cama de apoyo (140 × 190)",
    it: "Divano letto aggiuntivo (140 × 190)",
  },
  "Montez jusqu'au 2ᵉ étage, à la porte du logement « Houlgate 1 ».": {
    en: "Go up to the 2nd floor, to the door of the “Houlgate 1” apartment.",
    de: "Gehen Sie hinauf in den 2. Stock, zur Tür der Wohnung „Houlgate 1“.",
    es: "Suba a la 2.ª planta, hasta la puerta del alojamiento «Houlgate 1».",
    it: "Salite al 2º piano, alla porta dell'alloggio «Houlgate 1».",
  },
  "Montez jusqu'au 2ᵉ étage, à la porte du logement « Houlgate 2 ».": {
    en: "Go up to the 2nd floor, to the door of the “Houlgate 2” apartment.",
    de: "Gehen Sie hinauf in den 2. Stock, zur Tür der Wohnung „Houlgate 2“.",
    es: "Suba a la 2.ª planta, hasta la puerta del alojamiento «Houlgate 2».",
    it: "Salite al 2º piano, alla porta dell'alloggio «Houlgate 2».",
  },
  "Montez jusqu'au 3ᵉ étage, à la porte du logement « Houlgate 3 ».": {
    en: "Go up to the 3rd floor, to the door of the “Houlgate 3” apartment.",
    de: "Gehen Sie hinauf in den 3. Stock, zur Tür der Wohnung „Houlgate 3“.",
    es: "Suba a la 3.ª planta, hasta la puerta del alojamiento «Houlgate 3».",
    it: "Salite al 3º piano, alla porta dell'alloggio «Houlgate 3».",
  },
  "Montez jusqu'au 3ᵉ étage, à la porte du logement « Houlgate 4 ».": {
    en: "Go up to the 3rd floor, to the door of the “Houlgate 4” apartment.",
    de: "Gehen Sie hinauf in den 3. Stock, zur Tür der Wohnung „Houlgate 4“.",
    es: "Suba a la 3.ª planta, hasta la puerta del alojamiento «Houlgate 4».",
    it: "Salite al 3º piano, alla porta dell'alloggio «Houlgate 4».",
  },
  // ---------------------------------------------------------------- Arrivée
  "À partir de 16h": {
    en: "From 4 p.m.",
    de: "Ab 16 Uhr",
    es: "A partir de las 16 h",
    it: "Dalle 16",
  },
  "Entrée indépendante, depuis une rue calme à sens unique": {
    en: "Independent entrance, from a quiet one-way street",
    de: "Eigener Eingang, von einer ruhigen Einbahnstraße",
    es: "Entrada independiente, desde una calle tranquila de sentido único",
    it: "Ingresso indipendente, da una via tranquilla a senso unico",
  },
  "Clés dans une boîte à clé sécurisée à code, près de l'entrée": {
    en: "Keys in a secure code lockbox, near the entrance",
    de: "Schlüssel in einem gesicherten Code-Schlüsselkasten am Eingang",
    es: "Llaves en una caja de seguridad con código, junto a la entrada",
    it: "Chiavi in una cassetta di sicurezza con codice, vicino all'ingresso",
  },
  "Dirigez-vous vers le poteau rouge à gauche du portail : la boîte à clé s'y trouve. Composez le code, récupérez les clés, puis refermez la boîte et brouillez le code.":
    {
      en: "Head to the red post on the left of the gate: the key box is there. Enter the code, take the keys, then close the box and scramble the code.",
      de: "Gehen Sie zum roten Pfosten links vom Tor: dort befindet sich der Schlüsselkasten. Geben Sie den Code ein, nehmen Sie die Schlüssel, schließen Sie dann den Kasten und verstellen Sie den Code.",
      es: "Diríjase al poste rojo a la izquierda de la verja: allí está la caja de llaves. Introduzca el código, coja las llaves, luego cierre la caja y descomponga el código.",
      it: "Recatevi al pilastro rosso a sinistra del cancello: lì si trova la cassetta delle chiavi. Componete il codice, prendete le chiavi, poi richiudete la cassetta e azzerate il codice.",
    },
  "Au portail, ouvrez le cadenas avec la clé correspondante (celle de la photo), puis ouvrez le portail.":
    {
      en: "At the gate, open the padlock with the matching key (the one in the photo), then open the gate.",
      de: "Öffnen Sie am Tor das Vorhängeschloss mit dem passenden Schlüssel (dem auf dem Foto) und öffnen Sie dann das Tor.",
      es: "En la verja, abra el candado con la llave correspondiente (la de la foto) y luego abra la verja.",
      it: "Al cancello, aprite il lucchetto con la chiave corrispondente (quella della foto), poi aprite il cancello.",
    },
  "Ouvrez enfin la porte de la maison avec la grande clé.": {
    en: "Finally, open the front door of the house with the large key.",
    de: "Öffnen Sie schließlich die Haustür mit dem großen Schlüssel.",
    es: "Por último, abra la puerta de la casa con la llave grande.",
    it: "Infine, aprite la porta di casa con la chiave grande.",
  },
  "Stationnement gratuit et facile dans la rue, devant la maison ou à quelques mètres.":
    {
      en: "Free and easy street parking, in front of the house or a few metres away.",
      de: "Kostenloses und einfaches Parken auf der Straße, vor dem Haus oder wenige Meter entfernt.",
      es: "Aparcamiento gratuito y fácil en la calle, frente a la casa o a pocos metros.",
      it: "Parcheggio gratuito e facile in strada, davanti alla casa o a pochi metri.",
    },
  "Dépôt de bagages possible avant l'arrivée ou après le départ, sur demande.":
    {
      en: "Luggage drop-off possible before check-in or after check-out, on request.",
      de: "Gepäckaufbewahrung vor der Anreise oder nach der Abreise auf Anfrage möglich.",
      es: "Posibilidad de dejar el equipaje antes de la llegada o después de la salida, bajo petición.",
      it: "Possibilità di deposito bagagli prima dell'arrivo o dopo la partenza, su richiesta.",
    },
  "Cuisine entièrement équipée": {
    en: "Fully equipped kitchen",
    de: "Voll ausgestattete Küche",
    es: "Cocina totalmente equipada",
    it: "Cucina completamente attrezzata",
  },
  "Coin repas pour 4 personnes": {
    en: "Dining area for 4",
    de: "Essbereich für 4 Personen",
    es: "Zona de comedor para 4 personas",
    it: "Zona pranzo per 4 persone",
  },
  'Salon avec TV 55" 4K The Frame': {
    en: 'Living room with 55" 4K The Frame TV',
    de: 'Wohnzimmer mit 55" 4K The Frame TV',
    es: 'Salón con TV 55" 4K The Frame',
    it: 'Soggiorno con TV 55" 4K The Frame',
  },
  "WC indépendant": {
    en: "Separate toilet",
    de: "Separates WC",
    es: "Aseo independiente",
    it: "WC separato",
  },
  "Palier avec vestiaire": {
    en: "Landing with cloakroom",
    de: "Treppenabsatz mit Garderobe",
    es: "Rellano con guardarropa",
    it: "Pianerottolo con guardaroba",
  },
  "Chambre 1 — lit 160×200": {
    en: "Bedroom 1 — 160×200 bed",
    de: "Schlafzimmer 1 — Bett 160×200",
    es: "Dormitorio 1 — cama 160×200",
    it: "Camera 1 — letto 160×200",
  },
  "Chambre 2 — lit 140×200": {
    en: "Bedroom 2 — 140×200 bed",
    de: "Schlafzimmer 2 — Bett 140×200",
    es: "Dormitorio 2 — cama 140×200",
    it: "Camera 2 — letto 140×200",
  },
  "Salle de douche avec WC": {
    en: "Shower room with toilet",
    de: "Duschbad mit WC",
    es: "Cuarto de ducha con aseo",
    it: "Bagno con doccia e WC",
  },
  "Espace privatif sans vis-à-vis": {
    en: "Private outdoor space, not overlooked",
    de: "Privater Außenbereich ohne Einsicht",
    es: "Espacio exterior privado sin vistas de vecinos",
    it: "Spazio esterno privato senza dirimpettai",
  },
  "Table à manger": {
    en: "Dining table",
    de: "Esstisch",
    es: "Mesa de comedor",
    it: "Tavolo da pranzo",
  },
  "Barbecue au charbon de bois": {
    en: "Charcoal barbecue",
    de: "Holzkohlegrill",
    es: "Barbacoa de carbón",
    it: "Barbecue a carbone",
  },
  "Salon de jardin": {
    en: "Garden furniture set",
    de: "Gartenmöbel",
    es: "Mobiliario de jardín",
    it: "Salotto da giardino",
  },

  // ------------------------------------------------------------- Pratique
  "Draps fournis et lits faits": {
    en: "Linen provided and beds made",
    de: "Bettwäsche gestellt, Betten gemacht",
    es: "Ropa de cama incluida y camas hechas",
    it: "Lenzuola fornite e letti rifatti",
  },
  "Une serviette de toilette par personne": {
    en: "One towel per person",
    de: "Ein Handtuch pro Person",
    es: "Una toalla por persona",
    it: "Un asciugamano a persona",
  },
  "Lit parapluie à disposition": {
    en: "Travel cot available",
    de: "Reisebett verfügbar",
    es: "Cuna de viaje disponible",
    it: "Lettino da viaggio a disposizione",
  },
  "Lave-linge, fer à repasser et étendoir": {
    en: "Washing machine, iron and drying rack",
    de: "Waschmaschine, Bügeleisen und Wäscheständer",
    es: "Lavadora, plancha y tendedero",
    it: "Lavatrice, ferro da stiro e stendino",
  },
  "Le calme doit être respecté de 23h00 à 08h00.": {
    en: "Quiet hours from 11 p.m. to 8 a.m.",
    de: "Ruhezeit von 23:00 bis 08:00 Uhr.",
    es: "Se debe respetar el silencio de 23:00 a 8:00.",
    it: "Silenzio dalle 23:00 alle 08:00.",
  },
  "Tri sélectif. Merci de rassembler toutes les poubelles, salle de bain comprise, et de déposer le sac sur la terrasse au départ.":
    {
      en: "Waste sorting. Please gather all the rubbish, including the bathroom, and leave the bag on the terrace when you leave.",
      de: "Mülltrennung. Bitte sammeln Sie den gesamten Müll, auch aus dem Bad, und stellen Sie den Beutel bei der Abreise auf die Terrasse.",
      es: "Reciclaje selectivo. Por favor, reúna toda la basura, incluido el baño, y deje la bolsa en la terraza al salir.",
      it: "Raccolta differenziata. Si prega di raccogliere tutti i rifiuti, bagno compreso, e di lasciare il sacchetto sulla terrazza alla partenza.",
    },

  // -------------------------------------------------- Électroménager / équipements
  "Terrasse privée": { en: "Private terrace", de: "Private Terrasse", es: "Terraza privada", it: "Terrazza privata" },
  "Chambre avec lit king size et lavabo": { en: "Bedroom with king-size bed and washbasin", de: "Schlafzimmer mit Kingsize-Bett und Waschbecken", es: "Dormitorio con cama king size y lavabo", it: "Camera con letto king size e lavabo" },
  "Deux chambres avec un lit simple chacune": { en: "Two bedrooms with one single bed each", de: "Zwei Schlafzimmer mit je einem Einzelbett", es: "Dos dormitorios con una cama individual cada uno", it: "Due camere con un letto singolo ciascuna" },
  Four: { en: "Oven", de: "Backofen", es: "Horno", it: "Forno" },
  "Micro-ondes": {
    en: "Microwave",
    de: "Mikrowelle",
    es: "Microondas",
    it: "Microonde",
  },
  "Plaque vitrocéramique": {
    en: "Ceramic hob",
    de: "Ceran-Kochfeld",
    es: "Placa vitrocerámica",
    it: "Piano in vetroceramica",
  },
  "Réfrigérateur-congélateur": {
    en: "Fridge-freezer",
    de: "Kühl-Gefrierkombination",
    es: "Frigorífico-congelador",
    it: "Frigorifero-congelatore",
  },
  "Lave-vaisselle": {
    en: "Dishwasher",
    de: "Geschirrspüler",
    es: "Lavavajillas",
    it: "Lavastoviglie",
  },
  "Lave-linge": {
    en: "Washing machine",
    de: "Waschmaschine",
    es: "Lavadora",
    it: "Lavatrice",
  },
  Bouilloire: {
    en: "Kettle",
    de: "Wasserkocher",
    es: "Hervidor",
    it: "Bollitore",
  },
  "Grille-pain": {
    en: "Toaster",
    de: "Toaster",
    es: "Tostadora",
    it: "Tostapane",
  },
  "Machine Nespresso": {
    en: "Nespresso machine",
    de: "Nespresso-Maschine",
    es: "Cafetera Nespresso",
    it: "Macchina Nespresso",
  },
  "Appareil à raclette": {
    en: "Raclette grill",
    de: "Raclette-Gerät",
    es: "Aparato de raclette",
    it: "Apparecchio per raclette",
  },
  "Crêpe party": {
    en: "Crêpe maker",
    de: "Crêpe-Maker",
    es: "Crepera",
    it: "Crêpiera",
  },
  Chauffage: {
    en: "Heating",
    de: "Heizung",
    es: "Calefacción",
    it: "Riscaldamento",
  },
  "Eau chaude": {
    en: "Hot water",
    de: "Warmwasser",
    es: "Agua caliente",
    it: "Acqua calda",
  },
  "Sèche-cheveux": {
    en: "Hairdryer",
    de: "Haartrockner",
    es: "Secador de pelo",
    it: "Asciugacapelli",
  },
  "Fer à repasser": {
    en: "Iron",
    de: "Bügeleisen",
    es: "Plancha",
    it: "Ferro da stiro",
  },
  "TV 4K The Frame": {
    en: "4K The Frame TV",
    de: "4K The Frame TV",
    es: "TV 4K The Frame",
    it: "TV 4K The Frame",
  },
  WiFi: { en: "WiFi", de: "WLAN", es: "WiFi", it: "WiFi" },
  "Barbecue charbon": {
    en: "Charcoal barbecue",
    de: "Holzkohlegrill",
    es: "Barbacoa de carbón",
    it: "Barbecue a carbone",
  },
  "Mobilier de jardin": {
    en: "Garden furniture",
    de: "Gartenmöbel",
    es: "Mobiliario de jardín",
    it: "Mobili da giardino",
  },
  "Lit parapluie": {
    en: "Travel cot",
    de: "Reisebett",
    es: "Cuna de viaje",
    it: "Lettino da viaggio",
  },
  "Shampoing & gel douche": {
    en: "Shampoo & shower gel",
    de: "Shampoo & Duschgel",
    es: "Champú y gel de ducha",
    it: "Shampoo e bagnoschiuma",
  },
  "Linge de lit & serviettes": {
    en: "Bed linen & towels",
    de: "Bettwäsche & Handtücher",
    es: "Ropa de cama y toallas",
    it: "Biancheria da letto e asciugamani",
  },
  "Produits de base": {
    en: "Basic supplies",
    de: "Grundausstattung",
    es: "Productos básicos",
    it: "Prodotti di base",
  },
  "Stores occultants": {
    en: "Blackout blinds",
    de: "Verdunkelungsrollos",
    es: "Estores opacos",
    it: "Tende oscuranti",
  },
  "Cintres & rangement": {
    en: "Hangers & storage",
    de: "Kleiderbügel & Stauraum",
    es: "Perchas y almacenamiento",
    it: "Grucce e spazio per riporre",
  },
  "Entrée privée": {
    en: "Private entrance",
    de: "Privateingang",
    es: "Entrada privada",
    it: "Ingresso privato",
  },
  "Jardin clos privé": {
    en: "Private enclosed garden",
    de: "Privater umzäunter Garten",
    es: "Jardín privado vallado",
    it: "Giardino privato recintato",
  },

  // ------------------------------------------------------------- Départ
  "Besoin d'un ménage en cours de séjour ? Disponible en supplément, du lundi au jeudi de 8h à 15h. Contactez-nous.":
    {
      en: "Would you like cleaning during your stay? Available at extra cost, Monday to Thursday from 8 a.m. to 3 p.m. Contact us.",
      de: "Möchten Sie während Ihres Aufenthalts eine Reinigung? Gegen Aufpreis verfügbar, Montag bis Donnerstag von 8 bis 15 Uhr. Kontaktieren Sie uns.",
      es: "¿Desea una limpieza durante su estancia? Disponible con coste adicional, de lunes a jueves de 8 a 15 h. Contáctenos.",
      it: "Desidera una pulizia durante il soggiorno? Disponibile a pagamento, dal lunedì al giovedì dalle 8 alle 15. Contattateci.",
    },
  "Jusqu'à 10h": {
    en: "Until 10 a.m.",
    de: "Bis 10 Uhr",
    es: "Hasta las 10 h",
    it: "Fino alle 10",
  },
  "Rassembler les serviettes utilisées dans la salle de bain": {
    en: "Gather the used towels in the bathroom",
    de: "Benutzte Handtücher im Bad zusammenlegen",
    es: "Reunir las toallas usadas en el baño",
    it: "Raccogliere gli asciugamani usati in bagno",
  },
  "Rassembler toutes les poubelles (salle de bain comprise) et déposer le sac sur la terrasse":
    {
      en: "Gather all the rubbish (including the bathroom) and leave the bag on the terrace",
      de: "Den gesamten Müll (auch aus dem Bad) sammeln und den Beutel auf die Terrasse stellen",
      es: "Reunir toda la basura (incluido el baño) y dejar la bolsa en la terraza",
      it: "Raccogliere tutti i rifiuti (bagno compreso) e lasciare il sacchetto sulla terrazza",
    },
  "Éteindre les lumières et baisser les radiateurs": {
    en: "Turn off the lights and turn down the radiators",
    de: "Lichter ausschalten und Heizkörper herunterdrehen",
    es: "Apagar las luces y bajar los radiadores",
    it: "Spegnere le luci e abbassare i termosifoni",
  },
  "Bien verrouiller la porte d'entrée et le portillon": {
    en: "Lock the front door and the gate properly",
    de: "Haustür und Gartentür gut abschließen",
    es: "Cerrar bien la puerta de entrada y el portillo",
    it: "Chiudere bene la porta d'ingresso e il cancelletto",
  },
  "Remettre les clés dans la boîte à code": {
    en: "Put the keys back in the lockbox",
    de: "Schlüssel zurück in den Code-Kasten legen",
    es: "Devolver las llaves a la caja con código",
    it: "Rimettere le chiavi nella cassetta con codice",
  },

  // ------------------------------------------------------ Quartier (à pied)
  "Boulangerie": {
    en: "Bakery",
    de: "Bäckerei",
    es: "Panadería",
    it: "Panetteria",
  },
  "Pharmacie": {
    en: "Pharmacy",
    de: "Apotheke",
    es: "Farmacia",
    it: "Farmacia",
  },
  "Bureau de tabac": {
    en: "Tobacconist",
    de: "Tabakladen",
    es: "Estanco",
    it: "Tabaccheria",
  },
  "Supérette": {
    en: "Convenience store",
    de: "Mini-Supermarkt",
    es: "Tienda de barrio",
    it: "Minimarket",
  },
  "La plage et le centre-ville sont accessibles à pied en 15 à 20 minutes, ou en voiture.":
    {
      en: "The beach and town centre are a 15–20 minute walk away, or a short drive.",
      de: "Strand und Stadtzentrum sind in 15–20 Minuten zu Fuß oder mit dem Auto erreichbar.",
      es: "La playa y el centro están a 15–20 minutos a pie, o en coche.",
      it: "La spiaggia e il centro sono raggiungibili a piedi in 15–20 minuti, o in auto.",
    },

  // ------------------------------------------ Autour de moi — noms génériques
  "Grand marché du samedi matin": {
    en: "Saturday morning market",
    de: "Großer Samstagsmarkt",
    es: "Gran mercado del sábado",
    it: "Grande mercato del sabato mattina",
  },
  "Marché couvert (Les Halles)": {
    en: "Covered market (Les Halles)",
    de: "Markthalle (Les Halles)",
    es: "Mercado cubierto (Les Halles)",
    it: "Mercato coperto (Les Halles)",
  },
  "Arrêts de bus « Stade Dior »": {
    en: "“Stade Dior” bus stops",
    de: "Bushaltestellen „Stade Dior“",
    es: "Paradas de autobús «Stade Dior»",
    it: "Fermate dell'autobus «Stade Dior»",
  },
  "Gare SNCF de Granville": {
    en: "Granville train station",
    de: "Bahnhof Granville",
    es: "Estación de tren de Granville",
    it: "Stazione ferroviaria di Granville",
  },
  "Cars Nomad (bus régional)": {
    en: "Nomad coaches (regional bus)",
    de: "Nomad-Busse (Regionalbus)",
    es: "Autobuses Nomad (bus regional)",
    it: "Bus Nomad (autobus regionale)",
  },
  "Bureaux de tabac & presse": {
    en: "Tobacconists & newsagents",
    de: "Tabak- & Zeitungsläden",
    es: "Estancos y prensa",
    it: "Tabaccherie ed edicole",
  },
  "Station TotalEnergies": {
    en: "TotalEnergies station",
    de: "TotalEnergies-Tankstelle",
    es: "Estación TotalEnergies",
    it: "Stazione TotalEnergies",
  },
  "Station E.Leclerc": {
    en: "E.Leclerc station",
    de: "E.Leclerc-Tankstelle",
    es: "Estación E.Leclerc",
    it: "Stazione E.Leclerc",
  },
  "Croisière vers les îles Chausey": {
    en: "Cruise to the Chausey islands",
    de: "Bootsfahrt zu den Chausey-Inseln",
    es: "Crucero a las islas Chausey",
    it: "Crociera verso le isole Chausey",
  },

  // -------------------------------------- Autour de moi — descriptions
  "Cœur historique de la cité corsaire : remparts, ruelles pavées, église Notre-Dame et panoramas sur la mer.":
    {
      en: "Historic heart of the corsair city: ramparts, cobbled streets, Notre-Dame church and sea views.",
      de: "Historisches Herz der Korsarenstadt: Wälle, Kopfsteinpflastergassen, Notre-Dame-Kirche und Meerblick.",
      es: "Corazón histórico de la ciudad corsaria: murallas, callejuelas empedradas, iglesia Notre-Dame y vistas al mar.",
      it: "Cuore storico della città corsara: bastioni, vicoli acciottolati, chiesa di Notre-Dame e panorami sul mare.",
    },
  "Villa Les Rhumbs, maison d'enfance du couturier, face à la mer. Expositions haute-couture et jardins. Fermé le mardi.":
    {
      en: "Villa Les Rhumbs, the designer's childhood home, facing the sea. Haute-couture exhibitions and gardens. Closed on Tuesdays.",
      de: "Villa Les Rhumbs, das Elternhaus des Couturiers, mit Blick aufs Meer. Haute-Couture-Ausstellungen und Gärten. Dienstags geschlossen.",
      es: "Villa Les Rhumbs, casa de la infancia del modisto, frente al mar. Exposiciones de alta costura y jardines. Cerrado los martes.",
      it: "Villa Les Rhumbs, casa d'infanzia dello stilista, di fronte al mare. Mostre di alta moda e giardini. Chiuso il martedì.",
    },
  "Dans la Haute-Ville : peintures, livres et manuscrits du XXe siècle (Colette, Apollinaire…).":
    {
      en: "In the Upper Town: 20th-century paintings, books and manuscripts (Colette, Apollinaire…).",
      de: "In der Oberstadt: Gemälde, Bücher und Manuskripte des 20. Jahrhunderts (Colette, Apollinaire…).",
      es: "En la Ciudad Alta: pinturas, libros y manuscritos del siglo XX (Colette, Apollinaire…).",
      it: "Nella Città Alta: dipinti, libri e manoscritti del XX secolo (Colette, Apollinaire…).",
    },
  "Dans l'ancien corps de garde de la Haute-Ville : histoire maritime et patrimoine de la cité corsaire.":
    {
      en: "In the Upper Town's former guardhouse: maritime history and heritage of the corsair city.",
      de: "Im ehemaligen Wachhaus der Oberstadt: maritime Geschichte und Erbe der Korsarenstadt.",
      es: "En el antiguo cuerpo de guardia de la Ciudad Alta: historia marítima y patrimonio de la ciudad corsaria.",
      it: "Nell'antico corpo di guardia della Città Alta: storia marittima e patrimonio della città corsara.",
    },
  "Près du port : idéal pour planifier excursions, sorties guidées et croisières.":
    {
      en: "Near the port: ideal for planning trips, guided tours and cruises.",
      de: "In Hafennähe: ideal, um Ausflüge, Führungen und Bootstouren zu planen.",
      es: "Cerca del puerto: ideal para planificar excursiones, visitas guiadas y cruceros.",
      it: "Vicino al porto: ideale per organizzare escursioni, visite guidate e crociere.",
    },
  "L'incontournable « Monaco du Nord » : phare, sémaphore, bunkers et vue sur les îles Chausey. Magnifique au coucher du soleil.":
    {
      en: "The must-see “Monaco of the North”: lighthouse, signal station, bunkers and views of the Chausey islands. Stunning at sunset.",
      de: "Das unverzichtbare „Monaco des Nordens“: Leuchtturm, Signalstation, Bunker und Blick auf die Chausey-Inseln. Herrlich bei Sonnenuntergang.",
      es: "El imprescindible «Mónaco del Norte»: faro, semáforo, búnkeres y vistas a las islas Chausey. Magnífico al atardecer.",
      it: "L'immancabile «Monaco del Nord»: faro, semaforo, bunker e vista sulle isole Chausey. Splendido al tramonto.",
    },
  "Grand parc public verdoyant en plein cœur de Granville : balade nature, aires de jeux et petit parc animalier.":
    {
      en: "Large green public park in the heart of Granville: nature walks, playgrounds and a small animal park.",
      de: "Großer grüner öffentlicher Park im Herzen von Granville: Naturspaziergänge, Spielplätze und ein kleiner Tierpark.",
      es: "Gran parque público y verde en pleno centro de Granville: paseos por la naturaleza, zonas de juegos y un pequeño parque de animales.",
      it: "Grande parco pubblico verdeggiante nel cuore di Granville: passeggiate nella natura, aree giochi e un piccolo parco animali.",
    },
  "Archipel préservé à ~1h de bateau depuis la gare maritime. Plages de rêve, calme absolu, plus grand archipel d'Europe.":
    {
      en: "Unspoilt archipelago ~1h by boat from the ferry terminal. Dream beaches, total calm, the largest archipelago in Europe.",
      de: "Unberührtes Archipel, ~1 Std. mit dem Boot vom Fährterminal. Traumstrände, absolute Ruhe, größtes Archipel Europas.",
      es: "Archipiélago preservado a ~1 h en barco desde la estación marítima. Playas de ensueño, calma absoluta, el mayor archipiélago de Europa.",
      it: "Arcipelago incontaminato a ~1 h di barca dalla stazione marittima. Spiagge da sogno, calma assoluta, il più grande arcipelago d'Europa.",
    },
  "Chemin côtier le long des falaises : balades panoramiques entre la Pointe du Roc et Donville.":
    {
      en: "Coastal path along the cliffs: scenic walks between Pointe du Roc and Donville.",
      de: "Küstenweg entlang der Klippen: malerische Spaziergänge zwischen Pointe du Roc und Donville.",
      es: "Sendero costero por los acantilados: paseos panorámicos entre la Pointe du Roc y Donville.",
      it: "Sentiero costiero lungo le scogliere: passeggiate panoramiche tra la Pointe du Roc e Donville.",
    },
  "Jardin suspendu de la Villa Les Rhumbs, face à la mer. Roseraie et pergola fleurie, accès libre.":
    {
      en: "Hanging garden of Villa Les Rhumbs, facing the sea. Rose garden and flowery pergola, free entry.",
      de: "Hängender Garten der Villa Les Rhumbs mit Meerblick. Rosengarten und blühende Pergola, freier Eintritt.",
      es: "Jardín colgante de la Villa Les Rhumbs, frente al mar. Rosaleda y pérgola florida, acceso libre.",
      it: "Giardino pensile di Villa Les Rhumbs, di fronte al mare. Roseto e pergola fiorita, ingresso libero.",
    },
  "La plage centrale, au pied de la vieille ville : promenade Belle Époque et piscine d'eau de mer à marée basse.":
    {
      en: "The central beach, at the foot of the old town: Belle Époque promenade and seawater pool at low tide.",
      de: "Der zentrale Strand am Fuße der Altstadt: Belle-Époque-Promenade und Meerwasserbecken bei Ebbe.",
      es: "La playa central, al pie del casco antiguo: paseo Belle Époque y piscina de agua de mar con marea baja.",
      it: "La spiaggia centrale, ai piedi della città vecchia: passeggiata Belle Époque e piscina di acqua di mare con la bassa marea.",
    },
  "Juste à côté du port de plaisance, plus abritée. Pratique avant ou après une balade au port.":
    {
      en: "Right next to the marina, more sheltered. Handy before or after a stroll around the port.",
      de: "Direkt am Yachthafen, geschützter. Praktisch vor oder nach einem Spaziergang am Hafen.",
      es: "Junto al puerto deportivo, más resguardada. Práctica antes o después de un paseo por el puerto.",
      it: "Proprio accanto al porto turistico, più riparata. Comoda prima o dopo una passeggiata al porto.",
    },
  "Grande plage de sable familiale, juste au nord de Granville. Baignade surveillée l'été.":
    {
      en: "Large family-friendly sandy beach, just north of Granville. Supervised swimming in summer.",
      de: "Großer familienfreundlicher Sandstrand, nördlich von Granville. Bewachtes Baden im Sommer.",
      es: "Gran playa de arena familiar, justo al norte de Granville. Baño vigilado en verano.",
      it: "Ampia spiaggia di sabbia per famiglie, appena a nord di Granville. Balneazione sorvegliata in estate.",
    },
  "Charmante plage surveillée l'été, avec bassin de baignade à marée basse.": {
    en: "Charming beach, supervised in summer, with a tidal bathing pool.",
    de: "Reizender Strand, im Sommer bewacht, mit Gezeiten-Badebecken.",
    es: "Encantadora playa vigilada en verano, con piscina de baño en marea baja.",
    it: "Graziosa spiaggia sorvegliata in estate, con vasca balneare con la bassa marea.",
  },
  "Rue des Juifs — adresse intimiste très bien notée, cuisine moderne et soignée.":
    {
      en: "Rue des Juifs — intimate, highly rated spot, modern and refined cuisine.",
      de: "Rue des Juifs — intime, hoch bewertete Adresse, moderne und feine Küche.",
      es: "Rue des Juifs — local íntimo muy bien valorado, cocina moderna y cuidada.",
      it: "Rue des Juifs — locale intimo molto apprezzato, cucina moderna e curata.",
    },
  "Table bistronomique de référence, produits locaux et de la mer.": {
    en: "A benchmark bistronomic restaurant, local and seafood produce.",
    de: "Bistronomisches Spitzenrestaurant, regionale Produkte und Meeresfrüchte.",
    es: "Restaurante bistronómico de referencia, productos locales y del mar.",
    it: "Ristorante bistronomico di riferimento, prodotti locali e di mare.",
  },
  "Rue Lecampion — belle adresse, plats frais dans un cadre agréable.": {
    en: "Rue Lecampion — lovely spot, fresh dishes in a pleasant setting.",
    de: "Rue Lecampion — schöne Adresse, frische Gerichte in angenehmem Ambiente.",
    es: "Rue Lecampion — bonito local, platos frescos en un entorno agradable.",
    it: "Rue Lecampion — bell'indirizzo, piatti freschi in un ambiente piacevole.",
  },
  "Boulevard des Amiraux — huîtres et fruits de mer ultra-frais face au port.":
    {
      en: "Boulevard des Amiraux — ultra-fresh oysters and seafood facing the port.",
      de: "Boulevard des Amiraux — ultrafrische Austern und Meeresfrüchte mit Hafenblick.",
      es: "Boulevard des Amiraux — ostras y marisco ultrafrescos frente al puerto.",
      it: "Boulevard des Amiraux — ostriche e frutti di mare freschissimi di fronte al porto.",
    },
  "Rue des Juifs — sandwichs et encas haut de gamme faits maison, produits frais.":
    {
      en: "Rue des Juifs — premium homemade sandwiches and snacks, fresh produce.",
      de: "Rue des Juifs — hochwertige hausgemachte Sandwiches und Snacks, frische Zutaten.",
      es: "Rue des Juifs — bocadillos y aperitivos caseros de calidad, productos frescos.",
      it: "Rue des Juifs — panini e snack artigianali di qualità, prodotti freschi.",
    },
  "Impasse Alsace-Lorraine — burgers gourmands, tout près du centre.": {
    en: "Impasse Alsace-Lorraine — gourmet burgers, very close to the centre.",
    de: "Impasse Alsace-Lorraine — Gourmet-Burger, ganz nah am Zentrum.",
    es: "Impasse Alsace-Lorraine — hamburguesas gourmet, muy cerca del centro.",
    it: "Impasse Alsace-Lorraine — hamburger gourmet, vicinissimo al centro.",
  },
  "Rue du Conillot — réputé pour les meilleurs burgers artisanaux du coin.": {
    en: "Rue du Conillot — known for the best craft burgers around.",
    de: "Rue du Conillot — bekannt für die besten handwerklichen Burger der Gegend.",
    es: "Rue du Conillot — famoso por las mejores hamburguesas artesanales de la zona.",
    it: "Rue du Conillot — rinomato per i migliori hamburger artigianali della zona.",
  },
  "Rue du Port — excellentes pizzas artisanales, à emporter ou sur le pouce.": {
    en: "Rue du Port — excellent artisan pizzas, takeaway or on the go.",
    de: "Rue du Port — ausgezeichnete handwerkliche Pizzen, zum Mitnehmen oder für unterwegs.",
    es: "Rue du Port — excelentes pizzas artesanales, para llevar o sobre la marcha.",
    it: "Rue du Port — ottime pizze artigianali, da asporto o al volo.",
  },
  "Au coin de la rue, avenue des Matignon — café le matin, brasserie le midi, verre en fin de journée. Sans la voiture !":
    {
      en: "Around the corner on Avenue des Matignon — coffee in the morning, brasserie at lunch, a drink in the evening. No car needed!",
      de: "Um die Ecke an der Avenue des Matignon — Kaffee am Morgen, Brasserie mittags, ein Drink am Abend. Ohne Auto!",
      es: "A la vuelta de la esquina, en la Avenue des Matignon — café por la mañana, brasería al mediodía, una copa al final del día. ¡Sin coche!",
      it: "Dietro l'angolo, in Avenue des Matignon — caffè la mattina, brasserie a pranzo, un drink a fine giornata. Senza auto!",
    },
  "Rue Saint-Sauveur — bar à vins & tapas chaleureux, avec épicerie fine.": {
    en: "Rue Saint-Sauveur — cosy wine & tapas bar, with a deli.",
    de: "Rue Saint-Sauveur — gemütliche Wein- & Tapas-Bar mit Feinkostladen.",
    es: "Rue Saint-Sauveur — acogedor bar de vinos y tapas, con tienda gourmet.",
    it: "Rue Saint-Sauveur — accogliente wine bar & tapas, con gastronomia.",
  },
  "Café/bar sympa et bien placé pour se détendre en centre-ville.": {
    en: "Nice, well-located café/bar to relax in the town centre.",
    de: "Nettes, gut gelegenes Café/Bar zum Entspannen im Zentrum.",
    es: "Café/bar agradable y bien ubicado para relajarse en el centro.",
    it: "Simpatico caffè/bar ben posizionato per rilassarsi in centro.",
  },
  "Place Cambernon (Haute-Ville) — bar d'ambiance culturel : planches, concerts réguliers.":
    {
      en: "Place Cambernon (Upper Town) — lively cultural bar: sharing boards, regular concerts.",
      de: "Place Cambernon (Oberstadt) — stimmungsvolle Kulturbar: Platten, regelmäßige Konzerte.",
      es: "Place Cambernon (Ciudad Alta) — bar de ambiente cultural: tablas para compartir, conciertos habituales.",
      it: "Place Cambernon (Città Alta) — bar d'atmosfera culturale: taglieri, concerti regolari.",
    },
  "Face au port de plaisance — ambiance maritime décontractée, appréciée des locaux.":
    {
      en: "Facing the marina — relaxed maritime vibe, popular with locals.",
      de: "Mit Blick auf den Yachthafen — entspanntes maritimes Ambiente, bei Einheimischen beliebt.",
      es: "Frente al puerto deportivo — ambiente marinero relajado, apreciado por los locales.",
      it: "Di fronte al porto turistico — atmosfera marinara rilassata, apprezzata dalla gente del posto.",
    },
  "Place du Maréchal-Foch (complexe du Casino), face au Plat Gousset. Le club de la ville pour finir la nuit, généralement du jeudi au dimanche dès 22h30.":
    {
      en: "Place du Maréchal-Foch (Casino complex), facing Plat Gousset. The town's club to end the night, usually Thursday to Sunday from 10:30 p.m.",
      de: "Place du Maréchal-Foch (Casino-Komplex), gegenüber dem Plat Gousset. Der Club der Stadt zum Ausklang der Nacht, meist Donnerstag bis Sonntag ab 22:30 Uhr.",
      es: "Place du Maréchal-Foch (complejo del Casino), frente al Plat Gousset. La discoteca de la ciudad para terminar la noche, normalmente de jueves a domingo desde las 22:30.",
      it: "Place du Maréchal-Foch (complesso del Casinò), di fronte al Plat Gousset. Il club della città per finire la notte, di solito dal giovedì alla domenica dalle 22:30.",
    },
  "Cinéma de centre-ville (3 salles, 3D), boulevard d'Hauteserve. Films récents et art & essai.":
    {
      en: "Town-centre cinema (3 screens, 3D), Boulevard d'Hauteserve. Recent releases and arthouse films.",
      de: "Stadtkino (3 Säle, 3D), Boulevard d'Hauteserve. Aktuelle Filme und Arthouse.",
      es: "Cine del centro (3 salas, 3D), Boulevard d'Hauteserve. Estrenos recientes y cine de autor.",
      it: "Cinema del centro (3 sale, 3D), Boulevard d'Hauteserve. Film recenti e d'essai.",
    },
  "La scène culturelle majeure de Granville : concerts, théâtre et danse toute l'année.":
    {
      en: "Granville's major cultural venue: concerts, theatre and dance all year round.",
      de: "Granvilles wichtigste Kulturbühne: Konzerte, Theater und Tanz das ganze Jahr.",
      es: "El principal escenario cultural de Granville: conciertos, teatro y danza todo el año.",
      it: "Il principale palcoscenico culturale di Granville: concerti, teatro e danza tutto l'anno.",
    },
  "Face à la mer au Plat Gousset (place du Maréchal-Foch) : jeux, animations et restaurant avec vue.":
    {
      en: "Facing the sea at Plat Gousset (Place du Maréchal-Foch): games, entertainment and a restaurant with a view.",
      de: "Am Meer am Plat Gousset (Place du Maréchal-Foch): Spiele, Unterhaltung und Restaurant mit Aussicht.",
      es: "Frente al mar en Plat Gousset (Place du Maréchal-Foch): juegos, animación y restaurante con vistas.",
      it: "Di fronte al mare al Plat Gousset (Place du Maréchal-Foch): giochi, animazione e ristorante con vista.",
    },
  "Sur la Pointe du Roc (1 bd Vaufleury) : aquarium, féerie de coquillages et minéraux. Idéal en famille.":
    {
      en: "On Pointe du Roc (1 bd Vaufleury): aquarium, a wonderland of shells and minerals. Great for families.",
      de: "Auf der Pointe du Roc (1 bd Vaufleury): Aquarium, eine Märchenwelt aus Muscheln und Mineralien. Ideal für Familien.",
      es: "En la Pointe du Roc (1 bd Vaufleury): acuario, un mundo mágico de conchas y minerales. Ideal en familia.",
      it: "Sulla Pointe du Roc (1 bd Vaufleury): acquario, un mondo fiabesco di conchiglie e minerali. Ideale per le famiglie.",
    },
  "Départ de la gare maritime (port de Hérel) avec la Compagnie Jolie France. Réservez à l'avance en saison.":
    {
      en: "Departs from the ferry terminal (Hérel port) with Compagnie Jolie France. Book ahead in season.",
      de: "Abfahrt vom Fährterminal (Hafen Hérel) mit der Compagnie Jolie France. In der Saison im Voraus buchen.",
      es: "Salida desde la estación marítima (puerto de Hérel) con la Compagnie Jolie France. Reserve con antelación en temporada.",
      it: "Partenza dalla stazione marittima (porto di Hérel) con la Compagnie Jolie France. Prenotare in anticipo in alta stagione.",
    },
  "Au port de Hérel : char à voile, catamaran, paddle, kayak, longe-côte… Locations et stages.":
    {
      en: "At Hérel port: land sailing, catamaran, paddleboard, kayak, sea walking… Rentals and courses.",
      de: "Am Hafen Hérel: Strandsegeln, Katamaran, SUP, Kajak, Küstenwandern… Verleih und Kurse.",
      es: "En el puerto de Hérel: carro a vela, catamarán, paddle, kayak, marcha acuática… Alquileres y cursos.",
      it: "Al porto di Hérel: carro a vela, catamarano, paddle, kayak, longe-côte… Noleggi e corsi.",
    },
  "Avenue des Matignon, à 3 min à pied — pain frais, viennoiseries du matin et formules sandwichs le midi.":
    {
      en: "Avenue des Matignon, a 3-min walk — fresh bread, morning pastries and lunch sandwich deals.",
      de: "Avenue des Matignon, 3 Min. zu Fuß — frisches Brot, Frühstücksgebäck und Sandwich-Menüs mittags.",
      es: "Avenue des Matignon, a 3 min a pie — pan fresco, bollería por la mañana y menús de bocadillos al mediodía.",
      it: "Avenue des Matignon, a 3 min a piedi — pane fresco, viennoiserie al mattino e menù sandwich a pranzo.",
    },
  "Rue Couraye — l'artisan boucher de référence à Granville, réputé pour ses viandes et préparations.":
    {
      en: "Rue Couraye — Granville's go-to artisan butcher, renowned for its meats and prepared dishes.",
      de: "Rue Couraye — der renommierte Metzger in Granville, bekannt für Fleisch und Spezialitäten.",
      es: "Rue Couraye — el carnicero artesano de referencia en Granville, famoso por sus carnes y preparaciones.",
      it: "Rue Couraye — il macellaio artigiano di riferimento a Granville, rinomato per carni e preparazioni.",
    },
  "Rue Couraye — très bonne boucherie-charcuterie artisanale.": {
    en: "Rue Couraye — very good artisan butcher and deli.",
    de: "Rue Couraye — sehr gute handwerkliche Metzgerei und Feinkost.",
    es: "Rue Couraye — muy buena carnicería-charcutería artesanal.",
    it: "Rue Couraye — ottima macelleria-salumeria artigianale.",
  },
  "« La Flûte Gana » — boulangerie-pâtisserie traditionnelle, pain et viennoiseries.":
    {
      en: "“La Flûte Gana” — traditional bakery-patisserie, bread and pastries.",
      de: "„La Flûte Gana“ — traditionelle Bäckerei-Konditorei, Brot und Gebäck.",
      es: "«La Flûte Gana» — panadería-pastelería tradicional, pan y bollería.",
      it: "«La Flûte Gana» — panetteria-pasticceria tradizionale, pane e viennoiserie.",
    },
  "Pain, gâteaux et formules snacking le midi.": {
    en: "Bread, cakes and lunchtime snack deals.",
    de: "Brot, Kuchen und Snack-Menüs mittags.",
    es: "Pan, pasteles y menús de snack al mediodía.",
    it: "Pane, dolci e menù snack a pranzo.",
  },
  "Juste en face, rue du Vieux Moulin — supérette d'ultra-proximité pour les courses de dernière minute.":
    {
      en: "Right opposite, Rue du Vieux Moulin — ultra-local convenience store for last-minute shopping.",
      de: "Direkt gegenüber, Rue du Vieux Moulin — Mini-Supermarkt für Einkäufe in letzter Minute.",
      es: "Justo enfrente, Rue du Vieux Moulin — tienda de ultraproximidad para compras de última hora.",
      it: "Proprio di fronte, Rue du Vieux Moulin — minimarket di prossimità per la spesa dell'ultimo minuto.",
    },
  "Avenue Aristide Briand — le plus proche du logement, pratique et rapide.": {
    en: "Avenue Aristide Briand — the closest to the property, handy and quick.",
    de: "Avenue Aristide Briand — am nächsten zur Unterkunft, praktisch und schnell.",
    es: "Avenue Aristide Briand — el más cercano al alojamiento, práctico y rápido.",
    it: "Avenue Aristide Briand — il più vicino all'alloggio, pratico e veloce.",
  },
  "Courses d'appoint, ouvert tard et le dimanche matin.": {
    en: "Top-up shopping, open late and on Sunday mornings.",
    de: "Ergänzungseinkäufe, lange und sonntagvormittags geöffnet.",
    es: "Compras de complemento, abierto hasta tarde y los domingos por la mañana.",
    it: "Spesa veloce, aperto fino a tardi e la domenica mattina.",
  },
  "Autre supérette de proximité, près du port.": {
    en: "Another convenience store nearby, close to the port.",
    de: "Weiterer Mini-Supermarkt in der Nähe, beim Hafen.",
    es: "Otra tienda de proximidad, cerca del puerto.",
    it: "Altro minimarket di zona, vicino al porto.",
  },
  "Grand hypermarché de la zone commerciale (Yquelon), avec station-service. Pour les grosses courses.":
    {
      en: "Large hypermarket in the retail park (Yquelon), with a petrol station. For the big shop.",
      de: "Großer Hypermarkt im Gewerbegebiet (Yquelon), mit Tankstelle. Für den Großeinkauf.",
      es: "Gran hipermercado en la zona comercial (Yquelon), con gasolinera. Para la compra grande.",
      it: "Grande ipermercato nella zona commerciale (Yquelon), con stazione di servizio. Per la spesa grande.",
    },
  "Avenue des Matignon, à deux pas — bonne adresse de quartier pour de jolies bouteilles et des spécialités locales à offrir ou partager.":
    {
      en: "Avenue des Matignon, just steps away — a good local spot for nice bottles and local specialities to give or share.",
      de: "Avenue des Matignon, nur wenige Schritte entfernt — gute Adresse im Viertel für schöne Flaschen und lokale Spezialitäten zum Verschenken oder Teilen.",
      es: "Avenue des Matignon, a dos pasos — buena dirección de barrio para bonitas botellas y especialidades locales para regalar o compartir.",
      it: "Avenue des Matignon, a due passi — buon indirizzo di quartiere per belle bottiglie e specialità locali da regalare o condividere.",
    },
  "Le rendez-vous de la semaine, au Cours Jonville et sous les halles : produits de la mer, primeurs, fromages, circuits courts.":
    {
      en: "The week's highlight, on Cours Jonville and under the covered market: seafood, fresh produce, cheeses, local farmers.",
      de: "Der Wochenhöhepunkt, am Cours Jonville und in der Markthalle: Meeresfrüchte, Obst & Gemüse, Käse, regionale Erzeuger.",
      es: "La cita de la semana, en el Cours Jonville y bajo el mercado cubierto: productos del mar, frutas y verduras, quesos, circuitos cortos.",
      it: "L'appuntamento della settimana, al Cours Jonville e sotto il mercato coperto: prodotti del mare, frutta e verdura, formaggi, filiera corta.",
    },
  "Halle historique de 1936, en plein centre : commerçants de bouche et producteurs locaux.":
    {
      en: "Historic 1936 market hall, in the centre: food stalls and local producers.",
      de: "Historische Markthalle von 1936, im Zentrum: Lebensmittelhändler und lokale Erzeuger.",
      es: "Mercado cubierto histórico de 1936, en pleno centro: comerciantes de alimentación y productores locales.",
      it: "Mercato coperto storico del 1936, in pieno centro: negozi alimentari e produttori locali.",
    },
  "À moins de 50 m, avenue des Matignon (deux arrêts) — pour rejoindre le centre-ville, le port ou la gare sans voiture.":
    {
      en: "Less than 50 m away, Avenue des Matignon (two stops) — to reach the town centre, port or station without a car.",
      de: "Weniger als 50 m entfernt, Avenue des Matignon (zwei Haltestellen) — um ohne Auto ins Zentrum, zum Hafen oder Bahnhof zu kommen.",
      es: "A menos de 50 m, Avenue des Matignon (dos paradas) — para llegar al centro, el puerto o la estación sin coche.",
      it: "A meno di 50 m, Avenue des Matignon (due fermate) — per raggiungere il centro, il porto o la stazione senza auto.",
    },
  "Ligne directe Paris-Montparnasse (~3h) et réseaux régionaux. Place Pierre Sémard.":
    {
      en: "Direct line to Paris-Montparnasse (~3h) and regional networks. Place Pierre Sémard.",
      de: "Direktverbindung nach Paris-Montparnasse (~3 Std.) und Regionalnetze. Place Pierre Sémard.",
      es: "Línea directa a París-Montparnasse (~3 h) y redes regionales. Place Pierre Sémard.",
      it: "Linea diretta per Parigi-Montparnasse (~3h) e reti regionali. Place Pierre Sémard.",
    },
  "Réseau de bus Nomad pour rejoindre Avranches, Coutances et les villages alentour.":
    {
      en: "Nomad bus network to reach Avranches, Coutances and nearby villages.",
      de: "Nomad-Busnetz nach Avranches, Coutances und in die umliegenden Dörfer.",
      es: "Red de autobuses Nomad para llegar a Avranches, Coutances y los pueblos cercanos.",
      it: "Rete di autobus Nomad per raggiungere Avranches, Coutances e i paesi vicini.",
    },
  "La plus proche du logement. Pharmacie de garde : composez le 3237.": {
    en: "The closest to the property. On-call pharmacy: dial 3237.",
    de: "Am nächsten zur Unterkunft. Notdienst-Apotheke: 3237 wählen.",
    es: "La más cercana al alojamiento. Farmacia de guardia: marque el 3237.",
    it: "La più vicina all'alloggio. Farmacia di turno: comporre il 3237.",
  },
  "Avenue du Maréchal Leclerc, juste à côté de la gare.": {
    en: "Avenue du Maréchal Leclerc, right next to the station.",
    de: "Avenue du Maréchal Leclerc, direkt am Bahnhof.",
    es: "Avenue du Maréchal Leclerc, junto a la estación.",
    it: "Avenue du Maréchal Leclerc, proprio accanto alla stazione.",
  },
  "Cours Jonville, en plein centre-ville.": {
    en: "Cours Jonville, right in the town centre.",
    de: "Cours Jonville, mitten im Zentrum.",
    es: "Cours Jonville, en pleno centro.",
    it: "Cours Jonville, in pieno centro.",
  },
  "Avenue de la Libération, à l'est de la ville.": {
    en: "Avenue de la Libération, east of town.",
    de: "Avenue de la Libération, östlich der Stadt.",
    es: "Avenue de la Libération, al este de la ciudad.",
    it: "Avenue de la Libération, a est della città.",
  },
  "À l'hypermarché (Yquelon) : carburant souvent moins cher.": {
    en: "At the hypermarket (Yquelon): often cheaper fuel.",
    de: "Beim Hypermarkt (Yquelon): oft günstigerer Kraftstoff.",
    es: "En el hipermercado (Yquelon): combustible a menudo más barato.",
    it: "All'ipermercato (Yquelon): carburante spesso più economico.",
  },
  "Laverie automatique en libre-service, en centre-ville. D'autres laveries se trouvent aussi avenue Aristide Briand, près du logement.":
    {
      en: "Self-service launderette in the town centre. Other launderettes are also on Avenue Aristide Briand, near the property.",
      de: "SB-Waschsalon im Zentrum. Weitere Waschsalons gibt es an der Avenue Aristide Briand, nahe der Unterkunft.",
      es: "Lavandería autoservicio en el centro. Hay otras lavanderías en la Avenue Aristide Briand, cerca del alojamiento.",
      it: "Lavanderia self-service in centro. Altre lavanderie si trovano anche in Avenue Aristide Briand, vicino all'alloggio.",
    },
  "Plusieurs bureaux de tabac et de presse avenue Aristide Briand (près du logement) et rue Couraye.":
    {
      en: "Several tobacconists and newsagents on Avenue Aristide Briand (near the property) and Rue Couraye.",
      de: "Mehrere Tabak- und Zeitungsläden an der Avenue Aristide Briand (nahe der Unterkunft) und der Rue Couraye.",
      es: "Varios estancos y quioscos de prensa en la Avenue Aristide Briand (cerca del alojamiento) y la Rue Couraye.",
      it: "Diverse tabaccherie ed edicole in Avenue Aristide Briand (vicino all'alloggio) e in Rue Couraye.",
    },
  "Les fruits de mer et le homard des îles Chausey, LA spécialité de Granville : à déguster face au port, par exemple à la Cabane sur mer (voir Restaurants).":
    {
      en: "Seafood and lobster from the Chausey islands, THE Granville speciality: enjoy it facing the port, for example at Cabane sur mer (see Restaurants).",
      de: "Meeresfrüchte und Hummer von den Chausey-Inseln, DIE Spezialität von Granville: am besten mit Hafenblick genießen, zum Beispiel in der Cabane sur mer (siehe Restaurants).",
      es: "El marisco y la langosta de las islas Chausey, LA especialidad de Granville: a degustar frente al puerto, por ejemplo en Cabane sur mer (ver Restaurantes).",
      it: "Frutti di mare e aragosta delle isole Chausey, LA specialità di Granville: da gustare di fronte al porto, ad esempio alla Cabane sur mer (vedi Ristoranti).",
    },

  // ----------------------------------------------------------- Numéros utiles
  "Disponible sur la conversation Airbnb ou par téléphone en cas de besoin.": {
    en: "Available via the Airbnb chat or by phone if needed.",
    de: "Bei Bedarf über den Airbnb-Chat oder telefonisch erreichbar.",
    es: "Disponible en el chat de Airbnb o por teléfono si lo necesita.",
    it: "Disponibile nella chat di Airbnb o per telefono in caso di necessità.",
  },

  // =================================================================
  // Caen / Vaugueux 2 — Autour de moi
  // =================================================================
  "Forteresse fondée par Guillaume le Conquérant vers 1060, l'une des plus vastes enceintes médiévales d'Europe. Remparts, jardins et belle vue sur la ville. Accès libre à l'enceinte, à ~5 min à pied. Tél. 02 31 30 47 60.":
    {
      en: "Fortress founded by William the Conqueror around 1060, one of the largest medieval enclosures in Europe. Ramparts, gardens and lovely views over the town. Free access to the grounds, a ~5 min walk. Tel. 02 31 30 47 60.",
      de: "Festung, um 1060 von Wilhelm dem Eroberer gegründet – eine der größten mittelalterlichen Anlagen Europas. Mauern, Gärten und schöner Blick über die Stadt. Freier Zugang zum Gelände, ~5 Min. zu Fuß. Tel. 02 31 30 47 60.",
      es: "Fortaleza fundada por Guillermo el Conquistador hacia 1060, uno de los recintos medievales más grandes de Europa. Murallas, jardines y bonitas vistas de la ciudad. Acceso libre al recinto, a ~5 min a pie. Tel. 02 31 30 47 60.",
      it: "Fortezza fondata da Guglielmo il Conquistatore verso il 1060, una delle più vaste cinte medievali d'Europa. Mura, giardini e bella vista sulla città. Accesso libero al recinto, a ~5 min a piedi. Tel. 02 31 30 47 60.",
    },
  "Joyau du gothique flamboyant au cœur de la ville, face au château. Clocher remarquable et chevet richement sculpté.":
    {
      en: "A flamboyant Gothic gem in the heart of the city, facing the castle. Remarkable bell tower and richly carved chevet.",
      de: "Ein Juwel der Flamboyantgotik im Herzen der Stadt, gegenüber der Burg. Bemerkenswerter Glockenturm und reich verzierter Chor.",
      es: "Joya del gótico flamígero en el corazón de la ciudad, frente al castillo. Campanario notable y cabecera ricamente esculpida.",
      it: "Gioiello del gotico fiammeggiante nel cuore della città, di fronte al castello. Campanile notevole e abside riccamente scolpita.",
    },
  "Esplanade Jean-Marie Louvel. Fondée par Guillaume le Conquérant, qui y repose. Magnifique abbatiale ; le bâtiment abrite aujourd'hui l'hôtel de ville.":
    {
      en: "Esplanade Jean-Marie Louvel. Founded by William the Conqueror, who is buried here. A magnificent abbey church; the building now houses the town hall.",
      de: "Esplanade Jean-Marie Louvel. Gegründet von Wilhelm dem Eroberer, der hier ruht. Prächtige Abteikirche; das Gebäude beherbergt heute das Rathaus.",
      es: "Esplanade Jean-Marie Louvel. Fundada por Guillermo el Conquistador, que reposa aquí. Magnífica iglesia abacial; el edificio alberga hoy el ayuntamiento.",
      it: "Esplanade Jean-Marie Louvel. Fondata da Guglielmo il Conquistatore, che vi riposa. Magnifica abbaziale; l'edificio ospita oggi il municipio.",
    },
  "Place Reine Mathilde. Fondée par la reine Mathilde, qui y est inhumée. Belle église romane et jardins, siège du Conseil régional. Tél. 02 31 06 98 98.":
    {
      en: "Place Reine Mathilde. Founded by Queen Matilda, who is buried here. Beautiful Romanesque church and gardens, seat of the Regional Council. Tel. 02 31 06 98 98.",
      de: "Place Reine Mathilde. Gegründet von Königin Mathilde, die hier bestattet ist. Schöne romanische Kirche und Gärten, Sitz des Regionalrats. Tel. 02 31 06 98 98.",
      es: "Place Reine Mathilde. Fundada por la reina Matilde, que está enterrada aquí. Bella iglesia románica y jardines, sede del Consejo Regional. Tel. 02 31 06 98 98.",
      it: "Place Reine Mathilde. Fondata dalla regina Matilde, che vi è sepolta. Bella chiesa romanica e giardini, sede del Consiglio regionale. Tel. 02 31 06 98 98.",
    },
  "Dans l'enceinte du château : histoire et patrimoine de la Normandie, des origines à nos jours.":
    {
      en: "Within the castle grounds: the history and heritage of Normandy, from its origins to the present day.",
      de: "Innerhalb der Burganlage: Geschichte und Kulturerbe der Normandie von den Anfängen bis heute.",
      es: "En el recinto del castillo: historia y patrimonio de Normandía, desde los orígenes hasta hoy.",
      it: "All'interno del castello: storia e patrimonio della Normandia, dalle origini ai giorni nostri.",
    },
  "L'une des plus anciennes maisons à pans de bois de Caen (XVe s.), rue de Geôle, à deux pas du château.":
    {
      en: "One of the oldest half-timbered houses in Caen (15th c.), on rue de Geôle, just steps from the castle.",
      de: "Eines der ältesten Fachwerkhäuser von Caen (15. Jh.), in der Rue de Geôle, nur wenige Schritte von der Burg.",
      es: "Una de las casas con entramado de madera más antiguas de Caen (s. XV), en la rue de Geôle, a dos pasos del castillo.",
      it: "Una delle più antiche case a graticcio di Caen (XV sec.), in rue de Geôle, a due passi dal castello.",
    },
  "Esplanade Général Eisenhower. Le grand musée pour la Paix : Seconde Guerre mondiale, Débarquement et Bataille de Normandie. Incontournable, à ~10 min en voiture. Tél. 02 31 06 06 45.":
    {
      en: "Esplanade Général Eisenhower. The great museum for Peace: WWII, the D-Day Landings and the Battle of Normandy. A must-see, ~10 min by car. Tel. 02 31 06 06 45.",
      de: "Esplanade Général Eisenhower. Das große Friedensmuseum: Zweiter Weltkrieg, Landung und Schlacht um die Normandie. Ein Muss, ~10 Min. mit dem Auto. Tel. 02 31 06 06 45.",
      es: "Esplanade Général Eisenhower. El gran museo por la Paz: Segunda Guerra Mundial, Desembarco y Batalla de Normandía. Imprescindible, a ~10 min en coche. Tel. 02 31 06 06 45.",
      it: "Esplanade Général Eisenhower. Il grande museo per la Pace: Seconda guerra mondiale, Sbarco e Battaglia di Normandia. Imperdibile, a ~10 min in auto. Tel. 02 31 06 06 45.",
    },
  "Dans le château : riche collection de peintures (XVe–XXe s.) et beau parc de sculptures. Entrée des collections permanentes gratuite. Tél. 02 31 30 47 60.":
    {
      en: "In the castle: a rich collection of paintings (15th–20th c.) and a fine sculpture park. Free entry to the permanent collections. Tel. 02 31 30 47 60.",
      de: "In der Burg: reiche Gemäldesammlung (15.–20. Jh.) und schöner Skulpturenpark. Freier Eintritt in die Dauerausstellungen. Tel. 02 31 30 47 60.",
      es: "En el castillo: rica colección de pinturas (s. XV–XX) y bonito parque de esculturas. Entrada gratuita a las colecciones permanentes. Tel. 02 31 30 47 60.",
      it: "Nel castello: ricca collezione di dipinti (XV–XX sec.) e bel parco di sculture. Ingresso gratuito alle collezioni permanenti. Tel. 02 31 30 47 60.",
    },
  "Arromanches et ses musées : la Côte de Nacre et le D-Day à 30–45 min de route.":
    {
      en: "Arromanches and its museums: the Côte de Nacre and D-Day, 30–45 min away by road.",
      de: "Arromanches und seine Museen: die Côte de Nacre und der D-Day, 30–45 Min. mit dem Auto.",
      es: "Arromanches y sus museos: la Côte de Nacre y el Día D, a 30–45 min en coche.",
      it: "Arromanches e i suoi musei: la Côte de Nacre e il D-Day, a 30–45 min di strada.",
    },
  "Au-dessus d'Omaha Beach : le cimetière américain de Normandie, lieu de mémoire saisissant. À ~1h de route. Tél. 02 31 51 62 00.":
    {
      en: "Above Omaha Beach: the Normandy American Cemetery, a deeply moving memorial site. About 1h away by road. Tel. 02 31 51 62 00.",
      de: "Oberhalb von Omaha Beach: der amerikanische Friedhof der Normandie, ein ergreifender Gedenkort. Etwa 1 Std. mit dem Auto. Tel. 02 31 51 62 00.",
      es: "Sobre Omaha Beach: el cementerio americano de Normandía, un lugar de memoria conmovedor. A ~1 h en coche. Tel. 02 31 51 62 00.",
      it: "Sopra Omaha Beach: il cimitero americano della Normandia, luogo della memoria toccante. A ~1 ora di strada. Tel. 02 31 51 62 00.",
    },
  "La célèbre merveille de l'Occident, son abbaye et sa baie. Une excursion à la journée, à ~1h15 de route.":
    {
      en: "The famous Wonder of the West, its abbey and its bay. A full-day trip, ~1h15 away by road.",
      de: "Das berühmte Wunder des Abendlandes, seine Abtei und seine Bucht. Ein Tagesausflug, ~1 Std. 15 Min. mit dem Auto.",
      es: "La célebre maravilla de Occidente, su abadía y su bahía. Una excursión de un día, a ~1 h 15 en coche.",
      it: "La celebre meraviglia dell'Occidente, la sua abbazia e la sua baia. Una gita di un giorno, a ~1h15 di strada.",
    },
  "Charmant port pittoresque : galeries d'art, le Vieux Bassin, les bateaux et les boutiques. À ~1h de Caen.":
    {
      en: "A charming, picturesque port: art galleries, the Vieux Bassin, boats and shops. About 1h from Caen.",
      de: "Ein charmanter, malerischer Hafen: Kunstgalerien, das Vieux Bassin, Boote und Geschäfte. Etwa 1 Std. von Caen.",
      es: "Encantador puerto pintoresco: galerías de arte, el Vieux Bassin, los barcos y las tiendas. A ~1 h de Caen.",
      it: "Incantevole porto pittoresco: gallerie d'arte, il Vieux Bassin, le barche e le botteghe. A ~1 ora da Caen.",
    },
  "Le port de plaisance en plein centre, à deux pas du logement : terrasses, balades le long des quais et marché du dimanche matin.":
    {
      en: "The marina right in the centre, just steps from the flat: terraces, strolls along the quays and the Sunday morning market.",
      de: "Der Yachthafen mitten im Zentrum, nur wenige Schritte von der Wohnung: Terrassen, Spaziergänge entlang der Kais und Sonntagvormittagsmarkt.",
      es: "El puerto deportivo en pleno centro, a dos pasos del alojamiento: terrazas, paseos por los muelles y mercado del domingo por la mañana.",
      it: "Il porto turistico in pieno centro, a due passi dall'alloggio: terrazze, passeggiate lungo le banchine e mercato della domenica mattina.",
    },
  "Place Blot. Jardin botanique gratuit, serres et collections : un havre de verdure à deux pas du centre. Tél. 02 31 30 48 38.":
    {
      en: "Place Blot. Free botanical garden, greenhouses and collections: a green haven just steps from the centre. Tel. 02 31 30 48 38.",
      de: "Place Blot. Kostenloser botanischer Garten, Gewächshäuser und Sammlungen: eine grüne Oase nahe dem Zentrum. Tel. 02 31 30 48 38.",
      es: "Place Blot. Jardín botánico gratuito, invernaderos y colecciones: un remanso verde a dos pasos del centro. Tel. 02 31 30 48 38.",
      it: "Place Blot. Giardino botanico gratuito, serre e collezioni: un'oasi di verde a due passi dal centro. Tel. 02 31 30 48 38.",
    },
  "Avenue de l'Amiral Mountbatten. Grand parc paysager de 17 ha près du Mémorial : roseraie, labyrinthe et animaux. Idéal en famille. Tél. 02 31 30 41 00.":
    {
      en: "Avenue de l'Amiral Mountbatten. A large 17-ha landscaped park near the Mémorial: rose garden, maze and animals. Great for families. Tel. 02 31 30 41 00.",
      de: "Avenue de l'Amiral Mountbatten. Großer 17-ha-Landschaftspark beim Mémorial: Rosengarten, Labyrinth und Tiere. Ideal für Familien. Tel. 02 31 30 41 00.",
      es: "Avenue de l'Amiral Mountbatten. Gran parque paisajístico de 17 ha cerca del Mémorial: rosaleda, laberinto y animales. Ideal en familia. Tel. 02 31 30 41 00.",
      it: "Avenue de l'Amiral Mountbatten. Grande parco paesaggistico di 17 ha vicino al Mémorial: roseto, labirinto e animali. Ideale in famiglia. Tel. 02 31 30 41 00.",
    },
  "Vaste prairie naturelle en plein cœur de ville, le long de l'Orne, avec l'hippodrome. Parfaite pour les balades et le jogging.":
    {
      en: "A vast natural meadow in the heart of the city, along the Orne, with the racecourse. Perfect for walks and jogging.",
      de: "Weite natürliche Wiese mitten in der Stadt, entlang der Orne, mit der Pferderennbahn. Perfekt für Spaziergänge und Jogging.",
      es: "Amplia pradera natural en pleno corazón de la ciudad, a lo largo del Orne, con el hipódromo. Perfecta para paseos y footing.",
      it: "Vasta prateria naturale nel cuore della città, lungo l'Orne, con l'ippodromo. Perfetta per passeggiate e jogging.",
    },
  "La plage la plus proche (~20 min) : grande plage de sable, casino et front de mer animé. Embarcadère des ferries vers l'Angleterre.":
    {
      en: "The closest beach (~20 min): a large sandy beach, casino and lively seafront. Ferry terminal to England.",
      de: "Der nächste Strand (~20 Min.): großer Sandstrand, Casino und lebhafte Strandpromenade. Fährhafen nach England.",
      es: "La playa más cercana (~20 min): gran playa de arena, casino y paseo marítimo animado. Embarcadero de ferris a Inglaterra.",
      it: "La spiaggia più vicina (~20 min): grande spiaggia di sabbia, casinò e lungomare animato. Imbarco dei traghetti per l'Inghilterra.",
    },
  "Promenade des Planches. La plage chic et ses parasols, à ~40 min : planches, villas et glamour. Tél. 02 31 14 40 00.":
    {
      en: "Promenade des Planches. The chic beach and its parasols, ~40 min away: boardwalk, villas and glamour. Tel. 02 31 14 40 00.",
      de: "Promenade des Planches. Der schicke Strand und seine Sonnenschirme, ~40 Min.: Holzpromenade, Villen und Glamour. Tel. 02 31 14 40 00.",
      es: "Promenade des Planches. La playa chic y sus sombrillas, a ~40 min: paseo de tablas, villas y glamur. Tel. 02 31 14 40 00.",
      it: "Promenade des Planches. La spiaggia chic e i suoi ombrelloni, a ~40 min: passerella, ville e glamour. Tel. 02 31 14 40 00.",
    },
  "Station balnéaire familiale de la Côte de Nacre, jolies villas Belle Époque.":
    {
      en: "A family seaside resort on the Côte de Nacre, with pretty Belle Époque villas.",
      de: "Familienfreundlicher Badeort an der Côte de Nacre mit hübschen Belle-Époque-Villen.",
      es: "Estación balnearia familiar de la Côte de Nacre, con bonitas villas Belle Époque.",
      it: "Località balneare per famiglie della Côte de Nacre, con graziose ville Belle Époque.",
    },
  "Plage agréable avec parc en bord de mer et centre de thalasso, à ~25 min.":
    {
      en: "A pleasant beach with a seafront park and a thalassotherapy centre, ~25 min away.",
      de: "Angenehmer Strand mit Park am Meer und Thalasso-Zentrum, ~25 Min. entfernt.",
      es: "Playa agradable con parque junto al mar y centro de talasoterapia, a ~25 min.",
      it: "Piacevole spiaggia con parco sul mare e centro talasso, a ~25 min.",
    },
  "Plage du Débarquement réputée pour ses huîtres et le Centre Juno Beach, à ~30 min.":
    {
      en: "A D-Day beach famous for its oysters and the Juno Beach Centre, ~30 min away.",
      de: "Landungsstrand, bekannt für seine Austern und das Juno Beach Centre, ~30 Min. entfernt.",
      es: "Playa del Desembarco famosa por sus ostras y el Centro Juno Beach, a ~30 min.",
      it: "Spiaggia dello Sbarco rinomata per le ostriche e il Juno Beach Centre, a ~30 min.",
    },
  "Bistrot de référence du quartier, au 12 rue Graindorge (juste à côté !). Cuisine du marché soignée, référencé au Guide Michelin. Réservation conseillée. Tél. 02 31 44 26 26.":
    {
      en: "The neighbourhood's standout bistro, at 12 rue Graindorge (right next door!). Refined market cuisine, listed in the Michelin Guide. Booking recommended. Tel. 02 31 44 26 26.",
      de: "Das Vorzeige-Bistro des Viertels, in der Rue Graindorge 12 (gleich nebenan!). Feine Marktküche, im Guide Michelin gelistet. Reservierung empfohlen. Tel. 02 31 44 26 26.",
      es: "El bistró de referencia del barrio, en 12 rue Graindorge (¡justo al lado!). Cuidada cocina de mercado, recomendado en la Guía Michelin. Se aconseja reservar. Tel. 02 31 44 26 26.",
      it: "Il bistrot di riferimento del quartiere, al 12 di rue Graindorge (proprio accanto!). Cucina di mercato curata, segnalato dalla Guida Michelin. Prenotazione consigliata. Tel. 02 31 44 26 26.",
    },
  "Table gastronomique étoilée, 37 quai François Mitterrand, face au port. L'adresse d'exception de Caen. Tél. 02 31 97 44 48.":
    {
      en: "A Michelin-starred gourmet restaurant, 37 quai François Mitterrand, facing the harbour. Caen's exceptional address. Tel. 02 31 97 44 48.",
      de: "Sterneprämiertes Gourmetrestaurant, 37 quai François Mitterrand, am Hafen. Die Ausnahmeadresse von Caen. Tel. 02 31 97 44 48.",
      es: "Restaurante gastronómico con estrella, 37 quai François Mitterrand, frente al puerto. La dirección de excepción de Caen. Tel. 02 31 97 44 48.",
      it: "Ristorante gastronomico stellato, 37 quai François Mitterrand, di fronte al porto. L'indirizzo d'eccezione di Caen. Tel. 02 31 97 44 48.",
    },
  "Cuisine italienne conviviale, 15 rue du Vaugueux, à deux pas du logement. Tél. 02 31 47 97 01.":
    {
      en: "Friendly Italian cuisine, 15 rue du Vaugueux, just steps from the flat. Tel. 02 31 47 97 01.",
      de: "Gemütliche italienische Küche, 15 rue du Vaugueux, nur wenige Schritte von der Wohnung. Tel. 02 31 47 97 01.",
      es: "Cocina italiana acogedora, 15 rue du Vaugueux, a dos pasos del alojamiento. Tel. 02 31 47 97 01.",
      it: "Cucina italiana conviviale, 15 rue du Vaugueux, a due passi dall'alloggio. Tel. 02 31 47 97 01.",
    },
  "Saveurs du Pays basque, 26 quai Vendeuvre, face au port de plaisance. Tél. 02 31 38 21 26.":
    {
      en: "Basque Country flavours, 26 quai Vendeuvre, facing the marina. Tel. 02 31 38 21 26.",
      de: "Aromen des Baskenlands, 26 quai Vendeuvre, gegenüber dem Yachthafen. Tel. 02 31 38 21 26.",
      es: "Sabores del País Vasco, 26 quai Vendeuvre, frente al puerto deportivo. Tel. 02 31 38 21 26.",
      it: "Sapori dei Paesi Baschi, 26 quai Vendeuvre, di fronte al porto turistico. Tel. 02 31 38 21 26.",
    },
  "Restaurant gastronomique réputé, 14 rue de Courtonne, près du port.": {
    en: "A renowned gourmet restaurant, 14 rue de Courtonne, near the harbour.",
    de: "Renommiertes Gourmetrestaurant, 14 rue de Courtonne, in Hafennähe.",
    es: "Reconocido restaurante gastronómico, 14 rue de Courtonne, cerca del puerto.",
    it: "Rinomato ristorante gastronomico, 14 rue de Courtonne, vicino al porto.",
  },
  "Cuisine maison dans une ambiance chaleureuse, 90 rue de Geôle. Tél. 02 31 15 28 79.":
    {
      en: "Homemade cooking in a warm setting, 90 rue de Geôle. Tel. 02 31 15 28 79.",
      de: "Hausgemachte Küche in gemütlicher Atmosphäre, 90 rue de Geôle. Tel. 02 31 15 28 79.",
      es: "Cocina casera en un ambiente acogedor, 90 rue de Geôle. Tel. 02 31 15 28 79.",
      it: "Cucina casalinga in un'atmosfera accogliente, 90 rue de Geôle. Tel. 02 31 15 28 79.",
    },
  "Bonne table de centre-ville, 3-5 rue Saint-Sauveur. Tél. 02 31 38 53 40.": {
    en: "A good city-centre restaurant, 3-5 rue Saint-Sauveur. Tel. 02 31 38 53 40.",
    de: "Gute Adresse im Stadtzentrum, 3-5 rue Saint-Sauveur. Tel. 02 31 38 53 40.",
    es: "Buena mesa en el centro, 3-5 rue Saint-Sauveur. Tel. 02 31 38 53 40.",
    it: "Buona tavola in centro, 3-5 rue Saint-Sauveur. Tel. 02 31 38 53 40.",
  },
  "Cuisine soignée, 11 place Saint-Sauveur, sur une jolie place du centre. Tél. 02 61 53 60 50.":
    {
      en: "Refined cuisine, 11 place Saint-Sauveur, on a pretty square in the centre. Tel. 02 61 53 60 50.",
      de: "Gepflegte Küche, 11 place Saint-Sauveur, an einem hübschen Platz im Zentrum. Tel. 02 61 53 60 50.",
      es: "Cocina cuidada, 11 place Saint-Sauveur, en una bonita plaza del centro. Tel. 02 61 53 60 50.",
      it: "Cucina curata, 11 place Saint-Sauveur, in una graziosa piazza del centro. Tel. 02 61 53 60 50.",
    },
  "Adresse gourmande, 15 rue Pemagnie, dans le centre historique. Tél. 02 31 93 39 43.":
    {
      en: "A gourmet address, 15 rue Pemagnie, in the historic centre. Tel. 02 31 93 39 43.",
      de: "Feinschmeckeradresse, 15 rue Pemagnie, in der historischen Altstadt. Tel. 02 31 93 39 43.",
      es: "Dirección gourmet, 15 rue Pemagnie, en el centro histórico. Tel. 02 31 93 39 43.",
      it: "Indirizzo goloso, 15 rue Pemagnie, nel centro storico. Tel. 02 31 93 39 43.",
    },
  "Cuisine italienne, 47 rue Saint-Sauveur. Tél. 02 31 50 35 35.": {
    en: "Italian cuisine, 47 rue Saint-Sauveur. Tel. 02 31 50 35 35.",
    de: "Italienische Küche, 47 rue Saint-Sauveur. Tel. 02 31 50 35 35.",
    es: "Cocina italiana, 47 rue Saint-Sauveur. Tel. 02 31 50 35 35.",
    it: "Cucina italiana, 47 rue Saint-Sauveur. Tel. 02 31 50 35 35.",
  },
  "Trattoria italienne conviviale, 45 rue Saint-Sauveur.": {
    en: "A friendly Italian trattoria, 45 rue Saint-Sauveur.",
    de: "Gemütliche italienische Trattoria, 45 rue Saint-Sauveur.",
    es: "Acogedora trattoria italiana, 45 rue Saint-Sauveur.",
    it: "Trattoria italiana conviviale, 45 rue Saint-Sauveur.",
  },
  "Sushis et cuisine japonaise, 36 rue des Jacobins. Tél. 02 31 74 26 64.": {
    en: "Sushi and Japanese cuisine, 36 rue des Jacobins. Tel. 02 31 74 26 64.",
    de: "Sushi und japanische Küche, 36 rue des Jacobins. Tel. 02 31 74 26 64.",
    es: "Sushi y cocina japonesa, 36 rue des Jacobins. Tel. 02 31 74 26 64.",
    it: "Sushi e cucina giapponese, 36 rue des Jacobins. Tel. 02 31 74 26 64.",
  },
  "Restaurant asiatique thaï, 12 rue du 11 Novembre. Tél. 06 86 20 96 40.": {
    en: "Thai Asian restaurant, 12 rue du 11 Novembre. Tel. 06 86 20 96 40.",
    de: "Asiatisch-thailändisches Restaurant, 12 rue du 11 Novembre. Tel. 06 86 20 96 40.",
    es: "Restaurante asiático tailandés, 12 rue du 11 Novembre. Tel. 06 86 20 96 40.",
    it: "Ristorante asiatico thailandese, 12 rue du 11 Novembre. Tel. 06 86 20 96 40.",
  },
  "Pizzas à l'italienne, 5 rue Écuyère, en plein centre. Tél. 02 31 79 90 83.": {
    en: "Italian-style pizzas, 5 rue Écuyère, right in the centre. Tel. 02 31 79 90 83.",
    de: "Pizzen auf italienische Art, 5 rue Écuyère, mitten im Zentrum. Tel. 02 31 79 90 83.",
    es: "Pizzas a la italiana, 5 rue Écuyère, en pleno centro. Tel. 02 31 79 90 83.",
    it: "Pizze all'italiana, 5 rue Écuyère, in pieno centro. Tel. 02 31 79 90 83.",
  },
  "Belle table à Mathieu, 4 rue Augustin Fresnel, à ~10 min en voiture au nord de Caen. Tél. 02 31 44 10 17.":
    {
      en: "A lovely restaurant in Mathieu, 4 rue Augustin Fresnel, ~10 min by car north of Caen. Tel. 02 31 44 10 17.",
      de: "Schönes Restaurant in Mathieu, 4 rue Augustin Fresnel, ~10 Min. mit dem Auto nördlich von Caen. Tel. 02 31 44 10 17.",
      es: "Bonita mesa en Mathieu, 4 rue Augustin Fresnel, a ~10 min en coche al norte de Caen. Tel. 02 31 44 10 17.",
      it: "Bella tavola a Mathieu, 4 rue Augustin Fresnel, a ~10 min in auto a nord di Caen. Tel. 02 31 44 10 17.",
    },
  "Restaurant vietnamien juste à côté du logement (c'est près de ses bacs que sont déposées les poubelles) : bo bun, nems et plats à emporter.":
    {
      en: "A Vietnamese restaurant right next to the flat (the bins are left by its containers): bo bun, spring rolls and takeaway dishes.",
      de: "Vietnamesisches Restaurant direkt neben der Wohnung (bei seinen Tonnen wird der Müll abgestellt): Bo Bun, Frühlingsrollen und Gerichte zum Mitnehmen.",
      es: "Restaurante vietnamita justo al lado del alojamiento (la basura se deja junto a sus contenedores): bo bun, rollitos y platos para llevar.",
      it: "Ristorante vietnamita proprio accanto all'alloggio (i rifiuti si lasciano vicino ai suoi bidoni): bo bun, involtini e piatti da asporto.",
    },
  "Burgers maison, 6 rue Buquet, tout près du logement. Tél. 02 31 39 55 03.": {
    en: "Homemade burgers, 6 rue Buquet, very close to the flat. Tel. 02 31 39 55 03.",
    de: "Hausgemachte Burger, 6 rue Buquet, ganz nah an der Wohnung. Tel. 02 31 39 55 03.",
    es: "Hamburguesas caseras, 6 rue Buquet, muy cerca del alojamiento. Tel. 02 31 39 55 03.",
    it: "Hamburger fatti in casa, 6 rue Buquet, vicinissimo all'alloggio. Tel. 02 31 39 55 03.",
  },
  "Burgers maison, 27 rue Écuyère, en centre-ville. Tél. 02 31 50 13 44.": {
    en: "Homemade burgers, 27 rue Écuyère, in the city centre. Tel. 02 31 50 13 44.",
    de: "Hausgemachte Burger, 27 rue Écuyère, im Stadtzentrum. Tel. 02 31 50 13 44.",
    es: "Hamburguesas caseras, 27 rue Écuyère, en el centro. Tel. 02 31 50 13 44.",
    it: "Hamburger fatti in casa, 27 rue Écuyère, in centro. Tel. 02 31 50 13 44.",
  },
  "Poké bowls frais et colorés, 9 rue Écuyère. Tél. 02 31 26 98 73.": {
    en: "Fresh, colourful poke bowls, 9 rue Écuyère. Tel. 02 31 26 98 73.",
    de: "Frische, bunte Poke Bowls, 9 rue Écuyère. Tel. 02 31 26 98 73.",
    es: "Poke bowls frescos y coloridos, 9 rue Écuyère. Tel. 02 31 26 98 73.",
    it: "Poke bowl freschi e colorati, 9 rue Écuyère. Tel. 02 31 26 98 73.",
  },
  "Tartines, salades et douceurs faites maison, 20 rue Froide. Tél. 02 31 50 24 32.":
    {
      en: "Homemade open sandwiches, salads and treats, 20 rue Froide. Tel. 02 31 50 24 32.",
      de: "Hausgemachte Stullen, Salate und Süßes, 20 rue Froide. Tel. 02 31 50 24 32.",
      es: "Tostas, ensaladas y dulces caseros, 20 rue Froide. Tel. 02 31 50 24 32.",
      it: "Tartine, insalate e dolci fatti in casa, 20 rue Froide. Tel. 02 31 50 24 32.",
    },
  "Le long du port, plusieurs brasseries et terrasses pour un repas rapide face au bassin Saint-Pierre.":
    {
      en: "Along the harbour, several brasseries and terraces for a quick meal facing the Bassin Saint-Pierre.",
      de: "Entlang des Hafens mehrere Brasserien und Terrassen für eine schnelle Mahlzeit am Bassin Saint-Pierre.",
      es: "A lo largo del puerto, varias brasseries y terrazas para una comida rápida frente al Bassin Saint-Pierre.",
      it: "Lungo il porto, diverse brasserie e terrazze per un pasto veloce di fronte al Bassin Saint-Pierre.",
    },
  "Café-restaurant dans l'enceinte du château, jolie terrasse avec vue. Idéal en journée.":
    {
      en: "A café-restaurant within the castle grounds, with a pretty terrace and a view. Ideal during the day.",
      de: "Café-Restaurant innerhalb der Burganlage, hübsche Terrasse mit Aussicht. Tagsüber ideal.",
      es: "Café-restaurante en el recinto del castillo, bonita terraza con vistas. Ideal de día.",
      it: "Caffè-ristorante all'interno del castello, graziosa terrazza con vista. Ideale di giorno.",
    },
  "L'épicentre de la vie nocturne caennaise : bars et pubs à la suite, à ~8 min à pied.":
    {
      en: "The epicentre of Caen's nightlife: bars and pubs one after another, ~8 min walk.",
      de: "Das Epizentrum des Nachtlebens von Caen: Bars und Pubs in Folge, ~8 Min. zu Fuß.",
      es: "El epicentro de la vida nocturna de Caen: bares y pubs uno tras otro, a ~8 min a pie.",
      it: "L'epicentro della vita notturna di Caen: bar e pub uno dopo l'altro, a ~8 min a piedi.",
    },
  "Bar à bières incontournable de Caen, rue Écuyère : très large choix de bières.":
    {
      en: "A must-visit beer bar in Caen, on rue Écuyère: a very wide choice of beers.",
      de: "Unverzichtbare Bierbar in Caen, rue Écuyère: sehr große Bierauswahl.",
      es: "Bar de cervezas imprescindible de Caen, rue Écuyère: amplísima selección de cervezas.",
      it: "Imperdibile birreria di Caen, rue Écuyère: vastissima scelta di birre.",
    },
  "Bars et terrasses face au bassin Saint-Pierre, très agréables aux beaux jours.":
    {
      en: "Bars and terraces facing the Bassin Saint-Pierre, lovely in fine weather.",
      de: "Bars und Terrassen am Bassin Saint-Pierre, sehr angenehm bei schönem Wetter.",
      es: "Bares y terrazas frente al Bassin Saint-Pierre, muy agradables con buen tiempo.",
      it: "Bar e terrazze di fronte al Bassin Saint-Pierre, piacevolissimi nelle belle giornate.",
    },
  "Cinéma art & essai emblématique de Caen, 6 avenue Sainte-Thérèse (tram Lux-Lépine), à l'est de la ville (~1,5 km).":
    {
      en: "Caen's iconic arthouse cinema, 6 avenue Sainte-Thérèse (Lux-Lépine tram stop), east of the city (~1.5 km).",
      de: "Das ikonische Programmkino von Caen, 6 avenue Sainte-Thérèse (Tramhaltestelle Lux-Lépine), östlich der Stadt (~1,5 km).",
      es: "Emblemático cine de autor de Caen, 6 avenue Sainte-Thérèse (tranvía Lux-Lépine), al este de la ciudad (~1,5 km).",
      it: "Storico cinema d'essai di Caen, 6 avenue Sainte-Thérèse (tram Lux-Lépine), a est della città (~1,5 km).",
    },
  "Multiplexe au centre commercial Les Rives de l'Orne, près du port et de la gare, films récents.":
    {
      en: "A multiplex at the Les Rives de l'Orne mall, near the harbour and station, showing recent films.",
      de: "Multiplexkino im Einkaufszentrum Les Rives de l'Orne, nahe Hafen und Bahnhof, aktuelle Filme.",
      es: "Multicine en el centro comercial Les Rives de l'Orne, cerca del puerto y la estación, películas recientes.",
      it: "Multisala nel centro commerciale Les Rives de l'Orne, vicino al porto e alla stazione, film recenti.",
    },
  "Belle programmation lyrique, danse et théâtre, boulevard du Maréchal Leclerc.":
    {
      en: "A fine programme of opera, dance and theatre, on boulevard du Maréchal Leclerc.",
      de: "Schönes Programm aus Oper, Tanz und Theater, am boulevard du Maréchal Leclerc.",
      es: "Bonita programación de ópera, danza y teatro, en el boulevard du Maréchal Leclerc.",
      it: "Bella programmazione di lirica, danza e teatro, sul boulevard du Maréchal Leclerc.",
    },
  "Scène de musiques actuelles : concerts toute l'année, 9 cours Caffarelli, sur la presqu'île.":
    {
      en: "A contemporary-music venue: concerts all year round, 9 cours Caffarelli, on the peninsula.",
      de: "Bühne für aktuelle Musik: Konzerte das ganze Jahr über, 9 cours Caffarelli, auf der Halbinsel.",
      es: "Sala de músicas actuales: conciertos todo el año, 9 cours Caffarelli, en la península.",
      it: "Spazio per la musica contemporanea: concerti tutto l'anno, 9 cours Caffarelli, sulla penisola.",
    },
  "Le grand marché dominical le long du bassin Saint-Pierre (Quai Vendeuvre) : produits frais, primeurs, poissons. C'est pour lui qu'il ne faut pas se garer sur le port le samedi soir !":
    {
      en: "The big Sunday market along the Bassin Saint-Pierre (Quai Vendeuvre): fresh produce, fruit and veg, fish. It's the reason not to park at the harbour on Saturday evening!",
      de: "Der große Sonntagsmarkt entlang des Bassin Saint-Pierre (Quai Vendeuvre): frische Produkte, Obst und Gemüse, Fisch. Seinetwegen sollte man am Samstagabend nicht am Hafen parken!",
      es: "El gran mercado dominical a lo largo del Bassin Saint-Pierre (Quai Vendeuvre): productos frescos, frutas y verduras, pescado. ¡Es la razón para no aparcar en el puerto el sábado por la noche!",
      it: "Il grande mercato domenicale lungo il Bassin Saint-Pierre (Quai Vendeuvre): prodotti freschi, frutta e verdura, pesce. È per questo che non bisogna parcheggiare al porto il sabato sera!",
    },
  "Cave à vins et spiritueux, 2 rue des Chanoines, tout près du logement : de jolies bouteilles à offrir ou partager. Tél. 06 18 39 31 97.":
    {
      en: "A wine and spirits shop, 2 rue des Chanoines, very close to the flat: lovely bottles to give or share. Tel. 06 18 39 31 97.",
      de: "Wein- und Spirituosenhandlung, 2 rue des Chanoines, ganz nah an der Wohnung: schöne Flaschen zum Verschenken oder Teilen. Tel. 06 18 39 31 97.",
      es: "Tienda de vinos y licores, 2 rue des Chanoines, muy cerca del alojamiento: bonitas botellas para regalar o compartir. Tel. 06 18 39 31 97.",
      it: "Enoteca e distillati, 2 rue des Chanoines, vicinissima all'alloggio: belle bottiglie da regalare o condividere. Tel. 06 18 39 31 97.",
    },
  "L'artère commerçante de Caen : boutiques, enseignes et grands magasins, à ~7 min à pied.":
    {
      en: "Caen's main shopping street: boutiques, brands and department stores, ~7 min walk.",
      de: "Die Einkaufsstraße von Caen: Boutiquen, Marken und Kaufhäuser, ~7 Min. zu Fuß.",
      es: "La arteria comercial de Caen: tiendas, marcas y grandes almacenes, a ~7 min a pie.",
      it: "L'arteria commerciale di Caen: negozi, marchi e grandi magazzini, a ~7 min a piedi.",
    },
  "Galerie marchande moderne entre le port et la gare : boutiques, restaurants et cinéma.":
    {
      en: "A modern shopping mall between the harbour and the station: shops, restaurants and a cinema.",
      de: "Modernes Einkaufszentrum zwischen Hafen und Bahnhof: Geschäfte, Restaurants und Kino.",
      es: "Galería comercial moderna entre el puerto y la estación: tiendas, restaurantes y cine.",
      it: "Galleria commerciale moderna tra il porto e la stazione: negozi, ristoranti e cinema.",
    },
  "La supérette la plus proche, 1 rue Basse, juste à côté du logement : dépannage et courses de dernière minute. Tél. 06 59 27 12 90.":
    {
      en: "The nearest convenience store, 1 rue Basse, right next to the flat: handy for last-minute shopping. Tel. 06 59 27 12 90.",
      de: "Der nächste Mini-Supermarkt, 1 rue Basse, direkt neben der Wohnung: praktisch für Einkäufe in letzter Minute. Tel. 06 59 27 12 90.",
      es: "La tienda de proximidad más cercana, 1 rue Basse, justo al lado del alojamiento: ideal para compras de última hora. Tel. 06 59 27 12 90.",
      it: "Il minimarket più vicino, 1 rue Basse, proprio accanto all'alloggio: comodo per la spesa dell'ultimo minuto. Tel. 06 59 27 12 90.",
    },
  "45 boulevard du Maréchal Leclerc — le plus pratique du centre : courses et produits du quotidien, ouvert tard. Parking souterrain.":
    {
      en: "45 boulevard du Maréchal Leclerc — the most convenient in the centre: groceries and everyday products, open late. Underground car park.",
      de: "45 boulevard du Maréchal Leclerc — am praktischsten im Zentrum: Lebensmittel und Alltagsprodukte, lange geöffnet. Tiefgarage.",
      es: "45 boulevard du Maréchal Leclerc — el más práctico del centro: compra y productos de diario, abierto hasta tarde. Aparcamiento subterráneo.",
      it: "45 boulevard du Maréchal Leclerc — il più comodo del centro: spesa e prodotti quotidiani, aperto fino a tardi. Parcheggio sotterraneo.",
    },
  "Primeur de quartier (fruits, légumes, produits frais), 124 rue Saint-Jean. Tél. 02 31 86 00 19.":
    {
      en: "A local greengrocer (fruit, vegetables, fresh produce), 124 rue Saint-Jean. Tel. 02 31 86 00 19.",
      de: "Gemüsehändler im Viertel (Obst, Gemüse, frische Produkte), 124 rue Saint-Jean. Tel. 02 31 86 00 19.",
      es: "Frutería de barrio (frutas, verduras, productos frescos), 124 rue Saint-Jean. Tel. 02 31 86 00 19.",
      it: "Fruttivendolo di quartiere (frutta, verdura, prodotti freschi), 124 rue Saint-Jean. Tel. 02 31 86 00 19.",
    },
  "Supermarché de centre-ville, rue de Bernières, pour les courses complètes.": {
    en: "A city-centre supermarket, rue de Bernières, for a full shop.",
    de: "Supermarkt im Stadtzentrum, rue de Bernières, für den großen Einkauf.",
    es: "Supermercado de centro, rue de Bernières, para la compra completa.",
    it: "Supermercato in centro, rue de Bernières, per la spesa completa.",
  },
  "52 rue du Vaugueux, tout près — boulangerie-pâtisserie pour le pain frais et les viennoiseries du matin.":
    {
      en: "52 rue du Vaugueux, very close — a bakery-pâtisserie for fresh bread and morning pastries.",
      de: "52 rue du Vaugueux, ganz nah — Bäckerei-Konditorei für frisches Brot und Frühstücksgebäck.",
      es: "52 rue du Vaugueux, muy cerca — panadería-pastelería para pan fresco y bollería de la mañana.",
      it: "52 rue du Vaugueux, vicinissima — panetteria-pasticceria per pane fresco e dolci del mattino.",
    },
  "Boucherie-charcuterie artisanale, 19 rue de l'Engannerie. Tél. 02 31 86 16 25.":
    {
      en: "Artisan butcher and deli, 19 rue de l'Engannerie. Tel. 02 31 86 16 25.",
      de: "Handwerkliche Metzgerei-Feinkost, 19 rue de l'Engannerie. Tel. 02 31 86 16 25.",
      es: "Carnicería-charcutería artesanal, 19 rue de l'Engannerie. Tel. 02 31 86 16 25.",
      it: "Macelleria-salumeria artigianale, 19 rue de l'Engannerie. Tel. 02 31 86 16 25.",
    },
  "Plusieurs boulangeries-pâtisseries le long de la rue Saint-Pierre, en allant vers le centre.":
    {
      en: "Several bakeries-pâtisseries along rue Saint-Pierre, heading towards the centre.",
      de: "Mehrere Bäckereien-Konditoreien entlang der rue Saint-Pierre, Richtung Zentrum.",
      es: "Varias panaderías-pastelerías a lo largo de la rue Saint-Pierre, hacia el centro.",
      it: "Diverse panetterie-pasticcerie lungo la rue Saint-Pierre, andando verso il centro.",
    },
  "L'arrêt de tram le plus proche du logement, rue de Geôle (~5 min à pied) : rejoignez le centre, la gare et les campus universitaires.":
    {
      en: "The nearest tram stop to the flat, on rue de Geôle (~5 min walk): reach the centre, the station and the university campuses.",
      de: "Die nächste Tramhaltestelle zur Wohnung, rue de Geôle (~5 Min. zu Fuß): erreichen Sie Zentrum, Bahnhof und Universitätscampus.",
      es: "La parada de tranvía más cercana al alojamiento, rue de Geôle (~5 min a pie): llegue al centro, la estación y los campus universitarios.",
      it: "La fermata del tram più vicina all'alloggio, rue de Geôle (~5 min a piedi): raggiungete il centro, la stazione e i campus universitari.",
    },
  "Autre arrêt de tram tout proche, en direction du centre-ville et de la gare.": {
    en: "Another tram stop very close by, towards the city centre and the station.",
    de: "Weitere Tramhaltestelle ganz in der Nähe, Richtung Stadtzentrum und Bahnhof.",
    es: "Otra parada de tranvía muy cerca, en dirección al centro y la estación.",
    it: "Altra fermata del tram molto vicina, in direzione del centro e della stazione.",
  },
  "Le réseau de l'agglomération : 3 lignes de tram (T1, T2, T3) et de nombreux bus. Horaires, plan et tickets sur l'appli Twisto ou aux distributeurs des arrêts.":
    {
      en: "The metropolitan network: 3 tram lines (T1, T2, T3) and many buses. Timetables, maps and tickets on the Twisto app or at the stop machines.",
      de: "Das Nahverkehrsnetz: 3 Tramlinien (T1, T2, T3) und zahlreiche Busse. Fahrpläne, Plan und Tickets in der Twisto-App oder an den Automaten der Haltestellen.",
      es: "La red de la aglomeración: 3 líneas de tranvía (T1, T2, T3) y numerosos autobuses. Horarios, plano y billetes en la app Twisto o en las máquinas de las paradas.",
      it: "La rete dell'agglomerato: 3 linee di tram (T1, T2, T3) e numerosi bus. Orari, mappa e biglietti sull'app Twisto o ai distributori delle fermate.",
    },
  "Liaisons directes vers Paris Saint-Lazare (~2h). À ~15 min à pied ou en tram.": {
    en: "Direct trains to Paris Saint-Lazare (~2h). About 15 min on foot or by tram.",
    de: "Direktverbindungen nach Paris Saint-Lazare (~2 Std.). Etwa 15 Min. zu Fuß oder mit der Tram.",
    es: "Conexiones directas con París Saint-Lazare (~2h). A ~15 min a pie o en tranvía.",
    it: "Collegamenti diretti con Parigi Saint-Lazare (~2h). A ~15 min a piedi o in tram.",
  },
  "Ferries vers Portsmouth (Angleterre), à ~20 min en voiture.": {
    en: "Ferries to Portsmouth (England), ~20 min by car.",
    de: "Fähren nach Portsmouth (England), ~20 Min. mit dem Auto.",
    es: "Ferris a Portsmouth (Inglaterra), a ~20 min en coche.",
    it: "Traghetti per Portsmouth (Inghilterra), a ~20 min in auto.",
  },
  "À l'ouest de la ville : vols intérieurs et saisonniers.": {
    en: "West of the city: domestic and seasonal flights.",
    de: "Westlich der Stadt: Inlands- und Saisonflüge.",
    es: "Al oeste de la ciudad: vuelos nacionales y de temporada.",
    it: "A ovest della città: voli nazionali e stagionali.",
  },
  "Réservation de taxi à Caen et alentours. Tél. 02 31 52 17 89.": {
    en: "Taxi booking in Caen and the surrounding area. Tel. 02 31 52 17 89.",
    de: "Taxibestellung in Caen und Umgebung. Tel. 02 31 52 17 89.",
    es: "Reserva de taxi en Caen y alrededores. Tel. 02 31 52 17 89.",
    it: "Prenotazione taxi a Caen e dintorni. Tel. 02 31 52 17 89.",
  },
  "Rue Montoir-Poissonnerie, la plus proche du logement. Pharmacie de garde : composez le 3237.":
    {
      en: "Rue Montoir-Poissonnerie, the closest to the flat. For the on-duty pharmacy, dial 3237.",
      de: "Rue Montoir-Poissonnerie, die nächste zur Wohnung. Notdienst-Apotheke: Wählen Sie 3237.",
      es: "Rue Montoir-Poissonnerie, la más cercana al alojamiento. Farmacia de guardia: marque el 3237.",
      it: "Rue Montoir-Poissonnerie, la più vicina all'alloggio. Farmacia di turno: componete il 3237.",
    },
  "Pharmacie proche du port et de la presqu'île. Tél. 02 31 95 57 30.": {
    en: "A pharmacy near the harbour and the peninsula. Tel. 02 31 95 57 30.",
    de: "Apotheke nahe Hafen und Halbinsel. Tel. 02 31 95 57 30.",
    es: "Farmacia cerca del puerto y la península. Tel. 02 31 95 57 30.",
    it: "Farmacia vicino al porto e alla penisola. Tel. 02 31 95 57 30.",
  },
  "Centre hospitalier universitaire (urgences), au nord de la ville, secteur Côte de Nacre. Tél. 02 31 06 31 06.":
    {
      en: "University hospital (A&E), north of the city, Côte de Nacre area. Tel. 02 31 06 31 06.",
      de: "Universitätsklinikum (Notaufnahme), nördlich der Stadt, Bereich Côte de Nacre. Tel. 02 31 06 31 06.",
      es: "Hospital universitario (urgencias), al norte de la ciudad, zona Côte de Nacre. Tel. 02 31 06 31 06.",
      it: "Ospedale universitario (pronto soccorso), a nord della città, zona Côte de Nacre. Tel. 02 31 06 31 06.",
    },
  "Consultations et visites à domicile, jour et nuit. Tél. 02 33 01 58 51.": {
    en: "Consultations and home visits, day and night. Tel. 02 33 01 58 51.",
    de: "Sprechstunden und Hausbesuche, Tag und Nacht. Tel. 02 33 01 58 51.",
    es: "Consultas y visitas a domicilio, día y noche. Tel. 02 33 01 58 51.",
    it: "Consulti e visite a domicilio, giorno e notte. Tel. 02 33 01 58 51.",
  },
  "Police (appel non urgent) : 02 31 29 22 22. En cas d'urgence, composez le 17.": {
    en: "Police (non-urgent calls): 02 31 29 22 22. In an emergency, dial 17.",
    de: "Polizei (nicht dringende Anrufe): 02 31 29 22 22. Im Notfall wählen Sie 17.",
    es: "Policía (llamada no urgente): 02 31 29 22 22. En caso de urgencia, marque el 17.",
    it: "Polizia (chiamata non urgente): 02 31 29 22 22. In caso di emergenza, componete il 17.",
  },
  "77 rue du Vaugueux, à deux pas : tabac, presse et dépannage.": {
    en: "77 rue du Vaugueux, just steps away: tobacco, press and essentials.",
    de: "77 rue du Vaugueux, nur wenige Schritte entfernt: Tabak, Presse und Notbedarf.",
    es: "77 rue du Vaugueux, a dos pasos: tabaco, prensa y artículos de emergencia.",
    it: "77 rue du Vaugueux, a due passi: tabacchi, giornali e necessità.",
  },
  "Flânez le soir dans les ruelles pavées du Vaugueux, le quartier le plus pittoresque de Caen, juste en bas de chez vous : c'est là que se concentrent les meilleures tables. Notre adresse coup de cœur : Le Bouchon du Vaugueux, 12 rue Graindorge (à deux pas) — et pour les gourmands, goûtez les tripes à la mode de Caen, la spécialité locale !":
    {
      en: "In the evening, wander the cobbled lanes of the Vaugueux, Caen's most picturesque district, right below your door: this is where the best tables are. Our favourite spot: Le Bouchon du Vaugueux, 12 rue Graindorge (just steps away) — and for food lovers, try the tripes à la mode de Caen, the local speciality!",
      de: "Schlendern Sie abends durch die kopfsteingepflasterten Gassen des Vaugueux, des malerischsten Viertels von Caen, direkt vor Ihrer Tür: Hier finden sich die besten Restaurants. Unser Lieblingstipp: Le Bouchon du Vaugueux, 12 rue Graindorge (nur wenige Schritte entfernt) — und für Genießer: Probieren Sie die Tripes à la mode de Caen, die lokale Spezialität!",
      es: "Pasee al anochecer por las callejuelas empedradas del Vaugueux, el barrio más pintoresco de Caen, justo debajo de su casa: aquí se concentran las mejores mesas. Nuestra dirección favorita: Le Bouchon du Vaugueux, 12 rue Graindorge (a dos pasos) — y para los golosos, pruebe los tripes à la mode de Caen, la especialidad local.",
      it: "La sera, passeggiate tra i vicoli acciottolati del Vaugueux, il quartiere più pittoresco di Caen, proprio sotto casa: è qui che si concentrano le tavole migliori. Il nostro indirizzo del cuore: Le Bouchon du Vaugueux, 12 rue Graindorge (a due passi) — e per i golosi, assaggiate le tripes à la mode de Caen, la specialità locale!",
    },
  "Discothèque sur le port (32 quai Vendeuvre, anciennement Le Carré) : la boîte de nuit du centre, généralement ouverte du jeudi au samedi.":
    {
      en: "A nightclub on the harbour (32 quai Vendeuvre, formerly Le Carré): the city-centre club, usually open Thursday to Saturday.",
      de: "Diskothek am Hafen (32 quai Vendeuvre, früher Le Carré): der Club im Zentrum, meist von Donnerstag bis Samstag geöffnet.",
      es: "Discoteca en el puerto (32 quai Vendeuvre, antes Le Carré): la discoteca del centro, abierta normalmente de jueves a sábado.",
      it: "Discoteca sul porto (32 quai Vendeuvre, ex Le Carré): il locale notturno del centro, di solito aperto dal giovedì al sabato.",
    },
  "Discothèque conviviale, 46 rue des Chanoines, à deux pas du logement.": {
    en: "A friendly nightclub, 46 rue des Chanoines, just steps from the flat.",
    de: "Gemütliche Diskothek, 46 rue des Chanoines, nur wenige Schritte von der Wohnung.",
    es: "Discoteca acogedora, 46 rue des Chanoines, a dos pasos del alojamiento.",
    it: "Discoteca accogliente, 46 rue des Chanoines, a due passi dall'alloggio.",
  },
  "Bar-club mythique de la nuit caennaise, 6 rue du Tour de Terre, près du château : ambiance rhum et danse, du jeudi au samedi.":
    {
      en: "A legendary bar-club of Caen nightlife, 6 rue du Tour de Terre, near the castle: rum and dancing, Thursday to Saturday.",
      de: "Legendäre Bar-Club des Nachtlebens von Caen, 6 rue du Tour de Terre, beim Schloss: Rum-Atmosphäre und Tanz, Donnerstag bis Samstag.",
      es: "Bar-club mítico de la noche de Caen, 6 rue du Tour de Terre, cerca del castillo: ambiente de ron y baile, de jueves a sábado.",
      it: "Bar-club leggendario della notte di Caen, 6 rue du Tour de Terre, vicino al castello: atmosfera rum e ballo, dal giovedì al sabato.",
    },
  "Bar dansant et billard, 24 rue du 11 Novembre : une institution de la nuit caennaise depuis les années 80.":
    {
      en: "A dancing bar with billiards, 24 rue du 11 Novembre: a Caen nightlife institution since the 1980s.",
      de: "Tanzbar mit Billard, 24 rue du 11 Novembre: eine Institution des Nachtlebens von Caen seit den 1980er-Jahren.",
      es: "Bar bailable con billar, 24 rue du 11 Novembre: una institución de la noche de Caen desde los años 80.",
      it: "Bar danzante con biliardo, 24 rue du 11 Novembre: un'istituzione della notte di Caen dagli anni '80.",
    },
  "Pub irlandais sur le port, 20 quai Vendeuvre : bières, concerts et retransmissions sportives. Tél. 02 31 85 51 50.":
    {
      en: "An Irish pub on the harbour, 20 quai Vendeuvre: beers, live music and sports screenings. Tel. 02 31 85 51 50.",
      de: "Irish Pub am Hafen, 20 quai Vendeuvre: Biere, Konzerte und Sportübertragungen. Tel. 02 31 85 51 50.",
      es: "Pub irlandés en el puerto, 20 quai Vendeuvre: cervezas, conciertos y retransmisiones deportivas. Tel. 02 31 85 51 50.",
      it: "Pub irlandese sul porto, 20 quai Vendeuvre: birre, concerti e dirette sportive. Tel. 02 31 85 51 50.",
    },
  "Bar animé et abordable, 30 quai Vendeuvre : tapas, cocktails et terrasse face au port.":
    {
      en: "A lively, affordable bar, 30 quai Vendeuvre: tapas, cocktails and a terrace facing the harbour.",
      de: "Lebhafte, günstige Bar, 30 quai Vendeuvre: Tapas, Cocktails und Terrasse am Hafen.",
      es: "Bar animado y asequible, 30 quai Vendeuvre: tapas, cócteles y terraza frente al puerto.",
      it: "Bar vivace ed economico, 30 quai Vendeuvre: tapas, cocktail e terrazza di fronte al porto.",
    },
  "Bar festif sur le port, 32 quai Vendeuvre.": {
    en: "A lively bar on the harbour, 32 quai Vendeuvre.",
    de: "Lebhafte Bar am Hafen, 32 quai Vendeuvre.",
    es: "Bar animado en el puerto, 32 quai Vendeuvre.",
    it: "Bar vivace sul porto, 32 quai Vendeuvre.",
  },
  "Bar dansant, 33 rue Basse, à deux pas du logement.": {
    en: "A dancing bar, 33 rue Basse, just steps from the flat.",
    de: "Tanzbar, 33 rue Basse, nur wenige Schritte von der Wohnung.",
    es: "Bar bailable, 33 rue Basse, a dos pasos del alojamiento.",
    it: "Bar danzante, 33 rue Basse, a due passi dall'alloggio.",
  },

  // ============================================================ Fleur & Mer
  "À partir de 17h": {
    en: "From 5 p.m.",
    de: "Ab 17 Uhr",
    es: "A partir de las 17 h",
    it: "Dalle 17",
  },
  "Le code de la boîte à clés vous sera communiqué le jour de votre arrivée.": {
    en: "The lockbox code will be sent to you on the day of your arrival.",
    de: "Der Code des Schlüsselkastens wird Ihnen am Tag Ihrer Anreise mitgeteilt.",
    es: "El código de la caja de llaves se le facilitará el día de su llegada.",
    it: "Il codice della cassetta delle chiavi vi sarà comunicato il giorno del vostro arrivo.",
  },
  "Vous recevrez toutes les informations d'accès à l'appartement par message, avec un lien vidéo, dans la conversation de la plateforme avec laquelle vous avez réservé.":
    {
      en: "You will receive all the access information for the flat by message, with a video link, in the conversation on the platform you booked with.",
      de: "Sie erhalten alle Zugangsinformationen zur Wohnung per Nachricht, mit einem Video-Link, im Chat der Plattform, über die Sie gebucht haben.",
      es: "Recibirá toda la información de acceso al apartamento por mensaje, con un enlace de vídeo, en la conversación de la plataforma con la que reservó.",
      it: "Riceverete tutte le informazioni di accesso all'appartamento via messaggio, con un link video, nella conversazione della piattaforma con cui avete prenotato.",
    },
  "Une arrivée anticipée est possible, sous réserve de disponibilité et sur demande préalable.":
    {
      en: "An early arrival is possible, subject to availability and on prior request.",
      de: "Eine frühere Anreise ist möglich, nach Verfügbarkeit und auf vorherige Anfrage.",
      es: "Es posible una llegada anticipada, según disponibilidad y bajo petición previa.",
      it: "È possibile un arrivo anticipato, secondo disponibilità e su richiesta preventiva.",
    },
  "Une place de parking gratuite vous est réservée, juste devant l'entrée de l'immeuble — place non sécurisée (ni barrière, ni portail, ni code).\nPour un second véhicule, stationnement gratuit dans les rues voisines : rue Desmoueux, avenue Bagatelle, rue du Docteur Leverrier, rue du XXᵉ Siècle, rue du Dr Reyer, rue de l'Académie.\nStationnement payant (9h30–12h30 et 14h–19h) : Place de la Mare, Les Fossés Saint-Julien.\nParking souterrain de la Mairie (payant), tout proche.\nEn voirie : 1 h gratuite le mercredi et 2 h gratuites le samedi.":
    {
      en: "A free parking space is reserved for you, right in front of the building entrance — unsecured space (no barrier, gate or code).\nFor a second vehicle, free parking in the neighbouring streets: rue Desmoueux, avenue Bagatelle, rue du Docteur Leverrier, rue du XXᵉ Siècle, rue du Dr Reyer, rue de l'Académie.\nPaid parking (9:30 a.m.–12.30 p.m. and 2–7 p.m.): Place de la Mare, Les Fossés Saint-Julien.\nUnderground car park at the Town Hall (paid), very close by.\nOn-street parking: 1 hour free on Wednesdays and 2 hours free on Saturdays.",
      de: "Ein kostenloser Parkplatz ist direkt vor dem Eingang des Gebäudes für Sie reserviert — ungesicherter Platz (keine Schranke, kein Tor, kein Code).\nFür ein zweites Fahrzeug: kostenloses Parken in den Nachbarstraßen: rue Desmoueux, avenue Bagatelle, rue du Docteur Leverrier, rue du XXᵉ Siècle, rue du Dr Reyer, rue de l'Académie.\nGebührenpflichtiges Parken (9:30–12:30 und 14–19 Uhr): Place de la Mare, Les Fossés Saint-Julien.\nTiefgarage am Rathaus (kostenpflichtig), ganz in der Nähe.\nParken am Straßenrand: mittwochs 1 Stunde und samstags 2 Stunden gratis.",
      es: "Tiene reservada una plaza de aparcamiento gratuita, justo delante de la entrada del edificio — plaza no vigilada (sin barrera, verja ni código).\nPara un segundo vehículo, aparcamiento gratuito en las calles vecinas: rue Desmoueux, avenue Bagatelle, rue du Docteur Leverrier, rue du XXᵉ Siècle, rue du Dr Reyer, rue de l'Académie.\nAparcamiento de pago (9:30–12:30 y 14:00–19:00): Place de la Mare, Les Fossés Saint-Julien.\nAparcamiento subterráneo del Ayuntamiento (de pago), muy cerca.\nEn la calle: 1 hora gratis los miércoles y 2 horas gratis los sábados.",
      it: "Un posto auto gratuito è riservato per voi, proprio davanti all'ingresso dell'edificio — posto non custodito (senza barriera, cancello o codice).\nPer un secondo veicolo, parcheggio gratuito nelle vie vicine: rue Desmoueux, avenue Bagatelle, rue du Docteur Leverrier, rue du XXᵉ Siècle, rue du Dr Reyer, rue de l'Académie.\nParcheggio a pagamento (9:30–12:30 e 14–19): Place de la Mare, Les Fossés Saint-Julien.\nParcheggio sotterraneo del Municipio (a pagamento), molto vicino.\nParcheggio su strada: 1 ora gratuita il mercoledì e 2 ore gratuite il sabato.",
    },
  "Stationnement gratuit dans la rue de l'appartement (rue Desmoueux) et les rues voisines : avenue Bagatelle, rue du Docteur Leverrier, rue du XXᵉ Siècle, rue du Dr Reyer, rue de l'Académie. Selon l'heure d'arrivée, il n'est pas toujours évident de trouver une place.\nStationnement payant (9h30–12h30 et 14h–19h, gratuit les dimanches et jours fériés) : rue des Fossés Saint-Julien, Place de la Mare.\nParking souterrain de la Mairie (payant), tout proche.\nEn voirie : 1 h gratuite le mercredi et 2 h gratuites le samedi.":
    {
      en: "Free parking on the apartment's street (rue Desmoueux) and neighbouring streets: avenue Bagatelle, rue du Docteur Leverrier, rue du XXᵉ Siècle, rue du Dr Reyer, rue de l'Académie. Depending on your arrival time, finding a space isn't always easy.\nPaid parking (9:30 a.m.–12.30 p.m. and 2–7 p.m., free on Sundays and public holidays): rue des Fossés Saint-Julien, Place de la Mare.\nUnderground car park at the Town Hall (paid), very close by.\nOn-street parking: 1 hour free on Wednesdays and 2 hours free on Saturdays.",
      de: "Kostenloses Parken in der Straße der Wohnung (rue Desmoueux) und den Nachbarstraßen: avenue Bagatelle, rue du Docteur Leverrier, rue du XXᵉ Siècle, rue du Dr Reyer, rue de l'Académie. Je nach Ankunftszeit ist ein Platz nicht immer leicht zu finden.\nGebührenpflichtiges Parken (9:30–12:30 und 14–19 Uhr, sonn- und feiertags kostenlos): rue des Fossés Saint-Julien, Place de la Mare.\nTiefgarage am Rathaus (kostenpflichtig), ganz in der Nähe.\nParken am Straßenrand: mittwochs 1 Stunde und samstags 2 Stunden gratis.",
      es: "Aparcamiento gratuito en la calle del apartamento (rue Desmoueux) y calles vecinas: avenue Bagatelle, rue du Docteur Leverrier, rue du XXᵉ Siècle, rue du Dr Reyer, rue de l'Académie. Según la hora de llegada, no siempre es fácil encontrar sitio.\nAparcamiento de pago (9:30–12:30 y 14:00–19:00, gratis domingos y festivos): rue des Fossés Saint-Julien, Place de la Mare.\nAparcamiento subterráneo del Ayuntamiento (de pago), muy cerca.\nEn la calle: 1 hora gratis los miércoles y 2 horas gratis los sábados.",
      it: "Parcheggio gratuito nella via dell'appartamento (rue Desmoueux) e nelle vie vicine: avenue Bagatelle, rue du Docteur Leverrier, rue du XXᵉ Siècle, rue du Dr Reyer, rue de l'Académie. A seconda dell'orario di arrivo, non è sempre facile trovare posto.\nParcheggio a pagamento (9:30–12:30 e 14–19, gratuito la domenica e nei giorni festivi): rue des Fossés Saint-Julien, Place de la Mare.\nParcheggio sotterraneo del Municipio (a pagamento), molto vicino.\nParcheggio su strada: 1 ora gratuita il mercoledì e 2 ore gratuite il sabato.",
    },
  "Le dépôt de bagages est possible, sous réserve de disponibilité du logement. Merci d'en faire la demande en amont afin que nous puissions vous confirmer la faisabilité.":
    {
      en: "Luggage drop-off is possible, subject to the flat's availability. Please request it in advance so we can confirm whether it's feasible.",
      de: "Eine Gepäckaufbewahrung ist möglich, je nach Verfügbarkeit der Wohnung. Bitte fragen Sie im Voraus an, damit wir die Machbarkeit bestätigen können.",
      es: "Es posible dejar el equipaje, según la disponibilidad del alojamiento. Solicítelo con antelación para que podamos confirmar la viabilidad.",
      it: "È possibile il deposito bagagli, secondo la disponibilità dell'alloggio. Vi preghiamo di farne richiesta in anticipo affinché possiamo confermarne la fattibilità.",
    },
  "Salon avec canapé, pour se détendre": {
    en: "Living room with sofa, to relax",
    de: "Wohnzimmer mit Sofa zum Entspannen",
    es: "Salón con sofá, para relajarse",
    it: "Soggiorno con divano, per rilassarsi",
  },
  "Coin nuit avec lit double (140 × 200 cm)": {
    en: "Sleeping area with double bed (140 × 200 cm)",
    de: "Schlafbereich mit Doppelbett (140 × 200 cm)",
    es: "Zona de noche con cama de matrimonio (140 × 200 cm)",
    it: "Zona notte con letto matrimoniale (140 × 200 cm)",
  },
  "Salle de douche privative avec WC": {
    en: "Private shower room with WC",
    de: "Eigenes Duschbad mit WC",
    es: "Baño privado con ducha y WC",
    it: "Bagno privato con doccia e WC",
  },
  "Séjour-salon lumineux avec canapé et fenêtre (le canapé-lit n'est pas utilisable)":
    {
      en: "Bright living room with sofa and window (the sofa bed is not usable)",
      de: "Helles Wohnzimmer mit Sofa und Fenster (das Schlafsofa ist nicht nutzbar)",
      es: "Salón luminoso con sofá y ventana (el sofá cama no se puede usar)",
      it: "Luminoso soggiorno con divano e finestra (il divano letto non è utilizzabile)",
    },
  "Chambre séparée (velux avec store électrique pour occulter)": {
    en: "Separate bedroom (skylight with electric blind to black out)",
    de: "Separates Schlafzimmer (Dachfenster mit elektrischem Rollo zum Abdunkeln)",
    es: "Dormitorio separado (tragaluz con estor eléctrico para oscurecer)",
    it: "Camera separata (lucernario con tenda elettrica oscurante)",
  },
  "Cuisine équipée et coin repas": {
    en: "Equipped kitchen and dining area",
    de: "Ausgestattete Küche und Essbereich",
    es: "Cocina equipada y zona de comedor",
    it: "Cucina attrezzata e angolo pranzo",
  },
  "🎁 Produits d'accueil": {
    en: "🎁 Welcome amenities",
    de: "🎁 Willkommensartikel",
    es: "🎁 Productos de acogida",
    it: "🎁 Prodotti di benvenuto",
  },
  "À votre arrivée, vous trouverez à disposition : papier toilette, une miniature de gel douche/shampooing par personne, sel et poivre, quelques capsules de café ainsi que du thé, du produit vaisselle et une éponge.":
    {
      en: "On arrival, you'll find provided: toilet paper, a mini shower gel/shampoo per person, salt and pepper, a few coffee capsules as well as tea, washing-up liquid and a sponge.",
      de: "Bei Ihrer Ankunft finden Sie bereitgestellt: Toilettenpapier, ein Mini-Duschgel/Shampoo pro Person, Salz und Pfeffer, einige Kaffeekapseln sowie Tee, Spülmittel und einen Schwamm.",
      es: "A su llegada, encontrará a su disposición: papel higiénico, una miniatura de gel de ducha/champú por persona, sal y pimienta, algunas cápsulas de café y té, lavavajillas y una esponja.",
      it: "Al vostro arrivo troverete a disposizione: carta igienica, un mini gel doccia/shampoo a persona, sale e pepe, alcune capsule di caffè e tè, detersivo per piatti e una spugna.",
    },
  // Houlgate : produits d'accueil sans sel et poivre
  "À votre arrivée, vous trouverez à disposition : papier toilette, une miniature de gel douche/shampooing par personne, quelques capsules de café ainsi que du thé, du produit vaisselle et une éponge.":
    {
      en: "On arrival, you'll find provided: toilet paper, a mini shower gel/shampoo per person, a few coffee capsules as well as tea, washing-up liquid and a sponge.",
      de: "Bei Ihrer Ankunft finden Sie bereitgestellt: Toilettenpapier, ein Mini-Duschgel/Shampoo pro Person, einige Kaffeekapseln sowie Tee, Spülmittel und einen Schwamm.",
      es: "A su llegada, encontrará a su disposición: papel higiénico, una miniatura de gel de ducha/champú por persona, algunas cápsulas de café y té, lavavajillas y una esponja.",
      it: "Al vostro arrivo troverete a disposizione: carta igienica, un mini gel doccia/shampoo a persona, alcune capsule di caffè e tè, detersivo per piatti e una spugna.",
    },
  "🛏️ Linge de maison": {
    en: "🛏️ Bed & bath linen",
    de: "🛏️ Bett- und Haushaltswäsche",
    es: "🛏️ Ropa de cama y baño",
    it: "🛏️ Biancheria",
  },
  "Les draps sont fournis et le lit (140 × 200 cm) est fait. Chaque voyageur dispose d'une serviette de toilette ; un tapis de bain et un torchon de cuisine sont également mis à votre disposition.":
    {
      en: "Bed linen is provided and the bed (140 × 200 cm) is made. Each guest has a bath towel; a bath mat and a kitchen towel are also provided.",
      de: "Bettwäsche wird gestellt und das Bett (140 × 200 cm) ist gemacht. Jedem Gast steht ein Handtuch zur Verfügung; eine Badematte und ein Geschirrtuch sind ebenfalls vorhanden.",
      es: "La ropa de cama está incluida y la cama (140 × 200 cm) está hecha. Cada huésped dispone de una toalla; también hay una alfombrilla de baño y un paño de cocina.",
      it: "Le lenzuola sono fornite e il letto (140 × 200 cm) è rifatto. Ogni ospite dispone di un asciugamano; sono inoltre forniti un tappetino da bagno e uno strofinaccio.",
    },
  "Les draps sont fournis et le lit est fait. Chaque voyageur dispose d'une serviette de toilette ; un tapis de bain et un torchon de cuisine sont également mis à votre disposition.":
    {
      en: "Bed linen is provided and the bed is made. Each guest has a bath towel; a bath mat and a kitchen towel are also provided.",
      de: "Bettwäsche wird gestellt und das Bett ist gemacht. Jedem Gast steht ein Handtuch zur Verfügung; eine Badematte und ein Geschirrtuch sind ebenfalls vorhanden.",
      es: "La ropa de cama está incluida y la cama está hecha. Cada huésped dispone de una toalla; también hay una alfombrilla de baño y un paño de cocina.",
      it: "Le lenzuola sono fornite e il letto è rifatto. Ogni ospite dispone di un asciugamano; sono inoltre forniti un tappetino da bagno e uno strofinaccio.",
    },
  "📺 Télévision": {
    en: "📺 Television",
    de: "📺 Fernseher",
    es: "📺 Televisión",
    it: "📺 Televisione",
  },
  "Étape 1 — Appuyez sur le bouton Power (rouge, tout en haut de la télécommande blanche) pour allumer l'écran.\nÉtape 2 — Patientez quelques secondes que le menu d'accueil apparaisse ; au besoin, allumez aussi la télécommande du décodeur.\nÉtape 3 — Avec les flèches de navigation, sélectionnez l'application « Molotov TV » et validez avec OK, ou passez par la TV d'Orange via le décodeur.\nÉtape 4 — Naviguez et choisissez vos chaînes avec cette télécommande (ou servez-vous de la télécommande du décodeur pour changer de chaîne).\n\nPour les TV avec décodeur, mettez la source sur le bon emplacement HDMI (1 ou 2). Si cela ne fonctionne pas, débranchez puis rebranchez le décodeur.":
    {
      en: "Step 1 — Press the Power button (red, at the top of the white remote) to switch on the screen.\nStep 2 — Wait a few seconds for the home menu to appear; if needed, also switch on the set-top box remote.\nStep 3 — Using the navigation arrows, select the “Molotov TV” app and confirm with OK, or use Orange TV via the set-top box.\nStep 4 — Browse and choose your channels with this remote (or use the set-top box remote to change channels).\n\nFor TVs with a set-top box, set the source to the correct HDMI input (1 or 2). If it doesn't work, unplug and plug the box back in.",
      de: "Schritt 1 — Drücken Sie die Power-Taste (rot, ganz oben auf der weißen Fernbedienung), um den Bildschirm einzuschalten.\nSchritt 2 — Warten Sie einige Sekunden, bis das Startmenü erscheint; schalten Sie bei Bedarf auch die Fernbedienung des Decoders ein.\nSchritt 3 — Wählen Sie mit den Navigationspfeilen die App „Molotov TV“ und bestätigen Sie mit OK, oder nutzen Sie Orange TV über den Decoder.\nSchritt 4 — Navigieren und wählen Sie Ihre Sender mit dieser Fernbedienung (oder verwenden Sie die Fernbedienung des Decoders, um die Sender zu wechseln).\n\nStellen Sie bei Fernsehern mit Decoder die Quelle auf den richtigen HDMI-Eingang (1 oder 2). Falls es nicht funktioniert, ziehen Sie den Decoder aus der Steckdose und stecken Sie ihn wieder ein.",
      es: "Paso 1 — Pulse el botón Power (rojo, en la parte superior del mando blanco) para encender la pantalla.\nPaso 2 — Espere unos segundos a que aparezca el menú de inicio; si es necesario, encienda también el mando del decodificador.\nPaso 3 — Con las flechas de navegación, seleccione la aplicación «Molotov TV» y confirme con OK, o use la TV de Orange mediante el decodificador.\nPaso 4 — Navegue y elija sus canales con este mando (o use el mando del decodificador para cambiar de canal).\n\nPara los televisores con decodificador, ponga la fuente en la entrada HDMI correcta (1 o 2). Si no funciona, desenchufe y vuelva a enchufar el decodificador.",
      it: "Passo 1 — Premete il tasto Power (rosso, in alto sul telecomando bianco) per accendere lo schermo.\nPasso 2 — Attendete qualche secondo che appaia il menu iniziale; se necessario, accendete anche il telecomando del decoder.\nPasso 3 — Con le frecce di navigazione, selezionate l'app «Molotov TV» e confermate con OK, oppure usate la TV di Orange tramite il decoder.\nPasso 4 — Navigate e scegliete i canali con questo telecomando (o usate il telecomando del decoder per cambiare canale).\n\nPer i TV con decoder, impostate la sorgente sull'ingresso HDMI corretto (1 o 2). Se non funziona, scollegate e ricollegate il decoder.",
    },
  "🔥 Chauffage": {
    en: "🔥 Heating",
    de: "🔥 Heizung",
    es: "🔥 Calefacción",
    it: "🔥 Riscaldamento",
  },
  "Pour allumer les radiateurs, appuyez sur le bouton on/off et réglez la température avec les flèches. Merci de limiter votre consommation.":
    {
      en: "To turn on the radiators, press the on/off button and adjust the temperature with the arrows. Please keep your consumption reasonable.",
      de: "Um die Heizkörper einzuschalten, drücken Sie die On/Off-Taste und stellen Sie die Temperatur mit den Pfeilen ein. Bitte achten Sie auf einen sparsamen Verbrauch.",
      es: "Para encender los radiadores, pulse el botón on/off y ajuste la temperatura con las flechas. Le rogamos que limite el consumo.",
      it: "Per accendere i radiatori, premete il tasto on/off e regolate la temperatura con le frecce. Vi preghiamo di limitare i consumi.",
    },
  "La plaque est à induction, avec deux foyers : un en haut et un en bas. Les boutons sont tactiles. Si la plaque se verrouille, restez appuyé longuement sur le cadenas afin de la déverrouiller.\n⚠️ Foyer du haut : l'affichage de la puissance a un défaut et s'affiche mal, mais le foyer fonctionne normalement. Réglez simplement la puissance avec les boutons + et −.": {
    en: "This is an induction hob with two cooking zones: one at the top and one at the bottom. The controls are touch-sensitive. If the hob locks, press and hold the padlock to unlock it.\n⚠️ Top zone: the power display is faulty and shows incorrectly, but the zone works normally. Just set the power with the + and − buttons.",
    de: "Das Induktionskochfeld hat zwei Kochzonen: eine oben und eine unten. Die Bedienung erfolgt per Touch. Falls das Kochfeld gesperrt ist, halten Sie das Schloss-Symbol lange gedrückt, um es zu entsperren.\n⚠️ Obere Kochzone: Die Leistungsanzeige ist defekt und zeigt falsch an, die Kochzone funktioniert aber normal. Stellen Sie die Leistung einfach mit den Tasten + und − ein.",
    es: "La placa es de inducción, con dos zonas de cocción: una arriba y otra abajo. Los mandos son táctiles. Si la placa se bloquea, mantenga pulsado el candado para desbloquearla.\n⚠️ Zona superior: el indicador de potencia está defectuoso y se ve mal, pero la zona funciona con normalidad. Simplemente ajuste la potencia con los botones + y −.",
    it: "Il piano cottura è a induzione, con due zone: una in alto e una in basso. I comandi sono a sfioramento. Se il piano si blocca, tenete premuto a lungo il lucchetto per sbloccarlo.\n⚠️ Zona in alto: il display della potenza è difettoso e si legge male, ma la zona funziona normalmente. Regolate semplicemente la potenza con i tasti + e −.",
  },
  "🍳 Plaque de cuisson": {
    en: "🍳 Hob",
    de: "🍳 Kochfeld",
    es: "🍳 Placa de cocción",
    it: "🍳 Piano cottura",
  },
  "Les boutons sont tactiles. Si la plaque se verrouille, restez appuyé longuement sur le cadenas afin de la déverrouiller.":
    {
      en: "The controls are touch-sensitive. If the hob locks, press and hold the padlock symbol to unlock it.",
      de: "Die Bedienelemente sind berührungsempfindlich. Wenn das Kochfeld sperrt, halten Sie das Schloss-Symbol gedrückt, um es zu entsperren.",
      es: "Los mandos son táctiles. Si la placa se bloquea, mantenga pulsado el candado para desbloquearla.",
      it: "I comandi sono touch. Se il piano cottura si blocca, tenete premuto a lungo il lucchetto per sbloccarlo.",
    },
  "Plaque à induction VALBERG, une zone, à commandes tactiles.\n1. Posez le récipient au centre du cercle.\n2. Appuyez sur le bouton Marche/Arrêt (⏻, en bas à droite) pour l'allumer.\n3. Réglez la puissance avec les touches − et + (ou « Max » / « Min » pour aller directement au maximum ou au minimum).\n4. La touche fonction (↻) fait défiler les modes : Puissance (⚡), Température (🌡) et Minuteur (🕐) ; le voyant allumé indique le mode actif, puis ajustez avec − / +.\n5. Pour éteindre, réappuyez sur le bouton Marche/Arrêt (⏻).\n⚠️ La plaque et le récipient restent chauds après usage.":
    {
      en: "VALBERG single-zone induction hob with touch controls.\n1. Place the cookware in the centre of the circle.\n2. Press the On/Off button (⏻, bottom right) to switch it on.\n3. Set the power with the − and + keys (or “Max” / “Min” to jump straight to maximum or minimum).\n4. The function key (↻) cycles through the modes: Power (⚡), Temperature (🌡) and Timer (🕐); the lit indicator shows the active mode, then adjust with − / +.\n5. To switch off, press the On/Off button (⏻) again.\n⚠️ The hob and cookware stay hot after use.",
      de: "VALBERG-Induktionskochplatte mit einer Zone und Sensortasten.\n1. Stellen Sie das Kochgeschirr in die Mitte des Kreises.\n2. Drücken Sie die Ein/Aus-Taste (⏻, unten rechts), um sie einzuschalten.\n3. Stellen Sie die Leistung mit den Tasten − und + ein (oder „Max“ / „Min“, um direkt auf Maximum oder Minimum zu springen).\n4. Die Funktionstaste (↻) schaltet zwischen den Modi um: Leistung (⚡), Temperatur (🌡) und Timer (🕐); die leuchtende Anzeige zeigt den aktiven Modus, dann mit − / + einstellen.\n5. Zum Ausschalten erneut die Ein/Aus-Taste (⏻) drücken.\n⚠️ Platte und Kochgeschirr bleiben nach Gebrauch heiß.",
      es: "Placa de inducción VALBERG de una zona, con mandos táctiles.\n1. Coloque el recipiente en el centro del círculo.\n2. Pulse el botón de encendido/apagado (⏻, abajo a la derecha) para encenderla.\n3. Ajuste la potencia con las teclas − y + (o «Max» / «Min» para ir directamente al máximo o al mínimo).\n4. La tecla de función (↻) alterna los modos: Potencia (⚡), Temperatura (🌡) y Temporizador (🕐); el piloto encendido indica el modo activo, luego ajuste con − / +.\n5. Para apagar, vuelva a pulsar el botón de encendido/apagado (⏻).\n⚠️ La placa y el recipiente permanecen calientes tras el uso.",
      it: "Piano a induzione VALBERG a una zona, con comandi touch.\n1. Mettete il recipiente al centro del cerchio.\n2. Premete il tasto di accensione/spegnimento (⏻, in basso a destra) per accenderlo.\n3. Regolate la potenza con i tasti − e + (oppure «Max» / «Min» per andare direttamente al massimo o al minimo).\n4. Il tasto funzione (↻) scorre le modalità: Potenza (⚡), Temperatura (🌡) e Timer (🕐); la spia accesa indica la modalità attiva, poi regolate con − / +.\n5. Per spegnere, premete di nuovo il tasto di accensione/spegnimento (⏻).\n⚠️ Il piano e la pentola restano caldi dopo l'uso.",
    },
  "☕ Machine à café": {
    en: "☕ Coffee machine",
    de: "☕ Kaffeemaschine",
    es: "☕ Cafetera",
    it: "☕ Macchina del caffè",
  },
  "La machine à café est une Nespresso (à capsules).": {
    en: "The coffee machine is a Nespresso (capsules).",
    de: "Die Kaffeemaschine ist eine Nespresso (Kapseln).",
    es: "La cafetera es una Nespresso (cápsulas).",
    it: "La macchina del caffè è una Nespresso (capsule).",
  },
  "🪟 Fenêtres de toit (velux)": {
    en: "🪟 Roof windows (skylights)",
    de: "🪟 Dachfenster (Velux)",
    es: "🪟 Ventanas de techo (tragaluces)",
    it: "🪟 Finestre da tetto (lucernari)",
  },
  "Les fenêtres de toit (velux) ne s'ouvrent pas. Le store est électrique : une télécommande accrochée au mur permet de le fermer pour occulter la pièce et profiter de nuits dans le noir.":
    {
      en: "The roof windows (skylights) do not open. The blind is electric: a remote control on the wall lets you close it to black out the room and enjoy nights in the dark.",
      de: "Die Dachfenster (Velux) lassen sich nicht öffnen. Das Rollo ist elektrisch: Mit einer Fernbedienung an der Wand können Sie es schließen, um den Raum abzudunkeln und im Dunkeln zu schlafen.",
      es: "Las ventanas de techo (tragaluces) no se abren. El estor es eléctrico: un mando en la pared permite cerrarlo para oscurecer la habitación y disfrutar de noches a oscuras.",
      it: "Le finestre da tetto (lucernari) non si aprono. La tenda è elettrica: un telecomando a parete permette di chiuderla per oscurare la stanza e dormire al buio.",
    },
  "🪟 Fenêtre de toit (velux) de la chambre": {
    en: "🪟 Bedroom roof window (skylight)",
    de: "🪟 Dachfenster (Velux) im Schlafzimmer",
    es: "🪟 Ventana de techo (tragaluz) del dormitorio",
    it: "🪟 Finestra da tetto (lucernario) della camera",
  },
  "Le velux de la chambre ne s'ouvre pas. Son store est électrique : une télécommande permet de le fermer pour occulter la chambre et profiter de nuits dans le noir. Le séjour-salon dispose, lui, d'une fenêtre classique.":
    {
      en: "The bedroom roof window (skylight) does not open. Its blind is electric: a remote lets you close it to black out the bedroom and enjoy nights in the dark. The living room has a regular window.",
      de: "Das Dachfenster (Velux) im Schlafzimmer lässt sich nicht öffnen. Sein Rollo ist elektrisch: Mit einer Fernbedienung können Sie es schließen, um das Schlafzimmer abzudunkeln und im Dunkeln zu schlafen. Das Wohnzimmer verfügt über ein normales Fenster.",
      es: "La ventana de techo (tragaluz) del dormitorio no se abre. Su estor es eléctrico: un mando permite cerrarlo para oscurecer el dormitorio y dormir a oscuras. El salón dispone de una ventana normal.",
      it: "Il lucernario della camera non si apre. La sua tenda è elettrica: un telecomando permette di chiuderla per oscurare la camera e dormire al buio. Il soggiorno dispone di una finestra normale.",
    },
  "🧹 Aspirateur & ménage": {
    en: "🧹 Vacuum cleaner & cleaning",
    de: "🧹 Staubsauger & Reinigung",
    es: "🧹 Aspiradora y limpieza",
    it: "🧹 Aspirapolvere e pulizie",
  },
  "L'aspirateur se trouve dans le placard près de la salle de douche. Merci de rendre l'appartement propre et rangé à votre départ.":
    {
      en: "The vacuum cleaner is in the cupboard near the shower room. Please leave the flat clean and tidy on departure.",
      de: "Der Staubsauger befindet sich im Schrank neben dem Duschbad. Bitte hinterlassen Sie die Wohnung bei der Abreise sauber und ordentlich.",
      es: "La aspiradora está en el armario junto al baño con ducha. Por favor, deje el apartamento limpio y ordenado a su salida.",
      it: "L'aspirapolvere si trova nell'armadio vicino al bagno con doccia. Vi preghiamo di lasciare l'appartamento pulito e in ordine alla partenza.",
    },
  "🍽️ Casse de vaisselle": {
    en: "🍽️ Broken dishes",
    de: "🍽️ Zerbrochenes Geschirr",
    es: "🍽️ Vajilla rota",
    it: "🍽️ Stoviglie rotte",
  },
  "En cas de casse de vaisselle durant votre séjour, merci de nous en informer afin que nous puissions remplacer les éléments manquants. Selon la nature des articles endommagés, un remboursement pourra être demandé.":
    {
      en: "If any dishes break during your stay, please let us know so we can replace the missing items. Depending on the damaged items, a refund may be requested.",
      de: "Sollte während Ihres Aufenthalts Geschirr zu Bruch gehen, informieren Sie uns bitte, damit wir die fehlenden Teile ersetzen können. Je nach beschädigten Artikeln kann eine Erstattung verlangt werden.",
      es: "Si se rompe alguna vajilla durante su estancia, infórmenos para que podamos reponer los elementos que falten. Según los artículos dañados, podrá solicitarse un reembolso.",
      it: "In caso di rottura di stoviglie durante il soggiorno, vi preghiamo di informarci affinché possiamo sostituire gli elementi mancanti. A seconda degli articoli danneggiati, potrà essere richiesto un rimborso.",
    },
  "Machine à café Nespresso": {
    en: "Nespresso coffee machine",
    de: "Nespresso-Kaffeemaschine",
    es: "Cafetera Nespresso",
    it: "Macchina del caffè Nespresso",
  },
  "Plaques de cuisson tactiles": {
    en: "Touch-control hob",
    de: "Touch-Kochfeld",
    es: "Placa de cocción táctil",
    it: "Piano cottura touch",
  },
  Réfrigérateur: {
    en: "Fridge",
    de: "Kühlschrank",
    es: "Frigorífico",
    it: "Frigorifero",
  },
  "Poêles & casseroles": {
    en: "Pans & pots",
    de: "Pfannen & Töpfe",
    es: "Sartenes y ollas",
    it: "Pentole e padelle",
  },
  "TV (décodeur Orange)": {
    en: "TV (Orange box)",
    de: "TV (Orange-Box)",
    es: "TV (decodificador Orange)",
    it: "TV (decoder Orange)",
  },
  "Merci d'être particulièrement vigilants entre 22h00 et 8h00 afin de respecter le sommeil de chacun, dans le logement comme dans les parties communes (couloirs, escaliers).":
    {
      en: "Please be especially mindful between 10 p.m. and 8 a.m. to respect everyone's sleep, both in the flat and in the common areas (hallways, stairs).",
      de: "Bitte nehmen Sie besonders zwischen 22:00 und 8:00 Uhr Rücksicht auf die Nachtruhe – sowohl in der Wohnung als auch in den Gemeinschaftsbereichen (Flure, Treppen).",
      es: "Le rogamos especial cuidado entre las 22:00 y las 8:00 para respetar el descanso de todos, tanto en el apartamento como en las zonas comunes (pasillos, escaleras).",
      it: "Vi preghiamo di prestare particolare attenzione tra le 22:00 e le 8:00 per rispettare il riposo di tutti, sia nell'appartamento sia nelle parti comuni (corridoi, scale).",
    },
  "Logement non-fumeur : merci de descendre dans la rue pour fumer ou vapoter. Les fêtes et les soirées sont strictement interdites au sein de l'appartement. Les animaux de compagnie sont acceptés (1 animal maximum), sous réserve du supplément correspondant. Merci de veiller à la tranquillité du voisinage en limitant les nuisances sonores.":
    {
      en: "Non-smoking flat: please go down to the street to smoke or vape. Parties and gatherings are strictly forbidden in the flat. Pets are allowed (1 animal maximum), subject to the applicable surcharge. Please respect the quiet of the neighbourhood by limiting noise.",
      de: "Nichtraucherwohnung: Bitte gehen Sie zum Rauchen oder Dampfen auf die Straße. Partys und Feiern sind in der Wohnung streng verboten. Haustiere sind erlaubt (max. 1 Tier), gegen den entsprechenden Aufpreis. Bitte nehmen Sie Rücksicht auf die Nachbarschaft und vermeiden Sie Lärm.",
      es: "Alojamiento de no fumadores: salga a la calle para fumar o vapear. Las fiestas y celebraciones están estrictamente prohibidas en el apartamento. Se admiten mascotas (1 animal máximo), con el suplemento correspondiente. Respete la tranquilidad del vecindario limitando el ruido.",
      it: "Alloggio per non fumatori: vi preghiamo di scendere in strada per fumare o svapare. Feste e serate sono severamente vietate nell'appartamento. Gli animali domestici sono ammessi (massimo 1), con il relativo supplemento. Vi preghiamo di rispettare la quiete del vicinato limitando i rumori.",
    },
  "Les déchets doivent être déposés dans les bacs situés à l'extérieur, dans la cour.\n🟡 Bac jaune : emballages et déchets recyclables\n⚫ Bac gris : ordures ménagères\n🍷 Verre : conteneur situé au 8 Place de la Mare":
    {
      en: "Waste must be put in the bins located outside, in the courtyard.\n🟡 Yellow bin: packaging and recyclables\n⚫ Grey bin: household waste\n🍷 Glass: container at 8 Place de la Mare",
      de: "Der Müll muss in die Tonnen draußen im Hof gestellt werden.\n🟡 Gelbe Tonne: Verpackungen und Wertstoffe\n⚫ Graue Tonne: Restmüll\n🍷 Glas: Container bei 8 Place de la Mare",
      es: "Los residuos deben depositarse en los contenedores situados fuera, en el patio.\n🟡 Contenedor amarillo: envases y reciclables\n⚫ Contenedor gris: basura doméstica\n🍷 Vidrio: contenedor en el 8 de Place de la Mare",
      it: "I rifiuti devono essere depositati nei bidoni situati all'esterno, nel cortile.\n🟡 Bidone giallo: imballaggi e riciclabili\n⚫ Bidone grigio: rifiuti domestici\n🍷 Vetro: contenitore all'8 di Place de la Mare",
    },
  "Les animaux de compagnie sont acceptés (1 animal maximum), sous réserve du règlement et du supplément correspondant.":
    {
      en: "Pets are allowed (1 animal maximum), subject to the house rules and the applicable surcharge.",
      de: "Haustiere sind erlaubt (max. 1 Tier), vorbehaltlich der Hausordnung und des entsprechenden Aufpreises.",
      es: "Se admiten mascotas (1 animal máximo), según las normas y el suplemento correspondiente.",
      it: "Gli animali domestici sono ammessi (massimo 1), nel rispetto del regolamento e del relativo supplemento.",
    },
  "Parking privé gratuit": {
    en: "Free private parking",
    de: "Kostenloser Privatparkplatz",
    es: "Aparcamiento privado gratuito",
    it: "Parcheggio privato gratuito",
  },
  "Lit double (140 × 200)": {
    en: "Double bed (140 × 200)",
    de: "Doppelbett (140 × 200)",
    es: "Cama de matrimonio (140 × 200)",
    it: "Letto matrimoniale (140 × 200)",
  },
  Aspirateur: {
    en: "Vacuum cleaner",
    de: "Staubsauger",
    es: "Aspiradora",
    it: "Aspirapolvere",
  },
  "Salle de douche privative": {
    en: "Private shower room",
    de: "Eigenes Duschbad",
    es: "Baño privado con ducha",
    it: "Bagno privato con doccia",
  },
  "Animaux acceptés (supplément)": {
    en: "Pets allowed (surcharge)",
    de: "Haustiere erlaubt (Aufpreis)",
    es: "Se admiten mascotas (suplemento)",
    it: "Animali ammessi (supplemento)",
  },
  "Chambre séparée": {
    en: "Separate bedroom",
    de: "Separates Schlafzimmer",
    es: "Dormitorio separado",
    it: "Camera separata",
  },
  "Coin repas": {
    en: "Dining area",
    de: "Essbereich",
    es: "Zona de comedor",
    it: "Angolo pranzo",
  },
  "Besoin d'un ménage en cours de séjour ? Disponible en supplément, sur demande. Contactez-nous.":
    {
      en: "Need a mid-stay clean? Available at extra cost, on request. Contact us.",
      de: "Brauchen Sie eine Zwischenreinigung? Gegen Aufpreis auf Anfrage verfügbar. Kontaktieren Sie uns.",
      es: "¿Necesita una limpieza durante la estancia? Disponible con suplemento, bajo petición. Contáctenos.",
      it: "Avete bisogno di una pulizia durante il soggiorno? Disponibile con supplemento, su richiesta. Contattateci.",
    },
  "Faire la vaisselle, la ranger et vider les poubelles dans les bacs de la cour": {
    en: "Wash and put away the dishes, and empty the bins into the courtyard containers",
    de: "Geschirr spülen und wegräumen sowie den Müll in die Tonnen im Hof leeren",
    es: "Lavar y guardar la vajilla, y vaciar la basura en los contenedores del patio",
    it: "Lavare e riporre le stoviglie e svuotare i rifiuti nei bidoni del cortile",
  },
  "Rendre l'appartement propre et rangé (aspirateur dans le placard près de la salle de douche)":
    {
      en: "Leave the flat clean and tidy (vacuum cleaner in the cupboard near the shower room)",
      de: "Die Wohnung sauber und ordentlich hinterlassen (Staubsauger im Schrank neben dem Duschbad)",
      es: "Dejar el apartamento limpio y ordenado (aspiradora en el armario junto al baño con ducha)",
      it: "Lasciare l'appartamento pulito e in ordine (aspirapolvere nell'armadio vicino al bagno con doccia)",
    },
  "Fermer les fenêtres et velux s'ils ont été ouverts, éteindre les lumières et baisser la température des radiateurs":
    {
      en: "Close the windows and skylights if they were opened, turn off the lights and lower the radiator temperature",
      de: "Fenster und Dachfenster schließen, falls geöffnet, das Licht ausschalten und die Heizkörper herunterregeln",
      es: "Cerrar las ventanas y los tragaluces si se abrieron, apagar las luces y bajar la temperatura de los radiadores",
      it: "Chiudere le finestre e i lucernari se sono stati aperti, spegnere le luci e abbassare la temperatura dei radiatori",
    },
  "Penser à vous déconnecter des plateformes utilisées avec vos identifiants (Netflix, Amazon Prime, etc.)":
    {
      en: "Remember to log out of any platforms you used with your accounts (Netflix, Amazon Prime, etc.)",
      de: "Denken Sie daran, sich von allen mit Ihren Konten genutzten Plattformen abzumelden (Netflix, Amazon Prime usw.)",
      es: "Acuérdese de cerrar sesión en las plataformas que haya usado con sus cuentas (Netflix, Amazon Prime, etc.)",
      it: "Ricordatevi di disconnettervi dalle piattaforme usate con i vostri account (Netflix, Amazon Prime, ecc.)",
    },
  "Fermer l'appartement à clé et remettre les clés dans la boîte à code": {
    en: "Lock the flat and put the keys back in the code lockbox",
    de: "Die Wohnung abschließen und die Schlüssel zurück in den Code-Schlüsselkasten legen",
    es: "Cerrar el apartamento con llave y devolver las llaves a la caja con código",
    it: "Chiudere a chiave l'appartamento e rimettere le chiavi nella cassetta con codice",
  },
  "Le départ est prévu au plus tard à 10h. Si vous souhaitez prolonger votre séjour avec un départ tardif, merci d'en faire la demande en amont. Cette option entraîne un supplément, à régler directement via le lien correspondant ci-dessous. Merci de me communiquer votre heure de départ une fois le paiement effectué.":
    {
      en: "Departure is by 10 a.m. at the latest. If you'd like to extend your stay with a late check-out, please request it in advance. This option incurs a surcharge, payable directly via the corresponding link below. Please let me know your departure time once payment is made.",
      de: "Die Abreise ist spätestens um 10 Uhr. Wenn Sie Ihren Aufenthalt mit einem späten Check-out verlängern möchten, fragen Sie bitte im Voraus an. Diese Option ist mit einem Aufpreis verbunden, der direkt über den entsprechenden Link unten zu zahlen ist. Bitte teilen Sie mir Ihre Abreisezeit mit, sobald die Zahlung erfolgt ist.",
      es: "La salida es a las 10 h como muy tarde. Si desea prolongar su estancia con una salida tardía, solicítelo con antelación. Esta opción conlleva un suplemento, que se abona directamente mediante el enlace correspondiente más abajo. Comuníqueme su hora de salida una vez realizado el pago.",
      it: "La partenza è entro le 10. Se desiderate prolungare il soggiorno con una partenza posticipata, fatene richiesta in anticipo. Questa opzione comporta un supplemento, da pagare direttamente tramite il link corrispondente qui sotto. Vi prego di comunicarmi l'orario di partenza una volta effettuato il pagamento.",
    },
  "Place Saint-Sauveur — bars & restaurants (3 min)": {
    en: "Place Saint-Sauveur — bars & restaurants (3 min)",
    de: "Place Saint-Sauveur — Bars & Restaurants (3 Min.)",
    es: "Plaza Saint-Sauveur — bares y restaurantes (3 min)",
    it: "Place Saint-Sauveur — bar e ristoranti (3 min)",
  },
  "Hyper-centre — shopping, bars, restaurants (3–4 min)": {
    en: "City centre — shopping, bars, restaurants (3–4 min)",
    de: "Stadtzentrum — Shopping, Bars, Restaurants (3–4 Min.)",
    es: "Centro — compras, bares, restaurantes (3–4 min)",
    it: "Centro città — shopping, bar, ristoranti (3–4 min)",
  },
  "Mairie & Abbaye aux Hommes (3–4 min)": {
    en: "Town hall & Abbaye aux Hommes (3–4 min)",
    de: "Rathaus & Abbaye aux Hommes (3–4 Min.)",
    es: "Ayuntamiento y Abbaye aux Hommes (3–4 min)",
    it: "Municipio e Abbaye aux Hommes (3–4 min)",
  },
  "Château de Caen (5 min)": {
    en: "Caen Castle (5 min)",
    de: "Schloss von Caen (5 Min.)",
    es: "Castillo de Caen (5 min)",
    it: "Castello di Caen (5 min)",
  },
  "Quartier du Vaugueux — restaurants (10 min)": {
    en: "Vaugueux district — restaurants (10 min)",
    de: "Viertel Vaugueux — Restaurants (10 Min.)",
    es: "Barrio del Vaugueux — restaurantes (10 min)",
    it: "Quartiere del Vaugueux — ristoranti (10 min)",
  },
  "Port de Caen — bars & restaurants (10–12 min)": {
    en: "Caen marina — bars & restaurants (10–12 min)",
    de: "Hafen von Caen — Bars & Restaurants (10–12 Min.)",
    es: "Puerto de Caen — bares y restaurantes (10–12 min)",
    it: "Porto di Caen — bar e ristoranti (10–12 min)",
  },
  "Vous êtes en plein centre-ville de Caen, à deux pas des restaurants, des commerces et des principaux monuments. Le Mémorial de Caen est à moins de 10 minutes en voiture.":
    {
      en: "You're right in the centre of Caen, steps from the restaurants, shops and main monuments. The Caen Memorial is less than 10 minutes away by car.",
      de: "Sie wohnen mitten im Zentrum von Caen, wenige Schritte von Restaurants, Geschäften und den wichtigsten Sehenswürdigkeiten. Das Mémorial de Caen ist weniger als 10 Autominuten entfernt.",
      es: "Está en pleno centro de Caen, a dos pasos de los restaurantes, las tiendas y los principales monumentos. El Memorial de Caen está a menos de 10 minutos en coche.",
      it: "Siete in pieno centro a Caen, a due passi da ristoranti, negozi e principali monumenti. Il Mémorial de Caen è a meno di 10 minuti in auto.",
    },
  "Cuisine du marché conviviale, à ~300 m (côté université).": {
    en: "Friendly market-fresh cuisine, ~300 m away (university side).",
    de: "Gemütliche Marktküche, ~300 m entfernt (Uni-Seite).",
    es: "Cocina de mercado agradable, a ~300 m (lado universidad).",
    it: "Cucina di mercato conviviale, a ~300 m (lato università).",
  },
  "Cuisine maison dans une ambiance chaleureuse, crêpes et plats du jour.": {
    en: "Home cooking in a warm setting, crêpes and daily specials.",
    de: "Hausmannskost in gemütlicher Atmosphäre, Crêpes und Tagesgerichte.",
    es: "Cocina casera en un ambiente acogedor, crepes y platos del día.",
    it: "Cucina casalinga in un ambiente accogliente, crêpes e piatti del giorno.",
  },
  "Spécialités libanaises : mezze et grillades.": {
    en: "Lebanese specialities: mezze and grills.",
    de: "Libanesische Spezialitäten: Mezze und Gegrilltes.",
    es: "Especialidades libanesas: mezze y parrilladas.",
    it: "Specialità libanesi: mezze e grigliate.",
  },
  "Table conviviale à deux pas du centre.": {
    en: "Friendly spot just steps from the centre.",
    de: "Geselliges Lokal wenige Schritte vom Zentrum.",
    es: "Mesa agradable a dos pasos del centro.",
    it: "Locale conviviale a due passi dal centro.",
  },
  "Bouillon à la parisienne : cuisine française généreuse à petit prix.": {
    en: "Parisian-style bouillon: hearty French food at low prices.",
    de: "Bouillon im Pariser Stil: großzügige französische Küche zu kleinen Preisen.",
    es: "Bouillon a la parisina: cocina francesa generosa a precios económicos.",
    it: "Bouillon alla parigina: generosa cucina francese a piccoli prezzi.",
  },
  "Crêperie-galetterie au cœur du centre.": {
    en: "Crêperie-galetterie in the heart of the centre.",
    de: "Crêperie-Galetterie im Herzen des Zentrums.",
    es: "Crepería-galetería en pleno centro.",
    it: "Crêperie-galetterie nel cuore del centro.",
  },
  "Cuisine vietnamienne familiale.": {
    en: "Family-run Vietnamese cuisine.",
    de: "Familiäre vietnamesische Küche.",
    es: "Cocina vietnamita familiar.",
    it: "Cucina vietnamita familiare.",
  },
  "Kebab et plats à emporter, le plus proche (~280 m).": {
    en: "Kebab and takeaway, the closest (~280 m).",
    de: "Kebab und Speisen zum Mitnehmen, am nächsten (~280 m).",
    es: "Kebab y comida para llevar, el más cercano (~280 m).",
    it: "Kebab e piatti da asporto, il più vicino (~280 m).",
  },
  "Kebab et grillades à emporter.": {
    en: "Kebab and grills to take away.",
    de: "Kebab und Gegrilltes zum Mitnehmen.",
    es: "Kebab y parrilladas para llevar.",
    it: "Kebab e grigliate da asporto.",
  },
  "Café-sandwicherie : formules, donuts et boissons.": {
    en: "Café-sandwich shop: meal deals, donuts and drinks.",
    de: "Café-Sandwicherie: Menüs, Donuts und Getränke.",
    es: "Café-bocatería: menús, donuts y bebidas.",
    it: "Caffè-paninoteca: menù, donut e bevande.",
  },
  "Sandwichs, salades et cafés à emporter.": {
    en: "Sandwiches, salads and coffee to go.",
    de: "Sandwiches, Salate und Kaffee zum Mitnehmen.",
    es: "Bocadillos, ensaladas y cafés para llevar.",
    it: "Panini, insalate e caffè da asporto.",
  },
  "Sandwichs et salades faits maison.": {
    en: "Homemade sandwiches and salads.",
    de: "Hausgemachte Sandwiches und Salate.",
    es: "Bocadillos y ensaladas caseros.",
    it: "Panini e insalate fatti in casa.",
  },
  "Burgers maison.": {
    en: "Homemade burgers.",
    de: "Hausgemachte Burger.",
    es: "Hamburguesas caseras.",
    it: "Hamburger fatti in casa.",
  },
  "Café-bar le plus proche, à ~170 m.": {
    en: "Closest café-bar, ~170 m away.",
    de: "Nächstes Café-Bar, ~170 m entfernt.",
    es: "Café-bar más cercano, a ~170 m.",
    it: "Caffè-bar più vicino, a ~170 m.",
  },
  "Bar étudiant animé, côté université.": {
    en: "Lively student bar, university side.",
    de: "Lebhafte Studentenbar, Uni-Seite.",
    es: "Bar estudiantil animado, lado universidad.",
    it: "Bar studentesco vivace, lato università.",
  },
  "Bar convivial face à la faculté.": {
    en: "Friendly bar opposite the university.",
    de: "Geselliges Lokal gegenüber der Uni.",
    es: "Bar agradable frente a la facultad.",
    it: "Bar conviviale di fronte all'università.",
  },
  "Bar de quartier sympathique.": {
    en: "Nice neighbourhood bar.",
    de: "Sympathische Kneipe im Viertel.",
    es: "Bar de barrio simpático.",
    it: "Simpatico bar di quartiere.",
  },
  "Bar à l'ambiance décontractée.": {
    en: "Bar with a laid-back vibe.",
    de: "Bar mit entspannter Atmosphäre.",
    es: "Bar de ambiente relajado.",
    it: "Bar dall'atmosfera rilassata.",
  },
  "Bar à bières et tapas.": {
    en: "Beer and tapas bar.",
    de: "Bier- und Tapas-Bar.",
    es: "Bar de cervezas y tapas.",
    it: "Bar di birre e tapas.",
  },
  "Bar à cocktails du centre.": {
    en: "Cocktail bar in the centre.",
    de: "Cocktailbar im Zentrum.",
    es: "Coctelería del centro.",
    it: "Cocktail bar del centro.",
  },
  "La supérette la plus proche, pour le dépannage du quotidien.": {
    en: "The nearest mini-market, for everyday essentials.",
    de: "Der nächste Mini-Markt für den täglichen Bedarf.",
    es: "El supermercado más cercano, para lo del día a día.",
    it: "Il minimarket più vicino, per le necessità quotidiane.",
  },
  "Épicerie (produits du monde) à deux pas.": {
    en: "Grocery (world foods) just steps away.",
    de: "Lebensmittelladen (Produkte aus aller Welt) wenige Schritte entfernt.",
    es: "Tienda de comestibles (productos del mundo) a dos pasos.",
    it: "Alimentari (prodotti dal mondo) a due passi.",
  },
  "Épicerie bio et vrac.": {
    en: "Organic and bulk grocery.",
    de: "Bio- und Unverpackt-Laden.",
    es: "Tienda ecológica y a granel.",
    it: "Negozio bio e sfuso.",
  },
  "Dépannage en soirée, près du château.": {
    en: "Late-evening convenience store, near the castle.",
    de: "Spätkauf am Abend, nahe der Burg.",
    es: "Tienda de conveniencia por la noche, cerca del castillo.",
    it: "Negozio di prossimità serale, vicino al castello.",
  },
  "Supermarché du centre (45 bd Maréchal Leclerc), ouvert tard.": {
    en: "City-centre supermarket (45 bd Maréchal Leclerc), open late.",
    de: "Supermarkt im Zentrum (45 bd Maréchal Leclerc), lange geöffnet.",
    es: "Supermercado del centro (45 bd Maréchal Leclerc), abierto hasta tarde.",
    it: "Supermercato del centro (45 bd Maréchal Leclerc), aperto fino a tardi.",
  },
  "Boulangerie-pâtisserie la plus proche : pain frais et viennoiseries.": {
    en: "Nearest bakery-pâtisserie: fresh bread and pastries.",
    de: "Nächste Bäckerei-Konditorei: frisches Brot und Gebäck.",
    es: "Panadería-pastelería más cercana: pan fresco y bollería.",
    it: "Panetteria-pasticceria più vicina: pane fresco e dolci.",
  },
  "Boulangerie réputée : pains et pâtisseries.": {
    en: "Well-known bakery: breads and pastries.",
    de: "Bekannte Bäckerei: Brote und Gebäck.",
    es: "Panadería de renombre: panes y pastelería.",
    it: "Panetteria rinomata: pani e dolci.",
  },
  "Tartines, salades et douceurs maison.": {
    en: "Open sandwiches, salads and homemade treats.",
    de: "Stullen, Salate und hausgemachte Leckereien.",
    es: "Tostas, ensaladas y dulces caseros.",
    it: "Tartine, insalate e dolci fatti in casa.",
  },
  "Boucherie-charcuterie artisanale, près de la place Saint-Sauveur.": {
    en: "Artisan butcher-deli, near Place Saint-Sauveur.",
    de: "Handwerkliche Metzgerei, nahe Place Saint-Sauveur.",
    es: "Carnicería-charcutería artesanal, cerca de la plaza Saint-Sauveur.",
    it: "Macelleria-salumeria artigianale, vicino a place Saint-Sauveur.",
  },
  "L'arrêt de tram le plus proche (~330 m) — réseau Twisto, vers le centre, la gare et les campus.":
    {
      en: "The nearest tram stop (~330 m) — Twisto network, towards the centre, the station and the campuses.",
      de: "Die nächste Straßenbahnhaltestelle (~330 m) — Twisto-Netz, Richtung Zentrum, Bahnhof und Campus.",
      es: "La parada de tranvía más cercana (~330 m) — red Twisto, hacia el centro, la estación y los campus.",
      it: "La fermata del tram più vicina (~330 m) — rete Twisto, verso il centro, la stazione e i campus.",
    },
  "L'arrêt de bus au pied du logement (~90 m).": {
    en: "The bus stop right by the flat (~90 m).",
    de: "Die Bushaltestelle direkt an der Wohnung (~90 m).",
    es: "La parada de autobús al pie del alojamiento (~90 m).",
    it: "La fermata dell'autobus ai piedi dell'alloggio (~90 m).",
  },
  "Arrêt de tram desservant le campus 1 et le centre.": {
    en: "Tram stop serving Campus 1 and the centre.",
    de: "Straßenbahnhaltestelle für Campus 1 und das Zentrum.",
    es: "Parada de tranvía que da servicio al campus 1 y al centro.",
    it: "Fermata del tram che serve il campus 1 e il centro.",
  },
  "Arrêt de tram près du château.": {
    en: "Tram stop near the castle.",
    de: "Straßenbahnhaltestelle nahe der Burg.",
    es: "Parada de tranvía cerca del castillo.",
    it: "Fermata del tram vicino al castello.",
  },
  "3 lignes de tram et de nombreux bus. Horaires, plan et tickets sur l'appli Twisto ou aux distributeurs.":
    {
      en: "3 tram lines and many buses. Timetables, map and tickets on the Twisto app or at the machines.",
      de: "3 Straßenbahnlinien und zahlreiche Busse. Fahrpläne, Plan und Tickets in der Twisto-App oder an den Automaten.",
      es: "3 líneas de tranvía y numerosos autobuses. Horarios, plano y billetes en la app Twisto o en las máquinas.",
      it: "3 linee di tram e numerosi bus. Orari, mappa e biglietti sull'app Twisto o ai distributori.",
    },
  "Pharmacie à ~750 m. Pharmacie de garde : composez le 3237.": {
    en: "Pharmacy ~750 m away. On-call pharmacy: dial 3237.",
    de: "Apotheke ~750 m entfernt. Notdienstapotheke: wählen Sie 3237.",
    es: "Farmacia a ~750 m. Farmacia de guardia: marque el 3237.",
    it: "Farmacia a ~750 m. Farmacia di turno: componete il 3237.",
  },
  "Pharmacie proche du centre.": {
    en: "Pharmacy near the centre.",
    de: "Apotheke nahe dem Zentrum.",
    es: "Farmacia cerca del centro.",
    it: "Farmacia vicino al centro.",
  },
  "Grande pharmacie du centre-ville.": {
    en: "Large city-centre pharmacy.",
    de: "Große Apotheke im Stadtzentrum.",
    es: "Gran farmacia del centro.",
    it: "Grande farmacia del centro.",
  },
  "À deux pas de chez vous : le Jardin des Plantes (gratuit, ~2 min) pour une pause au vert, et la place Saint-Sauveur avec ses terrasses. L'Abbaye aux Hommes et le château se rejoignent à pied. Le soir, le quartier du Vaugueux concentre les meilleures tables — et pour les gourmands, goûtez les tripes à la mode de Caen, la spécialité locale !":
    {
      en: "Right on your doorstep: the Botanical Garden (free, ~2 min) for a green break, and Place Saint-Sauveur with its terraces. The Abbaye aux Hommes and the castle are within walking distance. In the evening, the Vaugueux district has the best tables — and for foodies, try the tripes à la mode de Caen, the local speciality!",
      de: "Direkt vor Ihrer Tür: der Botanische Garten (kostenlos, ~2 Min.) für eine Pause im Grünen und der Place Saint-Sauveur mit seinen Terrassen. Die Abbaye aux Hommes und die Burg sind zu Fuß erreichbar. Am Abend bietet das Viertel Vaugueux die besten Lokale — und für Feinschmecker: probieren Sie die Tripes à la mode de Caen, die lokale Spezialität!",
      es: "A dos pasos: el Jardín Botánico (gratis, ~2 min) para una pausa verde, y la plaza Saint-Sauveur con sus terrazas. La Abbaye aux Hommes y el castillo se llegan a pie. Por la noche, el barrio del Vaugueux reúne las mejores mesas — y para los golosos, ¡pruebe las tripes à la mode de Caen, la especialidad local!",
      it: "A due passi: il Giardino Botanico (gratuito, ~2 min) per una pausa nel verde e place Saint-Sauveur con i suoi dehors. L'Abbaye aux Hommes e il castello sono raggiungibili a piedi. La sera, il quartiere del Vaugueux riunisce le tavole migliori — e per i golosi, assaggiate le tripes à la mode de Caen, la specialità locale!",
    },
  "Disponible sur la conversation de la plateforme de réservation ou par téléphone en cas de besoin.":
    {
      en: "Available via the booking platform's chat or by phone if needed.",
      de: "Erreichbar über den Chat der Buchungsplattform oder telefonisch bei Bedarf.",
      es: "Disponible en el chat de la plataforma de reserva o por teléfono si lo necesita.",
      it: "Disponibile nella chat della piattaforma di prenotazione o per telefono in caso di necessità.",
    },

  // ==================================================================== Bohème
  "Séjour lumineux avec coin salon et espace nuit": {
    en: "Bright living room with a lounge area and a sleeping area",
    de: "Heller Wohnraum mit Sitzecke und Schlafbereich",
    es: "Salón luminoso con zona de estar y zona de noche",
    it: "Soggiorno luminoso con angolo salotto e zona notte",
  },
  "Mezzanine aménagée pour un couchage supplémentaire (hauteur réduite : 68–90 cm, recommandée aux enfants dès 8 ans)":
    {
      en: "Mezzanine fitted out for extra sleeping (low headroom: 68–90 cm, recommended for children aged 8+)",
      de: "Galerie (Mezzanin) als zusätzliche Schlafmöglichkeit (geringe Höhe: 68–90 cm, empfohlen für Kinder ab 8 Jahren)",
      es: "Altillo (mezzanine) acondicionado como cama adicional (altura reducida: 68–90 cm, recomendado para niños a partir de 8 años)",
      it: "Soppalco attrezzato per un posto letto aggiuntivo (altezza ridotta: 68–90 cm, consigliato per bambini dagli 8 anni)",
    },
  "🪜 Mezzanine (couchage d'appoint)": {
    en: "🪜 Mezzanine (extra bed)",
    de: "🪜 Galerie/Mezzanin (Zusatzbett)",
    es: "🪜 Altillo (cama adicional)",
    it: "🪜 Soppalco (letto aggiuntivo)",
  },
  "L'espace nuit en mezzanine offre un couchage supplémentaire. ⚠️ La hauteur sous plafond y est réduite (68 cm au plus bas, 90 cm au plus haut) : cet espace est recommandé pour des enfants à partir de 8 ans. Accédez-y avec prudence.":
    {
      en: "The mezzanine sleeping area provides an extra bed. ⚠️ Headroom there is low (68 cm at the lowest, 90 cm at the highest): this space is recommended for children aged 8 and over. Please access it with care.",
      de: "Der Schlafbereich auf der Galerie bietet eine zusätzliche Schlafmöglichkeit. ⚠️ Die Höhe ist dort gering (68 cm an der niedrigsten, 90 cm an der höchsten Stelle): Dieser Bereich wird für Kinder ab 8 Jahren empfohlen. Bitte vorsichtig hinaufsteigen.",
      es: "La zona de noche del altillo ofrece una cama adicional. ⚠️ La altura es reducida (68 cm en el punto más bajo, 90 cm en el más alto): este espacio se recomienda para niños a partir de 8 años. Acceda con precaución.",
      it: "La zona notte sul soppalco offre un posto letto aggiuntivo. ⚠️ L'altezza è ridotta (68 cm nel punto più basso, 90 cm in quello più alto): questo spazio è consigliato per bambini dagli 8 anni. Accedetevi con prudenza.",
    },
  "Mezzanine (couchage d'appoint)": {
    en: "Mezzanine (extra bed)",
    de: "Galerie/Mezzanin (Zusatzbett)",
    es: "Altillo (cama adicional)",
    it: "Soppalco (letto aggiuntivo)",
  },

  // ============================ Retouches Mer (aspirateur retiré, vaisselle, animaux)
  "🍽️ Vaisselle": { en: "🍽️ Dishes", de: "🍽️ Geschirr", es: "🍽️ Vajilla", it: "🍽️ Stoviglie" },
  "🐾 Animaux": { en: "🐾 Pets", de: "🐾 Haustiere", es: "🐾 Mascotas", it: "🐾 Animali" },
  "Les fenêtres de toit (velux) ne s'ouvrent pas. Le store est électrique : une télécommande, accrochée au mur entre le lit et la table de nuit, permet de le fermer pour occulter la pièce et profiter de nuits dans le noir.":
    {
      en: "The roof windows (skylights) do not open. The blind is electric: a remote control — on the wall between the bed and the bedside table — lets you close it to black out the room and enjoy nights in the dark.",
      de: "Die Dachfenster (Velux) lassen sich nicht öffnen. Das Rollo ist elektrisch: Mit einer Fernbedienung – an der Wand zwischen Bett und Nachttisch – können Sie es schließen, um den Raum abzudunkeln und im Dunkeln zu schlafen.",
      es: "Las ventanas de techo (tragaluces) no se abren. El estor es eléctrico: un mando, en la pared entre la cama y la mesita de noche, permite cerrarlo para oscurecer la habitación y disfrutar de noches a oscuras.",
      it: "Le finestre da tetto (lucernari) non si aprono. La tenda è elettrica: un telecomando, a parete tra il letto e il comodino, permette di chiuderla per oscurare la stanza e dormire al buio.",
    },
  "Le velux de la chambre ne s'ouvre pas. Son store est électrique : une télécommande, accrochée au mur à l'entrée de la chambre sur la droite, permet de le fermer pour occulter la chambre et profiter de nuits dans le noir. Le séjour-salon dispose, lui, d'une fenêtre classique.":
    {
      en: "The bedroom roof window (skylight) does not open. Its blind is electric: a remote control — mounted on the wall to the right as you enter the bedroom — lets you close it to black out the bedroom and enjoy nights in the dark. The living room has a regular window.",
      de: "Das Dachfenster (Velux) im Schlafzimmer lässt sich nicht öffnen. Sein Rollo ist elektrisch: Mit einer Fernbedienung – an der Wand rechts am Eingang des Schlafzimmers – können Sie es schließen, um das Schlafzimmer abzudunkeln und im Dunkeln zu schlafen. Das Wohnzimmer verfügt über ein normales Fenster.",
      es: "La ventana de techo (tragaluz) del dormitorio no se abre. Su estor es eléctrico: un mando, en la pared a la derecha al entrar en el dormitorio, permite cerrarlo para oscurecer el dormitorio y dormir a oscuras. El salón dispone de una ventana normal.",
      it: "Il lucernario della camera non si apre. La sua tenda è elettrica: un telecomando, a parete a destra all'ingresso della camera, permette di chiuderla per oscurare la camera e dormire al buio. Il soggiorno dispone di una finestra normale.",
    },
  "Les fenêtres de toit (velux) ne s'ouvrent pas. Le store est électrique : une télécommande, accrochée au mur à côté du placard sur la droite, permet de le fermer pour occulter la pièce et profiter de nuits dans le noir.":
    {
      en: "The roof windows (skylights) do not open. The blind is electric: a remote control — on the wall next to the wardrobe on the right — lets you close it to black out the room and enjoy nights in the dark.",
      de: "Die Dachfenster (Velux) lassen sich nicht öffnen. Das Rollo ist elektrisch: Mit einer Fernbedienung – an der Wand neben dem Schrank rechts – können Sie es schließen, um den Raum abzudunkeln und im Dunkeln zu schlafen.",
      es: "Las ventanas de techo (tragaluces) no se abren. El estor es eléctrico: un mando, en la pared junto al armario a la derecha, permite cerrarlo para oscurecer la habitación y disfrutar de noches a oscuras.",
      it: "Le finestre da tetto (lucernari) non si aprono. La tenda è elettrica: un telecomando, a parete accanto all'armadio sulla destra, permette di chiuderla per oscurare la stanza e dormire al buio.",
    },
  "Allumez la télévision avec l'unique télécommande (bouton Power). Il n'y a pas de décodeur : le téléviseur est directement connecté à l'application TV d'Orange. Utilisez les flèches et le bouton OK pour naviguer et choisir vos chaînes.":
    {
      en: "Turn on the TV with the single remote (Power button). There is no set-top box: the television is connected directly to the Orange TV app. Use the arrows and the OK button to browse and choose your channels.",
      de: "Schalten Sie den Fernseher mit der einzigen Fernbedienung ein (Power-Taste). Es gibt keinen Decoder: Das Fernsehgerät ist direkt mit der Orange-TV-App verbunden. Navigieren und wählen Sie Ihre Sender mit den Pfeiltasten und der OK-Taste.",
      es: "Encienda el televisor con el único mando (botón Power). No hay decodificador: el televisor está conectado directamente a la aplicación TV de Orange. Use las flechas y el botón OK para navegar y elegir sus canales.",
      it: "Accendete il televisore con l'unico telecomando (tasto Power). Non c'è alcun decoder: il televisore è collegato direttamente all'app TV di Orange. Usate le frecce e il tasto OK per navigare e scegliere i canali.",
    },
  "Rendre l'appartement propre et rangé": {
    en: "Leave the flat clean and tidy",
    de: "Die Wohnung sauber und ordentlich hinterlassen",
    es: "Dejar el apartamento limpio y ordenado",
    it: "Lasciare l'appartamento pulito e in ordine",
  },
  "Les animaux de compagnie sont acceptés (1 animal maximum). Le supplément correspondant est à régler directement sur la plateforme de réservation.":
    {
      en: "Pets are allowed (1 animal maximum). The corresponding surcharge is payable directly on the booking platform.",
      de: "Haustiere sind erlaubt (max. 1 Tier). Der entsprechende Aufpreis ist direkt über die Buchungsplattform zu zahlen.",
      es: "Se admiten mascotas (1 animal máximo). El suplemento correspondiente se abona directamente en la plataforma de reserva.",
      it: "Gli animali domestici sono ammessi (massimo 1). Il relativo supplemento va pagato direttamente sulla piattaforma di prenotazione.",
    },
  "Logement non-fumeur : merci de descendre dans la rue pour fumer ou vapoter. Les fêtes et les soirées sont strictement interdites au sein de l'appartement. Les animaux de compagnie sont acceptés (1 animal maximum), le supplément correspondant étant à régler directement sur la plateforme de réservation. Merci de veiller à la tranquillité du voisinage en limitant les nuisances sonores.":
    {
      en: "Non-smoking flat: please go down to the street to smoke or vape. Parties and gatherings are strictly forbidden in the flat. Pets are allowed (1 animal maximum); the corresponding surcharge is payable directly on the booking platform. Please respect the quiet of the neighbourhood by limiting noise.",
      de: "Nichtraucherwohnung: Bitte gehen Sie zum Rauchen oder Dampfen auf die Straße. Partys und Feiern sind in der Wohnung streng verboten. Haustiere sind erlaubt (max. 1 Tier); der entsprechende Aufpreis ist direkt über die Buchungsplattform zu zahlen. Bitte nehmen Sie Rücksicht auf die Nachbarschaft und vermeiden Sie Lärm.",
      es: "Alojamiento de no fumadores: salga a la calle para fumar o vapear. Las fiestas y celebraciones están estrictamente prohibidas en el apartamento. Se admiten mascotas (1 animal máximo); el suplemento correspondiente se abona directamente en la plataforma de reserva. Respete la tranquilidad del vecindario limitando el ruido.",
      it: "Alloggio per non fumatori: vi preghiamo di scendere in strada per fumare o svapare. Feste e serate sono severamente vietate nell'appartamento. Gli animali domestici sono ammessi (massimo 1); il relativo supplemento va pagato direttamente sulla piattaforma di prenotazione. Vi preghiamo di rispettare la quiete del vicinato limitando i rumori.",
    },

  // ==================== Noms de lieux « Autour de moi » (descripteurs traduits)
  "Château de Caen": { en: "Caen Castle", de: "Schloss von Caen", es: "Castillo de Caen", it: "Castello di Caen" },
  "Église Saint-Pierre": { en: "Saint-Pierre Church", de: "Kirche Saint-Pierre", es: "Iglesia Saint-Pierre", it: "Chiesa Saint-Pierre" },
  "Abbaye aux Hommes (Saint-Étienne)": {
    en: "Abbaye aux Hommes (Saint-Étienne abbey)",
    de: "Abbaye aux Hommes (Abtei Saint-Étienne)",
    es: "Abbaye aux Hommes (abadía Saint-Étienne)",
    it: "Abbaye aux Hommes (abbazia Saint-Étienne)",
  },
  "Abbaye aux Dames (la Trinité)": {
    en: "Abbaye aux Dames (la Trinité abbey)",
    de: "Abbaye aux Dames (Abtei la Trinité)",
    es: "Abbaye aux Dames (abadía la Trinité)",
    it: "Abbaye aux Dames (abbazia la Trinité)",
  },
  "Musée de Normandie": { en: "Normandy Museum", de: "Museum der Normandie", es: "Museo de Normandía", it: "Museo della Normandia" },
  "Le Mémorial de Caen": { en: "The Caen Memorial", de: "Das Mémorial de Caen", es: "El Memorial de Caen", it: "Il Mémorial de Caen" },
  "Musée des Beaux-Arts de Caen": {
    en: "Caen Fine Arts Museum",
    de: "Museum der Schönen Künste Caen",
    es: "Museo de Bellas Artes de Caen",
    it: "Museo delle Belle Arti di Caen",
  },
  "Plages du Débarquement": {
    en: "D-Day Landing Beaches",
    de: "Landungsstrände (D-Day)",
    es: "Playas del Desembarco",
    it: "Spiagge dello Sbarco",
  },
  "Cimetière américain de Colleville-sur-Mer": {
    en: "Colleville-sur-Mer American Cemetery",
    de: "Amerikanischer Friedhof Colleville-sur-Mer",
    es: "Cementerio americano de Colleville-sur-Mer",
    it: "Cimitero americano di Colleville-sur-Mer",
  },
  "Le Bassin Saint-Pierre (port de plaisance)": {
    en: "The Bassin Saint-Pierre (marina)",
    de: "Das Bassin Saint-Pierre (Yachthafen)",
    es: "El Bassin Saint-Pierre (puerto deportivo)",
    it: "Il Bassin Saint-Pierre (porto turistico)",
  },
  "Le Jardin des Plantes": {
    en: "The Botanical Garden (Jardin des Plantes)",
    de: "Der Botanische Garten (Jardin des Plantes)",
    es: "El Jardín Botánico (Jardin des Plantes)",
    it: "Il Giardino Botanico (Jardin des Plantes)",
  },
  "Parc de la Colline aux Oiseaux": {
    en: "Colline aux Oiseaux Park",
    de: "Park Colline aux Oiseaux",
    es: "Parque de la Colline aux Oiseaux",
    it: "Parco della Colline aux Oiseaux",
  },
  "Plage de Deauville": { en: "Deauville Beach", de: "Strand von Deauville", es: "Playa de Deauville", it: "Spiaggia di Deauville" },
  "Théâtre de Caen": { en: "Caen Theatre", de: "Theater von Caen", es: "Teatro de Caen", it: "Teatro di Caen" },
  "Marché du dimanche matin sur le port": {
    en: "Sunday morning market at the harbour",
    de: "Sonntagvormittagsmarkt am Hafen",
    es: "Mercado del domingo por la mañana en el puerto",
    it: "Mercato della domenica mattina al porto",
  },
  "Centre commercial Les Rives de l'Orne": {
    en: "Les Rives de l'Orne shopping centre",
    de: "Einkaufszentrum Les Rives de l'Orne",
    es: "Centro comercial Les Rives de l'Orne",
    it: "Centro commerciale Les Rives de l'Orne",
  },
  "Épicerie de nuit les Quatrans": {
    en: "Les Quatrans night grocery",
    de: "Nachtladen Les Quatrans",
    es: "Tienda nocturna Les Quatrans",
    it: "Alimentari notturno Les Quatrans",
  },
  "Boucherie Saint-Sauveur": {
    en: "Saint-Sauveur butcher's",
    de: "Metzgerei Saint-Sauveur",
    es: "Carnicería Saint-Sauveur",
    it: "Macelleria Saint-Sauveur",
  },
  "Arrêt de tram « Place de la Mare »": {
    en: "Tram stop “Place de la Mare”",
    de: "Straßenbahnhaltestelle „Place de la Mare“",
    es: "Parada de tranvía «Place de la Mare»",
    it: "Fermata del tram «Place de la Mare»",
  },
  "Arrêt de bus « Jardin des Plantes »": {
    en: "Bus stop “Jardin des Plantes”",
    de: "Bushaltestelle „Jardin des Plantes“",
    es: "Parada de autobús «Jardin des Plantes»",
    it: "Fermata dell'autobus «Jardin des Plantes»",
  },
  "Arrêt de tram « Université »": {
    en: "Tram stop “Université”",
    de: "Straßenbahnhaltestelle „Université“",
    es: "Parada de tranvía «Université»",
    it: "Fermata del tram «Université»",
  },
  "Arrêt de tram « Château Quatrans »": {
    en: "Tram stop “Château Quatrans”",
    de: "Straßenbahnhaltestelle „Château Quatrans“",
    es: "Parada de tranvía «Château Quatrans»",
    it: "Fermata del tram «Château Quatrans»",
  },
  "Réseau Twisto (tram & bus)": {
    en: "Twisto network (tram & bus)",
    de: "Twisto-Netz (Tram & Bus)",
    es: "Red Twisto (tranvía y autobús)",
    it: "Rete Twisto (tram e bus)",
  },
  "Gare SNCF de Caen": {
    en: "Caen railway station",
    de: "Bahnhof Caen",
    es: "Estación de tren de Caen",
    it: "Stazione di Caen",
  },
  "Gare maritime de Ouistreham (Brittany Ferries)": {
    en: "Ouistreham ferry terminal (Brittany Ferries)",
    de: "Fährterminal Ouistreham (Brittany Ferries)",
    es: "Terminal de ferris de Ouistreham (Brittany Ferries)",
    it: "Terminal dei traghetti di Ouistreham (Brittany Ferries)",
  },
  "Aéroport de Caen-Carpiquet": {
    en: "Caen-Carpiquet Airport",
    de: "Flughafen Caen-Carpiquet",
    es: "Aeropuerto de Caen-Carpiquet",
    it: "Aeroporto di Caen-Carpiquet",
  },
  "Pharmacie Schiebold-Derouet": {
    en: "Schiebold-Derouet pharmacy",
    de: "Apotheke Schiebold-Derouet",
    es: "Farmacia Schiebold-Derouet",
    it: "Farmacia Schiebold-Derouet",
  },
  "Pharmacie Danjou-Rousselot": {
    en: "Danjou-Rousselot pharmacy",
    de: "Apotheke Danjou-Rousselot",
    es: "Farmacia Danjou-Rousselot",
    it: "Farmacia Danjou-Rousselot",
  },
  "Grande Pharmacie de Caen": {
    en: "Grande Pharmacie de Caen (large pharmacy)",
    de: "Grande Pharmacie de Caen (große Apotheke)",
    es: "Grande Pharmacie de Caen (gran farmacia)",
    it: "Grande Pharmacie de Caen (grande farmacia)",
  },
  "CHU Caen Normandie": {
    en: "Caen Normandie University Hospital",
    de: "Universitätsklinikum Caen Normandie",
    es: "Hospital Universitario Caen Normandie",
    it: "Ospedale universitario Caen Normandie",
  },
  "SOS Médecins Caen": {
    en: "SOS Médecins Caen (on-call doctors)",
    de: "SOS Médecins Caen (ärztlicher Notdienst)",
    es: "SOS Médecins Caen (médicos de urgencia)",
    it: "SOS Médecins Caen (medici a domicilio)",
  },
  "Commissariat de police de Caen": {
    en: "Caen police station",
    de: "Polizeiwache Caen",
    es: "Comisaría de policía de Caen",
    it: "Commissariato di polizia di Caen",
  },
  "Le Flore — Bar Tabac Presse": {
    en: "Le Flore — tobacconist & newsagent",
    de: "Le Flore — Tabak- und Zeitungsladen",
    es: "Le Flore — estanco y prensa",
    it: "Le Flore — tabaccheria e giornali",
  },

  // ============================================================ Saint-Jean
  "Bienvenue dans l'appartement Saint-Jean, en plein cœur de Caen ! Vous êtes rue Saint-Jean, à deux pas des restaurants, des commerces et du port — tout se fait à pied. Son petit plus : un balcon avec vue sur les toits de Caen, parfait pour un café le matin ou un verre le soir. Bon à savoir : le logement se situe au 3ᵉ étage, sans ascenseur. Très bon séjour ! ☕":
    {
      en: "Welcome to the Saint-Jean apartment, right in the heart of Caen! You're on Rue Saint-Jean, just steps from restaurants, shops and the harbour — everything is within walking distance. Its little extra: a balcony overlooking the rooftops of Caen, perfect for a morning coffee or an evening drink. Good to know: the apartment is on the 3rd floor, with no lift. Enjoy your stay! ☕",
      de: "Willkommen in der Wohnung Saint-Jean, mitten im Herzen von Caen! Sie wohnen in der Rue Saint-Jean, nur wenige Schritte von Restaurants, Geschäften und dem Hafen entfernt – alles ist zu Fuß erreichbar. Das kleine Extra: ein Balkon mit Blick über die Dächer von Caen, perfekt für einen Kaffee am Morgen oder einen Drink am Abend. Gut zu wissen: Die Wohnung befindet sich im 3. Stock, ohne Aufzug. Einen schönen Aufenthalt! ☕",
      es: "¡Bienvenido al apartamento Saint-Jean, en pleno corazón de Caen! Está en la rue Saint-Jean, a dos pasos de restaurantes, comercios y del puerto: todo se hace a pie. Su pequeño plus: un balcón con vistas a los tejados de Caen, perfecto para un café por la mañana o una copa por la noche. Un dato útil: el apartamento está en el 3.er piso, sin ascensor. ¡Feliz estancia! ☕",
      it: "Benvenuti nell'appartamento Saint-Jean, nel pieno cuore di Caen! Vi trovate in rue Saint-Jean, a due passi da ristoranti, negozi e dal porto: tutto è raggiungibile a piedi. Il suo piccolo plus: un balcone con vista sui tetti di Caen, perfetto per un caffè al mattino o un aperitivo la sera. Da sapere: l'appartamento si trova al 3º piano, senza ascensore. Buon soggiorno! ☕",
    },
  "Arrivée autonome jusqu'à 22h": {
    en: "Self check-in until 10 p.m.",
    de: "Selbstständige Anreise bis 22 Uhr",
    es: "Llegada autónoma hasta las 22 h",
    it: "Arrivo autonomo fino alle 22",
  },
  "L'accès à l'appartement se fait en autonomie ; vous pouvez arriver jusqu'à 22h.":
    {
      en: "Access to the apartment is self-service; you can arrive up until 10 p.m.",
      de: "Der Zugang zur Wohnung erfolgt selbstständig; Sie können bis 22 Uhr anreisen.",
      es: "El acceso al apartamento es autónomo; puede llegar hasta las 22 h.",
      it: "L'accesso all'appartamento è autonomo; potete arrivare fino alle 22.",
    },
  "Les clés se trouvent dans la boîte à clés. Composez le code indiqué ci-dessus pour l'ouvrir.":
    {
      en: "The keys are in the key box. Enter the code shown above to open it.",
      de: "Die Schlüssel befinden sich im Schlüsselkasten. Geben Sie den oben angegebenen Code ein, um ihn zu öffnen.",
      es: "Las llaves se encuentran en la caja de llaves. Introduzca el código indicado arriba para abrirla.",
      it: "Le chiavi si trovano nella cassetta delle chiavi. Componete il codice indicato sopra per aprirla.",
    },
  "L'appartement est au 3ᵉ étage à droite — porte de droite.": {
    en: "The apartment is on the 3rd floor on the right — the right-hand door.",
    de: "Die Wohnung befindet sich im 3. Stock rechts — die rechte Tür.",
    es: "El apartamento está en la 3.ª planta a la derecha — la puerta de la derecha.",
    it: "L'appartamento è al 3º piano a destra — la porta di destra.",
  },
  "Pensez à bien remettre les clés dans la boîte à clés à votre départ et à refermer celle-ci.":
    {
      en: "Remember to put the keys back in the key box when you leave and to close it.",
      de: "Denken Sie daran, die Schlüssel bei Ihrer Abreise wieder in den Schlüsselkasten zu legen und diesen zu schließen.",
      es: "Recuerde volver a dejar las llaves en la caja de llaves al marcharse y cerrarla.",
      it: "Ricordatevi di rimettere le chiavi nella cassetta delle chiavi alla partenza e di richiuderla.",
    },
  "Le logement se situe en plein centre-ville : il n'y a pas de place de parking privée.\nStationnement payant en voirie dans le secteur (horodateurs) et plusieurs parkings publics à proximité (Parking de la République, Parking du Théâtre, Parking de la gare). Pensez à l'appli de stationnement de la ville pour payer à distance.":
    {
      en: "The property is right in the city centre: there is no private parking space.\nPaid on-street parking in the area (ticket machines) and several public car parks nearby (Parking de la République, Parking du Théâtre, Parking de la gare). Consider the city's parking app to pay remotely.",
      de: "Die Unterkunft liegt mitten im Stadtzentrum: Es gibt keinen privaten Parkplatz.\nKostenpflichtiges Parken am Straßenrand im Viertel (Parkautomaten) und mehrere öffentliche Parkhäuser in der Nähe (Parking de la République, Parking du Théâtre, Parking de la gare). Nutzen Sie die Park-App der Stadt, um aus der Ferne zu bezahlen.",
      es: "El alojamiento se encuentra en pleno centro: no hay plaza de aparcamiento privada.\nAparcamiento de pago en la vía pública en la zona (parquímetros) y varios aparcamientos públicos cercanos (Parking de la République, Parking du Théâtre, Parking de la gare). Utilice la aplicación de aparcamiento de la ciudad para pagar a distancia.",
      it: "L'alloggio si trova in pieno centro città: non c'è un posto auto privato.\nParcheggio a pagamento su strada nella zona (parchimetri) e diversi parcheggi pubblici nelle vicinanze (Parking de la République, Parking du Théâtre, Parking de la gare). Potete usare l'app di parcheggio della città per pagare a distanza.",
    },
  "Chambre avec lit double (140 × 200 cm), rangements et dressing": {
    en: "Bedroom with a double bed (140 × 200 cm), storage and a dressing area",
    de: "Schlafzimmer mit Doppelbett (140 × 200 cm), Stauraum und Ankleidebereich",
    es: "Dormitorio con cama doble (140 × 200 cm), armarios y vestidor",
    it: "Camera con letto matrimoniale (140 × 200 cm), armadi e cabina armadio",
  },
  "Salon lumineux avec canapé et TV": {
    en: "Bright living room with sofa and TV",
    de: "Helles Wohnzimmer mit Sofa und Fernseher",
    es: "Salón luminoso con sofá y TV",
    it: "Soggiorno luminoso con divano e TV",
  },
  "Cuisine séparée entièrement équipée": {
    en: "Separate, fully equipped kitchen",
    de: "Separate, voll ausgestattete Küche",
    es: "Cocina independiente totalmente equipada",
    it: "Cucina separata completamente attrezzata",
  },
  "Salle de bain avec baignoire/douche": {
    en: "Bathroom with bathtub/shower",
    de: "Badezimmer mit Badewanne/Dusche",
    es: "Baño con bañera/ducha",
    it: "Bagno con vasca/doccia",
  },
  "WC séparés": {
    en: "Separate toilet",
    de: "Separates WC",
    es: "Aseo independiente",
    it: "WC separato",
  },
  "Balcon avec vue sur la rue Saint-Jean et les toits de Caen": {
    en: "Balcony overlooking Rue Saint-Jean and the rooftops of Caen",
    de: "Balkon mit Blick auf die Rue Saint-Jean und die Dächer von Caen",
    es: "Balcón con vistas a la rue Saint-Jean y a los tejados de Caen",
    it: "Balcone con vista sulla rue Saint-Jean e sui tetti di Caen",
  },
  "Deux télécommandes sont nécessaires : la télécommande Sony (marquée « TV », avec pavé de chiffres) pour l'écran, et la télécommande Orange (noire et fine) pour le décodeur.\n\n1. Allumez la télévision avec la télécommande Sony — bouton de mise en marche en haut à droite.\n2. Allumez le décodeur Orange avec sa télécommande — bouton de mise en marche en haut.\n3. Avec la télécommande Sony, appuyez sur le bouton Source/Entrée (en haut à gauche) et sélectionnez « HDMI3 ».\n4. Les chaînes s'affichent : utilisez ensuite la télécommande Orange pour changer de chaîne, régler le volume et naviguer.\n\nSi l'écran reste noir, vérifiez que le décodeur est allumé (petit voyant rouge sous la TV) et que la source est bien sur HDMI3.":
    {
      en: "Two remotes are needed: the Sony remote (labelled “TV”, with the number pad) for the screen, and the Orange remote (slim and black) for the set-top box.\n\n1. Turn on the television with the Sony remote — power button, top right.\n2. Turn on the Orange set-top box with its remote — power button, at the top.\n3. With the Sony remote, press the Source/Input button (top left) and select “HDMI3”.\n4. The channels appear: then use the Orange remote to change channels, adjust the volume and navigate.\n\nIf the screen stays black, check that the set-top box is on (small red light under the TV) and that the source is set to HDMI3.",
      de: "Sie benötigen zwei Fernbedienungen: die Sony-Fernbedienung (mit „TV“ beschriftet, mit Zifferntasten) für den Bildschirm und die Orange-Fernbedienung (schmal und schwarz) für den Receiver.\n\n1. Schalten Sie den Fernseher mit der Sony-Fernbedienung ein – Ein-/Aus-Taste oben rechts.\n2. Schalten Sie den Orange-Receiver mit seiner Fernbedienung ein – Ein-/Aus-Taste oben.\n3. Drücken Sie mit der Sony-Fernbedienung die Quelle-/Eingangstaste (oben links) und wählen Sie „HDMI3“.\n4. Die Sender erscheinen: Verwenden Sie dann die Orange-Fernbedienung, um umzuschalten, die Lautstärke zu regeln und zu navigieren.\n\nWenn der Bildschirm schwarz bleibt, prüfen Sie, ob der Receiver eingeschaltet ist (kleines rotes Licht unter dem Fernseher) und ob die Quelle auf HDMI3 steht.",
      es: "Se necesitan dos mandos: el mando Sony (con la etiqueta «TV» y teclado numérico) para la pantalla, y el mando Orange (fino y negro) para el descodificador.\n\n1. Encienda el televisor con el mando Sony — botón de encendido, arriba a la derecha.\n2. Encienda el descodificador Orange con su mando — botón de encendido, en la parte superior.\n3. Con el mando Sony, pulse el botón de Fuente/Entrada (arriba a la izquierda) y seleccione «HDMI3».\n4. Aparecen los canales: use después el mando Orange para cambiar de canal, ajustar el volumen y navegar.\n\nSi la pantalla permanece en negro, compruebe que el descodificador está encendido (pequeña luz roja debajo del televisor) y que la fuente está en HDMI3.",
      it: "Servono due telecomandi: il telecomando Sony (con la scritta «TV» e il tastierino numerico) per lo schermo, e il telecomando Orange (sottile e nero) per il decoder.\n\n1. Accendete il televisore con il telecomando Sony — tasto di accensione in alto a destra.\n2. Accendete il decoder Orange con il suo telecomando — tasto di accensione in alto.\n3. Con il telecomando Sony, premete il tasto Sorgente/Ingresso (in alto a sinistra) e selezionate «HDMI3».\n4. Compaiono i canali: usate poi il telecomando Orange per cambiare canale, regolare il volume e navigare.\n\nSe lo schermo resta nero, verificate che il decoder sia acceso (piccola spia rossa sotto la TV) e che la sorgente sia impostata su HDMI3.",
    },
  "🛁 Salle de bain": {
    en: "🛁 Bathroom",
    de: "🛁 Badezimmer",
    es: "🛁 Baño",
    it: "🛁 Bagno",
  },
  "La salle de bain dispose d'une baignoire avec douche. Les WC sont séparés. Merci de bien refermer le rideau / la paroi pour éviter les éclaboussures.":
    {
      en: "The bathroom has a bathtub with a shower. The toilet is separate. Please close the curtain / screen properly to avoid splashes.",
      de: "Das Badezimmer verfügt über eine Badewanne mit Dusche. Das WC ist separat. Bitte schließen Sie den Vorhang / die Trennwand richtig, um Spritzer zu vermeiden.",
      es: "El baño dispone de bañera con ducha. El aseo es independiente. Por favor, cierre bien la cortina / mampara para evitar salpicaduras.",
      it: "Il bagno dispone di una vasca con doccia. Il WC è separato. Vi preghiamo di chiudere bene la tenda / il pannello per evitare schizzi.",
    },
  "🧺 Lave-linge": {
    en: "🧺 Washing machine",
    de: "🧺 Waschmaschine",
    es: "🧺 Lavadora",
    it: "🧺 Lavatrice",
  },
  "Un lave-linge est à votre disposition. Utilisez une petite dose de lessive et lancez un programme court. Merci d'étendre le linge plutôt que de le laisser dans le tambour.":
    {
      en: "A washing machine is available. Use a small amount of detergent and run a short cycle. Please hang the laundry up rather than leaving it in the drum.",
      de: "Eine Waschmaschine steht zur Verfügung. Verwenden Sie wenig Waschmittel und wählen Sie ein kurzes Programm. Bitte hängen Sie die Wäsche auf, anstatt sie in der Trommel zu lassen.",
      es: "Hay una lavadora a su disposición. Use poca cantidad de detergente y ponga un programa corto. Por favor, tienda la ropa en lugar de dejarla en el tambor.",
      it: "È a vostra disposizione una lavatrice. Usate una piccola dose di detersivo e avviate un programma breve. Vi preghiamo di stendere il bucato anziché lasciarlo nel cestello.",
    },
  "🍳 Cuisine": {
    en: "🍳 Kitchen",
    de: "🍳 Küche",
    es: "🍳 Cocina",
    it: "🍳 Cucina",
  },
  "La cuisine, séparée du séjour, est entièrement équipée : four, micro-ondes, plaques de cuisson, lave-vaisselle, réfrigérateur et machine à café Nespresso (à capsules), ainsi que tout le nécessaire de cuisine.":
    {
      en: "The kitchen, separate from the living room, is fully equipped: oven, microwave, hob, dishwasher, fridge and a Nespresso coffee machine (capsules), along with everything you need to cook.",
      de: "Die vom Wohnzimmer getrennte Küche ist voll ausgestattet: Backofen, Mikrowelle, Kochfeld, Geschirrspüler, Kühlschrank und eine Nespresso-Kaffeemaschine (Kapseln) sowie alles, was Sie zum Kochen brauchen.",
      es: "La cocina, separada del salón, está totalmente equipada: horno, microondas, placa de cocción, lavavajillas, frigorífico y cafetera Nespresso (de cápsulas), además de todo lo necesario para cocinar.",
      it: "La cucina, separata dal soggiorno, è completamente attrezzata: forno, microonde, piano cottura, lavastoviglie, frigorifero e macchina da caffè Nespresso (a capsule), oltre a tutto il necessario per cucinare.",
    },
  "Plaques de cuisson": {
    en: "Hob",
    de: "Kochfeld",
    es: "Placa de cocción",
    it: "Piano cottura",
  },
  TV: {
    en: "TV",
    de: "Fernseher",
    es: "TV",
    it: "TV",
  },
  "Logement non-fumeur : merci de descendre dans la rue pour fumer ou vapoter. Les fêtes et les soirées sont strictement interdites au sein de l'appartement. Les animaux de compagnie sont acceptés (1 animal maximum), sous réserve du supplément correspondant. Merci de veiller à la tranquillité du voisinage en limitant les nuisances sonores, notamment sur le balcon.":
    {
      en: "Non-smoking property: please go down to the street to smoke or vape. Parties and gatherings are strictly forbidden inside the apartment. Pets are allowed (1 pet maximum), subject to the corresponding surcharge. Please respect the neighbours' peace and quiet by keeping noise down, especially on the balcony.",
      de: "Nichtraucher-Unterkunft: Bitte gehen Sie zum Rauchen oder Dampfen auf die Straße. Partys und Feiern sind in der Wohnung strengstens untersagt. Haustiere sind erlaubt (maximal 1 Tier), vorbehaltlich des entsprechenden Aufpreises. Bitte achten Sie auf die Ruhe der Nachbarn und vermeiden Sie Lärm, insbesondere auf dem Balkon.",
      es: "Alojamiento para no fumadores: por favor, baje a la calle para fumar o vapear. Las fiestas y reuniones están estrictamente prohibidas en el apartamento. Se admiten animales (máximo 1), sujeto al suplemento correspondiente. Por favor, respete la tranquilidad del vecindario limitando el ruido, especialmente en el balcón.",
      it: "Alloggio per non fumatori: vi preghiamo di scendere in strada per fumare o svapare. Le feste e i ricevimenti sono severamente vietati all'interno dell'appartamento. Gli animali domestici sono ammessi (massimo 1), previo supplemento corrispondente. Vi preghiamo di rispettare la tranquillità del vicinato limitando i rumori, in particolare sul balcone.",
    },
  "Les déchets doivent être triés et déposés dans les conteneurs prévus à cet effet.\n🟡 Bac jaune : emballages et déchets recyclables\n⚫ Bac gris : ordures ménagères\n🍷 Verre : conteneur situé au 88 rue Saint-Jean":
    {
      en: "Waste must be sorted and placed in the bins provided.\n🟡 Yellow bin: packaging and recyclables\n⚫ Grey bin: household waste\n🍷 Glass: container at 88 Rue Saint-Jean",
      de: "Der Abfall muss getrennt und in die dafür vorgesehenen Behälter geworfen werden.\n🟡 Gelbe Tonne: Verpackungen und Wertstoffe\n⚫ Graue Tonne: Restmüll\n🍷 Glas: Container in der Rue Saint-Jean 88",
      es: "Los residuos deben separarse y depositarse en los contenedores previstos.\n🟡 Contenedor amarillo: envases y reciclables\n⚫ Contenedor gris: residuos domésticos\n🍷 Vidrio: contenedor en el 88 de la rue Saint-Jean",
      it: "I rifiuti devono essere differenziati e depositati negli appositi contenitori.\n🟡 Bidone giallo: imballaggi e riciclabili\n⚫ Bidone grigio: rifiuti domestici\n🍷 Vetro: contenitore al civico 88 di rue Saint-Jean",
    },
  "Balcon avec vue": {
    en: "Balcony with a view",
    de: "Balkon mit Aussicht",
    es: "Balcón con vistas",
    it: "Balcone con vista",
  },
  "Chambre séparée (lit double 140 × 200)": {
    en: "Separate bedroom (double bed 140 × 200)",
    de: "Separates Schlafzimmer (Doppelbett 140 × 200)",
    es: "Dormitorio independiente (cama doble 140 × 200)",
    it: "Camera separata (letto matrimoniale 140 × 200)",
  },
  "Cuisine séparée équipée": {
    en: "Separate equipped kitchen",
    de: "Separate ausgestattete Küche",
    es: "Cocina independiente equipada",
    it: "Cucina separata attrezzata",
  },
  "Salle de bain avec baignoire": {
    en: "Bathroom with a bathtub",
    de: "Badezimmer mit Badewanne",
    es: "Baño con bañera",
    it: "Bagno con vasca",
  },
  "Faire la vaisselle, la ranger et vider les poubelles": {
    en: "Wash the dishes, put them away and empty the bins",
    de: "Geschirr spülen, wegräumen und Mülleimer leeren",
    es: "Lavar los platos, guardarlos y vaciar la basura",
    it: "Lavare i piatti, riporli e svuotare la spazzatura",
  },
  "Fermer les fenêtres et la porte du balcon, éteindre les lumières et baisser la température des radiateurs":
    {
      en: "Close the windows and the balcony door, turn off the lights and turn down the radiators",
      de: "Fenster und Balkontür schließen, Licht ausschalten und Heizkörper herunterdrehen",
      es: "Cerrar las ventanas y la puerta del balcón, apagar las luces y bajar la temperatura de los radiadores",
      it: "Chiudere le finestre e la porta del balcone, spegnere le luci e abbassare la temperatura dei termosifoni",
    },
  "Rue Saint-Jean — restaurants, cafés & commerces (sur place)": {
    en: "Rue Saint-Jean — restaurants, cafés & shops (right outside)",
    de: "Rue Saint-Jean — Restaurants, Cafés & Geschäfte (direkt vor Ort)",
    es: "Rue Saint-Jean — restaurantes, cafeterías y comercios (en la misma calle)",
    it: "Rue Saint-Jean — ristoranti, caffè e negozi (sul posto)",
  },
  "Port de plaisance — bars & restaurants (3 min)": {
    en: "Marina — bars & restaurants (3 min)",
    de: "Yachthafen — Bars & Restaurants (3 Min.)",
    es: "Puerto deportivo — bares y restaurantes (3 min)",
    it: "Porto turistico — bar e ristoranti (3 min)",
  },
  "Église Saint-Jean (5 min)": {
    en: "Saint-Jean church (5 min)",
    de: "Kirche Saint-Jean (5 Min.)",
    es: "Iglesia de Saint-Jean (5 min)",
    it: "Chiesa di Saint-Jean (5 min)",
  },
  "Théâtre de Caen (6–7 min)": {
    en: "Caen Theatre (6–7 min)",
    de: "Theater von Caen (6–7 Min.)",
    es: "Teatro de Caen (6–7 min)",
    it: "Teatro di Caen (6–7 min)",
  },
  "Hyper-centre — shopping, bars, restaurants (7–8 min)": {
    en: "City centre — shopping, bars, restaurants (7–8 min)",
    de: "Stadtzentrum — Shopping, Bars, Restaurants (7–8 Min.)",
    es: "Centro — tiendas, bares, restaurantes (7–8 min)",
    it: "Centro città — shopping, bar, ristoranti (7–8 min)",
  },
  "Quartier du Vaugueux — restaurants (8–10 min)": {
    en: "Vaugueux district — restaurants (8–10 min)",
    de: "Viertel Vaugueux — Restaurants (8–10 Min.)",
    es: "Barrio del Vaugueux — restaurantes (8–10 min)",
    it: "Quartiere du Vaugueux — ristoranti (8–10 min)",
  },
  "Château de Caen (10–12 min)": {
    en: "Caen Castle (10–12 min)",
    de: "Schloss von Caen (10–12 Min.)",
    es: "Castillo de Caen (10–12 min)",
    it: "Castello di Caen (10–12 min)",
  },
  "Vous êtes en plein centre-ville de Caen, sur l'une des rues les plus commerçantes, à deux pas du port de plaisance. Tout se fait à pied : restaurants, commerces, monuments. Le Mémorial de Caen est à moins de 10 minutes en voiture.":
    {
      en: "You're right in the centre of Caen, on one of its busiest shopping streets, just steps from the marina. Everything is within walking distance: restaurants, shops, landmarks. The Caen Memorial is less than 10 minutes away by car.",
      de: "Sie wohnen mitten im Zentrum von Caen, in einer der belebtesten Einkaufsstraßen, nur wenige Schritte vom Yachthafen entfernt. Alles ist zu Fuß erreichbar: Restaurants, Geschäfte, Sehenswürdigkeiten. Das Mémorial de Caen ist weniger als 10 Autominuten entfernt.",
      es: "Está en pleno centro de Caen, en una de sus calles más comerciales, a dos pasos del puerto deportivo. Todo se hace a pie: restaurantes, comercios, monumentos. El Memorial de Caen está a menos de 10 minutos en coche.",
      it: "Vi trovate in pieno centro di Caen, in una delle vie più commerciali, a due passi dal porto turistico. Tutto è raggiungibile a piedi: ristoranti, negozi, monumenti. Il Mémorial de Caen è a meno di 10 minuti in auto.",
    },
  "Vous êtes idéalement placé pour découvrir Caen à pied : flânez sur la rue Saint-Jean et ses commerces, rejoignez le château et l'Abbaye aux Hommes, puis offrez-vous une soirée dans le quartier du Vaugueux, qui concentre les meilleures tables. Pour les gourmands, goûtez les tripes à la mode de Caen, la spécialité locale !":
    {
      en: "You're perfectly placed to explore Caen on foot: stroll along Rue Saint-Jean and its shops, head up to the castle and the Abbaye aux Hommes, then treat yourself to an evening in the Vaugueux district, home to the best tables. For food lovers, try the tripes à la mode de Caen, the local speciality!",
      de: "Sie sind perfekt gelegen, um Caen zu Fuß zu erkunden: Schlendern Sie über die Rue Saint-Jean und ihre Geschäfte, gehen Sie hinauf zum Schloss und zur Abbaye aux Hommes und gönnen Sie sich dann einen Abend im Viertel Vaugueux, wo die besten Lokale zu finden sind. Für Feinschmecker: Probieren Sie die Tripes à la mode de Caen, die lokale Spezialität!",
      es: "Está perfectamente situado para descubrir Caen a pie: pasee por la rue Saint-Jean y sus comercios, suba hasta el castillo y la Abbaye aux Hommes, y luego regálese una velada en el barrio del Vaugueux, que reúne las mejores mesas. Para los golosos, ¡pruebe los tripes à la mode de Caen, la especialidad local!",
      it: "Siete perfettamente posizionati per scoprire Caen a piedi: passeggiate lungo la rue Saint-Jean e i suoi negozi, salite al castello e all'Abbaye aux Hommes, poi concedetevi una serata nel quartiere du Vaugueux, che raccoglie le tavole migliori. Per i golosi, assaggiate le tripes à la mode de Caen, la specialità locale!",
    },

  // ------------------------------------------- Saint-Jean · Autour de moi
  "Cuisine vietnamienne, le restaurant le plus proche (~20 m).": {
    en: "Vietnamese cuisine, the nearest restaurant (~20 m).",
    de: "Vietnamesische Küche, das nächstgelegene Restaurant (~20 m).",
    es: "Cocina vietnamita, el restaurante más cercano (~20 m).",
    it: "Cucina vietnamita, il ristorante più vicino (~20 m).",
  },
  "Sushis et cuisine japonaise, à deux pas.": {
    en: "Sushi and Japanese cuisine, just around the corner.",
    de: "Sushi und japanische Küche, ganz in der Nähe.",
    es: "Sushi y cocina japonesa, a dos pasos.",
    it: "Sushi e cucina giapponese, a due passi.",
  },
  "Cuisine asiatique.": {
    en: "Asian cuisine.",
    de: "Asiatische Küche.",
    es: "Cocina asiática.",
    it: "Cucina asiatica.",
  },
  "Bistrot de cuisine française.": {
    en: "French bistro.",
    de: "Französisches Bistro.",
    es: "Bistró de cocina francesa.",
    it: "Bistrot di cucina francese.",
  },
  "Spécialités indiennes.": {
    en: "Indian specialities.",
    de: "Indische Spezialitäten.",
    es: "Especialidades indias.",
    it: "Specialità indiane.",
  },
  "Crêperie-galetterie.": {
    en: "Crêperie (sweet & savoury pancakes).",
    de: "Crêperie (süße & herzhafte Galettes).",
    es: "Crepería (crepes y galettes).",
    it: "Crêperie (crêpes dolci e salate).",
  },
  "Pizzeria italienne.": {
    en: "Italian pizzeria.",
    de: "Italienische Pizzeria.",
    es: "Pizzería italiana.",
    it: "Pizzeria italiana.",
  },
  "Table française réputée du quartier.": {
    en: "A well-known French restaurant in the area.",
    de: "Bekanntes französisches Restaurant im Viertel.",
    es: "Reconocido restaurante francés del barrio.",
    it: "Rinomato ristorante francese del quartiere.",
  },
  "Burgers et plats à emporter, tout proche.": {
    en: "Burgers and takeaway dishes, very close by.",
    de: "Burger und Gerichte zum Mitnehmen, ganz in der Nähe.",
    es: "Hamburguesas y platos para llevar, muy cerca.",
    it: "Burger e piatti da asporto, molto vicino.",
  },
  "Sandwichs et snacks à emporter.": {
    en: "Sandwiches and snacks to take away.",
    de: "Sandwiches und Snacks zum Mitnehmen.",
    es: "Bocadillos y snacks para llevar.",
    it: "Panini e snack da asporto.",
  },
  "Café-bar le plus proche, à ~30 m.": {
    en: "The nearest café-bar, ~30 m away.",
    de: "Das nächstgelegene Café-Bar, ~30 m entfernt.",
    es: "El café-bar más cercano, a ~30 m.",
    it: "Il caffè-bar più vicino, a ~30 m.",
  },
  "Bar de quartier.": {
    en: "Local neighbourhood bar.",
    de: "Bar im Viertel.",
    es: "Bar de barrio.",
    it: "Bar di quartiere.",
  },
  "Pub convivial.": {
    en: "Friendly pub.",
    de: "Gemütlicher Pub.",
    es: "Pub acogedor.",
    it: "Pub accogliente.",
  },
  "Bar animé du côté du port.": {
    en: "Lively bar near the harbour.",
    de: "Lebhafte Bar in Hafennähe.",
    es: "Bar animado cerca del puerto.",
    it: "Bar vivace vicino al porto.",
  },
  "Bar-brasserie, le long des quais.": {
    en: "Bar-brasserie along the quays.",
    de: "Bar-Brasserie entlang der Kais.",
    es: "Bar-brasería junto a los muelles.",
    it: "Bar-brasserie lungo le banchine.",
  },
  "Supérette de dépannage.": {
    en: "Convenience store for essentials.",
    de: "Nahversorger für den Notfall.",
    es: "Tienda de conveniencia para imprevistos.",
    it: "Minimarket di prima necessità.",
  },
  "Supermarché de centre-ville, ouvert tard.": {
    en: "City-centre supermarket, open late.",
    de: "Supermarkt im Stadtzentrum, lange geöffnet.",
    es: "Supermercado del centro, abierto hasta tarde.",
    it: "Supermercato in centro, aperto fino a tardi.",
  },
  "Supermarché bio et vrac.": {
    en: "Organic and bulk supermarket.",
    de: "Bio- und Unverpackt-Supermarkt.",
    es: "Supermercado ecológico y a granel.",
    it: "Supermercato biologico e sfuso.",
  },
  "Supérette ouverte tard.": {
    en: "Convenience store open late.",
    de: "Nahversorger, lange geöffnet.",
    es: "Tienda de conveniencia abierta hasta tarde.",
    it: "Minimarket aperto fino a tardi.",
  },
  "Boulangerie artisanale.": {
    en: "Artisan bakery.",
    de: "Handwerksbäckerei.",
    es: "Panadería artesanal.",
    it: "Panificio artigianale.",
  },
  "Boulangerie-pâtisserie.": {
    en: "Bakery and pastry shop.",
    de: "Bäckerei und Konditorei.",
    es: "Panadería y pastelería.",
    it: "Panetteria e pasticceria.",
  },
  "Boulangerie-pâtisserie réputée.": {
    en: "Well-known bakery and pastry shop.",
    de: "Bekannte Bäckerei und Konditorei.",
    es: "Reconocida panadería y pastelería.",
    it: "Rinomata panetteria e pasticceria.",
  },
  "Arrêt de tram « Résistance Saint-Jean »": {
    en: "Tram stop “Résistance Saint-Jean”",
    de: "Straßenbahnhaltestelle „Résistance Saint-Jean“",
    es: "Parada de tranvía «Résistance Saint-Jean»",
    it: "Fermata del tram «Résistance Saint-Jean»",
  },
  "L'arrêt de tram le plus proche (~200 m) — réseau Twisto, vers le centre, la gare et les campus.":
    {
      en: "The nearest tram stop (~200 m) — Twisto network, towards the centre, the station and the campuses.",
      de: "Die nächstgelegene Straßenbahnhaltestelle (~200 m) – Twisto-Netz, Richtung Zentrum, Bahnhof und Campus.",
      es: "La parada de tranvía más cercana (~200 m) — red Twisto, hacia el centro, la estación y los campus.",
      it: "La fermata del tram più vicina (~200 m) — rete Twisto, verso il centro, la stazione e i campus.",
    },
  "Arrêt de bus « Saint-Jean Église »": {
    en: "Bus stop “Saint-Jean Église”",
    de: "Bushaltestelle „Saint-Jean Église“",
    es: "Parada de autobús «Saint-Jean Église»",
    it: "Fermata dell'autobus «Saint-Jean Église»",
  },
  "L'arrêt de bus le plus proche (~170 m).": {
    en: "The nearest bus stop (~170 m).",
    de: "Die nächstgelegene Bushaltestelle (~170 m).",
    es: "La parada de autobús más cercana (~170 m).",
    it: "La fermata dell'autobus più vicina (~170 m).",
  },
  "Arrêt de tram « Quai de Juillet »": {
    en: "Tram stop “Quai de Juillet”",
    de: "Straßenbahnhaltestelle „Quai de Juillet“",
    es: "Parada de tranvía «Quai de Juillet»",
    it: "Fermata del tram «Quai de Juillet»",
  },
  "Arrêt de tram, le long des quais.": {
    en: "Tram stop, along the quays.",
    de: "Straßenbahnhaltestelle, entlang der Kais.",
    es: "Parada de tranvía, junto a los muelles.",
    it: "Fermata del tram, lungo le banchine.",
  },
  "Pharmacie Saint-Jean": {
    en: "Saint-Jean pharmacy",
    de: "Apotheke Saint-Jean",
    es: "Farmacia Saint-Jean",
    it: "Farmacia Saint-Jean",
  },
  "La pharmacie la plus proche (~50 m). Pharmacie de garde : composez le 3237.": {
    en: "The nearest pharmacy (~50 m). For the on-duty pharmacy: dial 3237.",
    de: "Die nächstgelegene Apotheke (~50 m). Notdienst-Apotheke: Wählen Sie 3237.",
    es: "La farmacia más cercana (~50 m). Farmacia de guardia: marque el 3237.",
    it: "La farmacia più vicina (~50 m). Farmacia di turno: componete il 3237.",
  },
  "Pharmacie de la République": {
    en: "République pharmacy",
    de: "Apotheke République",
    es: "Farmacia République",
    it: "Farmacia République",
  },
  "Pharmacie proche du théâtre.": {
    en: "Pharmacy near the theatre.",
    de: "Apotheke in der Nähe des Theaters.",
    es: "Farmacia cerca del teatro.",
    it: "Farmacia vicino al teatro.",
  },
  "Pharmacie Saint-Michel": {
    en: "Saint-Michel pharmacy",
    de: "Apotheke Saint-Michel",
    es: "Farmacia Saint-Michel",
    it: "Farmacia Saint-Michel",
  },
  "Pharmacie côté sud, près de la rue de Bayeux.": {
    en: "Pharmacy on the south side, near Rue de Bayeux.",
    de: "Apotheke auf der Südseite, nahe der Rue de Bayeux.",
    es: "Farmacia en la zona sur, cerca de la rue de Bayeux.",
    it: "Farmacia lato sud, vicino a rue de Bayeux.",
  },

  // ---------------------------------------------------------------- Sur les quais
  "Bienvenue à Caen ! Vous êtes en plein centre, à deux pas de la rue Saint-Jean et de ses commerces, avec une jolie vue sur les quais. Ici, tout se fait à pied. Très bon séjour ! ⛵":
    {
      en: "Welcome to Caen! You are right in the centre, a stone's throw from Rue Saint-Jean and its shops, with a lovely view over the quays. Here, everything is within walking distance. Have a wonderful stay! ⛵",
      de: "Willkommen in Caen! Sie wohnen mitten im Zentrum, nur wenige Schritte von der Rue Saint-Jean und ihren Geschäften entfernt, mit einem schönen Blick auf die Kais. Hier ist alles zu Fuß erreichbar. Einen schönen Aufenthalt! ⛵",
      es: "¡Bienvenido a Caen! Está en pleno centro, a dos pasos de la rue Saint-Jean y sus comercios, con una bonita vista a los muelles. Aquí todo se hace a pie. ¡Que tenga una estancia estupenda! ⛵",
      it: "Benvenuti a Caen! Siete in pieno centro, a due passi da rue Saint-Jean e dai suoi negozi, con una bella vista sui moli. Qui tutto si fa a piedi. Buon soggiorno! ⛵",
    },
  "Arrivée autonome à partir de 17h": {
    en: "Self check-in from 5 p.m.",
    de: "Selbstständige Anreise ab 17 Uhr",
    es: "Llegada autónoma a partir de las 17 h",
    it: "Arrivo in autonomia dalle 17",
  },
  "Arrivée entre 17h et 21h": {
    en: "Check-in between 5 p.m. and 9 p.m.",
    de: "Anreise zwischen 17 und 21 Uhr",
    es: "Llegada entre las 17 h y las 21 h",
    it: "Arrivo tra le 17 e le 21",
  },
  "L'accès au logement se fait en autonomie. Les clés se trouvent dans une boîte à clés sécurisée, à l'entrée de l'immeuble.":
    {
      en: "Access to the property is self check-in. The keys are in a secure key box at the entrance to the building.",
      de: "Der Zugang zur Wohnung erfolgt selbstständig. Die Schlüssel befinden sich in einem gesicherten Schlüsselkasten am Eingang des Gebäudes.",
      es: "El acceso a la vivienda se realiza de forma autónoma. Las llaves se encuentran en una caja de seguridad con llave, en la entrada del edificio.",
      it: "L'accesso all'alloggio avviene in autonomia. Le chiavi si trovano in una cassetta di sicurezza all'ingresso dell'edificio.",
    },
  "Le code de la boîte à clés et les instructions précises vous sont communiqués par message avant votre arrivée.":
    {
      en: "The key box code and the detailed instructions are sent to you by message before your arrival.",
      de: "Der Code des Schlüsselkastens und die genauen Anweisungen werden Ihnen vor Ihrer Ankunft per Nachricht mitgeteilt.",
      es: "El código de la caja de llaves y las instrucciones detalladas se le comunican por mensaje antes de su llegada.",
      it: "Il codice della cassetta delle chiavi e le istruzioni dettagliate vi vengono comunicati via messaggio prima del vostro arrivo.",
    },
  "L'appartement se situe au 5ᵉ étage, sans ascenseur — l'escalier en vaut la peine pour le calme et la vue !":
    {
      en: "The apartment is on the 5th floor, with no lift — the stairs are well worth it for the quiet and the view!",
      de: "Die Wohnung befindet sich im 5. Stock ohne Aufzug — die Treppe lohnt sich für die Ruhe und die Aussicht!",
      es: "El apartamento está en la 5ª planta, sin ascensor: ¡las escaleras merecen la pena por la tranquilidad y las vistas!",
      it: "L'appartamento si trova al 5º piano, senza ascensore — le scale valgono la pena per la tranquillità e la vista!",
    },
  "À votre départ, merci de remettre les clés dans la boîte à clés et de bien la refermer.":
    {
      en: "On departure, please put the keys back in the key box and close it securely.",
      de: "Legen Sie die Schlüssel bei Ihrer Abreise bitte zurück in den Schlüsselkasten und schließen Sie ihn gut.",
      es: "A su salida, vuelva a colocar las llaves en la caja y ciérrela bien.",
      it: "Alla partenza, riponete le chiavi nella cassetta e richiudetela bene.",
    },
  "Il n'y a pas de place de parking attitrée. Le stationnement est possible dans la rue (payant en journée, de 9h à 12h30 et de 14h à 19h). Pensez à l'appli de stationnement de la ville pour payer à distance.":
    {
      en: "There is no dedicated parking space. Street parking is possible (paid during the day, from 9 a.m. to 12:30 p.m. and from 2 p.m. to 7 p.m.). Consider the city's parking app to pay remotely.",
      de: "Es gibt keinen reservierten Parkplatz. Parken auf der Straße ist möglich (tagsüber kostenpflichtig, von 9 bis 12:30 Uhr und von 14 bis 19 Uhr). Nutzen Sie die Park-App der Stadt, um aus der Ferne zu bezahlen.",
      es: "No hay plaza de aparcamiento reservada. Es posible aparcar en la calle (de pago durante el día, de 9 h a 12:30 h y de 14 h a 19 h). Utilice la app de aparcamiento de la ciudad para pagar a distancia.",
      it: "Non c'è un posto auto riservato. È possibile parcheggiare in strada (a pagamento di giorno, dalle 9 alle 12:30 e dalle 14 alle 19). Usate l'app di parcheggio della città per pagare a distanza.",
    },
  "Chambre avec lit double (140 × 190 cm), grand dressing, store et rideau occultant": {
    en: "Bedroom with a double bed (140 × 190 cm), large dressing room, blind and blackout curtain",
    de: "Schlafzimmer mit Doppelbett (140 × 190 cm), großem Ankleidezimmer, Rollo und Verdunklungsvorhang",
    es: "Dormitorio con cama doble (140 × 190 cm), gran vestidor, estor y cortina opaca",
    it: "Camera con letto matrimoniale (140 × 190 cm), ampia cabina armadio, tenda a rullo e tenda oscurante",
  },
  "Salon cosy avec canapé-lit d'appoint et TV connectée": {
    en: "Cosy living room with an extra sofa bed and a smart TV",
    de: "Gemütliches Wohnzimmer mit zusätzlichem Schlafsofa und Smart-TV",
    es: "Salón acogedor con sofá cama de apoyo y televisión inteligente",
    it: "Soggiorno accogliente con divano letto aggiuntivo e smart TV",
  },
  "Cuisine entièrement équipée (lave-vaisselle, four, micro-ondes, Nespresso)": {
    en: "Fully equipped kitchen (dishwasher, oven, microwave, Nespresso)",
    de: "Voll ausgestattete Küche (Geschirrspüler, Backofen, Mikrowelle, Nespresso)",
    es: "Cocina totalmente equipada (lavavajillas, horno, microondas, Nespresso)",
    it: "Cucina completamente attrezzata (lavastoviglie, forno, microonde, Nespresso)",
  },
  "Salle de bain moderne avec douche et lave-linge": {
    en: "Modern bathroom with a shower and a washing machine",
    de: "Modernes Badezimmer mit Dusche und Waschmaschine",
    es: "Baño moderno con ducha y lavadora",
    it: "Bagno moderno con doccia e lavatrice",
  },
  "Les draps sont fournis et le lit (140 × 190 cm) est fait. Chaque voyageur dispose d'une serviette de toilette ; un tapis de bain et un torchon de cuisine sont également mis à votre disposition.":
    {
      en: "Bed linen is provided and the bed (140 × 190 cm) is made up. Each guest has a bath towel; a bath mat and a kitchen towel are also provided.",
      de: "Bettwäsche wird gestellt und das Bett (140 × 190 cm) ist bezogen. Jeder Gast erhält ein Handtuch; eine Badematte und ein Geschirrtuch stehen ebenfalls zur Verfügung.",
      es: "Las sábanas están incluidas y la cama (140 × 190 cm) está hecha. Cada viajero dispone de una toalla; también se ponen a su disposición una alfombrilla de baño y un paño de cocina.",
      it: "Le lenzuola sono fornite e il letto (140 × 190 cm) è rifatto. Ogni ospite dispone di un asciugamano; sono inoltre a disposizione un tappetino da bagno e uno strofinaccio da cucina.",
    },
  "🚶 5ᵉ étage sans ascenseur": {
    en: "🚶 5th floor, no lift",
    de: "🚶 5. Stock ohne Aufzug",
    es: "🚶 5ª planta sin ascensor",
    it: "🚶 5º piano senza ascensore",
  },
  "L'appartement se situe au 5ᵉ étage et l'immeuble n'a pas d'ascenseur. Prévoyez-le pour vos bagages — mais l'effort est récompensé par le calme, l'absence de vis-à-vis et la vue sur les quais.":
    {
      en: "The apartment is on the 5th floor and the building has no lift. Bear it in mind for your luggage — but the effort is rewarded with quiet, no neighbours opposite and a view over the quays.",
      de: "Die Wohnung befindet sich im 5. Stock und das Gebäude hat keinen Aufzug. Denken Sie an Ihr Gepäck — die Mühe wird jedoch mit Ruhe, freiem Blick ohne Gegenüber und Aussicht auf die Kais belohnt.",
      es: "El apartamento está en la 5ª planta y el edificio no tiene ascensor. Téngalo en cuenta para su equipaje, pero el esfuerzo se ve recompensado con tranquilidad, sin vistas de enfrente y vistas a los muelles.",
      it: "L'appartamento si trova al 5º piano e l'edificio non ha ascensore. Tenetelo presente per i bagagli — ma lo sforzo è ricompensato dalla tranquillità, dall'assenza di dirimpettai e dalla vista sui moli.",
    },
  "🌙 Stores & occultation": {
    en: "🌙 Blinds & blackout",
    de: "🌙 Rollos & Verdunklung",
    es: "🌙 Estores y oscurecimiento",
    it: "🌙 Tende e oscuramento",
  },
  "La chambre est équipée d'un store et d'un rideau occultant pour un sommeil au calme, à l'abri de la lumière du jour. À noter : si vous utilisez le canapé-lit du salon, les fenêtres du séjour ne disposent ni de rideaux ni de volets.":
    {
      en: "The bedroom has a blind and a blackout curtain for a quiet sleep, shielded from daylight. Please note: if you use the sofa bed in the living room, the living-room windows have neither curtains nor shutters.",
      de: "Das Schlafzimmer ist mit einem Rollo und einem Verdunklungsvorhang für einen ruhigen Schlaf, geschützt vor Tageslicht, ausgestattet. Hinweis: Wenn Sie das Schlafsofa im Wohnzimmer nutzen, haben die Wohnzimmerfenster weder Vorhänge noch Fensterläden.",
      es: "El dormitorio dispone de un estor y una cortina opaca para dormir tranquilo, resguardado de la luz del día. Nota: si utiliza el sofá cama del salón, las ventanas del salón no tienen ni cortinas ni persianas.",
      it: "La camera è dotata di una tenda a rullo e di una tenda oscurante per un sonno tranquillo, al riparo dalla luce del giorno. Nota: se utilizzate il divano letto del soggiorno, le finestre del soggiorno non hanno né tende né persiane.",
    },
  "Le salon dispose d'une TV connectée. Allumez l'écran avec le bouton Power de la télécommande, puis lancez l'application souhaitée (Netflix et les autres plateformes sont accessibles avec VOS identifiants personnels). Pensez à vous déconnecter de vos comptes avant votre départ.":
    {
      en: "The living room has a smart TV. Turn on the screen with the Power button on the remote, then launch the app you want (Netflix and other platforms are accessible with YOUR own login details). Remember to log out of your accounts before you leave.",
      de: "Das Wohnzimmer verfügt über einen Smart-TV. Schalten Sie den Bildschirm mit der Power-Taste der Fernbedienung ein und starten Sie dann die gewünschte App (Netflix und andere Plattformen sind mit IHREN eigenen Zugangsdaten zugänglich). Denken Sie daran, sich vor Ihrer Abreise von Ihren Konten abzumelden.",
      es: "El salón dispone de una televisión inteligente. Encienda la pantalla con el botón Power del mando y abra la aplicación que desee (Netflix y otras plataformas son accesibles con SUS propios datos de acceso). Recuerde cerrar sesión en sus cuentas antes de marcharse.",
      it: "Il soggiorno dispone di una smart TV. Accendete lo schermo con il tasto Power del telecomando, poi avviate l'app desiderata (Netflix e le altre piattaforme sono accessibili con i VOSTRI dati personali). Ricordatevi di disconnettervi dai vostri account prima della partenza.",
    },
  "La salle de bain, moderne, dispose d'une douche. Merci de bien refermer le rideau / la paroi pour éviter les éclaboussures.":
    {
      en: "The bathroom is modern and has a shower. Please close the curtain / screen properly to avoid splashing.",
      de: "Das Badezimmer ist modern und verfügt über eine Dusche. Bitte schließen Sie den Vorhang / die Trennwand richtig, um Spritzer zu vermeiden.",
      es: "El baño es moderno y dispone de ducha. Cierre bien la cortina / mampara para evitar salpicaduras.",
      it: "Il bagno è moderno e dispone di doccia. Chiudete bene la tenda / il box per evitare schizzi.",
    },
  "La cuisine est entièrement équipée : four, micro-ondes, plaques de cuisson avec hotte, lave-vaisselle, réfrigérateur, machine à café Nespresso (à capsules), bouilloire et grille-pain, ainsi que tout le nécessaire de cuisine.":
    {
      en: "The kitchen is fully equipped: oven, microwave, hob with extractor hood, dishwasher, fridge, Nespresso coffee machine (capsules), kettle and toaster, as well as all the cookware you need.",
      de: "Die Küche ist voll ausgestattet: Backofen, Mikrowelle, Kochfeld mit Dunstabzugshaube, Geschirrspüler, Kühlschrank, Nespresso-Kaffeemaschine (Kapseln), Wasserkocher und Toaster sowie alles nötige Küchenzubehör.",
      es: "La cocina está totalmente equipada: horno, microondas, placa con campana extractora, lavavajillas, frigorífico, cafetera Nespresso (de cápsulas), hervidor y tostadora, así como todo el menaje necesario.",
      it: "La cucina è completamente attrezzata: forno, microonde, piano cottura con cappa, lavastoviglie, frigorifero, macchina del caffè Nespresso (a capsule), bollitore e tostapane, oltre a tutto il necessario per cucinare.",
    },
  "Le local à poubelles se situe en sortant de l'immeuble, sur la droite, au fond de la cour (les bacs sont à l'intérieur). Merci de trier vos déchets.\n🟡 Bac jaune : emballages et déchets recyclables\n⚫ Bac gris : ordures ménagères\n🍷 Verre : conteneur à verre au 2 Promenade de Sévigné (~2 min à pied)":
    {
      en: "The bin room is to the right as you leave the building, at the back of the courtyard (the bins are inside). Please sort your waste.\n🟡 Yellow bin: packaging and recyclable waste\n⚫ Grey bin: household waste\n🍷 Glass: glass bank at 2 Promenade de Sévigné (~2 min walk)",
      de: "Der Müllraum befindet sich rechts, wenn Sie das Gebäude verlassen, am Ende des Innenhofs (die Tonnen stehen darin). Bitte trennen Sie Ihren Abfall.\n🟡 Gelbe Tonne: Verpackungen und recycelbarer Abfall\n⚫ Graue Tonne: Hausmüll\n🍷 Glas: Glascontainer in der Promenade de Sévigné 2 (~2 Gehminuten)",
      es: "El cuarto de basuras se encuentra a la derecha al salir del edificio, al fondo del patio (los contenedores están dentro). Separe sus residuos, por favor.\n🟡 Contenedor amarillo: envases y residuos reciclables\n⚫ Contenedor gris: residuos domésticos\n🍷 Vidrio: contenedor de vidrio en 2 Promenade de Sévigné (~2 min a pie)",
      it: "Il locale rifiuti si trova sulla destra uscendo dall'edificio, in fondo al cortile (i bidoni sono all'interno). Si prega di differenziare i rifiuti.\n🟡 Bidone giallo: imballaggi e rifiuti riciclabili\n⚫ Bidone grigio: rifiuti domestici\n🍷 Vetro: contenitore del vetro al 2 Promenade de Sévigné (~2 min a piedi)",
    },
  "Vue sur les quais": {
    en: "Quayside view",
    de: "Blick auf die Kais",
    es: "Vista a los muelles",
    it: "Vista sui moli",
  },
  "Chambre séparée (lit double 140 × 190)": {
    en: "Separate bedroom (double bed 140 × 190)",
    de: "Separates Schlafzimmer (Doppelbett 140 × 190)",
    es: "Dormitorio independiente (cama doble 140 × 190)",
    it: "Camera separata (letto matrimoniale 140 × 190)",
  },
  "Canapé-lit d'appoint": {
    en: "Extra sofa bed",
    de: "Zusätzliches Schlafsofa",
    es: "Sofá cama de apoyo",
    it: "Divano letto aggiuntivo",
  },
  "TV connectée": {
    en: "Smart TV",
    de: "Smart-TV",
    es: "Televisión inteligente",
    it: "Smart TV",
  },
  "Cuisine équipée": {
    en: "Equipped kitchen",
    de: "Ausgestattete Küche",
    es: "Cocina equipada",
    it: "Cucina attrezzata",
  },
  "Salle de bain avec douche": {
    en: "Bathroom with shower",
    de: "Badezimmer mit Dusche",
    es: "Baño con ducha",
    it: "Bagno con doccia",
  },
  "Hotte": {
    en: "Extractor hood",
    de: "Dunstabzugshaube",
    es: "Campana extractora",
    it: "Cappa aspirante",
  },
  "Cuisine vietnamienne, à deux pas.": {
    en: "Vietnamese cuisine, just steps away.",
    de: "Vietnamesische Küche, nur wenige Schritte entfernt.",
    es: "Cocina vietnamita, a dos pasos.",
    it: "Cucina vietnamita, a due passi.",
  },
  "Café-bar de quartier.": {
    en: "Local café-bar.",
    de: "Café-Bar im Viertel.",
    es: "Café-bar de barrio.",
    it: "Caffè-bar di quartiere.",
  },
  "La pharmacie la plus proche. Pharmacie de garde : composez le 3237.": {
    en: "The nearest pharmacy. For the on-duty pharmacy, dial 3237.",
    de: "Die nächstgelegene Apotheke. Notdienst-Apotheke: wählen Sie die 3237.",
    es: "La farmacia más cercana. Farmacia de guardia: marque el 3237.",
    it: "La farmacia più vicina. Farmacia di turno: componete il 3237.",
  },
  "Boulangerie-pâtisserie : pain frais et viennoiseries.": {
    en: "Bakery-patisserie: fresh bread and pastries.",
    de: "Bäckerei-Konditorei: frisches Brot und Gebäck.",
    es: "Panadería-pastelería: pan fresco y bollería.",
    it: "Panetteria-pasticceria: pane fresco e dolci.",
  },
  "Supérette pour le dépannage du quotidien.": {
    en: "Convenience store for everyday essentials.",
    de: "Mini-Markt für den täglichen Bedarf.",
    es: "Tienda de conveniencia para el día a día.",
    it: "Minimarket per le necessità quotidiane.",
  },

  // ----------------------------------------------- Sur les quais — guide d'arrivée
  "L'accès se fait en autonomie : suivez le guide pas à pas ci-dessous, de la récupération des clés jusqu'à la porte de l'appartement.":
    {
      en: "Access is self check-in: follow the step-by-step guide below, from picking up the keys to the apartment door.",
      de: "Der Zugang erfolgt selbstständig: Folgen Sie der Schritt-für-Schritt-Anleitung unten, von der Schlüsselabholung bis zur Wohnungstür.",
      es: "El acceso es autónomo: siga la guía paso a paso de abajo, desde la recogida de las llaves hasta la puerta del apartamento.",
      it: "L'accesso è in autonomia: seguite la guida passo passo qui sotto, dal ritiro delle chiavi fino alla porta dell'appartamento.",
    },
  "⚠️ L'appartement est au 5ᵉ et dernier étage, sans ascenseur — pensez-y pour vos bagages.":
    {
      en: "⚠️ The apartment is on the 5th and top floor, with no lift — bear it in mind for your luggage.",
      de: "⚠️ Die Wohnung liegt im 5. und obersten Stock ohne Aufzug — denken Sie an Ihr Gepäck.",
      es: "⚠️ El apartamento está en la 5ª y última planta, sin ascensor: téngalo en cuenta para su equipaje.",
      it: "⚠️ L'appartamento è al 5º e ultimo piano, senza ascensore — tenetelo presente per i bagagli.",
    },
  "L'accès se fait en autonomie : la clé et le badge d'accès se trouvent dans une boîte à clés sécurisée. Composez le code indiqué ci-dessus pour l'ouvrir ; son emplacement exact vous est communiqué par message avant votre arrivée.":
    {
      en: "Access is self check-in: the key and the access badge are in a secure key box. Enter the code shown above to open it; its exact location is sent to you by message before your arrival.",
      de: "Der Zugang erfolgt selbstständig: Der Schlüssel und das Zugangs-Badge befinden sich in einem gesicherten Schlüsselkasten. Geben Sie den oben angezeigten Code ein, um ihn zu öffnen; sein genauer Standort wird Ihnen vor Ihrer Ankunft per Nachricht mitgeteilt.",
      es: "El acceso es autónomo: la llave y el mando de acceso se encuentran en una caja de seguridad. Introduzca el código indicado arriba para abrirla; su ubicación exacta se le comunica por mensaje antes de su llegada.",
      it: "L'accesso è in autonomia: la chiave e il badge di accesso si trovano in una cassetta di sicurezza. Componete il codice indicato sopra per aprirla; la sua posizione esatta vi viene comunicata via messaggio prima del vostro arrivo.",
    },
  "Une fois les clés en main, rendez-vous devant l'immeuble, à côté de l'armurerie, au 9 place du 36ème Régiment d'Infanterie. Si le portail n'est pas ouvert, passez le badge sur le bouton noir de l'interphone à droite, puis empruntez la porte piétonne qui s'ouvre automatiquement.":
    {
      en: "Once you have the keys, go to the building, next to the gun shop, at 9 place du 36ème Régiment d'Infanterie. If the gate is not open, hold the badge against the black button of the intercom on the right, then go through the pedestrian door that opens automatically.",
      de: "Sobald Sie die Schlüssel haben, gehen Sie zum Gebäude neben dem Waffengeschäft, in der Place du 36ème Régiment d'Infanterie 9. Wenn das Tor nicht offen ist, halten Sie das Badge an den schwarzen Knopf der Gegensprechanlage rechts und gehen Sie durch die Fußgängertür, die sich automatisch öffnet.",
      es: "Una vez con las llaves, diríjase al edificio, junto a la armería, en 9 place du 36ème Régiment d'Infanterie. Si la verja no está abierta, pase el mando por el botón negro del portero automático a la derecha y entre por la puerta peatonal que se abre automáticamente.",
      it: "Una volta prese le chiavi, recatevi davanti all'edificio, accanto all'armeria, al 9 place du 36ème Régiment d'Infanterie. Se il cancello non è aperto, passate il badge sul pulsante nero del citofono a destra, poi entrate dalla porta pedonale che si apre automaticamente.",
    },
  "Entrez par ici et dirigez-vous vers la droite, après les boîtes aux lettres.": {
    en: "Come in here and head to the right, past the letterboxes.",
    de: "Treten Sie hier ein und gehen Sie nach rechts, hinter den Briefkästen.",
    es: "Entre por aquí y diríjase a la derecha, pasados los buzones.",
    it: "Entrate da qui e dirigetevi a destra, dopo le cassette delle lettere.",
  },
  "Dirigez-vous ensuite vers la porte noire.": {
    en: "Then head towards the black door.",
    de: "Gehen Sie dann zur schwarzen Tür.",
    es: "Después diríjase hacia la puerta negra.",
    it: "Poi dirigetevi verso la porta nera.",
  },
  "Passez le badge devant le bouton noir de l'interphone : une fois le voyant vert, poussez la porte pour l'ouvrir.":
    {
      en: "Hold the badge in front of the black button of the intercom: once the light turns green, push the door to open it.",
      de: "Halten Sie das Badge vor den schwarzen Knopf der Gegensprechanlage: sobald das Licht grün wird, drücken Sie die Tür auf.",
      es: "Pase el mando por delante del botón negro del portero automático: cuando la luz se ponga verde, empuje la puerta para abrirla.",
      it: "Passate il badge davanti al pulsante nero del citofono: quando la spia diventa verde, spingete la porta per aprirla.",
    },
  "Une fois dans les parties communes, montez les 5 étages : c'est tout en haut !": {
    en: "Once in the common areas, climb the 5 floors: it's right at the top!",
    de: "In den Gemeinschaftsbereichen angekommen, steigen Sie die 5 Etagen hinauf: ganz oben!",
    es: "Una vez en las zonas comunes, suba las 5 plantas: ¡está arriba del todo!",
    it: "Una volta nelle parti comuni, salite i 5 piani: è proprio in cima!",
  },
  "Arrivé en haut, dirigez-vous vers la porte de droite et ouvrez-la avec la clé. Bienvenue !": {
    en: "At the top, head to the door on the right and open it with the key. Welcome!",
    de: "Oben angekommen, gehen Sie zur rechten Tür und öffnen Sie sie mit dem Schlüssel. Willkommen!",
    es: "Al llegar arriba, diríjase a la puerta de la derecha y ábrala con la llave. ¡Bienvenido!",
    it: "Arrivati in cima, dirigetevi verso la porta a destra e apritela con la chiave. Benvenuti!",
  },
  "À votre départ, merci de remettre la clé et le badge dans la boîte à clés et de bien la refermer.":
    {
      en: "On departure, please put the key and the badge back in the key box and close it securely.",
      de: "Legen Sie den Schlüssel und das Badge bei Ihrer Abreise bitte zurück in den Schlüsselkasten und schließen Sie ihn gut.",
      es: "A su salida, vuelva a colocar la llave y el mando en la caja y ciérrela bien.",
      it: "Alla partenza, riponete la chiave e il badge nella cassetta e richiudetela bene.",
    },
  "Fermer l'appartement à clé, puis remettre la clé et le badge dans la boîte à clés":
    {
      en: "Lock the apartment, then put the key and the badge back in the key box",
      de: "Die Wohnung abschließen und dann den Schlüssel und das Badge zurück in den Schlüsselkasten legen",
      es: "Cierre el apartamento con llave y luego vuelva a colocar la llave y el mando en la caja",
      it: "Chiudete a chiave l'appartamento, poi riponete la chiave e il badge nella cassetta",
    },
  "🍞 Four": {
    en: "🍞 Oven",
    de: "🍞 Backofen",
    es: "🍞 Horno",
    it: "🍞 Forno",
  },
  "🧼 Lave-vaisselle": {
    en: "🧼 Dishwasher",
    de: "🧼 Geschirrspüler",
    es: "🧼 Lavavajillas",
    it: "🧼 Lavastoviglie",
  },
  "Suivez la courte vidéo ci-dessous pour allumer le four et régler la température.": {
    en: "Watch the short video below to turn on the oven and set the temperature.",
    de: "Sehen Sie sich das kurze Video unten an, um den Backofen einzuschalten und die Temperatur einzustellen.",
    es: "Vea el breve vídeo de abajo para encender el horno y ajustar la temperatura.",
    it: "Guardate il breve video qui sotto per accendere il forno e regolare la temperatura.",
  },
  "Suivez la courte vidéo ci-dessous pour charger et mettre en route le lave-vaisselle.": {
    en: "Watch the short video below to load and start the dishwasher.",
    de: "Sehen Sie sich das kurze Video unten an, um den Geschirrspüler zu beladen und zu starten.",
    es: "Vea el breve vídeo de abajo para cargar y poner en marcha el lavavajillas.",
    it: "Guardate il breve video qui sotto per caricare e avviare la lavastoviglie.",
  },
  "L'immeuble se trouve au 9 place du 36ème Régiment d'Infanterie, juste à côté de l'armurerie.":
    {
      en: "The building is at 9 place du 36ème Régiment d'Infanterie, right next to the gun shop.",
      de: "Das Gebäude befindet sich in der Place du 36ème Régiment d'Infanterie 9, direkt neben dem Waffengeschäft.",
      es: "El edificio está en 9 place du 36ème Régiment d'Infanterie, justo al lado de la armería.",
      it: "L'edificio si trova al 9 place du 36ème Régiment d'Infanterie, proprio accanto all'armeria.",
    },
  "La boîte à clés se trouve juste sous l'interphone, tout en bas des autres boîtes à clés. Ouvrez-la avec le code que nous vous communiquons par message, puis prenez la clé et le badge.":
    {
      en: "The key box is just below the intercom, at the very bottom of the other key boxes. Open it with the code we send you by message, then take the key and the badge.",
      de: "Der Schlüsselkasten befindet sich direkt unter der Gegensprechanlage, ganz unten bei den anderen Schlüsselkästen. Öffnen Sie ihn mit dem Code, den wir Ihnen per Nachricht senden, und nehmen Sie dann den Schlüssel und das Badge.",
      es: "La caja de llaves está justo debajo del portero automático, en la parte más baja de las demás cajas de llaves. Ábrala con el código que le enviamos por mensaje y coja la llave y el mando.",
      it: "La cassetta delle chiavi si trova proprio sotto il citofono, in fondo alle altre cassette. Apritela con il codice che vi inviamo via messaggio, poi prendete la chiave e il badge.",
    },
  "Badgez sur l'interphone : la porte piétonne s'ouvre (et non le portail).": {
    en: "Tap the badge on the intercom: the pedestrian door opens (not the gate).",
    de: "Halten Sie das Badge an die Gegensprechanlage: Die Fußgängertür öffnet sich (nicht das Tor).",
    es: "Pase el mando por el portero automático: se abre la puerta peatonal (no la verja).",
    it: "Passate il badge sul citofono: si apre la porta pedonale (non il cancello).",
  },
  "Traversez la cour jusqu'à la porte grise, puis badgez à nouveau pour l'ouvrir.": {
    en: "Cross the courtyard to the grey door, then tap the badge again to open it.",
    de: "Überqueren Sie den Innenhof bis zur grauen Tür und halten Sie das Badge erneut daran, um sie zu öffnen.",
    es: "Cruce el patio hasta la puerta gris y vuelva a pasar el mando para abrirla.",
    it: "Attraversate il cortile fino alla porta grigia, poi passate di nuovo il badge per aprirla.",
  },
  "Montez jusqu'au 5ᵉ et dernier étage (sans ascenseur).": {
    en: "Go up to the 5th and top floor (no lift).",
    de: "Gehen Sie hinauf in den 5. und obersten Stock (ohne Aufzug).",
    es: "Suba hasta la 5ª y última planta (sin ascensor).",
    it: "Salite fino al 5º e ultimo piano (senza ascensore).",
  },
  "Au 5ᵉ étage, c'est la porte à droite (celle avec le paillasson).": {
    en: "On the 5th floor, it's the door on the right (the one with the doormat).",
    de: "Im 5. Stock ist es die Tür rechts (die mit der Fußmatte).",
    es: "En la 5ª planta, es la puerta de la derecha (la del felpudo).",
    it: "Al 5º piano è la porta a destra (quella con lo zerbino).",
  },
  "Ouvrez avec la clé. Bienvenue !": {
    en: "Open it with the key. Welcome!",
    de: "Öffnen Sie sie mit dem Schlüssel. Willkommen!",
    es: "Ábrala con la llave. ¡Bienvenido!",
    it: "Apritela con la chiave. Benvenuti!",
  },
  "En partant, remettre le badge d'accès à l'immeuble dans la petite trappe métallique à l'extérieur (à droite de la porte, comme à votre arrivée)":
    {
      en: "When you leave, put the building access badge back in the small metal hatch outside (to the right of the door, as when you arrived)",
      de: "Legen Sie beim Verlassen den Gebäude-Zugangsbadge wieder in die kleine Metallklappe draußen (rechts neben der Tür, wie bei Ihrer Ankunft)",
      es: "Al marcharse, vuelva a dejar el mando de acceso al edificio en la pequeña trampilla metálica del exterior (a la derecha de la puerta, como a su llegada)",
      it: "Alla partenza, rimettete il badge di accesso al palazzo nel piccolo sportello metallico all'esterno (a destra della porta, come al vostro arrivo)",
    },
  "Dirigez-vous vers le poteau rouge à gauche du portail : la boîte à clé s'y trouve. Composez le code, appuyez simultanément sur les boutons latéraux afin d'ouvrir la boîte, récupérez les clés, puis refermez la boîte et brouillez le code.":
    {
      en: "Head to the red post to the left of the gate: the key box is there. Enter the code, press the two side buttons at the same time to open the box, take the keys, then close the box and scramble the code.",
      de: "Gehen Sie zum roten Pfosten links vom Tor: dort befindet sich der Schlüsselkasten. Geben Sie den Code ein, drücken Sie gleichzeitig die seitlichen Tasten, um den Kasten zu öffnen, nehmen Sie die Schlüssel, schließen Sie dann den Kasten und verstellen Sie den Code.",
      es: "Diríjase al poste rojo a la izquierda de la verja: allí está la caja de llaves. Introduzca el código, pulse a la vez los botones laterales para abrir la caja, coja las llaves, luego cierre la caja y descomponga el código.",
      it: "Dirigetevi verso il pilastro rosso a sinistra del cancello: lì si trova la cassetta delle chiavi. Componete il codice, premete contemporaneamente i pulsanti laterali per aprire la cassetta, prendete le chiavi, poi richiudete la cassetta e azzerate il codice.",
    },
  "• Draps fournis et lits faits\n• Une serviette de toilette par personne\n• Lit parapluie à disposition\n• Lave-linge, fer à repasser et étendoir":
    {
      en: "• Sheets provided and beds made\n• One towel per guest\n• Travel cot available\n• Washing machine, iron and drying rack",
      de: "• Bettwäsche gestellt und Betten gemacht\n• Ein Handtuch pro Gast\n• Reisebett vorhanden\n• Waschmaschine, Bügeleisen und Wäscheständer",
      es: "• Sábanas incluidas y camas hechas\n• Una toalla por huésped\n• Cuna de viaje disponible\n• Lavadora, plancha y tendedero",
      it: "• Lenzuola fornite e letti pronti\n• Un asciugamano per ospite\n• Lettino da viaggio disponibile\n• Lavatrice, ferro da stiro e stendino",
    },
  "Le parasol déporté du jardin s'ouvre et se ferme en quelques gestes. Voici la marche à suivre en vidéo :":
    {
      en: "The garden's cantilever parasol opens and closes in a few steps. Here's how, in video:",
      de: "Der Ampelschirm im Garten lässt sich mit wenigen Handgriffen öffnen und schließen. So geht's, im Video:",
      es: "La sombrilla excéntrica del jardín se abre y se cierra en unos pocos gestos. Aquí tiene el procedimiento en vídeo:",
      it: "L'ombrellone decentrato del giardino si apre e si chiude in pochi gesti. Ecco come fare, in video:",
    },
  "Capacité maximale : 4 voyageurs. Logement non-fumeur (ni vapotage). Animaux non acceptés. Aucune fête ni événement autorisé. Photographie commerciale et tournages autorisés. Merci de respecter le calme entre 23h00 et 08h00, dans cette rue paisible.":
    {
      en: "Maximum capacity: 4 guests. Non-smoking property (no vaping). No pets. No parties or events allowed. Commercial photography and filming allowed. Please keep quiet between 11 p.m. and 8 a.m., on this peaceful street.",
      de: "Maximale Belegung: 4 Gäste. Nichtraucher-Unterkunft (auch kein Dampfen). Keine Haustiere. Keine Partys oder Veranstaltungen erlaubt. Werbefotografie und Dreharbeiten erlaubt. Bitte halten Sie zwischen 23:00 und 08:00 Uhr Ruhe, in dieser friedlichen Straße.",
      es: "Capacidad máxima: 4 huéspedes. Alojamiento para no fumadores (tampoco vapear). No se admiten animales. No se permiten fiestas ni eventos. Se permite la fotografía comercial y los rodajes. Por favor, respete el silencio entre las 23:00 y las 08:00, en esta calle tranquila.",
      it: "Capacità massima: 4 ospiti. Alloggio per non fumatori (né svapo). Animali non ammessi. Nessuna festa o evento consentito. Fotografia commerciale e riprese consentite. Vi preghiamo di rispettare il silenzio tra le 23:00 e le 08:00, in questa via tranquilla.",
    },
  "Les animaux ne sont pas acceptés dans ce logement.":
    {
      en: "Pets are not allowed in this property.",
      de: "Haustiere sind in dieser Unterkunft nicht erlaubt.",
      es: "No se admiten animales en este alojamiento.",
      it: "Gli animali non sono ammessi in questo alloggio.",
    },
  "Avenue Aristide Briand, le bureau de tabac et presse le plus proche du logement : cigarettes, journaux, jeux et dépannage.":
    {
      en: "On Avenue Aristide Briand, the nearest tobacconist and newsagent to the property: cigarettes, newspapers, lottery and essentials.",
      de: "In der Avenue Aristide Briand, der nächste Tabak- und Zeitungsladen zur Unterkunft: Zigaretten, Zeitungen, Lotto und Notwendiges.",
      es: "En la Avenue Aristide Briand, el estanco y quiosco de prensa más cercano al alojamiento: tabaco, periódicos, lotería y artículos de primera necesidad.",
      it: "In Avenue Aristide Briand, la tabaccheria ed edicola più vicina all'alloggio: sigarette, giornali, lotterie e prima necessità.",
    },
  "En allant vers le centre-ville, rue Couraye : tabac, presse et confiserie.":
    {
      en: "Towards the town centre, on Rue Couraye: tobacco, newspapers and sweets.",
      de: "Richtung Stadtzentrum, in der Rue Couraye: Tabak, Zeitungen und Süßwaren.",
      es: "Hacia el centro, en la rue Couraye: tabaco, prensa y golosinas.",
      it: "Verso il centro, in rue Couraye: tabacchi, giornali e dolciumi.",
    },
  "Appartement en rez-de-chaussée surélevé : quelques marches extérieures à monter":
    {
      en: "Apartment on a raised ground floor: a few outdoor steps to climb",
      de: "Wohnung im Hochparterre: einige Stufen im Freien hinaufzusteigen",
      es: "Apartamento en planta baja elevada: unos escalones exteriores que subir",
      it: "Appartamento al piano rialzato: qualche gradino esterno da salire",
    },
  "Le code de la boîte à clé vous est envoyé par message une fois le logement prêt":
    {
      en: "The key box code is sent to you by message once the property is ready",
      de: "Der Code des Schlüsselkastens wird Ihnen per Nachricht geschickt, sobald die Unterkunft bereit ist",
      es: "El código de la caja de llaves se le envía por mensaje una vez que el alojamiento está listo",
      it: "Il codice della cassetta delle chiavi vi viene inviato tramite messaggio una volta che l'alloggio è pronto",
    },
  "Suivez la vidéo d'accès ci-dessous pour trouver le logement":
    {
      en: "Follow the access video below to find the property",
      de: "Folgen Sie dem Zugangsvideo unten, um die Unterkunft zu finden",
      es: "Siga el vídeo de acceso a continuación para encontrar el alojamiento",
      it: "Seguite il video di accesso qui sotto per trovare l'alloggio",
    },
  "Le code de la boîte à clé vous est envoyé par message une fois le logement prêt. La vidéo ci-dessous vous montre le chemin jusqu'au logement.":
    {
      en: "The key box code is sent to you by message once the property is ready. The video below shows you the way to the property.",
      de: "Der Code des Schlüsselkastens wird Ihnen per Nachricht geschickt, sobald die Unterkunft bereit ist. Das Video unten zeigt Ihnen den Weg zur Unterkunft.",
      es: "El código de la caja de llaves se le envía por mensaje una vez que el alojamiento está listo. El vídeo a continuación le muestra el camino hasta el alojamiento.",
      it: "Il codice della cassetta delle chiavi vi viene inviato tramite messaggio una volta che l'alloggio è pronto. Il video qui sotto vi mostra il percorso fino all'alloggio.",
    },
  "Repérez la boîte à clé sécurisée près de l'entrée, composez le code et récupérez les clés. Pensez à refermer la boîte et à brouiller le code.":
    {
      en: "Find the secure key box near the entrance, enter the code and take the keys. Remember to close the box and scramble the code.",
      de: "Suchen Sie den gesicherten Schlüsselkasten am Eingang, geben Sie den Code ein und nehmen Sie die Schlüssel. Denken Sie daran, den Kasten zu schließen und den Code zu verstellen.",
      es: "Localice la caja de llaves segura junto a la entrada, introduzca el código y coja las llaves. Recuerde cerrar la caja y descomponer el código.",
      it: "Individuate la cassetta di sicurezza vicino all'ingresso, componete il codice e prendete le chiavi. Ricordatevi di richiudere la cassetta e di azzerare il codice.",
    },
  "Montez les quelques marches extérieures : l'appartement se situe en rez-de-chaussée surélevé. Bienvenue chez vous !":
    {
      en: "Climb the few outdoor steps: the apartment is on a raised ground floor. Welcome home!",
      de: "Steigen Sie die wenigen Stufen im Freien hinauf: die Wohnung liegt im Hochparterre. Willkommen zu Hause!",
      es: "Suba los pocos escalones exteriores: el apartamento está en una planta baja elevada. ¡Bienvenido a casa!",
      it: "Salite i pochi gradini esterni: l'appartamento si trova al piano rialzato. Benvenuti a casa!",
    },
  "Aspirateur dans le placard sous pente, à côté de la commode":
    {
      en: "Vacuum cleaner in the sloped-ceiling cupboard, next to the chest of drawers",
      de: "Staubsauger im Schrank unter der Dachschräge, neben der Kommode",
      es: "Aspiradora en el armario bajo el techo inclinado, junto a la cómoda",
      it: "Aspirapolvere nell'armadio sottotetto, accanto al cassettone",
    },
  "Draps du canapé-lit dans le coffre en osier à l'entrée (une vidéo explique comment le déplier)":
    {
      en: "Sofa-bed sheets in the wicker chest by the entrance (a video shows how to unfold it)",
      de: "Bettwäsche für das Schlafsofa in der Korbtruhe am Eingang (ein Video zeigt, wie man es ausklappt)",
      es: "Sábanas del sofá cama en el baúl de mimbre de la entrada (un vídeo explica cómo desplegarlo)",
      it: "Lenzuola del divano letto nella cesta di vimini all'ingresso (un video spiega come aprirlo)",
    },
  "Aspirateur dans le placard sous pente, à l'étage dans la chambre":
    {
      en: "Vacuum cleaner in the sloped-ceiling cupboard, upstairs in the bedroom",
      de: "Staubsauger im Schrank unter der Dachschräge, oben im Schlafzimmer",
      es: "Aspiradora en el armario bajo el techo inclinado, arriba en el dormitorio",
      it: "Aspirapolvere nell'armadio sottotetto, al piano di sopra in camera",
    },
  "Chauffage : merci de le baisser ou de l'éteindre à votre départ":
    {
      en: "Heating: please turn it down or off when you leave",
      de: "Heizung: Bitte drehen Sie sie bei Ihrer Abreise herunter oder aus",
      es: "Calefacción: por favor, bájela o apáguela al marcharse",
      it: "Riscaldamento: vi preghiamo di abbassarlo o spegnerlo alla partenza",
    },
  "Merci de respecter le calme, en particulier entre 22h00 et 08h00, par égard pour le voisinage.":
    {
      en: "Please keep noise down, especially between 10 p.m. and 8 a.m., out of consideration for the neighbours.",
      de: "Bitte halten Sie Ruhe, besonders zwischen 22:00 und 08:00 Uhr, aus Rücksicht auf die Nachbarn.",
      es: "Por favor, respete el silencio, especialmente entre las 22:00 y las 08:00, por consideración al vecindario.",
      it: "Vi preghiamo di rispettare il silenzio, in particolare tra le 22:00 e le 08:00, per riguardo verso il vicinato.",
    },
  "Logement non-fumeur : merci de sortir à l'extérieur pour fumer ou vapoter. Les animaux de compagnie sont acceptés (1 animal maximum) sous réserve du supplément correspondant. Aucune fête ni événement autorisé. Merci de respecter le calme et le voisinage, dans ce quartier résidentiel.":
    {
      en: "Non-smoking property: please go outside to smoke or vape. Pets are allowed (1 pet maximum), subject to the corresponding surcharge. No parties or events allowed. Please respect the quiet and the neighbours, in this residential area.",
      de: "Nichtraucher-Unterkunft: Bitte gehen Sie zum Rauchen oder Dampfen nach draußen. Haustiere sind erlaubt (maximal 1 Tier), vorbehaltlich des entsprechenden Aufpreises. Keine Partys oder Veranstaltungen erlaubt. Bitte achten Sie auf Ruhe und die Nachbarn in diesem Wohnviertel.",
      es: "Alojamiento para no fumadores: por favor, salga al exterior para fumar o vapear. Se admiten animales (máximo 1), sujeto al suplemento correspondiente. No se permiten fiestas ni eventos. Por favor, respete la tranquilidad y al vecindario, en esta zona residencial.",
      it: "Alloggio per non fumatori: vi preghiamo di uscire all'esterno per fumare o svapare. Gli animali domestici sono ammessi (massimo 1), previo supplemento corrispondente. Nessuna festa o evento consentito. Vi preghiamo di rispettare la tranquillità e il vicinato, in questo quartiere residenziale.",
    },
  "Les poubelles sont à déposer dans la rue, dans les bacs situés à côté du restaurant « Bobun ».":
    {
      en: "Bins should be taken out to the street, in the containers next to the “Bobun” restaurant.",
      de: "Der Müll ist auf die Straße zu bringen, in die Behälter neben dem Restaurant „Bobun“.",
      es: "La basura debe dejarse en la calle, en los contenedores situados junto al restaurante «Bobun».",
      it: "I rifiuti vanno depositati in strada, nei bidoni situati accanto al ristorante «Bobun».",
    },
  "Déposer les poubelles dans les bacs de la rue (à côté du « Bobun »)":
    {
      en: "Take the bins out to the street containers (next to “Bobun”)",
      de: "Den Müll in die Behälter auf der Straße bringen (neben „Bobun“)",
      es: "Dejar la basura en los contenedores de la calle (junto a «Bobun»)",
      it: "Depositare i rifiuti nei bidoni della strada (accanto al «Bobun»)",
    },
  "Éteindre les lumières et bien fermer les fenêtres":
    {
      en: "Turn off the lights and close the windows properly",
      de: "Das Licht ausschalten und die Fenster gut schließen",
      es: "Apagar las luces y cerrar bien las ventanas",
      it: "Spegnere le luci e chiudere bene le finestre",
    },
  "Verrouiller la porte et remettre les clés dans la boîte à clé":
    {
      en: "Lock the door and put the keys back in the key box",
      de: "Die Tür abschließen und die Schlüssel wieder in den Schlüsselkasten legen",
      es: "Cerrar la puerta con llave y devolver las llaves a la caja",
      it: "Chiudere a chiave la porta e rimettere le chiavi nella cassetta",
    },
  "Vous êtes au cœur du Vaugueux, le quartier historique et gourmand de Caen, entre le château et le port de plaisance. Tout le centre-ville se fait à pied.":
    {
      en: "You're in the heart of Le Vaugueux, Caen's historic foodie district, between the castle and the marina. The whole town centre is walkable.",
      de: "Sie wohnen im Herzen von Le Vaugueux, dem historischen Feinschmeckerviertel von Caen, zwischen der Burg und dem Yachthafen. Die gesamte Innenstadt ist zu Fuß erreichbar.",
      es: "Está en el corazón del Vaugueux, el barrio histórico y gastronómico de Caen, entre el castillo y el puerto deportivo. Todo el centro se recorre a pie.",
      it: "Vi trovate nel cuore del Vaugueux, il quartiere storico e goloso di Caen, tra il castello e il porto turistico. Tutto il centro è raggiungibile a piedi.",
    },
  "Présentez-vous au 144 rue Saint-Jean, devant cette porte.":
    {
      en: "Go to 144 Rue Saint-Jean, in front of this door.",
      de: "Gehen Sie zur Rue Saint-Jean 144, vor diese Tür.",
      es: "Diríjase al 144 de la rue Saint-Jean, frente a esta puerta.",
      it: "Recatevi al 144 di rue Saint-Jean, davanti a questa porta.",
    },
  "Le badge d'accès à l'immeuble se trouve dans la petite trappe métallique, à droite de la porte (sous la fenêtre). Ouvrez cette trappe.":
    {
      en: "The building access badge is in the small metal hatch, to the right of the door (under the window). Open this hatch.",
      de: "Der Gebäude-Zugangsbadge befindet sich in der kleinen Metallklappe rechts neben der Tür (unter dem Fenster). Öffnen Sie diese Klappe.",
      es: "El mando de acceso al edificio está en la pequeña trampilla metálica, a la derecha de la puerta (bajo la ventana). Abra esta trampilla.",
      it: "Il badge di accesso al palazzo si trova nel piccolo sportello metallico, a destra della porta (sotto la finestra). Aprite questo sportello.",
    },
  "Le badge est caché à l'intérieur, derrière le boîtier du compteur. Récupérez-le.":
    {
      en: "The badge is hidden inside, behind the meter box. Take it out.",
      de: "Der Badge ist innen versteckt, hinter dem Zählerkasten. Nehmen Sie ihn heraus.",
      es: "El mando está escondido dentro, detrás de la caja del contador. Cójalo.",
      it: "Il badge è nascosto all'interno, dietro la scatola del contatore. Prendetelo.",
    },
  "Badgez sur l'interphone pour ouvrir la porte de l'immeuble.":
    {
      en: "Tap the badge on the intercom to open the building door.",
      de: "Halten Sie den Badge an die Gegensprechanlage, um die Gebäudetür zu öffnen.",
      es: "Pase el mando por el portero automático para abrir la puerta del edificio.",
      it: "Avvicinate il badge al citofono per aprire la porta del palazzo.",
    },
  "Empruntez les escaliers et montez jusqu'au 3ᵉ étage.":
    {
      en: "Take the stairs and go up to the 3rd floor.",
      de: "Nehmen Sie die Treppe und gehen Sie hinauf in den 3. Stock.",
      es: "Suba por las escaleras hasta la 3.ª planta.",
      it: "Prendete le scale e salite fino al 3º piano.",
    },
  "Au 3ᵉ étage, allez à droite : c'est la porte rouge, numéro 6.":
    {
      en: "On the 3rd floor, go right: it's the red door, number 6.",
      de: "Im 3. Stock gehen Sie nach rechts: es ist die rote Tür, Nummer 6.",
      es: "En la 3.ª planta, gire a la derecha: es la puerta roja, número 6.",
      it: "Al 3º piano, andate a destra: è la porta rossa, numero 6.",
    },
  "Récupérez la clé de l'appartement dans la boîte à code (code indiqué ci-dessus).":
    {
      en: "Take the apartment key from the code box (code shown above).",
      de: "Nehmen Sie den Wohnungsschlüssel aus dem Codekasten (Code oben angegeben).",
      es: "Coja la llave del apartamento de la caja con código (código indicado arriba).",
      it: "Prendete la chiave dell'appartamento dalla cassetta a codice (codice indicato sopra).",
    },
  "Ouvrez la porte avec la clé : faites un à deux tours, puis un quart de tour pour déverrouiller. ⚠️ Ne laissez jamais les clés à l'intérieur : la porte se verrouille automatiquement dès qu'elle se referme (elle claque).":
    {
      en: "Open the door with the key: turn once or twice, then a quarter-turn to unlock. ⚠️ Never leave the keys inside: the door locks automatically as soon as it closes (it slams shut).",
      de: "Öffnen Sie die Tür mit dem Schlüssel: ein bis zwei Umdrehungen, dann eine Vierteldrehung zum Entriegeln. ⚠️ Lassen Sie die Schlüssel niemals drinnen: die Tür verriegelt automatisch, sobald sie zufällt (sie schnappt zu).",
      es: "Abra la puerta con la llave: dé una o dos vueltas, luego un cuarto de vuelta para desbloquear. ⚠️ No deje nunca las llaves dentro: la puerta se cierra con llave automáticamente al cerrarse (se cierra de golpe).",
      it: "Aprite la porta con la chiave: fate uno o due giri, poi un quarto di giro per sbloccare. ⚠️ Non lasciate mai le chiavi all'interno: la porta si blocca automaticamente non appena si chiude (sbatte).",
    },
  "Logement non-fumeur : merci de descendre dans la rue pour fumer ou vapoter. Les fêtes et les soirées sont strictement interdites au sein de l'appartement. L'appartement se trouve au 5ᵉ étage sans ascenseur. Merci de veiller à la tranquillité du voisinage en limitant les nuisances sonores, dans le logement comme dans les parties communes (couloirs, escaliers).":
    {
      en: "Non-smoking property: please go down to the street to smoke or vape. Parties and gatherings are strictly forbidden inside the apartment. The apartment is on the 5th floor with no lift. Please respect the neighbours' peace and quiet by keeping noise down, both inside the apartment and in the common areas (hallways, stairs).",
      de: "Nichtraucher-Unterkunft: Bitte gehen Sie zum Rauchen oder Dampfen auf die Straße. Partys und Feiern sind in der Wohnung strengstens untersagt. Die Wohnung liegt im 5. Stock ohne Aufzug. Bitte achten Sie auf die Ruhe der Nachbarn und vermeiden Sie Lärm, sowohl in der Wohnung als auch in den Gemeinschaftsbereichen (Flure, Treppen).",
      es: "Alojamiento para no fumadores: por favor, baje a la calle para fumar o vapear. Las fiestas y reuniones están estrictamente prohibidas en el apartamento. El apartamento está en la 5.ª planta sin ascensor. Por favor, respete la tranquilidad del vecindario limitando el ruido, tanto en el apartamento como en las zonas comunes (pasillos, escaleras).",
      it: "Alloggio per non fumatori: vi preghiamo di scendere in strada per fumare o svapare. Le feste e i ricevimenti sono severamente vietati nell'appartamento. L'appartamento si trova al 5º piano senza ascensore. Vi preghiamo di rispettare la tranquillità del vicinato limitando i rumori, sia nell'appartamento sia nelle parti comuni (corridoi, scale).",
    },
  "Les animaux de compagnie ne sont pas acceptés dans ce logement.":
    {
      en: "Pets are not allowed in this property.",
      de: "Haustiere sind in dieser Unterkunft nicht erlaubt.",
      es: "No se admiten mascotas en este alojamiento.",
      it: "Gli animali domestici non sono ammessi in questo alloggio.",
    },
  "Maison indépendante dans une rue piétonne, en plein centre historique":
    {
      en: "Detached house on a pedestrian street, right in the historic centre",
      de: "Freistehendes Haus in einer Fußgängerzone, mitten im historischen Zentrum",
      es: "Casa independiente en una calle peatonal, en pleno centro histórico",
      it: "Casa indipendente in una via pedonale, in pieno centro storico",
    },
  "Arrivée autonome : clés dans une boîte à clé sécurisée à code, près de l'entrée":
    {
      en: "Self check-in: keys in a secure code lockbox, near the entrance",
      de: "Selbstständige Anreise: Schlüssel in einem gesicherten Code-Schlüsselkasten am Eingang",
      es: "Llegada autónoma: llaves en una caja de seguridad con código, junto a la entrada",
      it: "Arrivo autonomo: chiavi in una cassetta di sicurezza con codice, vicino all'ingresso",
    },
  "Vous souhaitez arriver avant 17h ? Une arrivée anticipée est possible sur demande (supplément), selon disponibilité. Réservez-la ci-dessous, puis indiquez-moi votre heure d'arrivée une fois le paiement effectué.":
    {
      en: "Would you like to arrive before 5 p.m.? An early check-in is possible on request (surcharge), subject to availability. Book it below, then let me know your arrival time once payment is made.",
      de: "Möchten Sie vor 17 Uhr anreisen? Eine frühe Anreise ist auf Anfrage möglich (Aufpreis), je nach Verfügbarkeit. Buchen Sie sie unten und teilen Sie mir nach der Zahlung Ihre Ankunftszeit mit.",
      es: "¿Desea llegar antes de las 17 h? Es posible una entrada anticipada bajo petición (suplemento), según disponibilidad. Resérvela a continuación e indíqueme su hora de llegada una vez realizado el pago.",
      it: "Desiderate arrivare prima delle 17? Un arrivo anticipato è possibile su richiesta (supplemento), secondo disponibilità. Prenotatelo qui sotto, poi comunicatemi l'orario di arrivo una volta effettuato il pagamento.",
    },
  "Rue piétonne : pas de stationnement devant la maison.\nStationnement possible Place Pierre Bouchard, Rue de Gémare et Rue des Teinturiers, à quelques minutes à pied.\nPlusieurs parkings souterrains dans le centre (Château, Les Rives de l'Orne, Paul Doumer et République).":
    {
      en: "Pedestrian street: no parking in front of the house.\nParking is possible on Place Pierre Bouchard, Rue de Gémare and Rue des Teinturiers, a few minutes' walk away.\nSeveral underground car parks in the centre (Château, Les Rives de l'Orne, Paul Doumer and République).",
      de: "Fußgängerzone: kein Parken vor dem Haus.\nParken möglich am Place Pierre Bouchard, in der Rue de Gémare und der Rue des Teinturiers, wenige Gehminuten entfernt.\nMehrere Tiefgaragen im Zentrum (Château, Les Rives de l'Orne, Paul Doumer und République).",
      es: "Calle peatonal: no hay aparcamiento delante de la casa.\nSe puede aparcar en Place Pierre Bouchard, Rue de Gémare y Rue des Teinturiers, a unos minutos a pie.\nVarios aparcamientos subterráneos en el centro (Château, Les Rives de l'Orne, Paul Doumer y République).",
      it: "Via pedonale: nessun parcheggio davanti alla casa.\nParcheggio possibile in Place Pierre Bouchard, Rue de Gémare e Rue des Teinturiers, a pochi minuti a piedi.\nDiversi parcheggi sotterranei in centro (Château, Les Rives de l'Orne, Paul Doumer e République).",
    },
  "Salon avec TV et accès à la terrasse":
    {
      en: "Living room with TV and access to the terrace",
      de: "Wohnzimmer mit Fernseher und Zugang zur Terrasse",
      es: "Salón con TV y acceso a la terraza",
      it: "Soggiorno con TV e accesso alla terrazza",
    },
  "Douche sous les toits, accès par une échelle de meunier":
    {
      en: "Shower under the eaves, reached by a steep ladder-stair",
      de: "Dusche unter dem Dach, erreichbar über eine steile Leitertreppe",
      es: "Ducha bajo el tejado, con acceso por una escalera de molinero",
      it: "Doccia sottotetto, accessibile tramite una scala a pioli ripida",
    },
  "⚠️ La porte se verrouille en se refermant : elle ne peut plus s'ouvrir de l'extérieur sans les clés. Pensez à toujours les prendre avec vous en sortant du logement.":
    {
      en: "⚠️ The door locks when it closes: it can no longer be opened from outside without the keys. Always remember to take them with you when leaving.",
      de: "⚠️ Die Tür verriegelt sich beim Zufallen: Sie lässt sich von außen ohne Schlüssel nicht mehr öffnen. Denken Sie daran, sie beim Verlassen immer mitzunehmen.",
      es: "⚠️ La puerta se bloquea al cerrarse: ya no puede abrirse desde fuera sin las llaves. Recuerde llevarlas siempre consigo al salir.",
      it: "⚠️ La porta si blocca chiudendosi: non può più essere aperta dall'esterno senza le chiavi. Ricordatevi di portarle sempre con voi quando uscite.",
    },
  "La douche du 2e étage, sous les toits, est accessible par une échelle de meunier":
    {
      en: "The second-floor shower, under the eaves, is reached by a steep ladder-stair",
      de: "Die Dusche im zweiten Stock, unter dem Dach, ist über eine steile Leitertreppe erreichbar",
      es: "La ducha de la 2.ª planta, bajo el tejado, tiene acceso por una escalera de molinero",
      it: "La doccia al secondo piano, sottotetto, è accessibile tramite una scala a pioli ripida",
    },
  "Capacité maximale : 4 voyageurs. Logement non-fumeur : merci de sortir sur la terrasse pour fumer ou vapoter. Les animaux de compagnie sont acceptés (1 animal maximum) sous réserve du supplément correspondant. Aucune fête ni événement autorisé. Merci de respecter le calme et le voisinage, dans ce quartier résidentiel et cette rue piétonne.":
    {
      en: "Maximum capacity: 4 guests. Non-smoking property: please step out onto the terrace to smoke or vape. Pets are allowed (1 pet maximum), subject to the corresponding surcharge. No parties or events allowed. Please respect the quiet and the neighbours, in this residential area and pedestrian street.",
      de: "Maximale Belegung: 4 Gäste. Nichtraucher-Unterkunft: Bitte gehen Sie zum Rauchen oder Dampfen auf die Terrasse. Haustiere sind erlaubt (maximal 1 Tier), vorbehaltlich des entsprechenden Aufpreises. Keine Partys oder Veranstaltungen erlaubt. Bitte achten Sie auf Ruhe und die Nachbarn, in diesem Wohnviertel und dieser Fußgängerzone.",
      es: "Capacidad máxima: 4 huéspedes. Alojamiento para no fumadores: por favor, salga a la terraza para fumar o vapear. Se admiten animales (máximo 1), sujeto al suplemento correspondiente. No se permiten fiestas ni eventos. Por favor, respete la tranquilidad y al vecindario, en esta zona residencial y calle peatonal.",
      it: "Capacità massima: 4 ospiti. Alloggio per non fumatori: vi preghiamo di uscire in terrazza per fumare o svapare. Gli animali domestici sono ammessi (massimo 1), previo supplemento corrispondente. Nessuna festa o evento consentito. Vi preghiamo di rispettare la tranquillità e il vicinato, in questo quartiere residenziale e in questa via pedonale.",
    },
  "Les poubelles sont à déposer dans la rue, tous les soirs.":
    {
      en: "Bins should be taken out to the street every evening.",
      de: "Der Müll ist jeden Abend auf die Straße zu bringen.",
      es: "La basura debe sacarse a la calle todas las noches.",
      it: "I rifiuti vanno depositati in strada ogni sera.",
    },
  "Éteindre les lumières et bien fermer les fenêtres et la porte de la terrasse":
    {
      en: "Turn off the lights and close the windows and terrace door properly",
      de: "Das Licht ausschalten und die Fenster sowie die Terrassentür gut schließen",
      es: "Apagar las luces y cerrar bien las ventanas y la puerta de la terraza",
      it: "Spegnere le luci e chiudere bene le finestre e la porta della terrazza",
    },
  "Verrouiller la porte d'entrée et remettre les clés dans la boîte à clé":
    {
      en: "Lock the front door and put the keys back in the key box",
      de: "Die Eingangstür abschließen und die Schlüssel wieder in den Schlüsselkasten legen",
      es: "Cerrar con llave la puerta de entrada y devolver las llaves a la caja",
      it: "Chiudere a chiave la porta d'ingresso e rimettere le chiavi nella cassetta",
    },
  "Vous êtes en plein cœur historique de Caen, dans une rue piétonne à deux pas de la rue Froide et de l'église Saint-Pierre. Tout le centre-ville, le château et le port se font à pied.":
    {
      en: "You're right in the historic heart of Caen, on a pedestrian street steps from Rue Froide and Saint-Pierre church. The whole town centre, the castle and the harbour are all walkable.",
      de: "Sie wohnen mitten im historischen Herzen von Caen, in einer Fußgängerzone nur wenige Schritte von der Rue Froide und der Kirche Saint-Pierre entfernt. Die gesamte Innenstadt, die Burg und der Hafen sind zu Fuß erreichbar.",
      es: "Está en pleno corazón histórico de Caen, en una calle peatonal a dos pasos de la rue Froide y de la iglesia de Saint-Pierre. Todo el centro, el castillo y el puerto se recorren a pie.",
      it: "Vi trovate nel cuore storico di Caen, in una via pedonale a due passi da rue Froide e dalla chiesa di Saint-Pierre. Tutto il centro, il castello e il porto sono raggiungibili a piedi.",
    },
  "Joyau du gothique flamboyant au cœur de la ville, à quelques pas du logement. Clocher remarquable et chevet richement sculpté.":
    {
      en: "A gem of flamboyant Gothic in the heart of the city, a few steps from the property. Remarkable bell tower and richly carved chevet.",
      de: "Ein Juwel der Spätgotik im Herzen der Stadt, wenige Schritte von der Unterkunft entfernt. Bemerkenswerter Glockenturm und reich verzierter Chor.",
      es: "Joya del gótico flamígero en el corazón de la ciudad, a pocos pasos del alojamiento. Campanario notable y cabecera ricamente esculpida.",
      it: "Gioiello del gotico fiammeggiante nel cuore della città, a pochi passi dall'alloggio. Campanile notevole e abside riccamente scolpita.",
    },
  "Le port de plaisance en plein centre, à quelques minutes à pied : terrasses, balades le long des quais et marché du dimanche matin.":
    {
      en: "The marina right in the centre, a few minutes' walk away: terraces, strolls along the quays and the Sunday-morning market.",
      de: "Der Yachthafen mitten im Zentrum, wenige Gehminuten entfernt: Terrassen, Spaziergänge entlang der Kais und der Sonntagvormittagsmarkt.",
      es: "El puerto deportivo en pleno centro, a unos minutos a pie: terrazas, paseos por los muelles y mercado del domingo por la mañana.",
      it: "Il porto turistico in pieno centro, a pochi minuti a piedi: terrazze, passeggiate lungo le banchine e mercato della domenica mattina.",
    },
  "Cuisine soignée, 11 place Saint-Sauveur, sur une jolie place à deux pas du logement. Tél. 02 61 53 60 50.":
    {
      en: "Refined cuisine, 11 Place Saint-Sauveur, on a pretty square steps from the property. Tel. 02 61 53 60 50.",
      de: "Gepflegte Küche, 11 Place Saint-Sauveur, an einem hübschen Platz wenige Schritte von der Unterkunft. Tel. 02 61 53 60 50.",
      es: "Cocina cuidada, 11 place Saint-Sauveur, en una bonita plaza a dos pasos del alojamiento. Tel. 02 61 53 60 50.",
      it: "Cucina curata, 11 place Saint-Sauveur, in una graziosa piazza a due passi dall'alloggio. Tel. 02 61 53 60 50.",
    },
  "Adresse gourmande, 15 rue Pemagnie, dans le centre historique tout proche. Tél. 02 31 93 39 43.":
    {
      en: "A foodie address, 15 Rue Pemagnie, in the nearby historic centre. Tel. 02 31 93 39 43.",
      de: "Feinschmeckeradresse, 15 Rue Pemagnie, im nahen historischen Zentrum. Tel. 02 31 93 39 43.",
      es: "Dirección gastronómica, 15 rue Pemagnie, en el cercano centro histórico. Tel. 02 31 93 39 43.",
      it: "Indirizzo goloso, 15 rue Pemagnie, nel vicino centro storico. Tel. 02 31 93 39 43.",
    },
  "Bistrot de référence, 12 rue Graindorge, dans le Vaugueux (~5 min à pied). Cuisine du marché soignée, référencé au Guide Michelin. Réservation conseillée. Tél. 02 31 44 26 26.":
    {
      en: "A benchmark bistro, 12 Rue Graindorge, in Le Vaugueux (~5 min walk). Refined market cuisine, listed in the Michelin Guide. Booking recommended. Tel. 02 31 44 26 26.",
      de: "Referenz-Bistro, 12 Rue Graindorge, im Vaugueux (~5 Gehminuten). Gepflegte Marktküche, im Guide Michelin geführt. Reservierung empfohlen. Tel. 02 31 44 26 26.",
      es: "Bistró de referencia, 12 rue Graindorge, en el Vaugueux (~5 min a pie). Cocina de mercado cuidada, en la Guía Michelin. Se recomienda reservar. Tel. 02 31 44 26 26.",
      it: "Bistrot di riferimento, 12 rue Graindorge, nel Vaugueux (~5 min a piedi). Cucina di mercato curata, segnalato dalla Guida Michelin. Prenotazione consigliata. Tel. 02 31 44 26 26.",
    },
  "Cuisine italienne conviviale, 15 rue du Vaugueux, dans le quartier historique. Tél. 02 31 47 97 01.":
    {
      en: "Convivial Italian cuisine, 15 Rue du Vaugueux, in the historic district. Tel. 02 31 47 97 01.",
      de: "Gesellige italienische Küche, 15 Rue du Vaugueux, im historischen Viertel. Tel. 02 31 47 97 01.",
      es: "Cocina italiana acogedora, 15 rue du Vaugueux, en el barrio histórico. Tel. 02 31 47 97 01.",
      it: "Cucina italiana conviviale, 15 rue du Vaugueux, nel quartiere storico. Tel. 02 31 47 97 01.",
    },
  "Cuisine italienne, 47 rue Saint-Sauveur, tout près. Tél. 02 31 50 35 35.":
    {
      en: "Italian cuisine, 47 Rue Saint-Sauveur, very close by. Tel. 02 31 50 35 35.",
      de: "Italienische Küche, 47 Rue Saint-Sauveur, ganz in der Nähe. Tel. 02 31 50 35 35.",
      es: "Cocina italiana, 47 rue Saint-Sauveur, muy cerca. Tel. 02 31 50 35 35.",
      it: "Cucina italiana, 47 rue Saint-Sauveur, molto vicino. Tel. 02 31 50 35 35.",
    },
  "Tartines, salades et douceurs faites maison, 20 rue Froide, tout près du logement. Tél. 02 31 50 24 32.":
    {
      en: "Homemade open sandwiches, salads and treats, 20 Rue Froide, very close to the property. Tel. 02 31 50 24 32.",
      de: "Hausgemachte Tartines, Salate und Süßes, 20 Rue Froide, ganz in der Nähe der Unterkunft. Tel. 02 31 50 24 32.",
      es: "Tostas, ensaladas y dulces caseros, 20 rue Froide, muy cerca del alojamiento. Tel. 02 31 50 24 32.",
      it: "Tartine, insalate e dolci fatti in casa, 20 rue Froide, vicinissimo all'alloggio. Tel. 02 31 50 24 32.",
    },
  "Poké bowls frais et colorés, 9 rue Écuyère, à deux pas. Tél. 02 31 26 98 73.":
    {
      en: "Fresh, colourful poke bowls, 9 Rue Écuyère, just around the corner. Tel. 02 31 26 98 73.",
      de: "Frische, bunte Poke Bowls, 9 Rue Écuyère, ganz in der Nähe. Tel. 02 31 26 98 73.",
      es: "Poke bowls frescos y coloridos, 9 rue Écuyère, a dos pasos. Tel. 02 31 26 98 73.",
      it: "Poke bowl freschi e colorati, 9 rue Écuyère, a due passi. Tel. 02 31 26 98 73.",
    },
  "Restaurant vietnamien du Vaugueux : bo bun, nems et plats à emporter.":
    {
      en: "Vietnamese restaurant in Le Vaugueux: bo bun, spring rolls and takeaway dishes.",
      de: "Vietnamesisches Restaurant im Vaugueux: Bo Bun, Frühlingsrollen und Gerichte zum Mitnehmen.",
      es: "Restaurante vietnamita del Vaugueux: bo bun, rollitos y platos para llevar.",
      it: "Ristorante vietnamita del Vaugueux: bo bun, involtini e piatti da asporto.",
    },
  "L'épicentre de la vie nocturne caennaise : bars et pubs à la suite, à ~5 min à pied.":
    {
      en: "The epicentre of Caen nightlife: bars and pubs one after another, ~5 min walk away.",
      de: "Das Epizentrum des Caener Nachtlebens: Bars und Pubs in Folge, ~5 Gehminuten entfernt.",
      es: "El epicentro de la vida nocturna de Caen: bares y pubs uno tras otro, a ~5 min a pie.",
      it: "L'epicentro della vita notturna di Caen: bar e pub in fila, a ~5 min a piedi.",
    },
  "Charmante rue pavée juste à côté du logement : libraires, artisans et boutiques indépendantes dans un cadre médiéval.":
    {
      en: "Charming cobbled street right next to the property: bookshops, craftspeople and independent boutiques in a medieval setting.",
      de: "Charmante Kopfsteinpflasterstraße direkt neben der Unterkunft: Buchhandlungen, Handwerker und unabhängige Boutiquen in mittelalterlichem Rahmen.",
      es: "Encantadora calle adoquinada junto al alojamiento: librerías, artesanos y tiendas independientes en un entorno medieval.",
      it: "Incantevole via acciottolata proprio accanto all'alloggio: librerie, artigiani e botteghe indipendenti in un contesto medievale.",
    },
  "L'artère commerçante de Caen : boutiques, enseignes et grands magasins, à ~5 min à pied.":
    {
      en: "Caen's main shopping street: boutiques, brands and department stores, ~5 min walk away.",
      de: "Die Einkaufsstraße von Caen: Boutiquen, Marken und Kaufhäuser, ~5 Gehminuten entfernt.",
      es: "La calle comercial de Caen: tiendas, marcas y grandes almacenes, a ~5 min a pie.",
      it: "La via commerciale di Caen: negozi, marchi e grandi magazzini, a ~5 min a piedi.",
    },
  "Le grand marché dominical le long du bassin Saint-Pierre (Quai Vendeuvre) : produits frais, primeurs, poissons.":
    {
      en: "The big Sunday market along the Saint-Pierre basin (Quai Vendeuvre): fresh produce, fruit and veg, fish.",
      de: "Der große Sonntagsmarkt entlang des Saint-Pierre-Beckens (Quai Vendeuvre): frische Produkte, Obst und Gemüse, Fisch.",
      es: "El gran mercado dominical junto a la dársena Saint-Pierre (Quai Vendeuvre): productos frescos, frutas y verduras, pescado.",
      it: "Il grande mercato domenicale lungo il bacino Saint-Pierre (Quai Vendeuvre): prodotti freschi, frutta e verdura, pesce.",
    },
  "45 boulevard du Maréchal Leclerc — le plus pratique du centre, à ~5 min : courses et produits du quotidien, ouvert tard. Parking souterrain.":
    {
      en: "45 Boulevard du Maréchal Leclerc — the handiest in the centre, ~5 min away: groceries and everyday essentials, open late. Underground car park.",
      de: "45 Boulevard du Maréchal Leclerc — der praktischste im Zentrum, ~5 Min. entfernt: Einkäufe und Produkte des täglichen Bedarfs, lange geöffnet. Tiefgarage.",
      es: "45 boulevard du Maréchal Leclerc — el más práctico del centro, a ~5 min: compras y productos del día a día, abierto hasta tarde. Aparcamiento subterráneo.",
      it: "45 boulevard du Maréchal Leclerc — il più comodo del centro, a ~5 min: spesa e prodotti quotidiani, aperto fino a tardi. Parcheggio sotterraneo.",
    },
  "Supérette de dépannage vers le Vaugueux, 1 rue Basse : courses de dernière minute. Tél. 06 59 27 12 90.":
    {
      en: "Handy convenience store towards Le Vaugueux, 1 Rue Basse: last-minute shopping. Tel. 06 59 27 12 90.",
      de: "Nahversorger Richtung Vaugueux, 1 Rue Basse: Einkäufe in letzter Minute. Tel. 06 59 27 12 90.",
      es: "Tienda de conveniencia hacia el Vaugueux, 1 rue Basse: compras de última hora. Tel. 06 59 27 12 90.",
      it: "Minimarket verso il Vaugueux, 1 rue Basse: spesa dell'ultimo minuto. Tel. 06 59 27 12 90.",
    },
  "52 rue du Vaugueux — boulangerie-pâtisserie pour le pain frais et les viennoiseries du matin.":
    {
      en: "52 Rue du Vaugueux — bakery and pastry shop for fresh bread and morning pastries.",
      de: "52 Rue du Vaugueux — Bäckerei und Konditorei für frisches Brot und Frühstücksgebäck.",
      es: "52 rue du Vaugueux — panadería y pastelería para pan fresco y bollería de la mañana.",
      it: "52 rue du Vaugueux — panetteria e pasticceria per pane fresco e brioche del mattino.",
    },
  "Plusieurs boulangeries-pâtisseries le long de la rue Saint-Pierre, tout près.":
    {
      en: "Several bakeries and pastry shops along Rue Saint-Pierre, very close by.",
      de: "Mehrere Bäckereien und Konditoreien entlang der Rue Saint-Pierre, ganz in der Nähe.",
      es: "Varias panaderías-pastelerías a lo largo de la rue Saint-Pierre, muy cerca.",
      it: "Diverse panetterie-pasticcerie lungo la rue Saint-Pierre, molto vicino.",
    },
  "Arrêt de tram proche du logement, vers l'église Saint-Pierre : rejoignez le centre, la gare et les campus universitaires.":
    {
      en: "Tram stop near the property, towards Saint-Pierre church: reach the centre, the station and the university campuses.",
      de: "Straßenbahnhaltestelle nahe der Unterkunft, Richtung Kirche Saint-Pierre: erreichen Sie das Zentrum, den Bahnhof und die Universitätscampus.",
      es: "Parada de tranvía cerca del alojamiento, hacia la iglesia de Saint-Pierre: llegue al centro, la estación y los campus universitarios.",
      it: "Fermata del tram vicino all'alloggio, verso la chiesa di Saint-Pierre: raggiungete il centro, la stazione e i campus universitari.",
    },
  "Autre arrêt de tram tout proche, rue de Geôle, en direction du centre et de la gare.":
    {
      en: "Another tram stop very close by, on Rue de Geôle, towards the centre and the station.",
      de: "Weitere Straßenbahnhaltestelle ganz in der Nähe, in der Rue de Geôle, Richtung Zentrum und Bahnhof.",
      es: "Otra parada de tranvía muy cerca, en la rue de Geôle, en dirección al centro y la estación.",
      it: "Altra fermata del tram molto vicina, in rue de Geôle, in direzione del centro e della stazione.",
    },
  "Pharmacie de centre-ville, proche de l'église Saint-Pierre. Pharmacie de garde : composez le 3237.":
    {
      en: "Town-centre pharmacy, near Saint-Pierre church. For the on-duty pharmacy, dial 3237.",
      de: "Apotheke im Stadtzentrum, nahe der Kirche Saint-Pierre. Notdienst-Apotheke: Wählen Sie 3237.",
      es: "Farmacia del centro, cerca de la iglesia de Saint-Pierre. Farmacia de guardia: marque el 3237.",
      it: "Farmacia in centro, vicino alla chiesa di Saint-Pierre. Farmacia di turno: componete il 3237.",
    },
  "Rue Montoir-Poissonnerie, vers le Vaugueux. Pharmacie de garde : composez le 3237.":
    {
      en: "On Rue Montoir-Poissonnerie, towards Le Vaugueux. For the on-duty pharmacy, dial 3237.",
      de: "In der Rue Montoir-Poissonnerie, Richtung Vaugueux. Notdienst-Apotheke: Wählen Sie 3237.",
      es: "En la rue Montoir-Poissonnerie, hacia el Vaugueux. Farmacia de guardia: marque el 3237.",
      it: "In rue Montoir-Poissonnerie, verso il Vaugueux. Farmacia di turno: componete il 3237.",
    },
  "77 rue du Vaugueux : tabac, presse et dépannage.":
    {
      en: "77 Rue du Vaugueux: tobacco, newspapers and essentials.",
      de: "77 Rue du Vaugueux: Tabak, Zeitungen und Notwendiges.",
      es: "77 rue du Vaugueux: tabaco, prensa y artículos de primera necesidad.",
      it: "77 rue du Vaugueux: tabacchi, giornali e prima necessità.",
    },
  "Flânez dans la rue Froide et les ruelles pavées du vieux Caen, juste au pied de la maison, puis rejoignez le Vaugueux pour dîner. Et pour les gourmands, goûtez les tripes à la mode de Caen, la spécialité locale !":
    {
      en: "Stroll along Rue Froide and the cobbled lanes of old Caen, right at the foot of the house, then head to Le Vaugueux for dinner. And for food lovers, try the tripes à la mode de Caen, the local speciality!",
      de: "Schlendern Sie durch die Rue Froide und die kopfsteingepflasterten Gassen der Altstadt von Caen, direkt vor dem Haus, und gehen Sie dann zum Abendessen ins Vaugueux. Und für Feinschmecker: Probieren Sie die Tripes à la mode de Caen, die lokale Spezialität!",
      es: "Pasee por la rue Froide y las callejuelas empedradas del viejo Caen, justo al pie de la casa, y luego vaya al Vaugueux a cenar. Y para los golosos, ¡pruebe los tripes à la mode de Caen, la especialidad local!",
      it: "Passeggiate per rue Froide e i vicoli acciottolati della vecchia Caen, proprio ai piedi della casa, poi raggiungete il Vaugueux per cena. E per i golosi, assaggiate le tripes à la mode de Caen, la specialità locale!",
    },
  "Disponible sur la conversation Airbnb ou Booking en cas de besoin.":
    {
      en: "Available via the Airbnb or Booking chat if you need anything.",
      de: "Bei Bedarf über den Airbnb- oder Booking-Chat erreichbar.",
      es: "Disponible en el chat de Airbnb o Booking si lo necesita.",
      it: "Disponibile sulla chat di Airbnb o Booking in caso di necessità.",
    },
  "Bienvenue à Houlgate ! Vous êtes à deux pas de la plage, dans une charmante station balnéaire de la Côte Fleurie. La rue des Bains vous mène droit à la mer. Très bon séjour ! 🌊":
    {
      en: "Welcome to Houlgate! You're steps from the beach, in a charming seaside resort on the Côte Fleurie. Rue des Bains leads you straight to the sea. Enjoy your stay! 🌊",
      de: "Willkommen in Houlgate! Sie wohnen nur wenige Schritte vom Strand entfernt, in einem charmanten Seebad an der Côte Fleurie. Die Rue des Bains führt Sie direkt ans Meer. Einen schönen Aufenthalt! 🌊",
      es: "¡Bienvenido a Houlgate! Está a dos pasos de la playa, en un encantador balneario de la Côte Fleurie. La rue des Bains le lleva directo al mar. ¡Feliz estancia! 🌊",
      it: "Benvenuti a Houlgate! Siete a due passi dalla spiaggia, in un'incantevole località balneare della Côte Fleurie. La rue des Bains vi porta dritti al mare. Buon soggiorno! 🌊",
    },
  "Fermer les fenêtres, éteindre les lumières et baisser le chauffage":
    {
      en: "Close the windows, turn off the lights and turn down the heating",
      de: "Die Fenster schließen, das Licht ausschalten und die Heizung herunterdrehen",
      es: "Cerrar las ventanas, apagar las luces y bajar la calefacción",
      it: "Chiudere le finestre, spegnere le luci e abbassare il riscaldamento",
    },
  "Fermer l'appartement à clé, puis remettre la clé dans la boîte à clés fixée sur la porte":
    {
      en: "Lock the apartment, then put the key back in the key box fixed to the door",
      de: "Die Wohnung abschließen und den Schlüssel wieder in den an der Tür befestigten Schlüsselkasten legen",
      es: "Cerrar el apartamento con llave y devolver la llave a la caja fijada en la puerta",
      it: "Chiudere a chiave l'appartamento, poi rimettere la chiave nella cassetta fissata alla porta",
    },
  "Plage de Houlgate & la digue-promenade (front de mer, ~2–3 min)":
    {
      en: "Houlgate beach & the seafront promenade (~2–3 min)",
      de: "Strand von Houlgate & die Strandpromenade (~2–3 Min.)",
      es: "Playa de Houlgate y el paseo marítimo (~2–3 min)",
      it: "Spiaggia di Houlgate e la passeggiata sul lungomare (~2–3 min)",
    },
  "Rue des Bains — commerces, cafés & restaurants (sur place)":
    {
      en: "Rue des Bains — shops, cafés & restaurants (right outside)",
      de: "Rue des Bains — Geschäfte, Cafés & Restaurants (direkt vor Ort)",
      es: "Rue des Bains — comercios, cafeterías y restaurantes (en la misma calle)",
      it: "Rue des Bains — negozi, caffè e ristoranti (sul posto)",
    },
  "Vous êtes à Houlgate, station balnéaire Belle Époque de la Côte Fleurie, à quelques pas de la plage. La rue des Bains descend droit vers la mer et concentre les commerces. Tout se fait à pied. Cabourg, Dives-sur-Mer et Deauville sont à quelques minutes en voiture.":
    {
      en: "You're in Houlgate, a Belle Époque seaside resort on the Côte Fleurie, steps from the beach. Rue des Bains runs straight down to the sea and gathers the shops. Everything is walkable. Cabourg, Dives-sur-Mer and Deauville are a few minutes away by car.",
      de: "Sie wohnen in Houlgate, einem Belle-Époque-Seebad an der Côte Fleurie, nur wenige Schritte vom Strand entfernt. Die Rue des Bains führt direkt hinunter zum Meer und bündelt die Geschäfte. Alles ist zu Fuß erreichbar. Cabourg, Dives-sur-Mer und Deauville sind wenige Autominuten entfernt.",
      es: "Está en Houlgate, un balneario de la Belle Époque en la Côte Fleurie, a pocos pasos de la playa. La rue des Bains baja recta hacia el mar y reúne los comercios. Todo se hace a pie. Cabourg, Dives-sur-Mer y Deauville están a unos minutos en coche.",
      it: "Vi trovate a Houlgate, località balneare Belle Époque della Côte Fleurie, a pochi passi dalla spiaggia. La rue des Bains scende dritta verso il mare e concentra i negozi. Tutto è raggiungibile a piedi. Cabourg, Dives-sur-Mer e Deauville sono a pochi minuti in auto.",
    },
  "Grande plage de sable au pied de la digue-promenade, à quelques minutes à pied.":
    {
      en: "Large sandy beach at the foot of the seafront promenade, a few minutes' walk away.",
      de: "Großer Sandstrand am Fuß der Strandpromenade, wenige Gehminuten entfernt.",
      es: "Gran playa de arena al pie del paseo marítimo, a unos minutos a pie.",
      it: "Grande spiaggia di sabbia ai piedi della passeggiata sul lungomare, a pochi minuti a piedi.",
    },
  "Falaises célèbres pour leurs fossiles, entre Houlgate et Villers-sur-Mer (accessibles à marée basse).":
    {
      en: "Cliffs famous for their fossils, between Houlgate and Villers-sur-Mer (accessible at low tide).",
      de: "Für ihre Fossilien berühmte Klippen, zwischen Houlgate und Villers-sur-Mer (bei Ebbe zugänglich).",
      es: "Acantilados famosos por sus fósiles, entre Houlgate y Villers-sur-Mer (accesibles con marea baja).",
      it: "Scogliere famose per i loro fossili, tra Houlgate e Villers-sur-Mer (accessibili con la bassa marea).",
    },
  "La promenade en bord de mer, idéale au coucher du soleil.":
    {
      en: "The seafront promenade, perfect at sunset.",
      de: "Die Strandpromenade, ideal bei Sonnenuntergang.",
      es: "El paseo junto al mar, ideal al atardecer.",
      it: "La passeggiata sul lungomare, ideale al tramonto.",
    },
  "Casino face à la mer, avec restaurant (Entre Terre et Mer).":
    {
      en: "Casino facing the sea, with a restaurant (Entre Terre et Mer).",
      de: "Casino mit Meerblick, mit Restaurant (Entre Terre et Mer).",
      es: "Casino frente al mar, con restaurante (Entre Terre et Mer).",
      it: "Casinò fronte mare, con ristorante (Entre Terre et Mer).",
    },
  "Brasserie-glacier en haut de la rue des Bains (n° 2).":
    {
      en: "Brasserie and ice-cream parlour at the top of Rue des Bains (no. 2).",
      de: "Brasserie und Eisdiele am oberen Ende der Rue des Bains (Nr. 2).",
      es: "Brasería-heladería en lo alto de la rue des Bains (n.º 2).",
      it: "Brasserie-gelateria in cima alla rue des Bains (n. 2).",
    },
  "Cuisine traditionnelle, 3 rue des Bains.":
    {
      en: "Traditional cuisine, 3 Rue des Bains.",
      de: "Traditionelle Küche, 3 Rue des Bains.",
      es: "Cocina tradicional, 3 rue des Bains.",
      it: "Cucina tradizionale, 3 rue des Bains.",
    },
  "Restaurant italien & pizzeria, 7 rue des Bains.":
    {
      en: "Italian restaurant & pizzeria, 7 Rue des Bains.",
      de: "Italienisches Restaurant & Pizzeria, 7 Rue des Bains.",
      es: "Restaurante italiano y pizzería, 7 rue des Bains.",
      it: "Ristorante italiano e pizzeria, 7 rue des Bains.",
    },
  "Cuisine française, 23 rue des Bains (au pied de l'immeuble).":
    {
      en: "French cuisine, 23 Rue des Bains (at the foot of the building).",
      de: "Französische Küche, 23 Rue des Bains (am Fuß des Gebäudes).",
      es: "Cocina francesa, 23 rue des Bains (al pie del edificio).",
      it: "Cucina francese, 23 rue des Bains (ai piedi dell'edificio).",
    },
  "Fruits de mer et cuisine régionale, 37 rue des Bains.":
    {
      en: "Seafood and regional cuisine, 37 Rue des Bains.",
      de: "Meeresfrüchte und regionale Küche, 37 Rue des Bains.",
      es: "Marisco y cocina regional, 37 rue des Bains.",
      it: "Frutti di mare e cucina regionale, 37 rue des Bains.",
    },
  "Cuisine de saison et produits frais (cité au guide Michelin), 41 rue des Bains.":
    {
      en: "Seasonal cuisine and fresh produce (listed in the Michelin Guide), 41 Rue des Bains.",
      de: "Saisonale Küche und frische Produkte (im Guide Michelin geführt), 41 Rue des Bains.",
      es: "Cocina de temporada y productos frescos (citado en la Guía Michelin), 41 rue des Bains.",
      it: "Cucina di stagione e prodotti freschi (citato nella Guida Michelin), 41 rue des Bains.",
    },
  "Cuisine saine & bar à jus frais, 49 rue des Bains.":
    {
      en: "Healthy food & fresh juice bar, 49 Rue des Bains.",
      de: "Gesunde Küche & frische Saftbar, 49 Rue des Bains.",
      es: "Cocina saludable y bar de zumos frescos, 49 rue des Bains.",
      it: "Cucina sana & bar di succhi freschi, 49 rue des Bains.",
    },
  "Boulangerie-pâtisserie artisanale (spécialité : la falue), 55 rue des Bains.":
    {
      en: "Artisan bakery and pastry shop (speciality: the falue), 55 Rue des Bains.",
      de: "Handwerkliche Bäckerei und Konditorei (Spezialität: die Falue), 55 Rue des Bains.",
      es: "Panadería-pastelería artesanal (especialidad: la falue), 55 rue des Bains.",
      it: "Panetteria-pasticceria artigianale (specialità: la falue), 55 rue des Bains.",
    },
  "Glacier, crêpes, gaufres et beignets, 25 rue des Bains.":
    {
      en: "Ice cream, crêpes, waffles and doughnuts, 25 Rue des Bains.",
      de: "Eisdiele, Crêpes, Waffeln und Krapfen, 25 Rue des Bains.",
      es: "Heladería, crepes, gofres y buñuelos, 25 rue des Bains.",
      it: "Gelateria, crêpe, waffle e frittelle, 25 rue des Bains.",
    },
  "La supérette la plus proche, 57 rue des Bains, pour le dépannage du quotidien.":
    {
      en: "The nearest convenience store, 57 Rue des Bains, for everyday essentials.",
      de: "Der nächste Nahversorger, 57 Rue des Bains, für den täglichen Bedarf.",
      es: "La tienda de conveniencia más cercana, 57 rue des Bains, para imprevistos del día a día.",
      it: "Il minimarket più vicino, 57 rue des Bains, per le necessità quotidiane.",
    },
  "Commerçants de bouche et producteurs locaux, au cœur du bourg. Les matins du jeudi au dimanche (tous les jours pendant les vacances scolaires).":
    {
      en: "Food traders and local producers, in the heart of the town. Mornings from Thursday to Sunday (daily during school holidays).",
      de: "Lebensmittelhändler und lokale Erzeuger, im Herzen des Ortes. Vormittags von Donnerstag bis Sonntag (täglich in den Schulferien).",
      es: "Comerciantes de alimentación y productores locales, en el corazón del pueblo. Por las mañanas de jueves a domingo (todos los días durante las vacaciones escolares).",
      it: "Commercianti alimentari e produttori locali, nel cuore del paese. Le mattine dal giovedì alla domenica (tutti i giorni durante le vacanze scolastiche).",
    },
  "La pharmacie la plus proche, 42 rue des Bains (tél. 02 31 28 70 52). Pharmacie de garde : composez le 3237.":
    {
      en: "The nearest pharmacy, 42 Rue des Bains (tel. 02 31 28 70 52). For the on-duty pharmacy, dial 3237.",
      de: "Die nächste Apotheke, 42 Rue des Bains (Tel. 02 31 28 70 52). Notdienst-Apotheke: Wählen Sie 3237.",
      es: "La farmacia más cercana, 42 rue des Bains (tel. 02 31 28 70 52). Farmacia de guardia: marque el 3237.",
      it: "La farmacia più vicina, 42 rue des Bains (tel. 02 31 28 70 52). Farmacia di turno: componete il 3237.",
    },
  "Station Belle Époque voisine, sa digue Marcel-Proust et le Grand Hôtel (~10 min en voiture).":
    {
      en: "Neighbouring Belle Époque resort, with its Marcel-Proust promenade and the Grand Hôtel (~10 min by car).",
      de: "Benachbartes Belle-Époque-Seebad mit seiner Marcel-Proust-Promenade und dem Grand Hôtel (~10 Min. mit dem Auto).",
      es: "Balneario Belle Époque vecino, con su paseo Marcel-Proust y el Grand Hôtel (~10 min en coche).",
      it: "Vicina località Belle Époque, con la sua passeggiata Marcel-Proust e il Grand Hôtel (~10 min in auto).",
    },
  "Village d'artisans et halles médiévales (~8 min en voiture).":
    {
      en: "Craftspeople's village and medieval covered market (~8 min by car).",
      de: "Handwerkerdorf und mittelalterliche Markthalle (~8 Min. mit dem Auto).",
      es: "Pueblo de artesanos y mercado cubierto medieval (~8 min en coche).",
      it: "Villaggio di artigiani e mercato coperto medievale (~8 min in auto).",
    },
  "Planches, villas et boutiques (~20 min en voiture).":
    {
      en: "Boardwalk, villas and boutiques (~20 min by car).",
      de: "Strandpromenade, Villen und Boutiquen (~20 Min. mit dem Auto).",
      es: "Paseo entablado, villas y tiendas (~20 min en coche).",
      it: "Passerella, ville e negozi (~20 min in auto).",
    },
  "Descendez la rue des Bains jusqu'à la plage et flânez sur la digue-promenade au coucher du soleil. Faites un tour au marché couvert, offrez-vous des fruits de mer à La Maison du Coquillage, puis, à marée basse, partez à la découverte des Falaises des Vaches Noires et de leurs fossiles. Et prenez le temps d'une escapade jusqu'à Cabourg et sa digue Marcel-Proust, à quelques minutes.":
    {
      en: "Head down Rue des Bains to the beach and stroll along the promenade at sunset. Wander through the covered market, treat yourself to seafood at La Maison du Coquillage, then, at low tide, set off to explore the Vaches Noires cliffs and their fossils. And take time for a getaway to Cabourg and its Marcel-Proust promenade, just minutes away.",
      de: "Gehen Sie die Rue des Bains hinunter zum Strand und schlendern Sie bei Sonnenuntergang über die Promenade. Bummeln Sie durch die Markthalle, gönnen Sie sich Meeresfrüchte bei La Maison du Coquillage, und machen Sie sich dann bei Ebbe auf, um die Klippen der Vaches Noires und ihre Fossilien zu entdecken. Und nehmen Sie sich Zeit für einen Ausflug nach Cabourg und seine Marcel-Proust-Promenade, nur wenige Minuten entfernt.",
      es: "Baje la rue des Bains hasta la playa y pasee por el paseo marítimo al atardecer. Dé una vuelta por el mercado cubierto, disfrute de marisco en La Maison du Coquillage y, con marea baja, salga a descubrir los acantilados de las Vaches Noires y sus fósiles. Y tómese tiempo para una escapada a Cabourg y su paseo Marcel-Proust, a unos minutos.",
      it: "Scendete lungo la rue des Bains fino alla spiaggia e passeggiate sul lungomare al tramonto. Fate un giro al mercato coperto, concedetevi dei frutti di mare a La Maison du Coquillage, poi, con la bassa marea, partite alla scoperta delle scogliere delle Vaches Noires e dei loro fossili. E prendetevi il tempo per una gita a Cabourg e alla sua passeggiata Marcel-Proust, a pochi minuti.",
    },
  "Boîte à clés fixée sur la porte de l'appartement":
    {
      en: "Key box fixed to the apartment door",
      de: "An der Wohnungstür befestigter Schlüsselkasten",
      es: "Caja de llaves fijada en la puerta del apartamento",
      it: "Cassetta delle chiavi fissata alla porta dell'appartamento",
    },
  "L'immeuble se trouve au 23 rue des Bains, à Houlgate. L'entrée de l'immeuble est libre : poussez la porte et entrez.":
    {
      en: "The building is at 23 Rue des Bains, in Houlgate. The building entrance is open: push the door and go in.",
      de: "Das Gebäude befindet sich in der Rue des Bains 23 in Houlgate. Der Eingang ist frei zugänglich: Drücken Sie die Tür auf und treten Sie ein.",
      es: "El edificio está en el 23 de la rue des Bains, en Houlgate. La entrada del edificio es libre: empuje la puerta y entre.",
      it: "L'edificio si trova al 23 di rue des Bains, a Houlgate. L'ingresso del palazzo è libero: spingete la porta ed entrate.",
    },
  "Montez jusqu'au 2ᵉ étage, à la porte du logement « Écume ».":
    {
      en: "Go up to the 2nd floor, to the door of the “Écume” apartment.",
      de: "Gehen Sie hinauf in den 2. Stock, zur Tür der Wohnung „Écume“.",
      es: "Suba a la 2.ª planta, hasta la puerta del alojamiento «Écume».",
      it: "Salite al 2º piano, alla porta dell'alloggio «Écume».",
    },
  "Une boîte à clés est fixée sur la porte de l'appartement. Ouvrez-la avec le code que nous vous communiquons par message, puis prenez la clé.":
    {
      en: "A key box is fixed to the apartment door. Open it with the code we send you by message, then take the key.",
      de: "An der Wohnungstür ist ein Schlüsselkasten befestigt. Öffnen Sie ihn mit dem Code, den wir Ihnen per Nachricht mitteilen, und nehmen Sie den Schlüssel.",
      es: "Hay una caja de llaves fijada en la puerta del apartamento. Ábrala con el código que le comunicamos por mensaje y coja la llave.",
      it: "Una cassetta delle chiavi è fissata alla porta dell'appartamento. Apritela con il codice che vi comunichiamo tramite messaggio, poi prendete la chiave.",
    },
  "Ouvrez la porte avec la clé. Bienvenue !":
    {
      en: "Open the door with the key. Welcome!",
      de: "Öffnen Sie die Tür mit dem Schlüssel. Willkommen!",
      es: "Abra la puerta con la llave. ¡Bienvenido!",
      it: "Aprite la porta con la chiave. Benvenuti!",
    },
  "Devant le logement, rue des Bains, vous trouverez des places en zone bleue (stationnement gratuit à durée limitée — pensez au disque).\nPour un stationnement gratuit et sans limite de durée, privilégiez les rues voisines : rue Henri Dobert, rue Émilie Deschanel ou rue du 11 Novembre 1918.":
    {
      en: "In front of the property, on Rue des Bains, you'll find blue-zone spaces (free, time-limited parking — remember your parking disc).\nFor free parking with no time limit, use the nearby streets: Rue Henri Dobert, Rue Émilie Deschanel or Rue du 11 Novembre 1918.",
      de: "Vor der Unterkunft, in der Rue des Bains, finden Sie Plätze in der blauen Zone (kostenloses, zeitlich begrenztes Parken — denken Sie an die Parkscheibe).\nFür kostenloses Parken ohne Zeitbegrenzung nutzen Sie die benachbarten Straßen: Rue Henri Dobert, Rue Émilie Deschanel oder Rue du 11 Novembre 1918.",
      es: "Delante del alojamiento, en la rue des Bains, encontrará plazas en zona azul (aparcamiento gratuito de duración limitada — no olvide el disco).\nPara aparcar gratis y sin límite de tiempo, use las calles cercanas: rue Henri Dobert, rue Émilie Deschanel o rue du 11 Novembre 1918.",
      it: "Davanti all'alloggio, in rue des Bains, troverete posti in zona blu (parcheggio gratuito a tempo limitato — ricordate il disco orario).\nPer un parcheggio gratuito e senza limiti di tempo, preferite le vie vicine: rue Henri Dobert, rue Émilie Deschanel o rue du 11 Novembre 1918.",
    },
  "Pièce à vivre avec canapé-lit (140 × 190)":
    {
      en: "Living area with sofa bed (140 × 190)",
      de: "Wohnbereich mit Schlafsofa (140 × 190)",
      es: "Sala de estar con sofá cama (140 × 190)",
      it: "Zona giorno con divano letto (140 × 190)",
    },
  "Coin cuisine équipé (plaques de cuisson, four, micro-ondes, réfrigérateur/congélateur, Nespresso, bouilloire, grille-pain)":
    {
      en: "Fitted kitchenette (hob, oven, microwave, fridge/freezer, Nespresso, kettle, toaster)",
      de: "Ausgestattete Küchenzeile (Kochfeld, Backofen, Mikrowelle, Kühl-/Gefrierschrank, Nespresso, Wasserkocher, Toaster)",
      es: "Cocina americana equipada (placa, horno, microondas, frigorífico/congelador, Nespresso, hervidor, tostadora)",
      it: "Angolo cottura attrezzato (piano cottura, forno, microonde, frigo/congelatore, Nespresso, bollitore, tostapane)",
    },
  "Salle d'eau : douche, lavabo et WC dans la même pièce":
    {
      en: "Shower room: shower, washbasin and toilet in the same room",
      de: "Duschbad: Dusche, Waschbecken und WC im selben Raum",
      es: "Aseo con ducha: ducha, lavabo y WC en la misma habitación",
      it: "Bagno con doccia: doccia, lavabo e WC nella stessa stanza",
    },
  "Les draps sont fournis et les lits sont faits à votre arrivée. Chaque voyageur dispose d'une serviette de toilette ; un tapis de bain et un torchon de cuisine sont également mis à votre disposition.":
    {
      en: "Sheets are provided and the beds are made on arrival. Each guest has a towel; a bath mat and a kitchen towel are also provided.",
      de: "Die Bettwäsche wird gestellt und die Betten sind bei Ihrer Ankunft gemacht. Jeder Gast erhält ein Handtuch; ein Badvorleger und ein Geschirrtuch stehen ebenfalls zur Verfügung.",
      es: "Las sábanas están incluidas y las camas hechas a su llegada. Cada huésped dispone de una toalla; también se ponen a su disposición una alfombrilla de baño y un paño de cocina.",
      it: "Le lenzuola sono fornite e i letti sono pronti al vostro arrivo. Ogni ospite dispone di un asciugamano; sono inoltre a disposizione un tappetino da bagno e uno strofinaccio da cucina.",
    },
  "Le logement n'est pas encore équipé du WiFi. Prévoyez votre connexion mobile (4G/5G) pour vos usages internet. Merci de votre compréhension — l'installation est prévue.":
    {
      en: "The property isn't equipped with WiFi yet. Please plan to use your mobile data (4G/5G) for internet. Thank you for your understanding — installation is planned.",
      de: "Die Unterkunft ist noch nicht mit WLAN ausgestattet. Planen Sie Ihre mobile Verbindung (4G/5G) für die Internetnutzung ein. Vielen Dank für Ihr Verständnis — die Installation ist geplant.",
      es: "El alojamiento aún no dispone de WiFi. Prevea usar su conexión móvil (4G/5G) para internet. Gracias por su comprensión — la instalación está prevista.",
      it: "L'alloggio non è ancora dotato di WiFi. Prevedete la vostra connessione mobile (4G/5G) per l'uso di internet. Grazie per la comprensione — l'installazione è prevista.",
    },
  "L'appartement se situe au 2ᵉ étage et l'immeuble n'a pas d'ascenseur. Prévoyez-le pour vos bagages.":
    {
      en: "The apartment is on the 2nd floor and the building has no lift. Bear this in mind for your luggage.",
      de: "Die Wohnung liegt im 2. Stock und das Gebäude hat keinen Aufzug. Bedenken Sie dies für Ihr Gepäck.",
      es: "El apartamento está en la 2.ª planta y el edificio no tiene ascensor. Téngalo en cuenta para su equipaje.",
      it: "L'appartamento si trova al 2º piano e l'edificio non ha ascensore. Tenetene conto per i bagagli.",
    },
  "La salle d'eau réunit douche, lavabo et WC. Merci de bien refermer le rideau / la paroi de douche pour éviter les éclaboussures.":
    {
      en: "The shower room combines shower, washbasin and toilet. Please close the shower curtain / screen properly to avoid splashes.",
      de: "Das Duschbad vereint Dusche, Waschbecken und WC. Bitte schließen Sie den Duschvorhang / die Duschwand richtig, um Spritzer zu vermeiden.",
      es: "El aseo reúne ducha, lavabo y WC. Por favor, cierre bien la cortina / mampara de ducha para evitar salpicaduras.",
      it: "Il bagno riunisce doccia, lavabo e WC. Vi preghiamo di chiudere bene la tenda / il pannello della doccia per evitare schizzi.",
    },
  "Le coin cuisine est équipé : plaques de cuisson, four, micro-ondes, réfrigérateur avec congélateur, machine à café Nespresso (à capsules), bouilloire et grille-pain, ainsi que le nécessaire de cuisine (vaisselle, casseroles, couverts).":
    {
      en: "The kitchenette is equipped: hob, oven, microwave, fridge with freezer, Nespresso coffee machine (capsules), kettle and toaster, plus the kitchen essentials (crockery, pots, cutlery).",
      de: "Die Küchenzeile ist ausgestattet: Kochfeld, Backofen, Mikrowelle, Kühlschrank mit Gefrierfach, Nespresso-Kaffeemaschine (Kapseln), Wasserkocher und Toaster sowie die Küchenausstattung (Geschirr, Töpfe, Besteck).",
      es: "La cocina americana está equipada: placa, horno, microondas, frigorífico con congelador, cafetera Nespresso (de cápsulas), hervidor y tostadora, además del menaje de cocina (vajilla, ollas, cubiertos).",
      it: "L'angolo cottura è attrezzato: piano cottura, forno, microonde, frigorifero con congelatore, macchina da caffè Nespresso (a capsule), bollitore e tostapane, oltre al necessario da cucina (stoviglie, pentole, posate).",
    },
  "La machine fonctionne avec des capsules Nespresso. Remplissez le réservoir d'eau, insérez une capsule, placez votre tasse et lancez. Quelques capsules vous sont offertes pour démarrer.":
    {
      en: "The machine uses Nespresso capsules. Fill the water tank, insert a capsule, place your cup and start. A few capsules are provided to get you going.",
      de: "Die Maschine arbeitet mit Nespresso-Kapseln. Füllen Sie den Wassertank, legen Sie eine Kapsel ein, stellen Sie Ihre Tasse darunter und starten Sie. Einige Kapseln erhalten Sie zum Start.",
      es: "La máquina funciona con cápsulas Nespresso. Llene el depósito de agua, inserte una cápsula, coloque su taza y póngala en marcha. Se le ofrecen algunas cápsulas para empezar.",
      it: "La macchina funziona con capsule Nespresso. Riempite il serbatoio dell'acqua, inserite una capsula, mettete la tazza e avviate. Alcune capsule vi sono offerte per iniziare.",
    },
  "Pour allumer les radiateurs, appuyez sur le bouton on/off et réglez la température. Merci de limiter votre consommation et de baisser le chauffage à votre départ.":
    {
      en: "To switch on the radiators, press the on/off button and set the temperature. Please limit your consumption and turn the heating down when you leave.",
      de: "Zum Einschalten der Heizkörper drücken Sie die On/Off-Taste und stellen Sie die Temperatur ein. Bitte begrenzen Sie Ihren Verbrauch und drehen Sie die Heizung bei Ihrer Abreise herunter.",
      es: "Para encender los radiadores, pulse el botón on/off y ajuste la temperatura. Por favor, limite su consumo y baje la calefacción al marcharse.",
      it: "Per accendere i termosifoni, premete il pulsante on/off e regolate la temperatura. Vi preghiamo di limitare il consumo e di abbassare il riscaldamento alla partenza.",
    },
  "En cas de casse durant votre séjour, merci de nous en informer afin que nous puissions remplacer les éléments manquants. Selon la nature des articles endommagés, un remboursement pourra être demandé.":
    {
      en: "In case of breakage during your stay, please let us know so we can replace the missing items. Depending on the nature of the damaged items, a refund may be requested.",
      de: "Bei Bruch während Ihres Aufenthalts informieren Sie uns bitte, damit wir die fehlenden Teile ersetzen können. Je nach Art der beschädigten Gegenstände kann eine Erstattung verlangt werden.",
      es: "En caso de rotura durante su estancia, infórmenos para que podamos reponer los elementos que falten. Según la naturaleza de los artículos dañados, se podrá solicitar un reembolso.",
      it: "In caso di rottura durante il soggiorno, vi preghiamo di informarci affinché possiamo sostituire gli elementi mancanti. A seconda della natura degli articoli danneggiati, potrà essere richiesto un rimborso.",
    },
  "Logement non-fumeur : merci de descendre dans la rue pour fumer ou vapoter. Les fêtes et les soirées sont strictement interdites. L'appartement se situe au 2ᵉ étage (sans ascenseur). Merci de veiller à la tranquillité du voisinage en limitant les nuisances sonores, dans le logement comme dans les parties communes (couloirs, escaliers).":
    {
      en: "Non-smoking property: please go down to the street to smoke or vape. Parties and gatherings are strictly forbidden. The apartment is on the 2nd floor (no lift). Please respect the neighbours' peace and quiet by keeping noise down, both inside the apartment and in the common areas (hallways, stairs).",
      de: "Nichtraucher-Unterkunft: Bitte gehen Sie zum Rauchen oder Dampfen auf die Straße. Partys und Feiern sind strengstens untersagt. Die Wohnung liegt im 2. Stock (kein Aufzug). Bitte achten Sie auf die Ruhe der Nachbarn und vermeiden Sie Lärm, sowohl in der Wohnung als auch in den Gemeinschaftsbereichen (Flure, Treppen).",
      es: "Alojamiento para no fumadores: por favor, baje a la calle para fumar o vapear. Las fiestas y reuniones están estrictamente prohibidas. El apartamento está en la 2.ª planta (sin ascensor). Por favor, respete la tranquilidad del vecindario limitando el ruido, tanto en el apartamento como en las zonas comunes (pasillos, escaleras).",
      it: "Alloggio per non fumatori: vi preghiamo di scendere in strada per fumare o svapare. Le feste e i ricevimenti sono severamente vietati. L'appartamento si trova al 2º piano (senza ascensore). Vi preghiamo di rispettare la tranquillità del vicinato limitando i rumori, sia nell'appartamento sia nelle parti comuni (corridoi, scale).",
    },
  "Un local à poubelles se trouve au rez-de-chaussée de l'immeuble. Merci d'y déposer et de trier vos déchets pendant et à la fin de votre séjour.\n🟡 Bac jaune : emballages et déchets recyclables\n⚫ Bac gris : ordures ménagères\n🍷 Verre : conteneur à verre le plus proche":
    {
      en: "A bin room is located on the ground floor of the building. Please dispose of and sort your waste there during and at the end of your stay.\n🟡 Yellow bin: packaging and recyclables\n⚫ Grey bin: household waste\n🍷 Glass: nearest glass container",
      de: "Im Erdgeschoss des Gebäudes befindet sich ein Müllraum. Bitte entsorgen und trennen Sie dort Ihren Abfall während und am Ende Ihres Aufenthalts.\n🟡 Gelbe Tonne: Verpackungen und Wertstoffe\n⚫ Graue Tonne: Restmüll\n🍷 Glas: nächstgelegener Glascontainer",
      es: "Hay un cuarto de basuras en la planta baja del edificio. Deposite y separe allí sus residuos durante y al final de su estancia.\n🟡 Contenedor amarillo: envases y reciclables\n⚫ Contenedor gris: residuos domésticos\n🍷 Vidrio: contenedor de vidrio más cercano",
      it: "Un locale rifiuti si trova al piano terra dell'edificio. Vi preghiamo di depositare e differenziare i rifiuti lì durante e alla fine del soggiorno.\n🟡 Bidone giallo: imballaggi e riciclabili\n⚫ Bidone grigio: rifiuti domestici\n🍷 Vetro: contenitore del vetro più vicino",
    },
  "Les animaux de compagnie sont les bienvenus ! Merci simplement de veiller à leur propreté, d'éviter qu'ils ne montent sur les lits et canapés, et de ne pas les laisser seuls dans le logement.":
    {
      en: "Pets are welcome! Please just keep them clean, keep them off the beds and sofas, and don't leave them alone in the property.",
      de: "Haustiere sind willkommen! Bitte achten Sie lediglich auf ihre Sauberkeit, halten Sie sie von Betten und Sofas fern und lassen Sie sie nicht allein in der Unterkunft.",
      es: "¡Las mascotas son bienvenidas! Solo le pedimos que cuide su limpieza, evite que suban a las camas y sofás, y no las deje solas en el alojamiento.",
      it: "Gli animali domestici sono i benvenuti! Vi chiediamo solo di curarne la pulizia, di evitare che salgano su letti e divani e di non lasciarli soli nell'alloggio.",
    },
  "Montez jusqu'au 2ᵉ étage, à la porte du logement « Beau Rivage ».":
    {
      en: "Go up to the 2nd floor, to the door of the “Beau Rivage” apartment.",
      de: "Gehen Sie hinauf in den 2. Stock, zur Tür der Wohnung „Beau Rivage“.",
      es: "Suba a la 2.ª planta, hasta la puerta del alojamiento «Beau Rivage».",
      it: "Salite al 2º piano, alla porta dell'alloggio «Beau Rivage».",
    },
  "Cuisine équipée (plaques de cuisson, four, micro-ondes, réfrigérateur/congélateur, Nespresso, bouilloire, grille-pain)":
    {
      en: "Fitted kitchen (hob, oven, microwave, fridge/freezer, Nespresso, kettle, toaster)",
      de: "Ausgestattete Küche (Kochfeld, Backofen, Mikrowelle, Kühl-/Gefrierschrank, Nespresso, Wasserkocher, Toaster)",
      es: "Cocina equipada (placa, horno, microondas, frigorífico/congelador, Nespresso, hervidor, tostadora)",
      it: "Cucina attrezzata (piano cottura, forno, microonde, frigo/congelatore, Nespresso, bollitore, tostapane)",
    },
  "Montez jusqu'au 3ᵉ étage, à la porte du logement « Embruns ».":
    {
      en: "Go up to the 3rd floor, to the door of the “Embruns” apartment.",
      de: "Gehen Sie hinauf in den 3. Stock, zur Tür der Wohnung „Embruns“.",
      es: "Suba a la 3.ª planta, hasta la puerta del alojamiento «Embruns».",
      it: "Salite al 3º piano, alla porta dell'alloggio «Embruns».",
    },
  "L'appartement se situe au 3ᵉ étage et l'immeuble n'a pas d'ascenseur. Prévoyez-le pour vos bagages.":
    {
      en: "The apartment is on the 3rd floor and the building has no lift. Bear this in mind for your luggage.",
      de: "Die Wohnung liegt im 3. Stock und das Gebäude hat keinen Aufzug. Bedenken Sie dies für Ihr Gepäck.",
      es: "El apartamento está en la 3.ª planta y el edificio no tiene ascensor. Téngalo en cuenta para su equipaje.",
      it: "L'appartamento si trova al 3º piano e l'edificio non ha ascensore. Tenetene conto per i bagagli.",
    },
  "Logement non-fumeur : merci de descendre dans la rue pour fumer ou vapoter. Les fêtes et les soirées sont strictement interdites. L'appartement se situe au 3ᵉ étage (sans ascenseur). Merci de veiller à la tranquillité du voisinage en limitant les nuisances sonores, dans le logement comme dans les parties communes (couloirs, escaliers).":
    {
      en: "Non-smoking property: please go down to the street to smoke or vape. Parties and gatherings are strictly forbidden. The apartment is on the 3rd floor (no lift). Please respect the neighbours' peace and quiet by keeping noise down, both inside the apartment and in the common areas (hallways, stairs).",
      de: "Nichtraucher-Unterkunft: Bitte gehen Sie zum Rauchen oder Dampfen auf die Straße. Partys und Feiern sind strengstens untersagt. Die Wohnung liegt im 3. Stock (kein Aufzug). Bitte achten Sie auf die Ruhe der Nachbarn und vermeiden Sie Lärm, sowohl in der Wohnung als auch in den Gemeinschaftsbereichen (Flure, Treppen).",
      es: "Alojamiento para no fumadores: por favor, baje a la calle para fumar o vapear. Las fiestas y reuniones están estrictamente prohibidas. El apartamento está en la 3.ª planta (sin ascensor). Por favor, respete la tranquilidad del vecindario limitando el ruido, tanto en el apartamento como en las zonas comunes (pasillos, escaleras).",
      it: "Alloggio per non fumatori: vi preghiamo di scendere in strada per fumare o svapare. Le feste e i ricevimenti sono severamente vietati. L'appartamento si trova al 3º piano (senza ascensore). Vi preghiamo di rispettare la tranquillità del vicinato limitando i rumori, sia nell'appartamento sia nelle parti comuni (corridoi, scale).",
    },
  "Montez jusqu'au 3ᵉ étage, à la porte du logement « Belle Époque ».":
    {
      en: "Go up to the 3rd floor, to the door of the “Belle Époque” apartment.",
      de: "Gehen Sie hinauf in den 3. Stock, zur Tür der Wohnung „Belle Époque“.",
      es: "Suba a la 3.ª planta, hasta la puerta del alojamiento «Belle Époque».",
      it: "Salite al 3º piano, alla porta dell'alloggio «Belle Époque».",
    },
  "🛏️ Le nécessaire":
    {
      en: "🛏️ Essentials",
      de: "🛏️ Das Nötige",
      es: "🛏️ Lo esencial",
      it: "🛏️ L'essenziale",
    },
  "☂️ Utilisation du parasol":
    {
      en: "☂️ Using the parasol",
      de: "☂️ Sonnenschirm bedienen",
      es: "☂️ Uso de la sombrilla",
      it: "☂️ Uso dell'ombrellone",
    },
  "☕ Machine à café Nespresso":
    {
      en: "☕ Nespresso coffee machine",
      de: "☕ Nespresso-Kaffeemaschine",
      es: "☕ Cafetera Nespresso",
      it: "☕ Macchina da caffè Nespresso",
    },
  "Cuisine équipée (plaques tactiles, micro-ondes, machine Nespresso)":
    {
      en: "Equipped kitchen (touch hob, microwave, Nespresso machine)",
      de: "Ausgestattete Küche (Touch-Kochfeld, Mikrowelle, Nespresso-Maschine)",
      es: "Cocina equipada (placa táctil, microondas, cafetera Nespresso)",
      it: "Cucina attrezzata (piano cottura touch, microonde, macchina Nespresso)",
    },
  "Salon avec canapé-lit et TV":
    {
      en: "Living room with sofa bed and TV",
      de: "Wohnzimmer mit Schlafsofa und Fernseher",
      es: "Salón con sofá cama y TV",
      it: "Soggiorno con divano letto e TV",
    },
  "Salle d'eau avec WC":
    {
      en: "Shower room with toilet",
      de: "Duschbad mit WC",
      es: "Aseo con ducha y WC",
      it: "Bagno con doccia e WC",
    },
  "Chambre sous pente avec lit":
    {
      en: "Sloped-ceiling bedroom with bed",
      de: "Schlafzimmer unter der Dachschräge mit Bett",
      es: "Dormitorio abuhardillado con cama",
      it: "Camera mansardata con letto",
    },
  "Commode et rangements":
    {
      en: "Chest of drawers and storage",
      de: "Kommode und Stauraum",
      es: "Cómoda y almacenamiento",
      it: "Cassettone e ripostigli",
    },
  "Draps fournis et lit fait":
    {
      en: "Sheets provided and bed made",
      de: "Bettwäsche gestellt und Bett gemacht",
      es: "Sábanas incluidas y cama hecha",
      it: "Lenzuola fornite e letto pronto",
    },
  "TV avec décodeur Bouygues":
    {
      en: "TV with Bouygues set-top box",
      de: "Fernseher mit Bouygues-Receiver",
      es: "TV con descodificador Bouygues",
      it: "TV con decoder Bouygues",
    },
  "TV (décodeur Bouygues)":
    {
      en: "TV (Bouygues set-top box)",
      de: "Fernseher (Bouygues-Receiver)",
      es: "TV (descodificador Bouygues)",
      it: "TV (decoder Bouygues)",
    },
  "TV (Orange)":
    {
      en: "TV (Orange)",
      de: "Fernseher (Orange)",
      es: "TV (Orange)",
      it: "TV (Orange)",
    },
  "TV (salon et chambre double)":
    {
      en: "TV (living room and double bedroom)",
      de: "Fernseher (Wohnzimmer und Doppelzimmer)",
      es: "TV (salón y dormitorio doble)",
      it: "TV (soggiorno e camera matrimoniale)",
    },
  "TV (x2)":
    {
      en: "TV (x2)",
      de: "Fernseher (x2)",
      es: "TV (x2)",
      it: "TV (x2)",
    },
  "Entrée indépendante":
    {
      en: "Independent entrance",
      de: "Separater Eingang",
      es: "Entrada independiente",
      it: "Ingresso indipendente",
    },
  "Entrée":
    {
      en: "Entrance",
      de: "Eingang",
      es: "Entrada",
      it: "Ingresso",
    },
  "Rassembler les serviettes de toilette utilisées":
    {
      en: "Gather up the used towels",
      de: "Die benutzten Handtücher zusammenlegen",
      es: "Reunir las toallas usadas",
      it: "Raccogliere gli asciugamani usati",
    },
  "Baisser ou éteindre le chauffage":
    {
      en: "Turn the heating down or off",
      de: "Die Heizung herunterdrehen oder ausschalten",
      es: "Bajar o apagar la calefacción",
      it: "Abbassare o spegnere il riscaldamento",
    },
  "Sortir les poubelles dans la rue":
    {
      en: "Take the bins out to the street",
      de: "Den Müll auf die Straße bringen",
      es: "Sacar la basura a la calle",
      it: "Portare i rifiuti in strada",
    },
  "Cuisine équipée avec accès à la terrasse":
    {
      en: "Equipped kitchen with access to the terrace",
      de: "Ausgestattete Küche mit Zugang zur Terrasse",
      es: "Cocina equipada con acceso a la terraza",
      it: "Cucina attrezzata con accesso alla terrazza",
    },
  "Chambre avec lit simple":
    {
      en: "Bedroom with a single bed",
      de: "Schlafzimmer mit Einzelbett",
      es: "Dormitorio con cama individual",
      it: "Camera con letto singolo",
    },
  "Salle de douche avec lavabo":
    {
      en: "Shower room with washbasin",
      de: "Duschbad mit Waschbecken",
      es: "Cuarto de ducha con lavabo",
      it: "Sala doccia con lavabo",
    },
  "Chambre avec lit double et lavabo":
    {
      en: "Bedroom with a double bed and washbasin",
      de: "Schlafzimmer mit Doppelbett und Waschbecken",
      es: "Dormitorio con cama doble y lavabo",
      it: "Camera con letto matrimoniale e lavabo",
    },
  "Table et 4 chaises":
    {
      en: "Table and 4 chairs",
      de: "Tisch und 4 Stühle",
      es: "Mesa y 4 sillas",
      it: "Tavolo e 4 sedie",
    },
  "Entrée de l'immeuble libre (on entre directement)":
    {
      en: "Building entrance open (you go straight in)",
      de: "Gebäudeeingang frei zugänglich (man geht direkt hinein)",
      es: "Entrada del edificio libre (se entra directamente)",
      it: "Ingresso del palazzo libero (si entra direttamente)",
    },
  "Code de la boîte communiqué par message":
    {
      en: "Key box code sent by message",
      de: "Code des Schlüsselkastens per Nachricht mitgeteilt",
      es: "Código de la caja comunicado por mensaje",
      it: "Codice della cassetta comunicato tramite messaggio",
    },
  "Salle d'eau avec douche":
    {
      en: "Shower room with shower",
      de: "Duschbad mit Dusche",
      es: "Aseo con ducha",
      it: "Bagno con doccia",
    },
  "Chambre avec lit double (140 × 190)":
    {
      en: "Bedroom with a double bed (140 × 190)",
      de: "Schlafzimmer mit Doppelbett (140 × 190)",
      es: "Dormitorio con cama doble (140 × 190)",
      it: "Camera con letto matrimoniale (140 × 190)",
    },
  "Salon avec canapé-lit d'appoint (140 × 190)":
    {
      en: "Living room with an extra sofa bed (140 × 190)",
      de: "Wohnzimmer mit zusätzlichem Schlafsofa (140 × 190)",
      es: "Salón con sofá cama supletorio (140 × 190)",
      it: "Soggiorno con divano letto aggiuntivo (140 × 190)",
    },
  "Salle d'eau avec douche, lavabo et WC":
    {
      en: "Shower room with shower, washbasin and toilet",
      de: "Duschbad mit Dusche, Waschbecken und WC",
      es: "Aseo con ducha, lavabo y WC",
      it: "Bagno con doccia, lavabo e WC",
    },
  "Marché couvert (La Halle)":
    {
      en: "Covered market (La Halle)",
      de: "Markthalle (La Halle)",
      es: "Mercado cubierto (La Halle)",
      it: "Mercato coperto (La Halle)",
    },
  "La Haute-Ville":
    {
      en: "The Upper Town",
      de: "Die Oberstadt",
      es: "La Ciudad Alta",
      it: "La Città Alta",
    },
  "Musée Christian Dior":
    {
      en: "Christian Dior Museum",
      de: "Christian-Dior-Museum",
      es: "Museo Christian Dior",
      it: "Museo Christian Dior",
    },
  "Musée d'Art moderne Richard Anacréon":
    {
      en: "Richard Anacréon Museum of Modern Art",
      de: "Richard-Anacréon-Museum für moderne Kunst",
      es: "Museo de Arte Moderno Richard Anacréon",
      it: "Museo d'Arte Moderna Richard Anacréon",
    },
  "Musée d'Art et d'Histoire de Granville":
    {
      en: "Granville Museum of Art and History",
      de: "Museum für Kunst und Geschichte von Granville",
      es: "Museo de Arte e Historia de Granville",
      it: "Museo d'Arte e Storia di Granville",
    },
  "Office de Tourisme Granville Terre et Mer":
    {
      en: "Granville Terre et Mer Tourist Office",
      de: "Touristeninformation Granville Terre et Mer",
      es: "Oficina de Turismo Granville Terre et Mer",
      it: "Ufficio del Turismo Granville Terre et Mer",
    },
  "Le sentier des douaniers (GR223)":
    {
      en: "The coastal customs path (GR223)",
      de: "Der Zöllnerpfad (GR223)",
      es: "El sendero de los aduaneros (GR223)",
      it: "Il sentiero dei doganieri (GR223)",
    },
  "Plage du Plat Gousset":
    {
      en: "Plat Gousset beach",
      de: "Strand Plat Gousset",
      es: "Playa del Plat Gousset",
      it: "Spiaggia del Plat Gousset",
    },
  "Plage de Hérel":
    {
      en: "Hérel beach",
      de: "Strand von Hérel",
      es: "Playa de Hérel",
      it: "Spiaggia di Hérel",
    },
  "Plage de Donville-les-Bains":
    {
      en: "Donville-les-Bains beach",
      de: "Strand von Donville-les-Bains",
      es: "Playa de Donville-les-Bains",
      it: "Spiaggia di Donville-les-Bains",
    },
  "Plage de Saint-Pair-sur-Mer":
    {
      en: "Saint-Pair-sur-Mer beach",
      de: "Strand von Saint-Pair-sur-Mer",
      es: "Playa de Saint-Pair-sur-Mer",
      it: "Spiaggia di Saint-Pair-sur-Mer",
    },
  "Cinéma Le Sélect":
    {
      en: "Le Sélect cinema",
      de: "Kino Le Sélect",
      es: "Cine Le Sélect",
      it: "Cinema Le Sélect",
    },
  "Casino de Granville":
    {
      en: "Granville Casino",
      de: "Casino von Granville",
      es: "Casino de Granville",
      it: "Casinò di Granville",
    },
  "Roc des Curiosités — Musée & Aquarium":
    {
      en: "Roc des Curiosités — Museum & Aquarium",
      de: "Roc des Curiosités — Museum & Aquarium",
      es: "Roc des Curiosités — Museo y Acuario",
      it: "Roc des Curiosités — Museo e Acquario",
    },
  "Centre Régional de Nautisme (CRNG)":
    {
      en: "Regional Sailing Centre (CRNG)",
      de: "Regionales Wassersportzentrum (CRNG)",
      es: "Centro Regional de Náutica (CRNG)",
      it: "Centro Regionale di Nautica (CRNG)",
    },
  "Restaurants du Vaugueux":
    {
      en: "Le Vaugueux restaurants",
      de: "Restaurants im Vaugueux",
      es: "Restaurantes del Vaugueux",
      it: "Ristoranti del Vaugueux",
    },
  "Château de Caen (~5 min)":
    {
      en: "Caen Castle (~5 min)",
      de: "Schloss von Caen (~5 Min.)",
      es: "Castillo de Caen (~5 min)",
      it: "Castello di Caen (~5 min)",
    },
  "Port de plaisance & marché du dimanche":
    {
      en: "Marina & Sunday market",
      de: "Yachthafen & Sonntagsmarkt",
      es: "Puerto deportivo y mercado del domingo",
      it: "Porto turistico & mercato della domenica",
    },
  "Boulangerie & tabac rue du Vaugueux":
    {
      en: "Bakery & tobacconist on Rue du Vaugueux",
      de: "Bäckerei & Tabakladen in der Rue du Vaugueux",
      es: "Panadería y estanco en la rue du Vaugueux",
      it: "Panetteria & tabacchi in rue du Vaugueux",
    },
  "Cinéma LUX":
    {
      en: "LUX cinema",
      de: "Kino LUX",
      es: "Cine LUX",
      it: "Cinema LUX",
    },
  "Boulangeries rue Saint-Pierre":
    {
      en: "Bakeries on Rue Saint-Pierre",
      de: "Bäckereien in der Rue Saint-Pierre",
      es: "Panaderías en la rue Saint-Pierre",
      it: "Panetterie in rue Saint-Pierre",
    },
  "Pharmacie du Vaugueux":
    {
      en: "Vaugueux pharmacy",
      de: "Apotheke Vaugueux",
      es: "Farmacia del Vaugueux",
      it: "Farmacia del Vaugueux",
    },
  "Pharmacie de la presqu'île":
    {
      en: "Peninsula pharmacy",
      de: "Apotheke der Halbinsel",
      es: "Farmacia de la península",
      it: "Farmacia della penisola",
    },
  "Rue Froide & ses commerces":
    {
      en: "Rue Froide & its shops",
      de: "Rue Froide & ihre Geschäfte",
      es: "Rue Froide y sus comercios",
      it: "Rue Froide e i suoi negozi",
    },
  "Rue Saint-Pierre (artère commerçante)":
    {
      en: "Rue Saint-Pierre (shopping street)",
      de: "Rue Saint-Pierre (Einkaufsstraße)",
      es: "Rue Saint-Pierre (calle comercial)",
      it: "Rue Saint-Pierre (via commerciale)",
    },
  "Pharmacie Saint-Pierre":
    {
      en: "Saint-Pierre pharmacy",
      de: "Apotheke Saint-Pierre",
      es: "Farmacia Saint-Pierre",
      it: "Farmacia Saint-Pierre",
    },
  "Casino de Houlgate (~3 min)":
    {
      en: "Houlgate Casino (~3 min)",
      de: "Casino von Houlgate (~3 Min.)",
      es: "Casino de Houlgate (~3 min)",
      it: "Casinò di Houlgate (~3 min)",
    },
  "Marché de Houlgate (centre, ~3–4 min)":
    {
      en: "Houlgate market (centre, ~3–4 min)",
      de: "Markt von Houlgate (Zentrum, ~3–4 Min.)",
      es: "Mercado de Houlgate (centro, ~3–4 min)",
      it: "Mercato di Houlgate (centro, ~3–4 min)",
    },
  "Office de tourisme (~4 min)":
    {
      en: "Tourist office (~4 min)",
      de: "Touristeninformation (~4 Min.)",
      es: "Oficina de turismo (~4 min)",
      it: "Ufficio del turismo (~4 min)",
    },
  "Plage de Houlgate":
    {
      en: "Houlgate beach",
      de: "Strand von Houlgate",
      es: "Playa de Houlgate",
      it: "Spiaggia di Houlgate",
    },
  "Falaises des Vaches Noires":
    {
      en: "Vaches Noires cliffs",
      de: "Klippen der Vaches Noires",
      es: "Acantilados de las Vaches Noires",
      it: "Scogliere delle Vaches Noires",
    },
  "Casino de Houlgate":
    {
      en: "Houlgate Casino",
      de: "Casino von Houlgate",
      es: "Casino de Houlgate",
      it: "Casinò di Houlgate",
    },
  "Pharmacie des Bains":
    {
      en: "Les Bains pharmacy",
      de: "Apotheke des Bains",
      es: "Farmacia des Bains",
      it: "Farmacia des Bains",
    },
  "Pharmacie de la Gare":
    {
      en: "Station pharmacy",
      de: "Bahnhofsapotheke",
      es: "Farmacia de la Estación",
      it: "Farmacia della Stazione",
    },
  "Pharmacie Le Saint":
    {
      en: "Le Saint pharmacy",
      de: "Apotheke Le Saint",
      es: "Farmacia Le Saint",
      it: "Farmacia Le Saint",
    },
  "Pharmacie Centrale":
    {
      en: "Central pharmacy",
      de: "Zentralapotheke",
      es: "Farmacia Central",
      it: "Farmacia Centrale",
    },
  "Stationnement payant autour de l'appartement.\nPlace Courtonne et sur le port (parking avec barrière).\nEn voirie : rues Basse, Buquet, des Prairies Saint-Gilles, du Vaugueux et Graindorge (payant de 9h30 à 12h30 et de 14h à 19h).\nParking souterrain du Château, tout proche.\n⚠️ Évitez le port le samedi soir : le marché s'y tient le dimanche matin.\nEn voirie : 1 h gratuite le mercredi et 2 h gratuites le samedi.":
    {
      en: "Paid parking around the apartment.\nPlace Courtonne and at the harbour (car park with barrier).\nOn-street: Rues Basse, Buquet, des Prairies Saint-Gilles, du Vaugueux and Graindorge (paid 9:30 a.m.–12:30 p.m. and 2 p.m.–7 p.m.).\nChâteau underground car park, very close.\n⚠️ Avoid the harbour on Saturday evening: the market is held there on Sunday morning.\nOn-street parking: 1 hour free on Wednesdays and 2 hours free on Saturdays.",
      de: "Kostenpflichtiges Parken rund um die Wohnung.\nPlace Courtonne und am Hafen (Parkplatz mit Schranke).\nAm Straßenrand: Rues Basse, Buquet, des Prairies Saint-Gilles, du Vaugueux und Graindorge (kostenpflichtig 9:30–12:30 Uhr und 14–19 Uhr).\nTiefgarage Château, ganz in der Nähe.\n⚠️ Meiden Sie den Hafen am Samstagabend: Sonntagvormittag findet dort der Markt statt.\nParken am Straßenrand: mittwochs 1 Stunde und samstags 2 Stunden gratis.",
      es: "Aparcamiento de pago alrededor del apartamento.\nPlace Courtonne y en el puerto (aparcamiento con barrera).\nEn la vía pública: rues Basse, Buquet, des Prairies Saint-Gilles, du Vaugueux y Graindorge (de pago de 9:30 a 12:30 y de 14:00 a 19:00).\nAparcamiento subterráneo del Château, muy cerca.\n⚠️ Evite el puerto el sábado por la noche: el mercado se celebra allí el domingo por la mañana.\nEn la calle: 1 hora gratis los miércoles y 2 horas gratis los sábados.",
      it: "Parcheggio a pagamento intorno all'appartamento.\nPlace Courtonne e sul porto (parcheggio con sbarra).\nSu strada: rues Basse, Buquet, des Prairies Saint-Gilles, du Vaugueux e Graindorge (a pagamento dalle 9:30 alle 12:30 e dalle 14 alle 19).\nParcheggio sotterraneo del Château, molto vicino.\n⚠️ Evitate il porto il sabato sera: la domenica mattina vi si tiene il mercato.\nParcheggio su strada: 1 ora gratuita il mercoledì e 2 ore gratuite il sabato.",
    },

  // ---------------------------------------------------------- Chez Malo (Caen)
  "Immeuble à la porte bleue, 8 bis rue Vauquelin": {
    en: "Building with the blue door, 8 bis rue Vauquelin",
    de: "Gebäude mit der blauen Tür, 8 bis rue Vauquelin",
    es: "Edificio de la puerta azul, 8 bis rue Vauquelin",
    it: "Edificio con la porta blu, 8 bis rue Vauquelin",
  },
  "Boîte à clés grise fixée sur la façade, juste à droite de la porte bleue": {
    en: "Grey key box fixed to the wall, just to the right of the blue door",
    de: "Grauer Schlüsseltresor an der Fassade, direkt rechts neben der blauen Tür",
    es: "Caja de llaves gris fijada en la fachada, justo a la derecha de la puerta azul",
    it: "Cassetta portachiavi grigia fissata sulla facciata, subito a destra della porta blu",
  },
  "La clé de la boîte ouvre la porte bleue de l'immeuble": {
    en: "The key from the box opens the building's blue door",
    de: "Der Schlüssel aus dem Tresor öffnet die blaue Haustür",
    es: "La llave de la caja abre la puerta azul del edificio",
    it: "La chiave della cassetta apre la porta blu dell'edificio",
  },
  "Le code de la boîte à clés vous est envoyé le jour de votre arrivée, vers 12h, sur la conversation": {
    en: "The key box code is sent to you in the conversation on the day of your arrival, around midday",
    de: "Den Code des Schlüsseltresors erhalten Sie am Anreisetag gegen 12 Uhr im Chat",
    es: "El código de la caja de llaves se le envía el día de su llegada, hacia las 12:00, en la conversación",
    it: "Il codice della cassetta portachiavi vi viene inviato il giorno del vostro arrivo, verso le 12, nella conversazione",
  },
  "Appartement au 2ᵉ étage sans ascenseur, porte de gauche": {
    en: "Flat on the 2nd floor, no lift — door on the left",
    de: "Wohnung im 2. Stock ohne Aufzug, linke Tür",
    es: "Apartamento en la 2.ª planta sin ascensor, puerta de la izquierda",
    it: "Appartamento al 2° piano senza ascensore, porta a sinistra",
  },
  "Rendez-vous au 8 bis rue Vauquelin, à Caen. L'immeuble se reconnaît à sa porte bleue et au numéro « 8 bis » sur la pierre.": {
    en: "Make your way to 8 bis rue Vauquelin, in Caen. You'll recognise the building by its blue door and the number “8 bis” on the stone.",
    de: "Begeben Sie sich zur 8 bis rue Vauquelin in Caen. Sie erkennen das Gebäude an seiner blauen Tür und der Nummer „8 bis“ auf dem Stein.",
    es: "Diríjase al 8 bis rue Vauquelin, en Caen. Reconocerá el edificio por su puerta azul y el número «8 bis» en la piedra.",
    it: "Recatevi all'8 bis rue Vauquelin, a Caen. Riconoscerete l'edificio dalla porta blu e dal numero « 8 bis » sulla pietra.",
  },
  "Une boîte à clés grise est fixée sur la façade, juste à droite de la porte bleue.": {
    en: "A grey key box is fixed to the wall, just to the right of the blue door.",
    de: "Ein grauer Schlüsseltresor ist an der Fassade angebracht, direkt rechts neben der blauen Tür.",
    es: "Hay una caja de llaves gris fijada en la fachada, justo a la derecha de la puerta azul.",
    it: "Una cassetta portachiavi grigia è fissata sulla facciata, subito a destra della porta blu.",
  },
  "Composez le code reçu sur la conversation le jour de votre arrivée, ouvrez la boîte comme le montre la vidéo ci-dessous, puis prenez la clé.": {
    en: "Enter the code sent to you in the conversation on the day of your arrival, open the box as shown in the video below, then take the key.",
    de: "Geben Sie den Code ein, den Sie am Anreisetag im Chat erhalten haben, öffnen Sie den Tresor wie im Video unten gezeigt und nehmen Sie den Schlüssel.",
    es: "Introduzca el código recibido en la conversación el día de su llegada, abra la caja como se muestra en el vídeo de abajo y coja la llave.",
    it: "Digitate il codice ricevuto nella conversazione il giorno del vostro arrivo, aprite la cassetta come mostrato nel video qui sotto e prendete la chiave.",
  },
  "Ouvrez la porte bleue de l'immeuble avec la clé.": {
    en: "Open the building's blue door with the key.",
    de: "Öffnen Sie die blaue Haustür mit dem Schlüssel.",
    es: "Abra la puerta azul del edificio con la llave.",
    it: "Aprite la porta blu dell'edificio con la chiave.",
  },
  "Montez au 2ᵉ étage (il n'y a pas d'ascenseur) : la porte du logement est à gauche.": {
    en: "Go up to the 2nd floor (there is no lift): the door of the flat is on the left.",
    de: "Gehen Sie in den 2. Stock hinauf (es gibt keinen Aufzug): Die Wohnungstür ist links.",
    es: "Suba a la 2.ª planta (no hay ascensor): la puerta del apartamento está a la izquierda.",
    it: "Salite al 2° piano (non c'è l'ascensore): la porta dell'appartamento è a sinistra.",
  },
  "Bienvenue et bon séjour ! ⚓": {
    en: "Welcome, and enjoy your stay! ⚓",
    de: "Willkommen und einen schönen Aufenthalt! ⚓",
    es: "¡Bienvenido y feliz estancia! ⚓",
    it: "Benvenuti e buon soggiorno! ⚓",
  },
  "Rue piétonne : pas de stationnement possible devant l'immeuble.\nStationnement dans les rues voisines : rue Quincampoix, Fossés Saint-Julien et rue Demolombe.\nParkings souterrains les plus pratiques : République et Paul Doumer, à quelques minutes à pied.": {
    en: "Pedestrian street: no parking in front of the building.\nParking in the neighbouring streets: rue Quincampoix, Fossés Saint-Julien and rue Demolombe.\nMost convenient underground car parks: République and Paul Doumer, a few minutes' walk away.",
    de: "Fußgängerstraße: Vor dem Gebäude ist kein Parken möglich.\nParken in den Nachbarstraßen: rue Quincampoix, Fossés Saint-Julien und rue Demolombe.\nPraktischste Tiefgaragen: République und Paul Doumer, wenige Gehminuten entfernt.",
    es: "Calle peatonal: no se puede aparcar delante del edificio.\nAparcamiento en las calles vecinas: rue Quincampoix, Fossés Saint-Julien y rue Demolombe.\nAparcamientos subterráneos más prácticos: République y Paul Doumer, a unos minutos a pie.",
    it: "Via pedonale: non è possibile parcheggiare davanti all'edificio.\nParcheggio nelle vie vicine: rue Quincampoix, Fossés Saint-Julien e rue Demolombe.\nParcheggi sotterranei più comodi: République e Paul Doumer, a pochi minuti a piedi.",
  },
  "Salon lumineux avec canapé, TV et table à manger (poutres apparentes, parquet en chevrons)": {
    en: "Bright living room with sofa, TV and dining table (exposed beams, herringbone parquet)",
    de: "Helles Wohnzimmer mit Sofa, TV und Esstisch (Sichtbalken, Fischgrätparkett)",
    es: "Salón luminoso con sofá, TV y mesa de comedor (vigas vistas, parqué en espiga)",
    it: "Soggiorno luminoso con divano, TV e tavolo da pranzo (travi a vista, parquet a spina di pesce)",
  },
  "Chambre avec lit Queen Size": {
    en: "Bedroom with queen-size bed",
    de: "Schlafzimmer mit Queensize-Bett",
    es: "Dormitorio con cama Queen Size",
    it: "Camera con letto queen size",
  },
  "Coin cuisine équipé (plaques de cuisson, hotte, micro-ondes, réfrigérateur avec congélateur)": {
    en: "Fitted kitchen area (hob, extractor hood, microwave, fridge with freezer)",
    de: "Ausgestattete Küchenzeile (Kochfeld, Dunstabzugshaube, Mikrowelle, Kühlschrank mit Gefrierfach)",
    es: "Rincón de cocina equipado (placa de cocción, campana extractora, microondas, nevera con congelador)",
    it: "Angolo cottura attrezzato (piano cottura, cappa, microonde, frigorifero con congelatore)",
  },
  "Salle de bain avec douche et WC": {
    en: "Bathroom with shower and toilet",
    de: "Badezimmer mit Dusche und WC",
    es: "Baño con ducha y WC",
    it: "Bagno con doccia e WC",
  },
  "Rideaux occultants dans toutes les pièces": {
    en: "Blackout curtains in every room",
    de: "Verdunkelungsvorhänge in allen Räumen",
    es: "Cortinas opacas en todas las habitaciones",
    it: "Tende oscuranti in tutte le stanze",
  },
  "À votre arrivée, vous trouverez à disposition : papier toilette, savon, gel douche et shampooing, une capsule de café par personne ainsi que du thé.": {
    en: "On arrival you will find: toilet paper, soap, shower gel and shampoo, one coffee capsule per person and some tea.",
    de: "Bei Ihrer Ankunft finden Sie vor: Toilettenpapier, Seife, Duschgel und Shampoo, eine Kaffeekapsel pro Person sowie Tee.",
    es: "A su llegada encontrará a su disposición: papel higiénico, jabón, gel de ducha y champú, una cápsula de café por persona y té.",
    it: "Al vostro arrivo troverete a disposizione: carta igienica, sapone, gel doccia e shampoo, una capsula di caffè a persona e del tè.",
  },
  "Les draps sont fournis et les lits sont faits à votre arrivée. Chaque voyageur dispose d'une serviette de toilette. Le linge est de qualité hôtelière, traité par une blanchisserie professionnelle.": {
    en: "Bed linen is provided and the beds are made on arrival. Each guest has a bath towel. The linen is hotel quality, laundered by a professional service.",
    de: "Bettwäsche wird gestellt und die Betten sind bei Ihrer Ankunft bezogen. Jeder Gast erhält ein Handtuch. Die Wäsche hat Hotelqualität und wird von einer professionellen Wäscherei aufbereitet.",
    es: "Las sábanas están incluidas y las camas están hechas a su llegada. Cada viajero dispone de una toalla de baño. La ropa de cama es de calidad hotelera, tratada por una lavandería profesional.",
    it: "Le lenzuola sono fornite e i letti sono rifatti al vostro arrivo. Ogni ospite dispone di un asciugamano. La biancheria è di qualità alberghiera, trattata da una lavanderia professionale.",
  },
  "Le logement est équipé du WiFi. Deux réseaux sont disponibles, avec le même mot de passe : XXXX_BF50 (2,4 GHz, meilleure portée dans tout l'appartement) et XXXX_BF50_5GHZ (5 GHz, plus rapide à proximité de la box). Le mot de passe est dans la rubrique WiFi de ce livret, et aussi sur l'étiquette collée sous la box.": {
    en: "The flat has Wi-Fi. Two networks are available, with the same password: XXXX_BF50 (2.4 GHz, better range throughout the flat) and XXXX_BF50_5GHZ (5 GHz, faster close to the router). The password is in the Wi-Fi section of this guide, and also on the label stuck under the router.",
    de: "Die Wohnung verfügt über WLAN. Es stehen zwei Netzwerke mit demselben Passwort zur Verfügung: XXXX_BF50 (2,4 GHz, bessere Reichweite in der ganzen Wohnung) und XXXX_BF50_5GHZ (5 GHz, schneller in der Nähe des Routers). Das Passwort finden Sie im WLAN-Bereich dieser Mappe sowie auf dem Etikett unter dem Router.",
    es: "El apartamento dispone de wifi. Hay dos redes disponibles, con la misma contraseña: XXXX_BF50 (2,4 GHz, mejor alcance en todo el apartamento) y XXXX_BF50_5GHZ (5 GHz, más rápida cerca del router). La contraseña está en la sección WiFi de esta guía y también en la etiqueta pegada bajo el router.",
    it: "L'appartamento dispone di WiFi. Sono disponibili due reti, con la stessa password: XXXX_BF50 (2,4 GHz, migliore copertura in tutto l'appartamento) e XXXX_BF50_5GHZ (5 GHz, più veloce vicino al router). La password si trova nella sezione WiFi di questa guida e anche sull'etichetta incollata sotto il router.",
  },
  "Deux télécommandes sont nécessaires : la télécommande Samsung (la plus petite, sans chiffres) pour la télévision, et la télécommande du décodeur (la plus longue, avec les chiffres) pour les chaînes.\n\n1. Allumez la télévision avec la télécommande Samsung : bouton rouge de mise en marche, en haut à gauche.\n2. Allumez le décodeur avec sa télécommande : bouton de mise en marche en haut à droite.\n3. Si l'écran d'accueil Samsung reste affiché, sélectionnez l'entrée du décodeur : naviguez avec le pavé circulaire de la télécommande Samsung et validez avec le bouton central.\n4. Les chaînes s'affichent : utilisez ensuite la télécommande du décodeur pour changer de chaîne (P+ / P− ou les chiffres) et régler le volume (V+ / V−).\n\nPour Netflix, Prime Video ou YouTube, utilisez directement les boutons dédiés de la télécommande Samsung. Pensez à vous déconnecter de vos comptes avant votre départ.": {
    en: "You'll need two remotes: the Samsung remote (the smaller one, no numbers) for the TV, and the set-top box remote (the longer one, with numbers) for the channels.\n\n1. Turn on the TV with the Samsung remote: red power button, top left.\n2. Turn on the set-top box with its remote: power button, top right.\n3. If the Samsung home screen stays on, select the set-top box input: move around with the round pad on the Samsung remote and confirm with the centre button.\n4. The channels appear: then use the set-top box remote to change channel (P+ / P− or the number keys) and adjust the volume (V+ / V−).\n\nFor Netflix, Prime Video or YouTube, use the dedicated buttons on the Samsung remote. Remember to log out of your accounts before you leave.",
    de: "Sie benötigen zwei Fernbedienungen: die Samsung-Fernbedienung (die kleinere, ohne Zifferntasten) für den Fernseher und die Fernbedienung des Receivers (die längere, mit Zifferntasten) für die Sender.\n\n1. Schalten Sie den Fernseher mit der Samsung-Fernbedienung ein: roter Ein-/Aus-Knopf oben links.\n2. Schalten Sie den Receiver mit seiner Fernbedienung ein: Ein-/Aus-Knopf oben rechts.\n3. Falls der Samsung-Startbildschirm angezeigt bleibt, wählen Sie den Eingang des Receivers: Navigieren Sie mit dem runden Steuerkreuz der Samsung-Fernbedienung und bestätigen Sie mit der mittleren Taste.\n4. Die Sender werden angezeigt: Nutzen Sie dann die Fernbedienung des Receivers, um den Sender zu wechseln (P+ / P− oder Zifferntasten) und die Lautstärke einzustellen (V+ / V−).\n\nFür Netflix, Prime Video oder YouTube verwenden Sie direkt die entsprechenden Tasten der Samsung-Fernbedienung. Denken Sie daran, sich vor Ihrer Abreise von Ihren Konten abzumelden.",
    es: "Se necesitan dos mandos: el mando Samsung (el más pequeño, sin números) para el televisor y el mando del decodificador (el más largo, con números) para los canales.\n\n1. Encienda el televisor con el mando Samsung: botón rojo de encendido, arriba a la izquierda.\n2. Encienda el decodificador con su mando: botón de encendido arriba a la derecha.\n3. Si la pantalla de inicio de Samsung sigue apareciendo, seleccione la entrada del decodificador: desplácese con el pad circular del mando Samsung y confirme con el botón central.\n4. Aparecen los canales: utilice entonces el mando del decodificador para cambiar de canal (P+ / P− o los números) y ajustar el volumen (V+ / V−).\n\nPara Netflix, Prime Video o YouTube, utilice directamente los botones específicos del mando Samsung. No olvide cerrar la sesión de sus cuentas antes de marcharse.",
    it: "Servono due telecomandi: il telecomando Samsung (il più piccolo, senza numeri) per il televisore e il telecomando del decoder (il più lungo, con i numeri) per i canali.\n\n1. Accendete il televisore con il telecomando Samsung: tasto rosso di accensione, in alto a sinistra.\n2. Accendete il decoder con il suo telecomando: tasto di accensione in alto a destra.\n3. Se resta visualizzata la schermata iniziale Samsung, selezionate l'ingresso del decoder: spostatevi con il pad circolare del telecomando Samsung e confermate con il tasto centrale.\n4. Compaiono i canali: usate quindi il telecomando del decoder per cambiare canale (P+ / P− o i numeri) e regolare il volume (V+ / V−).\n\nPer Netflix, Prime Video o YouTube, usate direttamente i tasti dedicati del telecomando Samsung. Ricordatevi di disconnettervi dai vostri account prima della partenza.",
  },
  "Chaque radiateur se règle depuis son boîtier de commande, sur le dessus, à droite (voir la photo).\n\n• Bouton rond › : change de mode. Les voyants indiquent le mode actif : ☀ Confort (chauffe à la température réglée), ECO (température abaissée, idéal la nuit ou en votre absence), PROG (programmation). Le dernier voyant, 🔧, correspond aux réglages : merci de ne pas l'utiliser.\n• Flèches ▲ / ▼ : augmentent ou baissent la température.\n• Le petit voyant en bas à gauche s'allume quand le radiateur chauffe.\n\nSi les boutons ne réagissent pas, le clavier est peut-être verrouillé (cadenas à côté des flèches) : maintenez ▲ et ▼ appuyés ensemble quelques secondes.\n\nMerci de limiter votre consommation et de repasser les radiateurs en mode ECO à votre départ.": {
    en: "Each radiator is controlled from its control panel, on top, on the right (see photo).\n\n• Round › button: changes the mode. The lights show the active mode: ☀ Comfort (heats to the set temperature), ECO (lower temperature, ideal at night or when you're out), PROG (programme). The last light, 🔧, is for settings: please don't use it.\n• ▲ / ▼ arrows: raise or lower the temperature.\n• The small light at the bottom left comes on when the radiator is heating.\n\nIf the buttons don't respond, the keypad may be locked (padlock next to the arrows): hold ▲ and ▼ down together for a few seconds.\n\nPlease keep your energy use reasonable and switch the radiators back to ECO mode when you leave.",
    de: "Jeder Heizkörper wird über sein Bedienfeld oben rechts gesteuert (siehe Foto).\n\n• Runde Taste ›: wechselt den Modus. Die Leuchten zeigen den aktiven Modus an: ☀ Komfort (heizt auf die eingestellte Temperatur), ECO (abgesenkte Temperatur, ideal nachts oder bei Abwesenheit), PROG (Programm). Die letzte Leuchte, 🔧, steht für die Einstellungen: bitte nicht verwenden.\n• Pfeile ▲ / ▼: erhöhen oder senken die Temperatur.\n• Die kleine Leuchte unten links leuchtet, wenn der Heizkörper heizt.\n\nWenn die Tasten nicht reagieren, ist das Bedienfeld möglicherweise gesperrt (Schloss neben den Pfeilen): Halten Sie ▲ und ▼ gleichzeitig einige Sekunden gedrückt.\n\nBitte gehen Sie sparsam mit der Heizung um und stellen Sie die Heizkörper bei Ihrer Abreise wieder auf ECO.",
    es: "Cada radiador se regula desde su panel de control, en la parte superior derecha (ver la foto).\n\n• Botón redondo ›: cambia de modo. Los pilotos indican el modo activo: ☀ Confort (calienta a la temperatura ajustada), ECO (temperatura reducida, ideal por la noche o cuando no está), PROG (programación). El último piloto, 🔧, corresponde a los ajustes: le rogamos que no lo utilice.\n• Flechas ▲ / ▼: suben o bajan la temperatura.\n• El pequeño piloto de abajo a la izquierda se enciende cuando el radiador calienta.\n\nSi los botones no responden, puede que el teclado esté bloqueado (candado junto a las flechas): mantenga pulsados ▲ y ▼ a la vez durante unos segundos.\n\nLe rogamos que limite su consumo y vuelva a poner los radiadores en modo ECO al marcharse.",
    it: "Ogni radiatore si regola dal suo pannello di controllo, in alto a destra (vedi la foto).\n\n• Tasto rotondo ›: cambia modalità. Le spie indicano la modalità attiva: ☀ Comfort (riscalda alla temperatura impostata), ECO (temperatura ridotta, ideale di notte o quando siete fuori), PROG (programmazione). L'ultima spia, 🔧, corrisponde alle impostazioni: vi preghiamo di non usarla.\n• Frecce ▲ / ▼: aumentano o diminuiscono la temperatura.\n• La piccola spia in basso a sinistra si accende quando il radiatore scalda.\n\nSe i tasti non rispondono, la tastiera potrebbe essere bloccata (lucchetto accanto alle frecce): tenete premuti ▲ e ▼ insieme per qualche secondo.\n\nVi preghiamo di limitare i consumi e di rimettere i radiatori in modalità ECO alla partenza.",
  },
  "🧺 Pas de lave-linge": {
    en: "🧺 No washing machine",
    de: "🧺 Keine Waschmaschine",
    es: "🧺 Sin lavadora",
    it: "🧺 Niente lavatrice",
  },
  "Le logement ne dispose pas de lave-linge. La laverie automatique la plus proche est le Lavomatique du coin de la rue Écuyère, en libre-service, à moins d'une minute à pied (sortez de l'immeuble, la rue Écuyère est juste au bout de la rue Vauquelin). Une autre laverie, Urban Wash, se trouve allée des Quatrans, au pied du château. Les deux sont dans « Autour de moi », rubrique Laverie.": {
    en: "The flat does not have a washing machine. The nearest launderette is the Lavomatique on the corner of rue Écuyère, self-service, less than a minute's walk away (leave the building — rue Écuyère is just at the end of rue Vauquelin). Another launderette, Urban Wash, is on allée des Quatrans, at the foot of the castle. Both are listed under “Around me”, in the Launderette section.",
    de: "Die Wohnung verfügt über keine Waschmaschine. Der nächstgelegene Waschsalon ist der Lavomatique an der Ecke zur Rue Écuyère, SB-Betrieb, weniger als eine Gehminute entfernt (aus dem Haus treten – die Rue Écuyère liegt direkt am Ende der Rue Vauquelin). Ein weiterer Waschsalon, Urban Wash, befindet sich in der Allée des Quatrans am Fuß der Burg. Beide finden Sie unter „In meiner Umgebung“, Rubrik Waschsalon.",
    es: "El alojamiento no dispone de lavadora. La lavandería más cercana es el Lavomatique de la esquina de la rue Écuyère, de autoservicio, a menos de un minuto a pie (al salir del edificio, la rue Écuyère está justo al final de la rue Vauquelin). Otra lavandería, Urban Wash, se encuentra en la allée des Quatrans, al pie del castillo. Las dos están en «A mi alrededor», sección Lavandería.",
    it: "L'alloggio non dispone di lavatrice. La lavanderia più vicina è il Lavomatique all'angolo di rue Écuyère, self-service, a meno di un minuto a piedi (uscite dall'edificio: rue Écuyère è proprio in fondo a rue Vauquelin). Un'altra lavanderia, Urban Wash, si trova in allée des Quatrans, ai piedi del castello. Entrambe sono in « Intorno a me », sezione Lavanderia.",
  },
  "Le coin cuisine est équipé de plaques de cuisson avec hotte, d'un four à micro-ondes et d'un réfrigérateur avec congélateur, ainsi que du nécessaire de cuisine (casseroles et poêles, vaisselle, couverts, verres à vin, huile, sel et poivre). Il n'y a ni four traditionnel ni lave-vaisselle : merci de laver et de ranger la vaisselle après usage.": {
    en: "The kitchen area has a hob with extractor hood, a microwave and a fridge with freezer, plus everything you need to cook (pots and pans, crockery, cutlery, wine glasses, oil, salt and pepper). There is no conventional oven and no dishwasher — please wash and put away the dishes after use.",
    de: "Die Küchenzeile ist mit Kochfeld und Dunstabzugshaube, Mikrowelle und Kühlschrank mit Gefrierfach ausgestattet sowie mit allem Nötigen zum Kochen (Töpfe und Pfannen, Geschirr, Besteck, Weingläser, Öl, Salz und Pfeffer). Es gibt weder Backofen noch Geschirrspüler – bitte spülen Sie das Geschirr nach Gebrauch ab und räumen Sie es weg.",
    es: "El rincón de cocina cuenta con placa de cocción y campana extractora, microondas y nevera con congelador, además de todo lo necesario para cocinar (ollas y sartenes, vajilla, cubiertos, copas de vino, aceite, sal y pimienta). No hay horno tradicional ni lavavajillas: le rogamos que lave y guarde la vajilla después de usarla.",
    it: "L'angolo cottura è dotato di piano cottura con cappa, forno a microonde e frigorifero con congelatore, oltre a tutto l'occorrente per cucinare (pentole e padelle, stoviglie, posate, calici da vino, olio, sale e pepe). Non ci sono né forno tradizionale né lavastoviglie: vi preghiamo di lavare e riporre le stoviglie dopo l'uso.",
  },
  "☕ Petit-déjeuner": {
    en: "☕ Breakfast",
    de: "☕ Frühstück",
    es: "☕ Desayuno",
    it: "☕ Colazione",
  },
  "Une cafetière, une bouilloire et un grille-pain sont à votre disposition. Une capsule de café par personne et du thé vous sont offerts pour démarrer.": {
    en: "A coffee maker, a kettle and a toaster are at your disposal. One coffee capsule per person and some tea are offered to get you started.",
    de: "Eine Kaffeemaschine, ein Wasserkocher und ein Toaster stehen Ihnen zur Verfügung. Eine Kaffeekapsel pro Person und Tee sind für den Anfang inklusive.",
    es: "Dispone de cafetera, hervidor de agua y tostadora. Le ofrecemos una cápsula de café por persona y té para empezar.",
    it: "Sono a vostra disposizione una macchina del caffè, un bollitore e un tostapane. Una capsula di caffè a persona e del tè vi sono offerti per iniziare.",
  },
  "🌙 Rideaux occultants": {
    en: "🌙 Blackout curtains",
    de: "🌙 Verdunkelungsvorhänge",
    es: "🌙 Cortinas opacas",
    it: "🌙 Tende oscuranti",
  },
  "Toutes les pièces sont équipées de rideaux occultants, pour des nuits reposantes et des matinées au calme.": {
    en: "Every room has blackout curtains, for restful nights and quiet mornings.",
    de: "Alle Räume sind mit Verdunkelungsvorhängen ausgestattet – für erholsame Nächte und ruhige Morgen.",
    es: "Todas las habitaciones cuentan con cortinas opacas, para noches reparadoras y mañanas tranquilas.",
    it: "Tutte le stanze sono dotate di tende oscuranti, per notti riposanti e mattine tranquille.",
  },
  "👶 Lit parapluie": {
    en: "👶 Travel cot",
    de: "👶 Reisebett",
    es: "👶 Cuna de viaje",
    it: "👶 Lettino da viaggio",
  },
  "Un lit parapluie est disponible dans le logement, si vous voyagez avec un bébé. Merci de nous le signaler à la réservation.": {
    en: "A travel cot is available in the flat if you are travelling with a baby. Please let us know when booking.",
    de: "In der Wohnung steht ein Reisebett zur Verfügung, falls Sie mit einem Baby reisen. Bitte teilen Sie uns das bei der Buchung mit.",
    es: "Hay una cuna de viaje disponible en el alojamiento si viaja con un bebé. Le rogamos que nos lo indique al reservar.",
    it: "Nell'alloggio è disponibile un lettino da viaggio, se viaggiate con un bambino piccolo. Vi preghiamo di segnalarcelo al momento della prenotazione.",
  },
  "🤫 Rue piétonne & voisinage": {
    en: "🤫 Pedestrian street & neighbours",
    de: "🤫 Fußgängerstraße & Nachbarschaft",
    es: "🤫 Calle peatonal y vecindario",
    it: "🤫 Via pedonale e vicinato",
  },
  "L'immeuble est une petite copropriété calme. Merci de veiller à la tranquillité du voisinage, dans le logement comme dans les parties communes (couloirs, escaliers), en particulier entre 22h00 et 8h00.": {
    en: "The building is a small, quiet residence. Please respect the neighbours' peace and quiet, both inside the flat and in the common areas (hallways, stairs), especially between 10 p.m. and 8 a.m.",
    de: "Das Gebäude ist eine kleine, ruhige Wohnanlage. Bitte achten Sie auf die Ruhe der Nachbarn, sowohl in der Wohnung als auch in den Gemeinschaftsbereichen (Flure, Treppenhaus), insbesondere zwischen 22 und 8 Uhr.",
    es: "El edificio es una pequeña comunidad tranquila. Le rogamos que respete la tranquilidad del vecindario, tanto en el alojamiento como en las zonas comunes (pasillos, escaleras), especialmente entre las 22:00 y las 8:00.",
    it: "L'edificio è un piccolo condominio tranquillo. Vi preghiamo di rispettare la quiete del vicinato, sia nell'alloggio sia nelle parti comuni (corridoi, scale), in particolare tra le 22:00 e le 8:00.",
  },
  "Cafetière": {
    en: "Coffee maker",
    de: "Kaffeemaschine",
    es: "Cafetera",
    it: "Macchina del caffè",
  },
  "Capacité maximale : 2 voyageurs. Logement non-fumeur : merci de descendre dans la rue pour fumer ou vapoter. Les animaux ne sont pas acceptés. Les fêtes et les soirées sont strictement interdites. L'appartement se situe au 2ᵉ étage (sans ascenseur), dans une petite copropriété calme : merci de veiller à la tranquillité du voisinage, dans le logement comme dans les parties communes.": {
    en: "Maximum capacity: 2 guests. Non-smoking accommodation: please go down to the street to smoke or vape. Pets are not allowed. Parties and gatherings are strictly forbidden. The flat is on the 2nd floor (no lift), in a small quiet residence: please respect the neighbours' peace and quiet, both inside the flat and in the common areas.",
    de: "Maximale Belegung: 2 Gäste. Nichtraucherunterkunft: Zum Rauchen oder Dampfen gehen Sie bitte auf die Straße. Haustiere sind nicht erlaubt. Partys und Feiern sind strengstens untersagt. Die Wohnung liegt im 2. Stock (ohne Aufzug) in einer kleinen, ruhigen Wohnanlage: Bitte achten Sie auf die Ruhe der Nachbarn, sowohl in der Wohnung als auch in den Gemeinschaftsbereichen.",
    es: "Capacidad máxima: 2 viajeros. Alojamiento para no fumadores: le rogamos que baje a la calle para fumar o vapear. No se admiten animales. Las fiestas y reuniones están estrictamente prohibidas. El apartamento se encuentra en la 2.ª planta (sin ascensor), en una pequeña comunidad tranquila: le rogamos que respete la tranquilidad del vecindario, tanto en el alojamiento como en las zonas comunes.",
    it: "Capienza massima: 2 ospiti. Alloggio per non fumatori: vi preghiamo di scendere in strada per fumare o svapare. Gli animali non sono ammessi. Feste e serate sono severamente vietate. L'appartamento si trova al 2° piano (senza ascensore), in un piccolo condominio tranquillo: vi preghiamo di rispettare la quiete del vicinato, sia nell'alloggio sia nelle parti comuni.",
  },
  "⚠️ Le camion poubelle ne passe pas rue Vauquelin : merci de ne jamais laisser vos sacs devant l'immeuble.\nDeux possibilités pour vos déchets ménagers, en sac fermé :\n• À tout moment : les bacs gris situés à côté des terrasses du restaurant La Médicis et du bar Le Chat Noir, juste à côté de l'immeuble.\n• Ou, après 18h uniquement : rue Saint-Pierre, rue Quincampoix ou rue Saint-Sauveur, toutes à une ou deux minutes à pied.\n🍷 Le verre ne se met pas avec les ordures ménagères : déposez-le dans le conteneur à verre du 28 rue Saint-Sauveur, à environ 2 minutes à pied.": {
    en: "⚠️ The bin lorry does not come down rue Vauquelin: please never leave your bags in front of the building.\nTwo options for your household waste, in a closed bag:\n• Any time: the grey bins next to the terraces of the restaurant La Médicis and the bar Le Chat Noir, right beside the building.\n• Or, after 6 p.m. only: on rue Saint-Pierre, rue Quincampoix or rue Saint-Sauveur, all one or two minutes' walk away.\n🍷 Glass does not go with household waste: take it to the glass container at 28 rue Saint-Sauveur, about a 2-minute walk away.",
    de: "⚠️ Die Müllabfuhr fährt nicht durch die Rue Vauquelin: Bitte stellen Sie Ihre Säcke niemals vor dem Gebäude ab.\nZwei Möglichkeiten für Ihren Hausmüll im verschlossenen Beutel:\n• Jederzeit: die grauen Tonnen neben den Terrassen des Restaurants La Médicis und der Bar Le Chat Noir, direkt neben dem Gebäude.\n• Oder, nur nach 18 Uhr: in der Rue Saint-Pierre, Rue Quincampoix oder Rue Saint-Sauveur, alle ein bis zwei Gehminuten entfernt.\n🍷 Glas gehört nicht in den Hausmüll: Bringen Sie es zum Glascontainer in der Rue Saint-Sauveur 28, etwa 2 Gehminuten entfernt.",
    es: "⚠️ El camión de la basura no pasa por la rue Vauquelin: le rogamos que nunca deje sus bolsas delante del edificio.\nDos opciones para sus residuos domésticos, en una bolsa cerrada:\n• En cualquier momento: los contenedores grises situados junto a las terrazas del restaurante La Médicis y del bar Le Chat Noir, justo al lado del edificio.\n• O, solo después de las 18:00: en la rue Saint-Pierre, la rue Quincampoix o la rue Saint-Sauveur, todas a uno o dos minutos a pie.\n🍷 El vidrio no va con la basura doméstica: deposítelo en el contenedor de vidrio del 28 rue Saint-Sauveur, a unos 2 minutos a pie.",
    it: "⚠️ Il camion della spazzatura non passa in rue Vauquelin: vi preghiamo di non lasciare mai i vostri sacchi davanti all'edificio.\nDue possibilità per i vostri rifiuti domestici, in un sacchetto chiuso:\n• In qualsiasi momento: i bidoni grigi accanto alle terrazze del ristorante La Médicis e del bar Le Chat Noir, proprio accanto all'edificio.\n• Oppure, solo dopo le 18: in rue Saint-Pierre, rue Quincampoix o rue Saint-Sauveur, tutte a uno o due minuti a piedi.\n🍷 Il vetro non va con i rifiuti domestici: portatelo al contenitore del vetro al 28 rue Saint-Sauveur, a circa 2 minuti a piedi.",
  },
  "Faire la vaisselle et la ranger": {
    en: "Wash the dishes and put them away",
    de: "Das Geschirr abspülen und wegräumen",
    es: "Lavar la vajilla y guardarla",
    it: "Lavare le stoviglie e riporle",
  },
  "Rassembler vos déchets dans un sac fermé et le déposer en suivant les consignes « Poubelles » ci-dessous": {
    en: "Gather your waste in a closed bag and put it out following the “Bins” instructions below",
    de: "Ihren Abfall in einem verschlossenen Beutel sammeln und ihn gemäß den Hinweisen „Müll“ unten entsorgen",
    es: "Reunir sus residuos en una bolsa cerrada y depositarla siguiendo las indicaciones «Basura» de abajo",
    it: "Raccogliere i rifiuti in un sacchetto chiuso e depositarlo seguendo le indicazioni « Rifiuti » qui sotto",
  },
  "Chambre séparée (lit Queen Size)": {
    en: "Separate bedroom (queen-size bed)",
    de: "Separates Schlafzimmer (Queensize-Bett)",
    es: "Dormitorio independiente (cama Queen Size)",
    it: "Camera separata (letto queen size)",
  },
  "Rideaux occultants": {
    en: "Blackout curtains",
    de: "Verdunkelungsvorhänge",
    es: "Cortinas opacas",
    it: "Tende oscuranti",
  },
  "Dépôt de bagages": {
    en: "Luggage drop-off",
    de: "Gepäckaufbewahrung",
    es: "Consigna de equipaje",
    it: "Deposito bagagli",
  },
  "Fermer l'appartement à clé, puis remettre la clé dans la boîte à clés": {
    en: "Lock the flat, then put the key back in the key box",
    de: "Die Wohnung abschließen und den Schlüssel wieder in den Schlüsseltresor legen",
    es: "Cerrar el apartamento con llave y devolver la llave a la caja de llaves",
    it: "Chiudere a chiave l'appartamento e rimettere la chiave nella cassetta portachiavi",
  },
  "Rue Écuyère & rue de Bras — bars et restaurants (~1 min)": {
    en: "Rue Écuyère & rue de Bras — bars and restaurants (~1 min)",
    de: "Rue Écuyère & Rue de Bras – Bars und Restaurants (~1 Min.)",
    es: "Rue Écuyère y rue de Bras — bares y restaurantes (~1 min)",
    it: "Rue Écuyère e rue de Bras — bar e ristoranti (~1 min)",
  },
  "Place Saint-Sauveur et ses terrasses (~2 min)": {
    en: "Place Saint-Sauveur and its terraces (~2 min)",
    de: "Place Saint-Sauveur und seine Terrassen (~2 Min.)",
    es: "Place Saint-Sauveur y sus terrazas (~2 min)",
    it: "Place Saint-Sauveur e le sue terrazze (~2 min)",
  },
  "Rue Froide & ses commerces (~3 min)": {
    en: "Rue Froide & its shops (~3 min)",
    de: "Rue Froide & ihre Geschäfte (~3 Min.)",
    es: "Rue Froide y sus comercios (~3 min)",
    it: "Rue Froide e i suoi negozi (~3 min)",
  },
  "Église Saint-Pierre (~6 min)": {
    en: "Saint-Pierre church (~6 min)",
    de: "Kirche Saint-Pierre (~6 Min.)",
    es: "Iglesia Saint-Pierre (~6 min)",
    it: "Chiesa di Saint-Pierre (~6 min)",
  },
  "Château de Caen (~8 min)": {
    en: "Caen Castle (~8 min)",
    de: "Burg von Caen (~8 Min.)",
    es: "Castillo de Caen (~8 min)",
    it: "Castello di Caen (~8 min)",
  },
  "Le port de plaisance & le quai Vendeuvre (~10 min)": {
    en: "The marina & quai Vendeuvre (~10 min)",
    de: "Der Yachthafen & Quai Vendeuvre (~10 Min.)",
    es: "El puerto deportivo y el quai Vendeuvre (~10 min)",
    it: "Il porto turistico e il quai Vendeuvre (~10 min)",
  },
  "Vous êtes en plein cœur historique de Caen, dans une petite rue piétonne juste à côté de la rue Écuyère et de la place Saint-Sauveur — le quartier des terrasses, des bars et des restaurants. Tout le centre-ville, le château, le port et les rues commerçantes se font à pied, et le tram vous emmène à la gare en quelques minutes.": {
    en: "You are right in the historic heart of Caen, on a small pedestrian street just off rue Écuyère and place Saint-Sauveur — the district of terraces, bars and restaurants. The whole town centre, the castle, the harbour and the shopping streets are all within walking distance, and the tram takes you to the station in a few minutes.",
    de: "Sie befinden sich mitten im historischen Zentrum von Caen, in einer kleinen Fußgängerstraße direkt neben der Rue Écuyère und dem Place Saint-Sauveur – dem Viertel der Terrassen, Bars und Restaurants. Die gesamte Innenstadt, die Burg, der Hafen und die Einkaufsstraßen sind zu Fuß erreichbar, und die Straßenbahn bringt Sie in wenigen Minuten zum Bahnhof.",
    es: "Se encuentra en pleno corazón histórico de Caen, en una pequeña calle peatonal justo al lado de la rue Écuyère y de la place Saint-Sauveur, el barrio de las terrazas, los bares y los restaurantes. Todo el centro, el castillo, el puerto y las calles comerciales están a pie, y el tranvía le lleva a la estación en pocos minutos.",
    it: "Vi trovate nel cuore storico di Caen, in una piccola via pedonale proprio accanto a rue Écuyère e place Saint-Sauveur, il quartiere delle terrazze, dei bar e dei ristoranti. Tutto il centro, il castello, il porto e le vie dello shopping sono raggiungibili a piedi, e il tram vi porta alla stazione in pochi minuti.",
  },
  "La laverie automatique la plus proche, en libre-service, au coin de la rue Écuyère — à moins d'une minute à pied. Utile : le logement n'a pas de lave-linge.": {
    en: "The nearest self-service launderette, on the corner of rue Écuyère — less than a minute's walk away. Handy, as the flat has no washing machine.",
    de: "Der nächstgelegene SB-Waschsalon, an der Ecke zur Rue Écuyère – weniger als eine Gehminute entfernt. Praktisch, da die Wohnung keine Waschmaschine hat.",
    es: "La lavandería de autoservicio más cercana, en la esquina de la rue Écuyère, a menos de un minuto a pie. Útil: el alojamiento no tiene lavadora.",
    it: "La lavanderia automatica più vicina, self-service, all'angolo di rue Écuyère — a meno di un minuto a piedi. Utile: l'alloggio non ha la lavatrice.",
  },
  "Autre laverie automatique en libre-service, allée des Quatrans, au pied du château.": {
    en: "Another self-service launderette, on allée des Quatrans, at the foot of the castle.",
    de: "Ein weiterer SB-Waschsalon in der Allée des Quatrans, am Fuß der Burg.",
    es: "Otra lavandería de autoservicio, en la allée des Quatrans, al pie del castillo.",
    it: "Un'altra lavanderia automatica self-service, in allée des Quatrans, ai piedi del castello.",
  },
  "Commencez par flâner dans la rue Froide et les ruelles pavées du vieux Caen, juste à côté, puis montez au château pour la vue et le Musée des Beaux-Arts. Le soir, le quartier du Vaugueux et les terrasses du port sont les meilleures adresses pour dîner. Et pour les gourmands, goûtez les tripes à la mode de Caen, la spécialité locale !": {
    en: "Start by strolling along rue Froide and the cobbled lanes of old Caen, right next door, then head up to the castle for the view and the Fine Arts Museum. In the evening, the Vaugueux quarter and the harbour terraces are the best places to dine. And for the food lovers, try tripes à la mode de Caen, the local speciality!",
    de: "Schlendern Sie zunächst durch die Rue Froide und die gepflasterten Gassen der Altstadt von Caen, gleich nebenan, und steigen Sie dann hinauf zur Burg – wegen der Aussicht und des Museums der Schönen Künste. Abends sind das Viertel Vaugueux und die Terrassen am Hafen die besten Adressen zum Essen. Und für Feinschmecker: Probieren Sie die Tripes à la mode de Caen, die lokale Spezialität!",
    es: "Empiece paseando por la rue Froide y las callejuelas empedradas del viejo Caen, justo al lado, y suba luego al castillo por las vistas y el Museo de Bellas Artes. Por la noche, el barrio del Vaugueux y las terrazas del puerto son las mejores direcciones para cenar. Y para los golosos, ¡pruebe los tripes à la mode de Caen, la especialidad local!",
    it: "Iniziate passeggiando in rue Froide e nei vicoli acciottolati della vecchia Caen, proprio accanto, poi salite al castello per la vista e il Museo delle Belle Arti. La sera, il quartiere del Vaugueux e le terrazze del porto sono gli indirizzi migliori per cenare. E per i golosi, assaggiate le tripes à la mode de Caen, la specialità locale!",
  },

  // ------------------------------------------------- Mémorial (Caen)
  "Bienvenue dans l'appartement Mémorial ! Vous êtes juste en face du Mémorial de Caen et du parc de la Colline aux Oiseaux, dans un quartier calme et verdoyant, à 10 minutes du centre-ville et de la mer. L'appartement est lumineux, exposé sud-est, avec un balcon parfait pour le café du matin. Très bon séjour à Caen ! 🕊️": {
    en: "Welcome to the Mémorial apartment! You're right opposite the Caen Memorial and the Colline aux Oiseaux park, in a quiet, leafy neighbourhood, 10 minutes from the city centre and the sea. The apartment is bright, facing south-east, with a balcony that's perfect for your morning coffee. Enjoy your stay in Caen! 🕊️",
    de: "Willkommen in der Wohnung Mémorial! Sie wohnen direkt gegenüber dem Mémorial de Caen und dem Park Colline aux Oiseaux, in einem ruhigen, grünen Viertel, 10 Minuten vom Stadtzentrum und vom Meer entfernt. Die Wohnung ist hell, nach Südosten ausgerichtet, mit einem Balkon, der sich perfekt für den Morgenkaffee eignet. Einen schönen Aufenthalt in Caen! 🕊️",
    es: "¡Bienvenido al apartamento Mémorial! Está justo enfrente del Memorial de Caen y del parque de la Colline aux Oiseaux, en un barrio tranquilo y verde, a 10 minutos del centro y del mar. El apartamento es luminoso, orientado al sureste, con un balcón perfecto para el café de la mañana. ¡Feliz estancia en Caen! 🕊️",
    it: "Benvenuti nell'appartamento Mémorial! Vi trovate proprio di fronte al Mémorial de Caen e al parco della Colline aux Oiseaux, in un quartiere tranquillo e verde, a 10 minuti dal centro città e dal mare. L'appartamento è luminoso, esposto a sud-est, con un balcone perfetto per il caffè del mattino. Buon soggiorno a Caen! 🕊️",
  },
  "⚠️ Deux étapes : la boîte à clés se trouve au 46 rue Caponière, puis vous rejoignez le logement au 18 avenue Maréchal Montgomery (~2,2 km, ~8 min en voiture)": {
    en: "⚠️ Two stops: the key box is at 46 rue Caponière, then you head to the apartment at 18 avenue Maréchal Montgomery (~2.2 km, ~8 min by car)",
    de: "⚠️ Zwei Etappen: Der Schlüsselkasten befindet sich in der 46 rue Caponière, danach fahren Sie zur Wohnung in der 18 avenue Maréchal Montgomery (~2,2 km, ~8 Min. mit dem Auto)",
    es: "⚠️ Dos etapas: la caja de llaves está en el 46 rue Caponière y después se dirige al alojamiento, en el 18 avenue Maréchal Montgomery (~2,2 km, ~8 min en coche)",
    it: "⚠️ Due tappe: la cassetta delle chiavi si trova al 46 rue Caponière, poi raggiungete l'alloggio al 18 avenue Maréchal Montgomery (~2,2 km, ~8 min in auto)",
  },
  "La boîte à clés contient le badge de la résidence, la clé de l'appartement et la clé du local poubelles": {
    en: "The key box contains the building access badge, the apartment key and the bin room key",
    de: "Im Schlüsselkasten finden Sie den Zugangsbadge für die Wohnanlage, den Wohnungsschlüssel und den Schlüssel für den Müllraum",
    es: "La caja de llaves contiene el mando de acceso a la residencia, la llave del apartamento y la llave del cuarto de basuras",
    it: "La cassetta delle chiavi contiene il badge di accesso al residence, la chiave dell'appartamento e la chiave del locale rifiuti",
  },
  "Le code de la boîte à clés vous est envoyé par message une fois le logement prêt": {
    en: "The key box code is sent to you by message once the apartment is ready",
    de: "Den Code des Schlüsselkastens erhalten Sie per Nachricht, sobald die Wohnung bereit ist",
    es: "El código de la caja de llaves se le envía por mensaje una vez que el alojamiento está listo",
    it: "Il codice della cassetta delle chiavi vi viene inviato per messaggio una volta che l'alloggio è pronto",
  },
  "Résidence sécurisée avec ascenseur : le badge ouvre la porte de l'immeuble, puis montez au 3ᵉ étage": {
    en: "Secure residence with a lift: the badge opens the building door, then go up to the 3rd floor",
    de: "Gesicherte Wohnanlage mit Aufzug: Der Badge öffnet die Haustür, danach geht es in den 3. Stock",
    es: "Residencia segura con ascensor: el mando abre la puerta del edificio y después suba a la 3.ª planta",
    it: "Residence sicuro con ascensore: il badge apre il portone dell'edificio, poi salite al 3° piano",
  },
  "Première étape : rendez-vous au 46 rue Caponière, à Caen. C'est là que se trouve la boîte à clés — pas à l'adresse du logement. Comptez ce détour dans votre trajet.": {
    en: "First stop: go to 46 rue Caponière in Caen. That's where the key box is — not at the apartment address. Do factor this detour into your journey.",
    de: "Erste Etappe: Fahren Sie zur 46 rue Caponière in Caen. Dort befindet sich der Schlüsselkasten – nicht an der Adresse der Wohnung. Planen Sie diesen Umweg ein.",
    es: "Primera etapa: diríjase al 46 rue Caponière, en Caen. Allí está la caja de llaves, no en la dirección del alojamiento. Tenga en cuenta este desvío en su trayecto.",
    it: "Prima tappa: recatevi al 46 rue Caponière, a Caen. È lì che si trova la cassetta delle chiavi, non all'indirizzo dell'alloggio. Tenete conto di questa deviazione nel vostro tragitto.",
  },
  "Composez le code de la boîte à clés (il vous est envoyé par message une fois le logement prêt) et récupérez son contenu : le badge d'accès à la résidence, la clé de l'appartement et la petite clé du local poubelles. Pensez à refermer la boîte et à brouiller le code.": {
    en: "Enter the key box code (sent to you by message once the apartment is ready) and take out its contents: the residence access badge, the apartment key and the small bin room key. Remember to close the box and scramble the code.",
    de: "Geben Sie den Code des Schlüsselkastens ein (Sie erhalten ihn per Nachricht, sobald die Wohnung bereit ist) und nehmen Sie den Inhalt heraus: den Zugangsbadge für die Wohnanlage, den Wohnungsschlüssel und den kleinen Schlüssel für den Müllraum. Denken Sie daran, den Kasten wieder zu schließen und den Code zu verstellen.",
    es: "Introduzca el código de la caja de llaves (se le envía por mensaje una vez que el alojamiento está listo) y recoja su contenido: el mando de acceso a la residencia, la llave del apartamento y la pequeña llave del cuarto de basuras. No olvide cerrar la caja y descomponer el código.",
    it: "Componete il codice della cassetta delle chiavi (vi viene inviato per messaggio una volta che l'alloggio è pronto) e prelevatene il contenuto: il badge di accesso al residence, la chiave dell'appartamento e la piccola chiave del locale rifiuti. Ricordatevi di richiudere la cassetta e di azzerare il codice.",
  },
  "Deuxième étape : rejoignez le logement au 18 avenue Maréchal Montgomery, 14000 Caen — environ 2,2 km, soit 8 minutes en voiture. Le bâtiment est situé juste en face du Mémorial de Caen.": {
    en: "Second stop: head to the apartment at 18 avenue Maréchal Montgomery, 14000 Caen — about 2.2 km, roughly 8 minutes by car. The building is right opposite the Caen Memorial.",
    de: "Zweite Etappe: Fahren Sie zur Wohnung in der 18 avenue Maréchal Montgomery, 14000 Caen – etwa 2,2 km, rund 8 Minuten mit dem Auto. Das Gebäude liegt direkt gegenüber dem Mémorial de Caen.",
    es: "Segunda etapa: diríjase al alojamiento, en el 18 avenue Maréchal Montgomery, 14000 Caen — unos 2,2 km, es decir, 8 minutos en coche. El edificio está justo enfrente del Memorial de Caen.",
    it: "Seconda tappa: raggiungete l'alloggio al 18 avenue Maréchal Montgomery, 14000 Caen — circa 2,2 km, ossia 8 minuti in auto. L'edificio si trova proprio di fronte al Mémorial de Caen.",
  },
  "Garez-vous dans l'une des rues adjacentes : le stationnement y est gratuit et il y a presque toujours de la place. La résidence ne dispose pas de place attribuée.": {
    en: "Park in one of the nearby streets: parking is free there and there is almost always space. The residence has no allocated parking space.",
    de: "Parken Sie in einer der angrenzenden Straßen: Das Parken ist dort kostenlos und es ist fast immer ein Platz frei. Die Wohnanlage verfügt über keinen zugewiesenen Stellplatz.",
    es: "Aparque en una de las calles adyacentes: el estacionamiento es gratuito y casi siempre hay sitio. La residencia no dispone de plaza asignada.",
    it: "Parcheggiate in una delle vie adiacenti: la sosta è gratuita e c'è quasi sempre posto. Il residence non dispone di un posto auto assegnato.",
  },
  "Présentez le badge devant la porte de la résidence pour l'ouvrir, puis prenez l'ascenseur jusqu'au 3ᵉ étage.": {
    en: "Hold the badge up to the residence door to open it, then take the lift up to the 3rd floor.",
    de: "Halten Sie den Badge vor die Tür der Wohnanlage, um sie zu öffnen, und nehmen Sie dann den Aufzug in den 3. Stock.",
    es: "Acerque el mando a la puerta de la residencia para abrirla y suba en ascensor hasta la 3.ª planta.",
    it: "Avvicinate il badge alla porta del residence per aprirla, poi prendete l'ascensore fino al 3° piano.",
  },
  "Ouvrez la porte de l'appartement avec la clé. Bienvenue chez vous ! ⚠️ Ne laissez jamais les clés à l'intérieur.": {
    en: "Open the apartment door with the key. Welcome home! ⚠️ Never leave the keys inside.",
    de: "Öffnen Sie die Wohnungstür mit dem Schlüssel. Herzlich willkommen! ⚠️ Lassen Sie die Schlüssel niemals drinnen liegen.",
    es: "Abra la puerta del apartamento con la llave. ¡Bienvenido a su casa! ⚠️ No deje nunca las llaves dentro.",
    it: "Aprite la porta dell'appartamento con la chiave. Benvenuti a casa! ⚠️ Non lasciate mai le chiavi all'interno.",
  },
  "La résidence ne dispose pas de place de stationnement attribuée.\nLe stationnement est gratuit dans les rues adjacentes (avenue Maréchal Montgomery et alentours) et il est généralement très facile de se garer, y compris en pleine saison.\nUne borne de recharge pour véhicule électrique est disponible sur place.": {
    en: "The residence has no allocated parking space.\nParking is free in the surrounding streets (avenue Maréchal Montgomery and nearby) and it is usually very easy to find a spot, even in high season.\nAn electric vehicle charging point is available on site.",
    de: "Die Wohnanlage verfügt über keinen zugewiesenen Stellplatz.\nIn den angrenzenden Straßen (avenue Maréchal Montgomery und Umgebung) ist das Parken kostenlos, und man findet in der Regel sehr leicht einen Platz, auch in der Hochsaison.\nEine Ladestation für Elektrofahrzeuge ist vor Ort vorhanden.",
    es: "La residencia no dispone de plaza de aparcamiento asignada.\nEl estacionamiento es gratuito en las calles adyacentes (avenue Maréchal Montgomery y alrededores) y suele ser muy fácil aparcar, incluso en plena temporada.\nHay un punto de recarga para vehículos eléctricos en el edificio.",
    it: "Il residence non dispone di un posto auto assegnato.\nLa sosta è gratuita nelle vie adiacenti (avenue Maréchal Montgomery e dintorni) ed è generalmente molto facile parcheggiare, anche in piena stagione.\nUna colonnina di ricarica per veicoli elettrici è disponibile in loco.",
  },
  "Entrée avec placard": {
    en: "Entrance hall with a closet",
    de: "Diele mit Einbauschrank",
    es: "Entrada con armario",
    it: "Ingresso con armadio",
  },
  "Grand séjour avec deux canapés, dont un canapé-lit 1 place, et TV": {
    en: "Large living room with two sofas, one of them a single sofa bed, and a TV",
    de: "Großes Wohnzimmer mit zwei Sofas, davon ein Schlafsofa für eine Person, und TV",
    es: "Amplio salón con dos sofás, uno de ellos sofá cama individual, y televisión",
    it: "Ampio soggiorno con due divani, di cui un divano letto singolo, e TV",
  },
  "Chambre avec lit double et parquet flottant": {
    en: "Bedroom with a double bed and laminate flooring",
    de: "Schlafzimmer mit Doppelbett und Laminatboden",
    es: "Dormitorio con cama de matrimonio y suelo laminado",
    it: "Camera con letto matrimoniale e pavimento in laminato",
  },
  "Salle de bains avec baignoire et lave-linge": {
    en: "Bathroom with a bathtub and a washing machine",
    de: "Badezimmer mit Badewanne und Waschmaschine",
    es: "Cuarto de baño con bañera y lavadora",
    it: "Bagno con vasca e lavatrice",
  },
  "Balcon privatif exposé sud-est, avec mobilier d'extérieur": {
    en: "Private south-east facing balcony with outdoor furniture",
    de: "Privater, nach Südosten ausgerichteter Balkon mit Gartenmöbeln",
    es: "Balcón privado orientado al sureste, con mobiliario de exterior",
    it: "Balcone privato esposto a sud-est, con mobili da esterno",
  },
  "À votre arrivée, vous trouverez à disposition : papier toilette, savon, une miniature de gel douche/shampooing par personne, sel, poivre et huile, ainsi que du produit vaisselle et une éponge.": {
    en: "On arrival you'll find: toilet paper, soap, a travel-size shower gel/shampoo per guest, salt, pepper and oil, plus washing-up liquid and a sponge.",
    de: "Bei Ihrer Ankunft finden Sie vor: Toilettenpapier, Seife, ein Reisefläschchen Duschgel/Shampoo pro Person, Salz, Pfeffer und Öl sowie Spülmittel und einen Schwamm.",
    es: "A su llegada encontrará a su disposición: papel higiénico, jabón, una miniatura de gel de ducha/champú por persona, sal, pimienta y aceite, además de lavavajillas y una esponja.",
    it: "Al vostro arrivo troverete a disposizione: carta igienica, sapone, una confezione mignon di bagnoschiuma/shampoo a persona, sale, pepe e olio, oltre a detersivo per piatti e una spugna.",
  },
  "🛌 Couchages": {
    en: "🛌 Sleeping arrangements",
    de: "🛌 Schlafplätze",
    es: "🛌 Camas",
    it: "🛌 Posti letto",
  },
  "L'appartement accueille 3 personnes :\n• la chambre dispose d'un lit double ;\n• le séjour dispose d'un canapé-lit 1 place.\n\nLes draps sont fournis pour ces deux couchages. Un matelas d'appoint 1 place est également rangé sous le lit de la chambre : il peut dépanner, mais les draps ne sont pas fournis pour celui-ci — pensez à apporter les vôtres si vous souhaitez l'utiliser.": {
    en: "The apartment sleeps 3:\n• the bedroom has a double bed;\n• the living room has a single sofa bed.\n\nBed linen is provided for both. A spare single mattress is also stored under the bedroom bed: it can help out in a pinch, but no bed linen is provided for it — do bring your own if you'd like to use it.",
    de: "Die Wohnung bietet Platz für 3 Personen:\n• das Schlafzimmer verfügt über ein Doppelbett;\n• das Wohnzimmer verfügt über ein Schlafsofa für eine Person.\n\nFür beide Schlafplätze wird Bettwäsche gestellt. Unter dem Bett im Schlafzimmer liegt außerdem eine zusätzliche Einzelmatratze: Sie kann im Notfall aushelfen, allerdings wird dafür keine Bettwäsche gestellt – bringen Sie bitte Ihre eigene mit, wenn Sie sie nutzen möchten.",
    es: "El apartamento acoge a 3 personas:\n• el dormitorio dispone de una cama de matrimonio;\n• el salón dispone de un sofá cama individual.\n\nLas sábanas están incluidas para ambas camas. Bajo la cama del dormitorio hay además un colchón supletorio individual: puede sacar de un apuro, pero no se facilitan sábanas para él; traiga las suyas si desea utilizarlo.",
    it: "L'appartamento ospita 3 persone:\n• la camera dispone di un letto matrimoniale;\n• il soggiorno dispone di un divano letto singolo.\n\nLa biancheria è fornita per entrambi i posti letto. Sotto il letto della camera è riposto anche un materasso singolo supplementare: può tornare utile, ma per questo non viene fornita la biancheria — portate la vostra se desiderate utilizzarlo.",
  },
  "Les draps sont fournis et le lit de la chambre est fait ; les draps du canapé-lit sont eux aussi fournis. Chaque voyageur dispose d'une serviette de toilette ; un tapis de bain et un torchon de cuisine sont également mis à votre disposition. Des cintres et un étendoir à linge sont à votre disposition.": {
    en: "Bed linen is provided and the bedroom bed is made up; linen for the sofa bed is provided too. Each guest has a bath towel; a bath mat and a tea towel are also provided. Hangers and a clothes airer are available.",
    de: "Bettwäsche wird gestellt und das Bett im Schlafzimmer ist bezogen; auch für das Schlafsofa liegt Bettwäsche bereit. Jeder Gast erhält ein Handtuch; ein Badvorleger und ein Geschirrtuch stehen ebenfalls bereit. Kleiderbügel und ein Wäscheständer sind vorhanden.",
    es: "Las sábanas están incluidas y la cama del dormitorio está hecha; las sábanas del sofá cama también se facilitan. Cada viajero dispone de una toalla; también se facilitan una alfombrilla de baño y un paño de cocina. Hay perchas y un tendedero a su disposición.",
    it: "Le lenzuola sono fornite e il letto della camera è già rifatto; anche le lenzuola del divano letto sono fornite. Ogni ospite dispone di un asciugamano; sono inoltre a disposizione un tappetino da bagno e uno strofinaccio da cucina. Sono disponibili grucce e uno stendibiancheria.",
  },
  "La salle de bains dispose d'une baignoire avec douche et d'un sèche-cheveux. Les WC sont séparés. Merci de bien refermer le rideau pour éviter les éclaboussures.": {
    en: "The bathroom has a bathtub with a shower and a hairdryer. The toilet is separate. Please close the shower curtain properly to avoid splashes.",
    de: "Das Badezimmer verfügt über eine Badewanne mit Dusche und einen Haartrockner. Das WC ist separat. Bitte ziehen Sie den Duschvorhang richtig zu, um Spritzer zu vermeiden.",
    es: "El cuarto de baño dispone de bañera con ducha y secador de pelo. El WC está separado. Cierre bien la cortina para evitar salpicaduras.",
    it: "Il bagno dispone di vasca con doccia e di un asciugacapelli. Il WC è separato. Vi preghiamo di chiudere bene la tenda per evitare schizzi.",
  },
  "Un lave-linge se trouve dans la salle de bains. Utilisez une petite dose de lessive et lancez un programme court. Il n'y a pas de sèche-linge : merci d'étendre le linge sur l'étendoir plutôt que de le laisser dans le tambour.": {
    en: "There is a washing machine in the bathroom. Use a small dose of detergent and run a short cycle. There is no tumble dryer: please hang your laundry on the airer rather than leaving it in the drum.",
    de: "Im Badezimmer befindet sich eine Waschmaschine. Verwenden Sie eine kleine Menge Waschmittel und wählen Sie ein Kurzprogramm. Es gibt keinen Trockner: Bitte hängen Sie die Wäsche auf den Wäscheständer, statt sie in der Trommel zu lassen.",
    es: "En el cuarto de baño hay una lavadora. Utilice una dosis pequeña de detergente y ponga un programa corto. No hay secadora: tienda la ropa en el tendedero en lugar de dejarla en el tambor.",
    it: "In bagno si trova una lavatrice. Usate una piccola dose di detersivo e avviate un programma breve. Non c'è l'asciugatrice: vi preghiamo di stendere il bucato sullo stendibiancheria invece di lasciarlo nel cestello.",
  },
  "La cuisine, séparée du séjour, est entièrement équipée : réfrigérateur, congélateur, micro-ondes, bouilloire, cafetière et grille-pain, ainsi que la vaisselle, les couverts, les verres à vin et tout le nécessaire de cuisine (casseroles, poêles, huile, sel et poivre). Une table à manger vous attend pour les repas.": {
    en: "The kitchen, separate from the living room, is fully equipped: fridge, freezer, microwave, kettle, coffee maker and toaster, along with crockery, cutlery, wine glasses and everything you need to cook (pots, pans, oil, salt and pepper). A dining table awaits you for meals.",
    de: "Die vom Wohnzimmer getrennte Küche ist voll ausgestattet: Kühlschrank, Gefrierschrank, Mikrowelle, Wasserkocher, Kaffeemaschine und Toaster sowie Geschirr, Besteck, Weingläser und alles Nötige zum Kochen (Töpfe, Pfannen, Öl, Salz und Pfeffer). Ein Esstisch steht für die Mahlzeiten bereit.",
    es: "La cocina, separada del salón, está totalmente equipada: nevera, congelador, microondas, hervidor, cafetera y tostadora, además de vajilla, cubiertos, copas de vino y todo lo necesario para cocinar (cazuelas, sartenes, aceite, sal y pimienta). Una mesa de comedor le espera para las comidas.",
    it: "La cucina, separata dal soggiorno, è completamente attrezzata: frigorifero, congelatore, microonde, bollitore, macchina del caffè e tostapane, oltre a stoviglie, posate, bicchieri da vino e tutto il necessario per cucinare (pentole, padelle, olio, sale e pepe). Un tavolo da pranzo vi attende per i pasti.",
  },
  "L'appartement est chauffé par des radiateurs. Merci de limiter votre consommation et de baisser le chauffage avant de partir ou lorsque vous aérez.": {
    en: "The apartment is heated by radiators. Please keep consumption reasonable and turn the heating down before you go out or when airing the rooms.",
    de: "Die Wohnung wird über Heizkörper beheizt. Bitte gehen Sie sparsam damit um und drehen Sie die Heizung herunter, bevor Sie gehen oder wenn Sie lüften.",
    es: "El apartamento se calienta mediante radiadores. Le rogamos que limite su consumo y baje la calefacción antes de salir o cuando ventile.",
    it: "L'appartamento è riscaldato da termosifoni. Vi preghiamo di limitare i consumi e di abbassare il riscaldamento prima di uscire o quando arieggiate.",
  },
  "🌿 Balcon": {
    en: "🌿 Balcony",
    de: "🌿 Balkon",
    es: "🌿 Balcón",
    it: "🌿 Balcone",
  },
  "Le balcon est exposé sud-est : c'est le meilleur endroit de l'appartement le matin. Du mobilier d'extérieur est à votre disposition. Merci de veiller à la tranquillité du voisinage, notamment en soirée, et de ne rien jeter par-dessus la rambarde.": {
    en: "The balcony faces south-east, making it the best spot in the apartment in the morning. Outdoor furniture is provided. Please respect the neighbours' peace and quiet, especially in the evening, and never throw anything over the railing.",
    de: "Der Balkon ist nach Südosten ausgerichtet und damit morgens der schönste Platz der Wohnung. Gartenmöbel stehen zur Verfügung. Bitte achten Sie auf die Ruhe der Nachbarschaft, besonders am Abend, und werfen Sie nichts über die Brüstung.",
    es: "El balcón está orientado al sureste: es el mejor rincón del apartamento por la mañana. Dispone de mobiliario de exterior. Le rogamos que respete la tranquilidad del vecindario, sobre todo por la noche, y que no tire nada por encima de la barandilla.",
    it: "Il balcone è esposto a sud-est: è il posto migliore dell'appartamento al mattino. Sono a disposizione mobili da esterno. Vi preghiamo di rispettare la tranquillità del vicinato, soprattutto la sera, e di non gettare nulla oltre la ringhiera.",
  },
  "Les animaux de compagnie ne sont malheureusement pas acceptés dans ce logement.": {
    en: "Unfortunately, pets are not allowed in this apartment.",
    de: "Haustiere sind in dieser Wohnung leider nicht erlaubt.",
    es: "Lamentablemente, no se admiten mascotas en este alojamiento.",
    it: "Purtroppo gli animali domestici non sono ammessi in questo alloggio.",
  },
  "Bouilloire électrique": {
    en: "Electric kettle",
    de: "Wasserkocher",
    es: "Hervidor eléctrico",
    it: "Bollitore elettrico",
  },
  "Merci d'être particulièrement vigilants entre 22h00 et 8h00 afin de respecter le sommeil de chacun, dans l'appartement comme sur le balcon et dans les parties communes de la résidence.": {
    en: "Please be especially considerate between 10 p.m. and 8 a.m. so everyone can sleep — inside the apartment as well as on the balcony and in the building's communal areas.",
    de: "Bitte nehmen Sie zwischen 22:00 und 8:00 Uhr besonders Rücksicht, damit alle schlafen können – in der Wohnung ebenso wie auf dem Balkon und in den Gemeinschaftsbereichen der Wohnanlage.",
    es: "Le rogamos que sea especialmente cuidadoso entre las 22:00 y las 8:00 para respetar el sueño de todos, tanto en el apartamento como en el balcón y en las zonas comunes de la residencia.",
    it: "Vi preghiamo di prestare particolare attenzione tra le 22:00 e le 8:00 per rispettare il sonno di tutti, sia nell'appartamento sia sul balcone e nelle parti comuni del residence.",
  },
  "Logement non-fumeur : merci de descendre à l'extérieur pour fumer ou vapoter. Les fêtes et les soirées sont strictement interdites. Les animaux de compagnie ne sont pas acceptés. Vous séjournez dans une résidence habitée à l'année : merci de veiller à la tranquillité du voisinage, en particulier sur le balcon et dans les parties communes.": {
    en: "Non-smoking accommodation: please go outside to smoke or vape. Parties and gatherings are strictly forbidden. Pets are not allowed. You are staying in a residence lived in all year round: please respect the neighbours' peace and quiet, particularly on the balcony and in the communal areas.",
    de: "Nichtraucherwohnung: Bitte gehen Sie zum Rauchen oder Dampfen nach draußen. Partys und Feiern sind strengstens untersagt. Haustiere sind nicht erlaubt. Sie wohnen in einer ganzjährig bewohnten Wohnanlage: Bitte achten Sie auf die Ruhe der Nachbarschaft, insbesondere auf dem Balkon und in den Gemeinschaftsbereichen.",
    es: "Alojamiento para no fumadores: le rogamos que salga al exterior para fumar o vapear. Las fiestas y reuniones están estrictamente prohibidas. No se admiten mascotas. Se aloja en una residencia habitada todo el año: respete la tranquilidad del vecindario, especialmente en el balcón y en las zonas comunes.",
    it: "Alloggio per non fumatori: vi preghiamo di uscire all'esterno per fumare o svapare. Feste e serate sono severamente vietate. Gli animali domestici non sono ammessi. Soggiornate in un residence abitato tutto l'anno: vi preghiamo di rispettare la tranquillità del vicinato, in particolare sul balcone e nelle parti comuni.",
  },
  "Le local poubelles se trouve au sous-sol de la résidence. La petite clé qui l'ouvre se trouve dans la boîte à clés, avec le badge et la clé de l'appartement.\n🟡 Bac jaune : emballages et déchets recyclables\n⚫ Bac gris : ordures ménagères\nMerci de trier vos déchets et de refermer le local derrière vous.": {
    en: "The bin room is in the basement of the residence. The small key that opens it is in the key box, together with the badge and the apartment key.\n🟡 Yellow bin: packaging and recyclables\n⚫ Grey bin: general household waste\nPlease sort your waste and lock the room behind you.",
    de: "Der Müllraum befindet sich im Untergeschoss der Wohnanlage. Der kleine Schlüssel dafür liegt im Schlüsselkasten, zusammen mit dem Badge und dem Wohnungsschlüssel.\n🟡 Gelbe Tonne: Verpackungen und Wertstoffe\n⚫ Graue Tonne: Restmüll\nBitte trennen Sie Ihren Abfall und schließen Sie den Raum hinter sich wieder ab.",
    es: "El cuarto de basuras se encuentra en el sótano de la residencia. La pequeña llave que lo abre está en la caja de llaves, junto con el mando y la llave del apartamento.\n🟡 Contenedor amarillo: envases y residuos reciclables\n⚫ Contenedor gris: residuos domésticos\nLe rogamos que separe sus residuos y cierre el local al salir.",
    it: "Il locale rifiuti si trova nel seminterrato del residence. La piccola chiave che lo apre è nella cassetta delle chiavi, insieme al badge e alla chiave dell'appartamento.\n🟡 Bidone giallo: imballaggi e rifiuti riciclabili\n⚫ Bidone grigio: rifiuti indifferenziati\nVi preghiamo di differenziare i rifiuti e di richiudere il locale dietro di voi.",
  },
  "Balcon exposé sud-est": {
    en: "South-east facing balcony",
    de: "Nach Südosten ausgerichteter Balkon",
    es: "Balcón orientado al sureste",
    it: "Balcone esposto a sud-est",
  },
  "Chambre séparée (lit double)": {
    en: "Separate bedroom (double bed)",
    de: "Separates Schlafzimmer (Doppelbett)",
    es: "Dormitorio independiente (cama de matrimonio)",
    it: "Camera separata (letto matrimoniale)",
  },
  "Canapé-lit 1 place": {
    en: "Single sofa bed",
    de: "Schlafsofa für eine Person",
    es: "Sofá cama individual",
    it: "Divano letto singolo",
  },
  "Réfrigérateur & congélateur": {
    en: "Fridge & freezer",
    de: "Kühl- und Gefrierschrank",
    es: "Nevera y congelador",
    it: "Frigorifero e congelatore",
  },
  "Cafetière & bouilloire": {
    en: "Coffee maker & kettle",
    de: "Kaffeemaschine & Wasserkocher",
    es: "Cafetera y hervidor",
    it: "Macchina del caffè e bollitore",
  },
  "Salle de bains avec baignoire": {
    en: "Bathroom with bathtub",
    de: "Badezimmer mit Badewanne",
    es: "Cuarto de baño con bañera",
    it: "Bagno con vasca",
  },
  "Ascenseur": {
    en: "Lift",
    de: "Aufzug",
    es: "Ascensor",
    it: "Ascensore",
  },
  "Stationnement gratuit dans les rues adjacentes": {
    en: "Free parking in the nearby streets",
    de: "Kostenloses Parken in den angrenzenden Straßen",
    es: "Aparcamiento gratuito en las calles adyacentes",
    it: "Parcheggio gratuito nelle vie adiacenti",
  },
  "Borne de recharge véhicule électrique": {
    en: "Electric vehicle charging point",
    de: "Ladestation für Elektrofahrzeuge",
    es: "Punto de recarga para vehículos eléctricos",
    it: "Colonnina di ricarica per veicoli elettrici",
  },
  "Lit bébé sur demande": {
    en: "Cot available on request",
    de: "Babybett auf Anfrage",
    es: "Cuna bajo petición",
    it: "Lettino per neonati su richiesta",
  },
  "Faire la vaisselle, la ranger et vider les poubelles dans le local du sous-sol": {
    en: "Wash and put away the dishes, and empty the bins into the basement bin room",
    de: "Geschirr spülen und wegräumen, den Müll im Müllraum im Untergeschoss entsorgen",
    es: "Fregar y guardar la vajilla y vaciar las basuras en el cuarto del sótano",
    it: "Lavare e riporre le stoviglie e svuotare i rifiuti nel locale del seminterrato",
  },
  "Fermer les fenêtres et la porte du balcon, éteindre les lumières et baisser le chauffage": {
    en: "Close the windows and the balcony door, switch off the lights and turn the heating down",
    de: "Fenster und Balkontür schließen, Licht ausschalten und Heizung herunterdrehen",
    es: "Cerrar las ventanas y la puerta del balcón, apagar las luces y bajar la calefacción",
    it: "Chiudere le finestre e la porta del balcone, spegnere le luci e abbassare il riscaldamento",
  },
  "Fermer l'appartement à clé": {
    en: "Lock the apartment",
    de: "Die Wohnung abschließen",
    es: "Cerrar el apartamento con llave",
    it: "Chiudere a chiave l'appartamento",
  },
  "Rapporter le badge de la résidence, la clé de l'appartement et la clé du local poubelles dans la boîte à clés du 46 rue Caponière, puis brouiller le code": {
    en: "Return the residence badge, the apartment key and the bin room key to the key box at 46 rue Caponière, then scramble the code",
    de: "Den Badge der Wohnanlage, den Wohnungsschlüssel und den Schlüssel des Müllraums in den Schlüsselkasten in der 46 rue Caponière zurücklegen und den Code verstellen",
    es: "Devolver el mando de la residencia, la llave del apartamento y la llave del cuarto de basuras a la caja de llaves del 46 rue Caponière y descomponer el código",
    it: "Riportare il badge del residence, la chiave dell'appartamento e la chiave del locale rifiuti nella cassetta delle chiavi al 46 rue Caponière, poi azzerare il codice",
  },
  "Le Mémorial de Caen (~4 min)": {
    en: "The Caen Memorial (~4 min)",
    de: "Das Mémorial de Caen (~4 Min.)",
    es: "El Memorial de Caen (~4 min)",
    it: "Il Mémorial de Caen (~4 min)",
  },
  "Supérette Panier Sympa (~3 min)": {
    en: "Panier Sympa mini-market (~3 min)",
    de: "Mini-Supermarkt Panier Sympa (~3 Min.)",
    es: "Minimercado Panier Sympa (~3 min)",
    it: "Minimarket Panier Sympa (~3 min)",
  },
  "Square de Nashville (~2 min)": {
    en: "Square de Nashville garden (~2 min)",
    de: "Grünanlage Square de Nashville (~2 Min.)",
    es: "Jardín Square de Nashville (~2 min)",
    it: "Giardino Square de Nashville (~2 min)",
  },
  "Boulangerie La Folie's (~4 min)": {
    en: "La Folie's bakery (~4 min)",
    de: "Bäckerei La Folie's (~4 Min.)",
    es: "Panadería La Folie's (~4 min)",
    it: "Panetteria La Folie's (~4 min)",
  },
  "Arrêt de bus « Nashville » (~2 min)": {
    en: "\"Nashville\" bus stop (~2 min)",
    de: "Bushaltestelle „Nashville\" (~2 Min.)",
    es: "Parada de autobús «Nashville» (~2 min)",
    it: "Fermata dell'autobus «Nashville» (~2 min)",
  },
  "Parc de la Colline aux Oiseaux (~6 min)": {
    en: "Colline aux Oiseaux park (~6 min)",
    de: "Park Colline aux Oiseaux (~6 Min.)",
    es: "Parque de la Colline aux Oiseaux (~6 min)",
    it: "Parco della Colline aux Oiseaux (~6 min)",
  },
  "Hôpital privé Saint-Martin (~6 min)": {
    en: "Saint-Martin private hospital (~6 min)",
    de: "Privatklinik Saint-Martin (~6 Min.)",
    es: "Hospital privado Saint-Martin (~6 min)",
    it: "Ospedale privato Saint-Martin (~6 min)",
  },
  "Vous êtes dans le quartier de la Folie-Couvrechef, au nord-ouest de Caen : calme, résidentiel et très vert. Le Mémorial et le parc de la Colline aux Oiseaux sont juste en face. Le centre-ville, la gare, l'aéroport et la mer sont à une dizaine de minutes en voiture, et le périphérique est tout proche pour rayonner vers les plages du Débarquement.": {
    en: "You're in the Folie-Couvrechef district, north-west of Caen: quiet, residential and very green. The Memorial and the Colline aux Oiseaux park are right opposite. The city centre, the station, the airport and the sea are all around ten minutes away by car, and the ring road is close by for exploring the D-Day landing beaches.",
    de: "Sie wohnen im Viertel Folie-Couvrechef im Nordwesten von Caen: ruhig, von Wohnhäusern geprägt und sehr grün. Das Mémorial und der Park Colline aux Oiseaux liegen direkt gegenüber. Innenstadt, Bahnhof, Flughafen und Meer sind jeweils rund zehn Autominuten entfernt, und die Umgehungsstraße ist ganz in der Nähe, um die Landungsstrände zu erkunden.",
    es: "Se encuentra en el barrio de la Folie-Couvrechef, al noroeste de Caen: tranquilo, residencial y muy verde. El Memorial y el parque de la Colline aux Oiseaux están justo enfrente. El centro, la estación, el aeropuerto y el mar están a una decena de minutos en coche, y la circunvalación queda muy cerca para recorrer las playas del Desembarco.",
    it: "Vi trovate nel quartiere della Folie-Couvrechef, a nord-ovest di Caen: tranquillo, residenziale e molto verde. Il Mémorial e il parco della Colline aux Oiseaux sono proprio di fronte. Il centro città, la stazione, l'aeroporto e il mare distano una decina di minuti in auto, e la tangenziale è vicinissima per raggiungere le spiagge dello Sbarco.",
  },
  "Esplanade Général Eisenhower, juste en face du logement (~4 min à pied). Le grand musée pour la Paix : Seconde Guerre mondiale, Débarquement et Bataille de Normandie. L'incontournable de Caen. Tél. 02 31 06 06 45.": {
    en: "Esplanade Général Eisenhower, right opposite the apartment (~4 min on foot). The great museum for Peace: the Second World War, the D-Day landings and the Battle of Normandy. Caen's must-see. Tel. +33 2 31 06 06 45.",
    de: "Esplanade Général Eisenhower, direkt gegenüber der Wohnung (~4 Min. zu Fuß). Das große Museum für den Frieden: Zweiter Weltkrieg, Landung und Schlacht um die Normandie. Das Highlight von Caen. Tel. +33 2 31 06 06 45.",
    es: "Esplanade Général Eisenhower, justo enfrente del alojamiento (~4 min a pie). El gran museo por la Paz: Segunda Guerra Mundial, Desembarco y Batalla de Normandía. Imprescindible en Caen. Tel. +33 2 31 06 06 45.",
    it: "Esplanade Général Eisenhower, proprio di fronte all'alloggio (~4 min a piedi). Il grande museo per la Pace: Seconda guerra mondiale, Sbarco e Battaglia di Normandia. L'imperdibile di Caen. Tel. +33 2 31 06 06 45.",
  },
  "Arromanches et ses musées, sur la Côte de Nacre : le D-Day à 30–45 min de route. Le périphérique tout proche facilite le trajet.": {
    en: "Arromanches and its museums, on the Côte de Nacre: D-Day history 30–45 min away by road. The nearby ring road makes the trip easy.",
    de: "Arromanches und seine Museen an der Côte de Nacre: der D-Day 30–45 Autominuten entfernt. Die nahe Umgehungsstraße erleichtert die Fahrt.",
    es: "Arromanches y sus museos, en la Côte de Nacre: el Día D a 30–45 min en coche. La circunvalación, muy cerca, facilita el trayecto.",
    it: "Arromanches e i suoi musei, sulla Côte de Nacre: il D-Day a 30–45 min di strada. La tangenziale vicinissima rende il tragitto più semplice.",
  },
  "Dans l'enceinte du château : riche collection de peintures (XVᵉ–XXᵉ s.) et beau parc de sculptures. Entrée des collections permanentes gratuite. Tél. 02 31 30 47 60.": {
    en: "Inside the castle walls: a rich collection of paintings (15th–20th c.) and a lovely sculpture park. Free entry to the permanent collections. Tel. +33 2 31 30 47 60.",
    de: "Innerhalb der Burgmauern: eine reiche Gemäldesammlung (15.–20. Jh.) und ein schöner Skulpturenpark. Eintritt in die Dauerausstellung frei. Tel. +33 2 31 30 47 60.",
    es: "En el recinto del castillo: una rica colección de pintura (siglos XV–XX) y un bonito parque de esculturas. Entrada gratuita a las colecciones permanentes. Tel. +33 2 31 30 47 60.",
    it: "All'interno delle mura del castello: una ricca collezione di dipinti (XV–XX sec.) e un bel parco di sculture. Ingresso gratuito alle collezioni permanenti. Tel. +33 2 31 30 47 60.",
  },
  "Avenue de l'Amiral Mountbatten, à ~6 min à pied. Grand parc paysager de 17 ha : roseraie, labyrinthe, animaux de la ferme et grandes pelouses. Le voisin idéal, parfait en famille. Tél. 02 31 30 41 00.": {
    en: "Avenue de l'Amiral Mountbatten, ~6 min on foot. A 17-hectare landscaped park: rose garden, maze, farm animals and wide lawns. The perfect neighbour, ideal with children. Tel. +33 2 31 30 41 00.",
    de: "Avenue de l'Amiral Mountbatten, ~6 Min. zu Fuß. Ein 17 Hektar großer Landschaftspark: Rosengarten, Labyrinth, Bauernhoftiere und weite Rasenflächen. Der ideale Nachbar, perfekt für Familien. Tel. +33 2 31 30 41 00.",
    es: "Avenue de l'Amiral Mountbatten, a ~6 min a pie. Gran parque paisajístico de 17 ha: rosaleda, laberinto, animales de granja y amplias praderas. El vecino ideal, perfecto en familia. Tel. +33 2 31 30 41 00.",
    it: "Avenue de l'Amiral Mountbatten, a ~6 min a piedi. Grande parco paesaggistico di 17 ettari: roseto, labirinto, animali della fattoria e ampi prati. Il vicino ideale, perfetto in famiglia. Tel. +33 2 31 30 41 00.",
  },
  "Square de Nashville": {
    en: "Square de Nashville garden",
    de: "Grünanlage Square de Nashville",
    es: "Jardín Square de Nashville",
    it: "Giardino Square de Nashville",
  },
  "Le petit square du quartier, à deux pas de la résidence : quelques bancs et de la verdure pour souffler.": {
    en: "The little neighbourhood garden, a stone's throw from the building: a few benches and some greenery to catch your breath.",
    de: "Die kleine Grünanlage des Viertels, nur wenige Schritte entfernt: ein paar Bänke und etwas Grün zum Durchatmen.",
    es: "El pequeño jardín del barrio, a dos pasos de la residencia: algunos bancos y verde para respirar.",
    it: "Il piccolo giardino del quartiere, a due passi dal residence: qualche panchina e un po' di verde per riprendere fiato.",
  },
  "Jardin des Pétales": {
    en: "Jardin des Pétales garden",
    de: "Garten Jardin des Pétales",
    es: "Jardín des Pétales",
    it: "Giardino des Pétales",
  },
  "Jardin de quartier aux abords de la Colline aux Oiseaux, agréable pour une balade courte.": {
    en: "A neighbourhood garden on the edge of the Colline aux Oiseaux, pleasant for a short stroll.",
    de: "Ein Viertelgarten am Rand der Colline aux Oiseaux, angenehm für einen kurzen Spaziergang.",
    es: "Jardín de barrio junto a la Colline aux Oiseaux, agradable para un paseo corto.",
    it: "Giardino di quartiere ai margini della Colline aux Oiseaux, piacevole per una breve passeggiata.",
  },
  "Jardins des Bruyères": {
    en: "Jardins des Bruyères gardens",
    de: "Gärten Jardins des Bruyères",
    es: "Jardines des Bruyères",
    it: "Giardini des Bruyères",
  },
  "Espace vert calme au sud-ouest du parc de la Colline aux Oiseaux.": {
    en: "A quiet green space south-west of the Colline aux Oiseaux park.",
    de: "Eine ruhige Grünfläche südwestlich des Parks Colline aux Oiseaux.",
    es: "Zona verde tranquila al suroeste del parque de la Colline aux Oiseaux.",
    it: "Spazio verde tranquillo a sud-ovest del parco della Colline aux Oiseaux.",
  },
  "Jardin des Poètes": {
    en: "Jardin des Poètes garden",
    de: "Garten Jardin des Poètes",
    es: "Jardín des Poètes",
    it: "Giardino des Poètes",
  },
  "Petit jardin de quartier de la Folie-Couvrechef, au nord de la résidence.": {
    en: "A small neighbourhood garden in Folie-Couvrechef, north of the building.",
    de: "Ein kleiner Viertelgarten in Folie-Couvrechef, nördlich der Wohnanlage.",
    es: "Pequeño jardín de barrio de la Folie-Couvrechef, al norte de la residencia.",
    it: "Piccolo giardino di quartiere della Folie-Couvrechef, a nord del residence.",
  },
  "Vallée des Jardins": {
    en: "Vallée des Jardins park",
    de: "Park Vallée des Jardins",
    es: "Parque Vallée des Jardins",
    it: "Parco Vallée des Jardins",
  },
  "Vaste parc paysager de Caen, entre le quartier et le centre : rivière, ponts et grands arbres.": {
    en: "A vast landscaped park in Caen, between the neighbourhood and the centre: a stream, bridges and tall trees.",
    de: "Ein weitläufiger Landschaftspark in Caen, zwischen Viertel und Zentrum: Bach, Brücken und hohe Bäume.",
    es: "Amplio parque paisajístico de Caen, entre el barrio y el centro: arroyo, puentes y grandes árboles.",
    it: "Ampio parco paesaggistico di Caen, tra il quartiere e il centro: ruscello, ponti e grandi alberi.",
  },
  "Forteresse fondée par Guillaume le Conquérant vers 1060, l'une des plus vastes enceintes médiévales d'Europe. Remparts, jardins et belle vue sur la ville. Accès libre à l'enceinte, à ~10 min en voiture ou en bus. Tél. 02 31 30 47 60.": {
    en: "A fortress founded by William the Conqueror around 1060, one of the largest medieval enclosures in Europe. Ramparts, gardens and a fine view over the city. Free access to the grounds, ~10 min by car or bus. Tel. +33 2 31 30 47 60.",
    de: "Eine um 1060 von Wilhelm dem Eroberer gegründete Festung, eine der größten mittelalterlichen Anlagen Europas. Wehrmauern, Gärten und ein schöner Blick über die Stadt. Freier Zugang zum Gelände, ~10 Min. mit Auto oder Bus. Tel. +33 2 31 30 47 60.",
    es: "Fortaleza fundada por Guillermo el Conquistador hacia 1060, uno de los mayores recintos medievales de Europa. Murallas, jardines y bonitas vistas de la ciudad. Acceso libre al recinto, a ~10 min en coche o autobús. Tel. +33 2 31 30 47 60.",
    it: "Fortezza fondata da Guglielmo il Conquistatore intorno al 1060, una delle più vaste cinte medievali d'Europa. Bastioni, giardini e bella vista sulla città. Accesso libero alla cinta, a ~10 min in auto o autobus. Tel. +33 2 31 30 47 60.",
  },
  "Restaurant Linette": {
    en: "Linette restaurant",
    de: "Restaurant Linette",
    es: "Restaurante Linette",
    it: "Ristorante Linette",
  },
  "Rue Karl Probst — le restaurant le plus proche du logement (~3 min à pied).": {
    en: "Rue Karl Probst — the closest restaurant to the apartment (~3 min on foot).",
    de: "Rue Karl Probst – das nächstgelegene Restaurant (~3 Min. zu Fuß).",
    es: "Rue Karl Probst — el restaurante más cercano al alojamiento (~3 min a pie).",
    it: "Rue Karl Probst — il ristorante più vicino all'alloggio (~3 min a piedi).",
  },
  "Crêperie du quartier, à deux pas de la résidence : galettes et crêpes.": {
    en: "The neighbourhood crêperie, a stone's throw away: savoury galettes and sweet crêpes.",
    de: "Die Crêperie des Viertels, nur wenige Schritte entfernt: herzhafte Galettes und süße Crêpes.",
    es: "Crepería del barrio, a dos pasos de la residencia: galettes saladas y crepes dulces.",
    it: "Crêperie del quartiere, a due passi dal residence: galette salate e crêpe dolci.",
  },
  "Table de quartier, à quelques minutes à pied côté Colline aux Oiseaux.": {
    en: "A neighbourhood eatery, a few minutes' walk on the Colline aux Oiseaux side.",
    de: "Ein Lokal im Viertel, wenige Gehminuten Richtung Colline aux Oiseaux.",
    es: "Restaurante de barrio, a unos minutos a pie del lado de la Colline aux Oiseaux.",
    it: "Locale di quartiere, a pochi minuti a piedi verso la Colline aux Oiseaux.",
  },
  "Rue Alfred Kastler — restaurant du secteur, un peu plus à l'ouest.": {
    en: "Rue Alfred Kastler — a local restaurant, a little further west.",
    de: "Rue Alfred Kastler – ein Restaurant im Viertel, etwas weiter westlich.",
    es: "Rue Alfred Kastler — restaurante de la zona, un poco más al oeste.",
    it: "Rue Alfred Kastler — ristorante della zona, un po' più a ovest.",
  },
  "Brasserie Laurent": {
    en: "Brasserie Laurent",
    de: "Brasserie Laurent",
    es: "Brasserie Laurent",
    it: "Brasserie Laurent",
  },
  "Brasserie de cuisine française, vers la rue d'Authie.": {
    en: "A French brasserie, over towards rue d'Authie.",
    de: "Eine französische Brasserie, Richtung Rue d'Authie.",
    es: "Brasserie de cocina francesa, hacia la rue d'Authie.",
    it: "Brasserie di cucina francese, verso la rue d'Authie.",
  },
  "Rue du Chemin Vert — restaurant du quartier voisin, près de la Halle Molière.": {
    en: "Rue du Chemin Vert — a restaurant in the neighbouring district, near the Halle Molière.",
    de: "Rue du Chemin Vert – ein Restaurant im Nachbarviertel, nahe der Halle Molière.",
    es: "Rue du Chemin Vert — restaurante del barrio vecino, cerca de la Halle Molière.",
    it: "Rue du Chemin Vert — ristorante del quartiere vicino, vicino alla Halle Molière.",
  },
  "Kebabs et tacos à emporter, du côté de la Porte de l'Europe.": {
    en: "Kebabs and French tacos to take away, over by the Porte de l'Europe.",
    de: "Kebab und French Tacos zum Mitnehmen, in der Nähe der Porte de l'Europe.",
    es: "Kebabs y tacos para llevar, por la zona de la Porte de l'Europe.",
    it: "Kebab e tacos da asporto, dalle parti della Porte de l'Europe.",
  },
  "Porte de l'Europe — pizzas, pâtes, sandwichs et salades, sur place ou à emporter.": {
    en: "Porte de l'Europe — pizzas, pasta, sandwiches and salads, to eat in or take away.",
    de: "Porte de l'Europe – Pizza, Pasta, Sandwiches und Salate, zum Hieressen oder Mitnehmen.",
    es: "Porte de l'Europe — pizzas, pasta, bocadillos y ensaladas, para tomar allí o llevar.",
    it: "Porte de l'Europe — pizze, pasta, panini e insalate, sul posto o da asporto.",
  },
  "Kebab et grillades à emporter, quartier du Chemin Vert.": {
    en: "Kebabs and grills to take away, in the Chemin Vert district.",
    de: "Kebab und Gegrilltes zum Mitnehmen, im Viertel Chemin Vert.",
    es: "Kebab y parrilladas para llevar, barrio del Chemin Vert.",
    it: "Kebab e grigliate da asporto, quartiere del Chemin Vert.",
  },
  "Pizzeria du Chemin Vert, à côté de la Halle Molière.": {
    en: "A Chemin Vert pizzeria, next to the Halle Molière.",
    de: "Pizzeria im Chemin Vert, neben der Halle Molière.",
    es: "Pizzería del Chemin Vert, junto a la Halle Molière.",
    it: "Pizzeria del Chemin Vert, accanto alla Halle Molière.",
  },
  "Café de quartier, secteur Porte de l'Europe.": {
    en: "A neighbourhood café, in the Porte de l'Europe area.",
    de: "Ein Café im Viertel, Bereich Porte de l'Europe.",
    es: "Café de barrio, zona Porte de l'Europe.",
    it: "Caffè di quartiere, zona Porte de l'Europe.",
  },
  "Bar convivial, à côté du Carrefour Express de la Porte de l'Europe.": {
    en: "A friendly bar, next to the Carrefour Express at Porte de l'Europe.",
    de: "Eine gemütliche Bar, neben dem Carrefour Express an der Porte de l'Europe.",
    es: "Bar acogedor, junto al Carrefour Express de la Porte de l'Europe.",
    it: "Bar accogliente, accanto al Carrefour Express della Porte de l'Europe.",
  },
  "Café-restaurant dans l'enceinte du château, en centre-ville : jolie terrasse avec vue. Idéal en journée.": {
    en: "A café-restaurant within the castle walls, in the city centre: a lovely terrace with a view. Great during the day.",
    de: "Ein Café-Restaurant innerhalb der Burgmauern in der Innenstadt: schöne Terrasse mit Aussicht. Tagsüber ideal.",
    es: "Café-restaurante en el recinto del castillo, en el centro: bonita terraza con vistas. Ideal de día.",
    it: "Caffè-ristorante all'interno delle mura del castello, in centro città: bella terrazza panoramica. Ideale di giorno.",
  },
  "La boulangerie la plus proche (~4 min à pied) : pain frais et viennoiseries du matin.": {
    en: "The closest bakery (~4 min on foot): fresh bread and morning pastries.",
    de: "Die nächstgelegene Bäckerei (~4 Min. zu Fuß): frisches Brot und Gebäck am Morgen.",
    es: "La panadería más cercana (~4 min a pie): pan fresco y bollería por la mañana.",
    it: "La panetteria più vicina (~4 min a piedi): pane fresco e brioche del mattino.",
  },
  "Boulangerie-pâtisserie du quartier, au nord-ouest de la résidence.": {
    en: "A neighbourhood bakery and patisserie, north-west of the building.",
    de: "Bäckerei und Konditorei im Viertel, nordwestlich der Wohnanlage.",
    es: "Panadería-pastelería del barrio, al noroeste de la residencia.",
    it: "Panetteria-pasticceria del quartiere, a nord-ovest del residence.",
  },
  "Boulangerie du Chemin Vert": {
    en: "Chemin Vert bakery",
    de: "Bäckerei Chemin Vert",
    es: "Panadería del Chemin Vert",
    it: "Panetteria del Chemin Vert",
  },
  "Boulangerie du quartier voisin, près de la Halle Molière.": {
    en: "A bakery in the neighbouring district, near the Halle Molière.",
    de: "Bäckerei im Nachbarviertel, nahe der Halle Molière.",
    es: "Panadería del barrio vecino, cerca de la Halle Molière.",
    it: "Panetteria del quartiere vicino, vicino alla Halle Molière.",
  },
  "La Boucherie du Centre": {
    en: "La Boucherie du Centre butcher's",
    de: "Metzgerei La Boucherie du Centre",
    es: "Carnicería La Boucherie du Centre",
    it: "Macelleria La Boucherie du Centre",
  },
  "Boucherie-charcuterie, secteur Chemin Vert.": {
    en: "Butcher's and delicatessen, in the Chemin Vert area.",
    de: "Metzgerei und Feinkost, Bereich Chemin Vert.",
    es: "Carnicería y charcutería, zona Chemin Vert.",
    it: "Macelleria e salumeria, zona Chemin Vert.",
  },
  "La supérette la plus proche (~3 min à pied) : dépannage et courses de dernière minute.": {
    en: "The closest mini-market (~3 min on foot): for last-minute shopping and essentials.",
    de: "Der nächstgelegene Mini-Supermarkt (~3 Min. zu Fuß): für Notfälle und Last-Minute-Einkäufe.",
    es: "El minimercado más cercano (~3 min a pie): para imprevistos y compras de última hora.",
    it: "Il minimarket più vicino (~3 min a piedi): per imprevisti e spesa dell'ultimo minuto.",
  },
  "Supérette de la Porte de l'Europe, ouverte tard.": {
    en: "The Porte de l'Europe mini-market, open late.",
    de: "Mini-Supermarkt an der Porte de l'Europe, lange geöffnet.",
    es: "Minimercado de la Porte de l'Europe, abierto hasta tarde.",
    it: "Minimarket della Porte de l'Europe, aperto fino a tardi.",
  },
  "Primeur de la Porte de l'Europe : fruits, légumes et produits frais.": {
    en: "The greengrocer at Porte de l'Europe: fruit, vegetables and fresh produce.",
    de: "Obst- und Gemüsehändler an der Porte de l'Europe: Obst, Gemüse und frische Produkte.",
    es: "Frutería de la Porte de l'Europe: fruta, verdura y productos frescos.",
    it: "Fruttivendolo della Porte de l'Europe: frutta, verdura e prodotti freschi.",
  },
  "Supermarché pour les courses complètes, vers la rue d'Authie (~10 min à pied).": {
    en: "A supermarket for a full shop, over towards rue d'Authie (~10 min on foot).",
    de: "Supermarkt für den Großeinkauf, Richtung Rue d'Authie (~10 Min. zu Fuß).",
    es: "Supermercado para la compra completa, hacia la rue d'Authie (~10 min a pie).",
    it: "Supermercato per la spesa completa, verso la rue d'Authie (~10 min a piedi).",
  },
  "Supermarché discount, juste à côté du Super U.": {
    en: "A discount supermarket, right next to the Super U.",
    de: "Discount-Supermarkt, direkt neben dem Super U.",
    es: "Supermercado de descuento, justo al lado del Super U.",
    it: "Supermercato discount, proprio accanto al Super U.",
  },
  "Le petit pôle commerçant du quartier, à ~7 min à pied : supérette, primeur, café, restauration rapide et bureau de poste.": {
    en: "The neighbourhood's small shopping hub, ~7 min on foot: mini-market, greengrocer, café, fast food and post office.",
    de: "Das kleine Einkaufszentrum des Viertels, ~7 Min. zu Fuß: Mini-Supermarkt, Obsthändler, Café, Schnellrestaurant und Postamt.",
    es: "El pequeño polo comercial del barrio, a ~7 min a pie: minimercado, frutería, café, comida rápida y oficina de correos.",
    it: "Il piccolo polo commerciale del quartiere, a ~7 min a piedi: minimarket, fruttivendolo, caffè, fast food e ufficio postale.",
  },
  "Centre commercial du Chemin Vert : commerces de proximité, pharmacie et boucherie.": {
    en: "The Chemin Vert shopping centre: local shops, a pharmacy and a butcher's.",
    de: "Einkaufszentrum Chemin Vert: Nahversorger, Apotheke und Metzgerei.",
    es: "Centro comercial del Chemin Vert: comercios de proximidad, farmacia y carnicería.",
    it: "Centro commerciale del Chemin Vert: negozi di prossimità, farmacia e macelleria.",
  },
  "Bureau de poste Caen La Folie-Couvrechef": {
    en: "Caen La Folie-Couvrechef post office",
    de: "Postamt Caen La Folie-Couvrechef",
    es: "Oficina de correos Caen La Folie-Couvrechef",
    it: "Ufficio postale Caen La Folie-Couvrechef",
  },
  "Le bureau de poste du quartier, secteur Porte de l'Europe.": {
    en: "The neighbourhood post office, in the Porte de l'Europe area.",
    de: "Das Postamt des Viertels, Bereich Porte de l'Europe.",
    es: "La oficina de correos del barrio, zona Porte de l'Europe.",
    it: "L'ufficio postale del quartiere, zona Porte de l'Europe.",
  },
  "Galerie marchande moderne entre le port et la gare : boutiques, restaurants et cinéma. À ~12 min en voiture.": {
    en: "A modern shopping mall between the marina and the station: shops, restaurants and a cinema. ~12 min by car.",
    de: "Moderne Einkaufsgalerie zwischen Hafen und Bahnhof: Geschäfte, Restaurants und Kino. ~12 Min. mit dem Auto.",
    es: "Galería comercial moderna entre el puerto y la estación: tiendas, restaurantes y cine. A ~12 min en coche.",
    it: "Galleria commerciale moderna tra il porto e la stazione: negozi, ristoranti e cinema. A ~12 min in auto.",
  },
  "Arrêt de bus « Nashville »": {
    en: "\"Nashville\" bus stop",
    de: "Bushaltestelle „Nashville\"",
    es: "Parada de autobús «Nashville»",
    it: "Fermata dell'autobus «Nashville»",
  },
  "L'arrêt le plus proche du logement (~2 min à pied) — réseau Twisto, vers le centre-ville et la gare.": {
    en: "The closest stop to the apartment (~2 min on foot) — Twisto network, towards the city centre and the station.",
    de: "Die nächstgelegene Haltestelle (~2 Min. zu Fuß) – Twisto-Netz, Richtung Innenstadt und Bahnhof.",
    es: "La parada más cercana al alojamiento (~2 min a pie) — red Twisto, hacia el centro y la estación.",
    it: "La fermata più vicina all'alloggio (~2 min a piedi) — rete Twisto, verso il centro città e la stazione.",
  },
  "Arrêt de bus « Mémorial »": {
    en: "\"Mémorial\" bus stop",
    de: "Bushaltestelle „Mémorial\"",
    es: "Parada de autobús «Mémorial»",
    it: "Fermata dell'autobus «Mémorial»",
  },
  "Arrêt desservant le Mémorial de Caen, à ~4 min à pied.": {
    en: "The stop serving the Caen Memorial, ~4 min on foot.",
    de: "Haltestelle am Mémorial de Caen, ~4 Min. zu Fuß.",
    es: "Parada que da servicio al Memorial de Caen, a ~4 min a pie.",
    it: "Fermata che serve il Mémorial de Caen, a ~4 min a piedi.",
  },
  "Arrêt de bus « Colline aux Oiseaux »": {
    en: "\"Colline aux Oiseaux\" bus stop",
    de: "Bushaltestelle „Colline aux Oiseaux\"",
    es: "Parada de autobús «Colline aux Oiseaux»",
    it: "Fermata dell'autobus «Colline aux Oiseaux»",
  },
  "Arrêt côté parc, à ~4 min à pied.": {
    en: "The stop on the park side, ~4 min on foot.",
    de: "Haltestelle auf der Parkseite, ~4 Min. zu Fuß.",
    es: "Parada del lado del parque, a ~4 min a pie.",
    it: "Fermata sul lato del parco, a ~4 min a piedi.",
  },
  "Arrêt de tram « Calvaire Saint-Pierre »": {
    en: "\"Calvaire Saint-Pierre\" tram stop",
    de: "Straßenbahnhaltestelle „Calvaire Saint-Pierre\"",
    es: "Parada de tranvía «Calvaire Saint-Pierre»",
    it: "Fermata del tram «Calvaire Saint-Pierre»",
  },
  "L'arrêt de tram le plus proche (~1,6 km) : la ligne file vers le centre, la gare et les campus. Le bus reste le plus pratique depuis le logement.": {
    en: "The closest tram stop (~1.6 km): the line runs to the centre, the station and the campuses. The bus is still the handiest option from the apartment.",
    de: "Die nächstgelegene Straßenbahnhaltestelle (~1,6 km): Die Linie führt ins Zentrum, zum Bahnhof und zu den Universitäten. Von der Wohnung aus ist der Bus jedoch praktischer.",
    es: "La parada de tranvía más cercana (~1,6 km): la línea va al centro, a la estación y a los campus. Desde el alojamiento, el autobús sigue siendo lo más práctico.",
    it: "La fermata del tram più vicina (~1,6 km): la linea porta al centro, alla stazione e ai campus. Dall'alloggio l'autobus resta la soluzione più pratica.",
  },
  "Le réseau de l'agglomération : 3 lignes de tram et de nombreux bus. Horaires, plan et tickets sur l'appli Twisto ou aux distributeurs des arrêts.": {
    en: "The metropolitan network: 3 tram lines and many bus routes. Timetables, maps and tickets on the Twisto app or from the machines at the stops.",
    de: "Das Netz der Agglomeration: 3 Straßenbahnlinien und zahlreiche Buslinien. Fahrpläne, Netzplan und Tickets über die Twisto-App oder an den Automaten der Haltestellen.",
    es: "La red de la aglomeración: 3 líneas de tranvía y numerosos autobuses. Horarios, plano y billetes en la app Twisto o en las máquinas de las paradas.",
    it: "La rete dell'area urbana: 3 linee di tram e numerosi autobus. Orari, mappa e biglietti sull'app Twisto o ai distributori delle fermate.",
  },
  "Liaisons directes vers Paris Saint-Lazare (~2h). À ~10 min en voiture.": {
    en: "Direct services to Paris Saint-Lazare (~2 hrs). ~10 min by car.",
    de: "Direktverbindungen nach Paris Saint-Lazare (~2 Std.). ~10 Min. mit dem Auto.",
    es: "Enlaces directos con París Saint-Lazare (~2 h). A ~10 min en coche.",
    it: "Collegamenti diretti per Parigi Saint-Lazare (~2 ore). A ~10 min in auto.",
  },
  "À l'ouest de la ville, tout proche par le périphérique : vols intérieurs et saisonniers.": {
    en: "West of the city, very close via the ring road: domestic and seasonal flights.",
    de: "Westlich der Stadt, über die Umgehungsstraße ganz nah: Inlands- und Saisonflüge.",
    es: "Al oeste de la ciudad, muy cerca por la circunvalación: vuelos nacionales y estacionales.",
    it: "A ovest della città, vicinissimo tramite la tangenziale: voli nazionali e stagionali.",
  },
  "Multiplexe au centre commercial Les Rives de l'Orne, près du port et de la gare : films récents.": {
    en: "A multiplex at the Les Rives de l'Orne shopping centre, near the marina and the station: latest releases.",
    de: "Multiplex im Einkaufszentrum Les Rives de l'Orne, nahe Hafen und Bahnhof: aktuelle Filme.",
    es: "Multicine en el centro comercial Les Rives de l'Orne, cerca del puerto y de la estación: estrenos.",
    it: "Multisala al centro commerciale Les Rives de l'Orne, vicino al porto e alla stazione: film recenti.",
  },
  "Cinéma art & essai emblématique de Caen, 6 avenue Sainte-Thérèse, à l'est de la ville.": {
    en: "Caen's iconic arthouse cinema, 6 avenue Sainte-Thérèse, east of the city.",
    de: "Das legendäre Programmkino von Caen, 6 avenue Sainte-Thérèse, im Osten der Stadt.",
    es: "Emblemático cine de arte y ensayo de Caen, 6 avenue Sainte-Thérèse, al este de la ciudad.",
    it: "Lo storico cinema d'essai di Caen, 6 avenue Sainte-Thérèse, a est della città.",
  },
  "L'épicentre de la vie nocturne caennaise : bars et pubs à la suite, en centre-ville (~10 min en voiture).": {
    en: "The epicentre of Caen's nightlife: bar after bar and pub after pub, in the city centre (~10 min by car).",
    de: "Das Zentrum des Nachtlebens von Caen: Bars und Pubs in Reihe, in der Innenstadt (~10 Min. mit dem Auto).",
    es: "El epicentro de la vida nocturna de Caen: bares y pubs uno tras otro, en el centro (~10 min en coche).",
    it: "L'epicentro della vita notturna di Caen: bar e pub uno dopo l'altro, in centro città (~10 min in auto).",
  },
  "Les terrasses du port (Quai Vendeuvre)": {
    en: "The marina terraces (Quai Vendeuvre)",
    de: "Die Terrassen am Hafen (Quai Vendeuvre)",
    es: "Las terrazas del puerto (Quai Vendeuvre)",
    it: "Le terrazze del porto (Quai Vendeuvre)",
  },
  "Discothèque sur le port, 32 quai Vendeuvre : la boîte de nuit du centre, généralement ouverte du jeudi au samedi.": {
    en: "A nightclub on the marina, 32 quai Vendeuvre: the city centre club, usually open Thursday to Saturday.",
    de: "Diskothek am Hafen, 32 quai Vendeuvre: der Club der Innenstadt, meist von Donnerstag bis Samstag geöffnet.",
    es: "Discoteca en el puerto, 32 quai Vendeuvre: la sala del centro, generalmente abierta de jueves a sábado.",
    it: "Discoteca sul porto, 32 quai Vendeuvre: il locale notturno del centro, di solito aperto dal giovedì al sabato.",
  },
  "Pharmacie de La Folie-Couvrechef": {
    en: "La Folie-Couvrechef pharmacy",
    de: "Apotheke La Folie-Couvrechef",
    es: "Farmacia de La Folie-Couvrechef",
    it: "Farmacia di La Folie-Couvrechef",
  },
  "La pharmacie la plus proche du logement (~7 min à pied), secteur Porte de l'Europe. Pharmacie de garde : composez le 3237.": {
    en: "The closest pharmacy to the apartment (~7 min on foot), in the Porte de l'Europe area. For the on-duty pharmacy, dial 3237.",
    de: "Die nächstgelegene Apotheke (~7 Min. zu Fuß), Bereich Porte de l'Europe. Notdienstapotheke: Wählen Sie 3237.",
    es: "La farmacia más cercana al alojamiento (~7 min a pie), zona Porte de l'Europe. Farmacia de guardia: marque el 3237.",
    it: "La farmacia più vicina all'alloggio (~7 min a piedi), zona Porte de l'Europe. Farmacia di turno: componete il 3237.",
  },
  "Pharmacie de la Halle Molière, quartier du Chemin Vert.": {
    en: "The Halle Molière pharmacy, in the Chemin Vert district.",
    de: "Apotheke in der Halle Molière, Viertel Chemin Vert.",
    es: "Farmacia de la Halle Molière, barrio del Chemin Vert.",
    it: "Farmacia della Halle Molière, quartiere del Chemin Vert.",
  },
  "Pharmacie du Chemin Vert": {
    en: "Chemin Vert pharmacy",
    de: "Apotheke Chemin Vert",
    es: "Farmacia del Chemin Vert",
    it: "Farmacia del Chemin Vert",
  },
  "Autre pharmacie du quartier voisin, rue du Chemin Vert.": {
    en: "Another pharmacy in the neighbouring district, rue du Chemin Vert.",
    de: "Eine weitere Apotheke im Nachbarviertel, Rue du Chemin Vert.",
    es: "Otra farmacia del barrio vecino, rue du Chemin Vert.",
    it: "Un'altra farmacia del quartiere vicino, rue du Chemin Vert.",
  },
  "Hôpital privé Saint-Martin": {
    en: "Saint-Martin private hospital",
    de: "Privatklinik Saint-Martin",
    es: "Hospital privado Saint-Martin",
    it: "Ospedale privato Saint-Martin",
  },
  "L'établissement de santé le plus proche, à ~6 min à pied du logement (urgences privées). Tél. 02 31 15 51 51.": {
    en: "The closest healthcare facility, ~6 min on foot from the apartment (private emergency department). Tel. +33 2 31 15 51 51.",
    de: "Die nächstgelegene Gesundheitseinrichtung, ~6 Min. zu Fuß von der Wohnung (private Notaufnahme). Tel. +33 2 31 15 51 51.",
    es: "El centro sanitario más cercano, a ~6 min a pie del alojamiento (urgencias privadas). Tel. +33 2 31 15 51 51.",
    it: "La struttura sanitaria più vicina, a ~6 min a piedi dall'alloggio (pronto soccorso privato). Tel. +33 2 31 15 51 51.",
  },
  "Centre hospitalier universitaire (urgences), secteur Côte de Nacre, à ~10 min en voiture. Tél. 02 31 06 31 06.": {
    en: "University hospital (A&E), Côte de Nacre area, ~10 min by car. Tel. +33 2 31 06 31 06.",
    de: "Universitätsklinikum (Notaufnahme), Bereich Côte de Nacre, ~10 Min. mit dem Auto. Tel. +33 2 31 06 31 06.",
    es: "Hospital universitario (urgencias), zona Côte de Nacre, a ~10 min en coche. Tel. +33 2 31 06 31 06.",
    it: "Ospedale universitario (pronto soccorso), zona Côte de Nacre, a ~10 min in auto. Tel. +33 2 31 06 31 06.",
  },
  "Cabinet médical de la Folie-Couvrechef": {
    en: "Folie-Couvrechef doctors' surgery",
    de: "Arztpraxis Folie-Couvrechef",
    es: "Consultorio médico de la Folie-Couvrechef",
    it: "Ambulatorio medico della Folie-Couvrechef",
  },
  "Médecins généralistes du quartier (Dr Fromager, Dr Schaeffer), à ~5 min à pied.": {
    en: "Local GPs (Dr Fromager, Dr Schaeffer), ~5 min on foot.",
    de: "Hausärzte im Viertel (Dr. Fromager, Dr. Schaeffer), ~5 Min. zu Fuß.",
    es: "Médicos de familia del barrio (Dr. Fromager, Dr. Schaeffer), a ~5 min a pie.",
    it: "Medici di base del quartiere (Dr. Fromager, Dr. Schaeffer), a ~5 min a piedi.",
  },
  "Laverie du Chemin Vert": {
    en: "Chemin Vert launderette",
    de: "Waschsalon Chemin Vert",
    es: "Lavandería del Chemin Vert",
    it: "Lavanderia del Chemin Vert",
  },
  "Laverie automatique du quartier voisin, rue du Chemin Vert.": {
    en: "A self-service launderette in the neighbouring district, rue du Chemin Vert.",
    de: "Waschsalon im Nachbarviertel, Rue du Chemin Vert.",
    es: "Lavandería automática del barrio vecino, rue du Chemin Vert.",
    it: "Lavanderia automatica del quartiere vicino, rue du Chemin Vert.",
  },
  "Avenue de la 1ʳᵉ Armée Française — laverie automatique, à ~5 min en voiture.": {
    en: "Avenue de la 1ʳᵉ Armée Française — a self-service launderette, ~5 min by car.",
    de: "Avenue de la 1ʳᵉ Armée Française – Waschsalon, ~5 Min. mit dem Auto.",
    es: "Avenue de la 1ʳᵉ Armée Française — lavandería automática, a ~5 min en coche.",
    it: "Avenue de la 1ʳᵉ Armée Française — lavanderia automatica, a ~5 min in auto.",
  },
  "Vous avez la chance d'avoir le Mémorial de Caen juste en face : réservez-y votre matinée, c'est l'un des plus beaux musées d'histoire de France. Prolongez ensuite par le parc de la Colline aux Oiseaux, à deux pas — sa roseraie et son labyrinthe sont magnifiques aux beaux jours, et l'entrée est gratuite. Et pour les gourmands, goûtez les tripes à la mode de Caen, la spécialité locale !": {
    en: "You're lucky enough to have the Caen Memorial right opposite: set aside a morning for it, it's one of the finest history museums in France. Then carry on to the Colline aux Oiseaux park just next door — its rose garden and maze are glorious in fine weather, and entry is free. And if you like your food, try tripes à la mode de Caen, the local speciality!",
    de: "Sie haben das Glück, das Mémorial de Caen direkt gegenüber zu haben: Nehmen Sie sich einen Vormittag dafür Zeit, es ist eines der schönsten Geschichtsmuseen Frankreichs. Anschließend geht es weiter in den Park Colline aux Oiseaux gleich nebenan – Rosengarten und Labyrinth sind bei schönem Wetter herrlich, und der Eintritt ist frei. Und für Feinschmecker: Probieren Sie die Tripes à la mode de Caen, die lokale Spezialität!",
    es: "Tiene la suerte de tener el Memorial de Caen justo enfrente: resérvele una mañana, es uno de los mejores museos de historia de Francia. Continúe después por el parque de la Colline aux Oiseaux, a dos pasos: su rosaleda y su laberinto son magníficos con buen tiempo, y la entrada es gratuita. Y para los golosos, ¡pruebe los tripes à la mode de Caen, la especialidad local!",
    it: "Avete la fortuna di avere il Mémorial de Caen proprio di fronte: dedicategli una mattinata, è uno dei più bei musei di storia di Francia. Proseguite poi con il parco della Colline aux Oiseaux, a due passi: il roseto e il labirinto sono magnifici con il bel tempo, e l'ingresso è gratuito. E per i golosi, assaggiate le tripes à la mode de Caen, la specialità locale!",
  },
  "Nous restons disponibles à tout moment via la conversation de votre plateforme de réservation (Airbnb ou Booking) : n'hésitez pas à nous écrire pour la moindre question.": {
    en: "We're available at any time through the message thread on your booking platform (Airbnb or Booking): don't hesitate to write to us with the smallest question.",
    de: "Wir sind jederzeit über den Chat Ihrer Buchungsplattform (Airbnb oder Booking) erreichbar: Schreiben Sie uns gern bei der kleinsten Frage.",
    es: "Estamos disponibles en todo momento a través del chat de su plataforma de reserva (Airbnb o Booking): no dude en escribirnos ante la menor duda.",
    it: "Siamo sempre disponibili tramite la conversazione della vostra piattaforma di prenotazione (Airbnb o Booking): non esitate a scriverci per qualsiasi domanda.",
  },
  "Plaques tactiles":
    {
      en: "Touch-control hob",
      de: "Touch-Kochfeld",
      es: "Placa táctil",
      it: "Piano cottura touch",
    },
  "Canapé-lit":
    {
      en: "Sofa bed",
      de: "Schlafsofa",
      es: "Sofá cama",
      it: "Divano letto",
    },
  "Machine Nespresso (capsules fournies)":
    {
      en: "Nespresso machine (capsules provided)",
      de: "Nespresso-Maschine (Kapseln inklusive)",
      es: "Cafetera Nespresso (cápsulas incluidas)",
      it: "Macchina Nespresso (capsule fornite)",
    },
  "Sur demande, vous pouvez laisser vos bagages dans le logement (avant l'arrivée ou après le départ) — pensez simplement à bien remettre la clé dans la boîte à clé en repartant.":
    {
      en: "On request, you can leave your luggage in the property (before check-in or after check-out) — just remember to put the key back in the key box when you leave.",
      de: "Auf Anfrage können Sie Ihr Gepäck in der Unterkunft lassen (vor der Anreise oder nach der Abreise) — denken Sie nur daran, den Schlüssel beim Verlassen wieder in den Schlüsselkasten zu legen.",
      es: "Bajo petición, puede dejar su equipaje en el alojamiento (antes de la llegada o después de la salida) — solo recuerde volver a dejar la llave en la caja al marcharse.",
      it: "Su richiesta, potete lasciare i bagagli nell'alloggio (prima dell'arrivo o dopo la partenza) — ricordatevi solo di rimettere la chiave nella cassetta quando partite.",
    },
  "Les poubelles sont à déposer rue Froide (le camion passe tous les jours) et non dans la rue de la Monnaie.\nBorne à verre la plus proche : 9 rue du Tour de Terre.":
    {
      en: "Bins should be taken out on Rue Froide (the truck comes every day), not on Rue de la Monnaie.\nNearest glass container: 9 Rue du Tour de Terre.",
      de: "Der Müll ist in der Rue Froide bereitzustellen (die Müllabfuhr kommt täglich), nicht in der Rue de la Monnaie.\nNächster Glascontainer: 9 Rue du Tour de Terre.",
      es: "La basura debe dejarse en la rue Froide (el camión pasa todos los días), no en la rue de la Monnaie.\nContenedor de vidrio más cercano: 9 rue du Tour de Terre.",
      it: "I rifiuti vanno depositati in rue Froide (il camion passa tutti i giorni) e non in rue de la Monnaie.\nContenitore del vetro più vicino: 9 rue du Tour de Terre.",
    },
  "Sortir les poubelles rue Froide (pas dans la rue de la Monnaie)":
    {
      en: "Take the bins out on Rue Froide (not on Rue de la Monnaie)",
      de: "Den Müll in der Rue Froide bereitstellen (nicht in der Rue de la Monnaie)",
      es: "Sacar la basura en la rue Froide (no en la rue de la Monnaie)",
      it: "Portare i rifiuti in rue Froide (non in rue de la Monnaie)",
    },
  "L'appartement accueille 3 personnes :\n• la chambre dispose d'un lit double ;\n• le séjour dispose d'un canapé-lit 1 place.\n\nLes draps sont fournis pour ces deux couchages. Un matelas d'appoint 1 place est également rangé sous le lit de la chambre : il peut dépanner, mais les draps ne sont pas fournis pour celui-ci — pensez à apporter les vôtres si vous souhaitez l'utiliser.\n\nLa vidéo ci-dessous montre comment déplier et replier le canapé-lit du séjour.":
    {
      en: "The apartment sleeps 3:\n• the bedroom has a double bed;\n• the living room has a single sofa bed.\n\nSheets are provided for both of these. A spare single mattress is also stored under the bedroom bed: it can help in a pinch, but sheets are not provided for it — bring your own if you'd like to use it.\n\nThe video below shows how to unfold and fold the living-room sofa bed.",
      de: "Die Wohnung bietet Platz für 3 Personen:\n• das Schlafzimmer hat ein Doppelbett;\n• das Wohnzimmer hat ein Einzel-Schlafsofa.\n\nFür beide wird Bettwäsche gestellt. Unter dem Bett im Schlafzimmer liegt zudem eine zusätzliche Einzelmatratze: sie hilft im Notfall, doch dafür wird keine Bettwäsche gestellt — bringen Sie Ihre eigene mit, wenn Sie sie nutzen möchten.\n\nDas Video unten zeigt, wie man das Schlafsofa im Wohnzimmer aus- und wieder einklappt.",
      es: "El apartamento aloja a 3 personas:\n• el dormitorio dispone de una cama doble;\n• el salón dispone de un sofá cama individual.\n\nLas sábanas están incluidas para ambos. Bajo la cama del dormitorio hay también un colchón supletorio individual: puede sacar de un apuro, pero no se incluyen sábanas para este — traiga las suyas si desea usarlo.\n\nEl vídeo a continuación muestra cómo desplegar y plegar el sofá cama del salón.",
      it: "L'appartamento ospita 3 persone:\n• la camera dispone di un letto matrimoniale;\n• il soggiorno dispone di un divano letto singolo.\n\nLe lenzuola sono fornite per entrambi. Sotto il letto della camera è riposto anche un materasso singolo aggiuntivo: può tornare utile, ma per questo le lenzuola non sono fornite — portate le vostre se desiderate usarlo.\n\nIl video qui sotto mostra come aprire e richiudere il divano letto del soggiorno.",
    },
  "La cuisine, séparée du séjour, est entièrement équipée : un four, une plaque de cuisson vitrocéramique, un réfrigérateur, un congélateur, un micro-ondes, une bouilloire, une cafetière et un grille-pain, ainsi que la vaisselle, les couverts, les verres à vin et tout le nécessaire de cuisine (casseroles, poêles, huile, sel et poivre). Une table à manger vous attend pour les repas.":
    {
      en: "The kitchen, separate from the living room, is fully equipped: an oven, a ceramic hob, a fridge, a freezer, a microwave, a kettle, a coffee maker and a toaster, plus crockery, cutlery, wine glasses and all the kitchen essentials (pots, pans, oil, salt and pepper). A dining table awaits you for meals.",
      de: "Die vom Wohnzimmer getrennte Küche ist voll ausgestattet: ein Backofen, ein Glaskeramik-Kochfeld, ein Kühlschrank, ein Gefrierschrank, eine Mikrowelle, ein Wasserkocher, eine Kaffeemaschine und ein Toaster, dazu Geschirr, Besteck, Weingläser und die gesamte Küchenausstattung (Töpfe, Pfannen, Öl, Salz und Pfeffer). Ein Esstisch erwartet Sie für die Mahlzeiten.",
      es: "La cocina, separada del salón, está totalmente equipada: un horno, una placa vitrocerámica, un frigorífico, un congelador, un microondas, un hervidor, una cafetera y una tostadora, además de la vajilla, los cubiertos, las copas de vino y todo lo necesario de cocina (ollas, sartenes, aceite, sal y pimienta). Una mesa de comedor le espera para las comidas.",
      it: "La cucina, separata dal soggiorno, è completamente attrezzata: un forno, un piano cottura in vetroceramica, un frigorifero, un congelatore, un microonde, un bollitore, una caffettiera e un tostapane, oltre a stoviglie, posate, calici da vino e tutto il necessario da cucina (pentole, padelle, olio, sale e pepe). Un tavolo da pranzo vi attende per i pasti.",
    },
  "🔥 Four":
    {
      en: "🔥 Oven",
      de: "🔥 Backofen",
      es: "🔥 Horno",
      it: "🔥 Forno",
    },
  "Le four est électrique et se pilote avec deux boutons et un afficheur central.\n\n1. Réglez le THERMOSTAT (bouton de gauche) sur la température souhaitée (de 50° à 250°) : le voyant rouge « marche » s'allume.\n2. Réglez le SÉLECTEUR (bouton de droite) sur le mode de cuisson voulu : « pâtisseries / poissons », « flans / tartes aux fruits », « grillades / tournebroche » ou « maintien au chaud ». Sur « 0 », le four est éteint.\n3. L'afficheur central sert de minuteur et d'horloge : avec la touche « sélection » et les touches + / −, vous pouvez régler un minuteur (facultatif).\n\nPensez à bien remettre les deux boutons sur « 0 » après utilisation.":
    {
      en: "The oven is electric and is controlled with two knobs and a central display.\n\n1. Set the THERMOSTAT (left knob) to the temperature you want (from 50° to 250°): the red “on” light comes on.\n2. Set the SELECTOR (right knob) to the cooking mode you want: “pastries / fish”, “flans / fruit tarts”, “grilling / rotisserie” or “keep warm”. On “0”, the oven is off.\n3. The central display works as a timer and clock: with the “select” button and the + / − keys, you can set a timer (optional).\n\nRemember to turn both knobs back to “0” after use.",
      de: "Der Backofen ist elektrisch und wird mit zwei Drehknöpfen und einer zentralen Anzeige bedient.\n\n1. Stellen Sie den THERMOSTAT (linker Knopf) auf die gewünschte Temperatur (von 50° bis 250°): die rote „marche“-Leuchte geht an.\n2. Stellen Sie den WÄHLER (rechter Knopf) auf die gewünschte Garart: „Gebäck / Fisch“, „Flan / Obstkuchen“, „Grillen / Drehspieß“ oder „Warmhalten“. Auf „0“ ist der Ofen aus.\n3. Die zentrale Anzeige dient als Timer und Uhr: mit der Taste „sélection“ und den Tasten + / − können Sie einen Timer stellen (optional).\n\nDenken Sie daran, beide Knöpfe nach Gebrauch wieder auf „0“ zu stellen.",
      es: "El horno es eléctrico y se maneja con dos mandos y una pantalla central.\n\n1. Ponga el TERMOSTATO (mando izquierdo) en la temperatura deseada (de 50° a 250°): se enciende el piloto rojo “marche”.\n2. Ponga el SELECTOR (mando derecho) en el modo de cocción deseado: “pastelería / pescado”, “flanes / tartas de fruta”, “parrilla / asador” o “mantener caliente”. En “0”, el horno está apagado.\n3. La pantalla central funciona como temporizador y reloj: con el botón “sélection” y las teclas + / − puede programar un temporizador (opcional).\n\nRecuerde volver a poner ambos mandos en “0” después de usarlo.",
      it: "Il forno è elettrico e si comanda con due manopole e un display centrale.\n\n1. Regolate il TERMOSTATO (manopola di sinistra) sulla temperatura desiderata (da 50° a 250°): la spia rossa “marche” si accende.\n2. Regolate il SELETTORE (manopola di destra) sulla modalità di cottura desiderata: “pasticceria / pesce”, “flan / crostate di frutta”, “griglia / girarrosto” o “mantenimento in caldo”. Su “0”, il forno è spento.\n3. Il display centrale funge da timer e orologio: con il tasto “sélection” e i tasti + / − potete impostare un timer (facoltativo).\n\nRicordatevi di riportare entrambe le manopole su “0” dopo l'uso.",
    },
  "La plaque est vitrocéramique, à commandes tactiles (pas de bouton à tourner).\n\n1. Effleurez la touche marche/arrêt pour activer la plaque.\n2. Sélectionnez la zone de cuisson, puis réglez la puissance avec les touches + et −.\n3. Pour éteindre, ramenez la puissance à « 0 » ou appuyez sur la touche marche/arrêt.\n\nUne sécurité enfant (cadenas) peut verrouiller les commandes : maintenez la touche cadenas appuyée pour déverrouiller. La vidéo ci-dessous montre le fonctionnement.":
    {
      en: "The hob is ceramic, with touch controls (no knobs to turn).\n\n1. Tap the on/off key to switch the hob on.\n2. Select the cooking zone, then set the power with the + and − keys.\n3. To switch off, bring the power back to “0” or press the on/off key.\n\nA child lock (padlock) can lock the controls: hold the padlock key down to unlock. The video below shows how it works.",
      de: "Das Kochfeld ist aus Glaskeramik, mit Sensortasten (keine Drehknöpfe).\n\n1. Berühren Sie die Ein/Aus-Taste, um das Kochfeld einzuschalten.\n2. Wählen Sie die Kochzone und stellen Sie die Leistung mit den Tasten + und − ein.\n3. Zum Ausschalten die Leistung wieder auf „0“ bringen oder die Ein/Aus-Taste drücken.\n\nEine Kindersicherung (Schloss) kann die Bedienung sperren: Halten Sie die Schloss-Taste gedrückt, um zu entsperren. Das Video unten zeigt die Bedienung.",
      es: "La placa es vitrocerámica, con mandos táctiles (sin mandos que girar).\n\n1. Toque la tecla de encendido/apagado para activar la placa.\n2. Seleccione la zona de cocción y ajuste la potencia con las teclas + y −.\n3. Para apagar, baje la potencia a “0” o pulse la tecla de encendido/apagado.\n\nUn bloqueo infantil (candado) puede bloquear los mandos: mantenga pulsada la tecla del candado para desbloquear. El vídeo a continuación muestra el funcionamiento.",
      it: "Il piano cottura è in vetroceramica, con comandi touch (nessuna manopola da girare).\n\n1. Sfiorate il tasto on/off per attivare il piano.\n2. Selezionate la zona di cottura, poi regolate la potenza con i tasti + e −.\n3. Per spegnere, riportate la potenza a “0” o premete il tasto on/off.\n\nUna sicurezza bambini (lucchetto) può bloccare i comandi: tenete premuto il tasto del lucchetto per sbloccare. Il video qui sotto mostra il funzionamento.",
    },
  "Deux télécommandes sont nécessaires : la télécommande Samsung (noire, marquée « SAMSUNG ») pour l'écran, et la télécommande Free (grise, logo « free ») pour la Freebox.\n\n1. Allumez le téléviseur avec le bouton rouge, en haut à gauche de la télécommande Samsung.\n2. Appuyez sur le bouton « SOURCE » (en haut à droite de la télécommande Samsung) et sélectionnez « HDMI2/DVI ».\n3. Allumez la Freebox avec la télécommande grise « free » (bouton de mise en marche en haut à droite).\n4. Utilisez ensuite la télécommande « free » pour changer de chaîne, régler le volume et naviguer dans Freebox TV.\n\nSi l'écran affiche « Pas de signal », vérifiez que la source est bien sur « HDMI2/DVI » et que la Freebox est allumée.":
    {
      en: "Two remotes are needed: the Samsung remote (black, marked “SAMSUNG”) for the screen, and the Free remote (grey, “free” logo) for the Freebox.\n\n1. Turn on the TV with the red button, top left of the Samsung remote.\n2. Press the “SOURCE” button (top right of the Samsung remote) and select “HDMI2/DVI”.\n3. Turn on the Freebox with the grey “free” remote (power button, top right).\n4. Then use the “free” remote to change channels, adjust the volume and navigate Freebox TV.\n\nIf the screen shows “No signal”, check that the source is set to “HDMI2/DVI” and that the Freebox is on.",
      de: "Sie benötigen zwei Fernbedienungen: die Samsung-Fernbedienung (schwarz, mit „SAMSUNG“ beschriftet) für den Bildschirm und die Free-Fernbedienung (grau, „free“-Logo) für die Freebox.\n\n1. Schalten Sie den Fernseher mit der roten Taste oben links auf der Samsung-Fernbedienung ein.\n2. Drücken Sie die Taste „SOURCE“ (oben rechts auf der Samsung-Fernbedienung) und wählen Sie „HDMI2/DVI“.\n3. Schalten Sie die Freebox mit der grauen „free“-Fernbedienung ein (Ein/Aus-Taste oben rechts).\n4. Verwenden Sie dann die „free“-Fernbedienung, um Sender zu wechseln, die Lautstärke zu regeln und durch Freebox TV zu navigieren.\n\nWenn der Bildschirm „Kein Signal“ anzeigt, prüfen Sie, ob die Quelle auf „HDMI2/DVI“ steht und die Freebox eingeschaltet ist.",
      es: "Se necesitan dos mandos: el mando Samsung (negro, con la marca “SAMSUNG”) para la pantalla, y el mando Free (gris, logo “free”) para la Freebox.\n\n1. Encienda el televisor con el botón rojo, arriba a la izquierda del mando Samsung.\n2. Pulse el botón “SOURCE” (arriba a la derecha del mando Samsung) y seleccione “HDMI2/DVI”.\n3. Encienda la Freebox con el mando gris “free” (botón de encendido, arriba a la derecha).\n4. Después use el mando “free” para cambiar de canal, ajustar el volumen y navegar por Freebox TV.\n\nSi la pantalla muestra “Sin señal”, compruebe que la fuente está en “HDMI2/DVI” y que la Freebox está encendida.",
      it: "Servono due telecomandi: il telecomando Samsung (nero, con la scritta “SAMSUNG”) per lo schermo, e il telecomando Free (grigio, logo “free”) per la Freebox.\n\n1. Accendete il televisore con il pulsante rosso, in alto a sinistra sul telecomando Samsung.\n2. Premete il pulsante “SOURCE” (in alto a destra sul telecomando Samsung) e selezionate “HDMI2/DVI”.\n3. Accendete la Freebox con il telecomando grigio “free” (tasto di accensione in alto a destra).\n4. Usate poi il telecomando “free” per cambiare canale, regolare il volume e navigare in Freebox TV.\n\nSe lo schermo mostra “Nessun segnale”, verificate che la sorgente sia su “HDMI2/DVI” e che la Freebox sia accesa.",
    },
  "🗑️ Local poubelles":
    {
      en: "🗑️ Bin room",
      de: "🗑️ Müllraum",
      es: "🗑️ Cuarto de basuras",
      it: "🗑️ Locale rifiuti",
    },
  "Le local poubelles se trouve au sous-sol de la résidence (niveau -1). Prenez l'ascenseur jusqu'au niveau -1, puis ouvrez le local avec la petite clé fournie dans la boîte à clés (celle qui contient aussi le badge et la clé de l'appartement).\n🟡 Bac jaune : emballages et déchets recyclables\n⚫ Bac gris : ordures ménagères\nMerci de trier vos déchets et de bien refermer le local derrière vous. La vidéo ci-dessous vous montre le chemin depuis l'ascenseur.":
    {
      en: "The bin room is in the basement of the residence (level -1). Take the lift down to level -1, then open the room with the small key provided in the key box (the one that also holds the badge and the apartment key).\n🟡 Yellow bin: packaging and recyclables\n⚫ Grey bin: household waste\nPlease sort your waste and close the room properly behind you. The video below shows you the way from the lift.",
      de: "Der Müllraum befindet sich im Untergeschoss der Residenz (Ebene -1). Fahren Sie mit dem Aufzug hinunter auf Ebene -1 und öffnen Sie den Raum mit dem kleinen Schlüssel aus dem Schlüsselkasten (dem, in dem auch der Badge und der Wohnungsschlüssel liegen).\n🟡 Gelbe Tonne: Verpackungen und Wertstoffe\n⚫ Graue Tonne: Restmüll\nBitte trennen Sie Ihren Abfall und schließen Sie den Raum hinter sich gut. Das Video unten zeigt Ihnen den Weg vom Aufzug aus.",
      es: "El cuarto de basuras está en el sótano de la residencia (nivel -1). Baje en ascensor hasta el nivel -1 y abra el cuarto con la llave pequeña incluida en la caja de llaves (la que contiene también el mando y la llave del apartamento).\n🟡 Contenedor amarillo: envases y reciclables\n⚫ Contenedor gris: residuos domésticos\nPor favor, separe sus residuos y cierre bien el cuarto al salir. El vídeo a continuación le muestra el camino desde el ascensor.",
      it: "Il locale rifiuti si trova nel seminterrato della residenza (livello -1). Scendete con l'ascensore al livello -1, poi aprite il locale con la piccola chiave fornita nella cassetta delle chiavi (quella che contiene anche il badge e la chiave dell'appartamento).\n🟡 Bidone giallo: imballaggi e riciclabili\n⚫ Bidone grigio: rifiuti domestici\nVi preghiamo di differenziare i rifiuti e di richiudere bene il locale dietro di voi. Il video qui sotto vi mostra il percorso dall'ascensore.",
    },
  "🔑 Dépôt des clés au départ":
    {
      en: "🔑 Returning the keys on departure",
      de: "🔑 Schlüsselrückgabe bei der Abreise",
      es: "🔑 Devolución de las llaves a la salida",
      it: "🔑 Riconsegna delle chiavi alla partenza",
    },
  "À votre départ, déposez le badge de la résidence, la clé de l'appartement et la petite clé du local poubelles dans la boîte aux lettres de l'appartement (boîte n°89), dans le hall de la résidence, au 18 avenue Maréchal Montgomery. Vous la reconnaîtrez à l'autocollant « CAEN & MER IMMO / STOP PUB » (voir photo).\n\n(Pour rappel, la récupération des clés se fait à votre arrivée au 46 rue Caponière — pas à la même adresse.)":
    {
      en: "When you leave, drop the residence badge, the apartment key and the small bin-room key into the apartment's mailbox (box no. 89), in the lobby of the residence, at 18 Avenue Maréchal Montgomery. You'll recognise it by the “CAEN & MER IMMO / STOP PUB” sticker (see photo).\n\n(As a reminder, the keys are picked up on arrival at 46 Rue Caponière — a different address.)",
      de: "Werfen Sie bei Ihrer Abreise den Residenz-Badge, den Wohnungsschlüssel und den kleinen Schlüssel des Müllraums in den Briefkasten der Wohnung (Fach Nr. 89) im Eingangsbereich der Residenz, 18 Avenue Maréchal Montgomery. Sie erkennen ihn am Aufkleber „CAEN & MER IMMO / STOP PUB“ (siehe Foto).\n\n(Zur Erinnerung: Die Schlüssel werden bei der Anreise am 46 Rue Caponière abgeholt — eine andere Adresse.)",
      es: "Al marcharse, deposite el mando de la residencia, la llave del apartamento y la llave pequeña del cuarto de basuras en el buzón del apartamento (buzón n.º 89), en el vestíbulo de la residencia, en el 18 Avenue Maréchal Montgomery. Lo reconocerá por la pegatina “CAEN & MER IMMO / STOP PUB” (ver foto).\n\n(Recuerde que las llaves se recogen a la llegada en el 46 Rue Caponière — una dirección distinta.)",
      it: "Alla partenza, deponete il badge della residenza, la chiave dell'appartamento e la piccola chiave del locale rifiuti nella cassetta delle lettere dell'appartamento (cassetta n. 89), nell'atrio della residenza, al 18 Avenue Maréchal Montgomery. La riconoscerete dall'adesivo “CAEN & MER IMMO / STOP PUB” (vedi foto).\n\n(Per ricordo, le chiavi si ritirano all'arrivo al 46 Rue Caponière — un indirizzo diverso.)",
    },
  "Déposer le badge de la résidence, la clé de l'appartement et la clé du local poubelles dans la boîte aux lettres de l'appartement (boîte n°89, dans le hall de la résidence — autocollant « CAEN & MER IMMO / STOP PUB »), au 18 avenue Maréchal Montgomery":
    {
      en: "Drop the residence badge, the apartment key and the bin-room key into the apartment's mailbox (box no. 89, in the lobby of the residence — “CAEN & MER IMMO / STOP PUB” sticker), at 18 Avenue Maréchal Montgomery",
      de: "Den Residenz-Badge, den Wohnungsschlüssel und den Schlüssel des Müllraums in den Briefkasten der Wohnung werfen (Fach Nr. 89, im Eingangsbereich der Residenz — Aufkleber „CAEN & MER IMMO / STOP PUB“), 18 Avenue Maréchal Montgomery",
      es: "Depositar el mando de la residencia, la llave del apartamento y la llave del cuarto de basuras en el buzón del apartamento (buzón n.º 89, en el vestíbulo de la residencia — pegatina “CAEN & MER IMMO / STOP PUB”), en el 18 Avenue Maréchal Montgomery",
      it: "Deporre il badge della residenza, la chiave dell'appartamento e la chiave del locale rifiuti nella cassetta delle lettere dell'appartamento (cassetta n. 89, nell'atrio della residenza — adesivo “CAEN & MER IMMO / STOP PUB”), al 18 Avenue Maréchal Montgomery",
    },
  "Visite du logement": {
    en: "Tour of the apartment",
    de: "Rundgang durch die Wohnung",
    es: "Visita del alojamiento",
    it: "Visita dell'alloggio",
  },
  "À votre arrivée, quelques essentiels vous attendent :\n\n• 🧻 Papier toilette & savon\n• 🧴 Gel douche / shampoing (une miniature par personne)\n• 🧂 Sel, poivre & huile\n• 🧽 Produit vaisselle & éponge":
    {
      en: "A few essentials are waiting for you on arrival:\n\n• 🧻 Toilet paper & soap\n• 🧴 Shower gel / shampoo (one mini bottle per person)\n• 🧂 Salt, pepper & oil\n• 🧽 Washing-up liquid & sponge",
      de: "Bei Ihrer Ankunft warten einige Grundausstattungen auf Sie:\n\n• 🧻 Toilettenpapier & Seife\n• 🧴 Duschgel / Shampoo (eine Miniflasche pro Person)\n• 🧂 Salz, Pfeffer & Öl\n• 🧽 Spülmittel & Schwamm",
      es: "A su llegada le esperan algunos productos esenciales:\n\n• 🧻 Papel higiénico y jabón\n• 🧴 Gel de ducha / champú (una miniatura por persona)\n• 🧂 Sal, pimienta y aceite\n• 🧽 Lavavajillas y esponja",
      it: "Al vostro arrivo vi aspettano alcuni essenziali:\n\n• 🧻 Carta igienica e sapone\n• 🧴 Gel doccia / shampoo (una miniatura a persona)\n• 🧂 Sale, pepe e olio\n• 🧽 Detersivo per piatti e spugna",
    },
  "L'appartement accueille 3 personnes :\n\n• 🛏️ Chambre — un lit double\n• 🛋️ Séjour — un canapé-lit 1 place\n\nLes draps sont fournis pour ces deux couchages.\n\n➕ Un matelas d'appoint 1 place est aussi rangé sous le lit de la chambre (pour dépanner) — les draps ne sont pas fournis pour celui-ci, pensez à apporter les vôtres si besoin.\n\n🎬 La vidéo ci-dessous montre comment déplier et replier le canapé-lit du séjour.":
    {
      en: "The apartment sleeps 3:\n\n• 🛏️ Bedroom — a double bed\n• 🛋️ Living room — a single sofa bed\n\nSheets are provided for both of these.\n\n➕ A spare single mattress is also stored under the bedroom bed (in a pinch) — sheets are not provided for it, so bring your own if needed.\n\n🎬 The video below shows how to unfold and fold the living-room sofa bed.",
      de: "Die Wohnung bietet Platz für 3 Personen:\n\n• 🛏️ Schlafzimmer — ein Doppelbett\n• 🛋️ Wohnzimmer — ein Einzel-Schlafsofa\n\nFür beide wird Bettwäsche gestellt.\n\n➕ Unter dem Bett im Schlafzimmer liegt zudem eine zusätzliche Einzelmatratze (für den Notfall) — dafür wird keine Bettwäsche gestellt, bringen Sie bei Bedarf Ihre eigene mit.\n\n🎬 Das Video unten zeigt, wie man das Schlafsofa im Wohnzimmer aus- und einklappt.",
      es: "El apartamento aloja a 3 personas:\n\n• 🛏️ Dormitorio — una cama doble\n• 🛋️ Salón — un sofá cama individual\n\nLas sábanas están incluidas para ambos.\n\n➕ Bajo la cama del dormitorio hay también un colchón supletorio individual (para un apuro) — no se incluyen sábanas para este, traiga las suyas si lo necesita.\n\n🎬 El vídeo a continuación muestra cómo desplegar y plegar el sofá cama del salón.",
      it: "L'appartamento ospita 3 persone:\n\n• 🛏️ Camera — un letto matrimoniale\n• 🛋️ Soggiorno — un divano letto singolo\n\nLe lenzuola sono fornite per entrambi.\n\n➕ Sotto il letto della camera è riposto anche un materasso singolo aggiuntivo (per necessità) — per questo le lenzuola non sono fornite, portate le vostre se serve.\n\n🎬 Il video qui sotto mostra come aprire e richiudere il divano letto del soggiorno.",
    },
  "• 🛏️ Draps fournis — le lit de la chambre est fait, ceux du canapé-lit sont fournis\n• 🛁 Une serviette de toilette par voyageur + un tapis de bain\n• 🍽️ Un torchon de cuisine\n• 👕 Cintres & étendoir à linge à disposition":
    {
      en: "• 🛏️ Sheets provided — the bedroom bed is made, sofa-bed sheets included\n• 🛁 One towel per guest + a bath mat\n• 🍽️ A kitchen towel\n• 👕 Hangers & drying rack available",
      de: "• 🛏️ Bettwäsche gestellt — das Bett im Schlafzimmer ist gemacht, Schlafsofa-Bettwäsche inklusive\n• 🛁 Ein Handtuch pro Gast + ein Badvorleger\n• 🍽️ Ein Geschirrtuch\n• 👕 Kleiderbügel & Wäscheständer vorhanden",
      es: "• 🛏️ Sábanas incluidas — la cama del dormitorio está hecha, sábanas del sofá cama incluidas\n• 🛁 Una toalla por huésped + una alfombrilla de baño\n• 🍽️ Un paño de cocina\n• 👕 Perchas y tendedero disponibles",
      it: "• 🛏️ Lenzuola fornite — il letto della camera è pronto, incluse quelle del divano letto\n• 🛁 Un asciugamano per ospite + un tappetino da bagno\n• 🍽️ Uno strofinaccio da cucina\n• 👕 Grucce e stendino a disposizione",
    },
  "Cuisine séparée, entièrement équipée :\n\n• 🔥 Four & plaque vitrocéramique\n• ❄️ Réfrigérateur & congélateur\n• ☕ Micro-ondes, bouilloire, cafetière & grille-pain\n• 🍴 Vaisselle, couverts, verres à vin & ustensiles (casseroles, poêles…)\n• 🧂 Huile, sel & poivre fournis\n• 🪑 Table à manger pour les repas":
    {
      en: "Separate kitchen, fully equipped:\n\n• 🔥 Oven & ceramic hob\n• ❄️ Fridge & freezer\n• ☕ Microwave, kettle, coffee maker & toaster\n• 🍴 Crockery, cutlery, wine glasses & utensils (pots, pans…)\n• 🧂 Oil, salt & pepper provided\n• 🪑 Dining table for meals",
      de: "Separate Küche, voll ausgestattet:\n\n• 🔥 Backofen & Glaskeramik-Kochfeld\n• ❄️ Kühl- & Gefrierschrank\n• ☕ Mikrowelle, Wasserkocher, Kaffeemaschine & Toaster\n• 🍴 Geschirr, Besteck, Weingläser & Utensilien (Töpfe, Pfannen…)\n• 🧂 Öl, Salz & Pfeffer inklusive\n• 🪑 Esstisch für die Mahlzeiten",
      es: "Cocina independiente, totalmente equipada:\n\n• 🔥 Horno y placa vitrocerámica\n• ❄️ Frigorífico y congelador\n• ☕ Microondas, hervidor, cafetera y tostadora\n• 🍴 Vajilla, cubiertos, copas de vino y utensilios (ollas, sartenes…)\n• 🧂 Aceite, sal y pimienta incluidos\n• 🪑 Mesa de comedor para las comidas",
      it: "Cucina separata, completamente attrezzata:\n\n• 🔥 Forno e piano cottura in vetroceramica\n• ❄️ Frigorifero e congelatore\n• ☕ Microonde, bollitore, caffettiera e tostapane\n• 🍴 Stoviglie, posate, calici da vino e utensili (pentole, padelle…)\n• 🧂 Olio, sale e pepe forniti\n• 🪑 Tavolo da pranzo per i pasti",
    },
  "♻️ Le tri se fait au local poubelles, au sous-sol de la résidence (niveau -1). La petite clé est dans la boîte à clés, avec le badge et la clé de l'appartement.\n\n🟡 Bac jaune — emballages & recyclables\n⚫ Bac gris — ordures ménagères\n🍷 Verre — borne à verre la plus proche : rue René Cassin (~130 m à pied)\n\n👉 Merci de bien refermer le local derrière vous.":
    {
      en: "♻️ Waste is sorted in the bin room, in the basement of the residence (level -1). The small key is in the key box, with the badge and the apartment key.\n\n🟡 Yellow bin — packaging & recyclables\n⚫ Grey bin — household waste\n🍷 Glass — nearest glass container: Rue René Cassin (~130 m walk)\n\n👉 Please close the room properly behind you.",
      de: "♻️ Der Müll wird im Müllraum getrennt, im Untergeschoss der Residenz (Ebene -1). Der kleine Schlüssel ist im Schlüsselkasten, zusammen mit dem Badge und dem Wohnungsschlüssel.\n\n🟡 Gelbe Tonne — Verpackungen & Wertstoffe\n⚫ Graue Tonne — Restmüll\n🍷 Glas — nächster Glascontainer: Rue René Cassin (~130 m zu Fuß)\n\n👉 Bitte schließen Sie den Raum hinter sich gut.",
      es: "♻️ La basura se separa en el cuarto de basuras, en el sótano de la residencia (nivel -1). La llave pequeña está en la caja de llaves, con el mando y la llave del apartamento.\n\n🟡 Contenedor amarillo — envases y reciclables\n⚫ Contenedor gris — residuos domésticos\n🍷 Vidrio — contenedor de vidrio más cercano: rue René Cassin (~130 m a pie)\n\n👉 Por favor, cierre bien el cuarto al salir.",
      it: "♻️ I rifiuti si differenziano nel locale rifiuti, nel seminterrato della residenza (livello -1). La piccola chiave è nella cassetta delle chiavi, con il badge e la chiave dell'appartamento.\n\n🟡 Bidone giallo — imballaggi e riciclabili\n⚫ Bidone grigio — rifiuti domestici\n🍷 Vetro — contenitore del vetro più vicino: rue René Cassin (~130 m a piedi)\n\n👉 Vi preghiamo di richiudere bene il locale dietro di voi.",
    },
  "La boîte aux lettres où déposer les clés : boîte n°89, dans le hall — repérable à l'autocollant « CAEN & MER IMMO / STOP PUB ».":
    {
      en: "The mailbox for dropping off the keys: box no. 89, in the lobby — recognisable by the “CAEN & MER IMMO / STOP PUB” sticker.",
      de: "Der Briefkasten für die Schlüsselrückgabe: Fach Nr. 89, im Eingangsbereich — erkennbar am Aufkleber „CAEN & MER IMMO / STOP PUB“.",
      es: "El buzón donde depositar las llaves: buzón n.º 89, en el vestíbulo — reconocible por la pegatina “CAEN & MER IMMO / STOP PUB”.",
      it: "La cassetta delle lettere dove riconsegnare le chiavi: cassetta n. 89, nell'atrio — riconoscibile dall'adesivo “CAEN & MER IMMO / STOP PUB”.",
    },
  "Le local poubelles se trouve au sous-sol de la résidence (niveau -1). Prenez l'ascenseur jusqu'au niveau -1, puis ouvrez le local avec la petite clé fournie dans la boîte à clés (celle qui contient aussi le badge et la clé de l'appartement).\n\n🟡 Bac jaune : emballages et déchets recyclables\n⚫ Bac gris : ordures ménagères\n🍷 Verre : borne à verre la plus proche, rue René Cassin (~130 m à pied)\n\nMerci de trier vos déchets et de bien refermer le local derrière vous. La vidéo ci-dessous vous montre le chemin depuis l'ascenseur.":
    {
      en: "The bin room is in the basement of the residence (level -1). Take the lift down to level -1, then open the room with the small key provided in the key box (the one that also holds the badge and the apartment key).\n\n🟡 Yellow bin: packaging and recyclables\n⚫ Grey bin: household waste\n🍷 Glass: nearest glass container, Rue René Cassin (~130 m walk)\n\nPlease sort your waste and close the room properly behind you. The video below shows you the way from the lift.",
      de: "Der Müllraum befindet sich im Untergeschoss der Residenz (Ebene -1). Fahren Sie mit dem Aufzug hinunter auf Ebene -1 und öffnen Sie den Raum mit dem kleinen Schlüssel aus dem Schlüsselkasten (dem, in dem auch der Badge und der Wohnungsschlüssel liegen).\n\n🟡 Gelbe Tonne: Verpackungen und Wertstoffe\n⚫ Graue Tonne: Restmüll\n🍷 Glas: nächster Glascontainer, Rue René Cassin (~130 m zu Fuß)\n\nBitte trennen Sie Ihren Abfall und schließen Sie den Raum hinter sich gut. Das Video unten zeigt Ihnen den Weg vom Aufzug aus.",
      es: "El cuarto de basuras está en el sótano de la residencia (nivel -1). Baje en ascensor hasta el nivel -1 y abra el cuarto con la llave pequeña incluida en la caja de llaves (la que contiene también el mando y la llave del apartamento).\n\n🟡 Contenedor amarillo: envases y reciclables\n⚫ Contenedor gris: residuos domésticos\n🍷 Vidrio: contenedor de vidrio más cercano, rue René Cassin (~130 m a pie)\n\nPor favor, separe sus residuos y cierre bien el cuarto al salir. El vídeo a continuación le muestra el camino desde el ascensor.",
      it: "Il locale rifiuti si trova nel seminterrato della residenza (livello -1). Scendete con l'ascensore al livello -1, poi aprite il locale con la piccola chiave fornita nella cassetta delle chiavi (quella che contiene anche il badge e la chiave dell'appartamento).\n\n🟡 Bidone giallo: imballaggi e riciclabili\n⚫ Bidone grigio: rifiuti domestici\n🍷 Vetro: contenitore del vetro più vicino, rue René Cassin (~130 m a piedi)\n\nVi preghiamo di differenziare i rifiuti e di richiudere bene il locale dietro di voi. Il video qui sotto vi mostra il percorso dall'ascensore.",
    },
  "♻️ Le tri se fait au local poubelles, au sous-sol de la résidence (niveau -1). La petite clé est dans la boîte à clés, avec le badge et la clé de l'appartement.\n\n🟡 Bac jaune — emballages & recyclables\n⚫ Bac gris — ordures ménagères\n🍷 Verre — borne à verre la plus proche : 1 rue Normandie-Niémen\n\n👉 Merci de bien refermer le local derrière vous.":
    {
      en: "♻️ Waste is sorted in the bin room, in the basement of the residence (level -1). The small key is in the key box, with the badge and the apartment key.\n\n🟡 Yellow bin — packaging & recyclables\n⚫ Grey bin — household waste\n🍷 Glass — nearest glass container: 1 Rue Normandie-Niémen\n\n👉 Please close the room properly behind you.",
      de: "♻️ Der Müll wird im Müllraum getrennt, im Untergeschoss der Residenz (Ebene -1). Der kleine Schlüssel ist im Schlüsselkasten, zusammen mit dem Badge und dem Wohnungsschlüssel.\n\n🟡 Gelbe Tonne — Verpackungen & Wertstoffe\n⚫ Graue Tonne — Restmüll\n🍷 Glas — nächster Glascontainer: 1 Rue Normandie-Niémen\n\n👉 Bitte schließen Sie den Raum hinter sich gut.",
      es: "♻️ La basura se separa en el cuarto de basuras, en el sótano de la residencia (nivel -1). La llave pequeña está en la caja de llaves, con el mando y la llave del apartamento.\n\n🟡 Contenedor amarillo — envases y reciclables\n⚫ Contenedor gris — residuos domésticos\n🍷 Vidrio — contenedor de vidrio más cercano: 1 rue Normandie-Niémen\n\n👉 Por favor, cierre bien el cuarto al salir.",
      it: "♻️ I rifiuti si differenziano nel locale rifiuti, nel seminterrato della residenza (livello -1). La piccola chiave è nella cassetta delle chiavi, con il badge e la chiave dell'appartamento.\n\n🟡 Bidone giallo — imballaggi e riciclabili\n⚫ Bidone grigio — rifiuti domestici\n🍷 Vetro — contenitore del vetro più vicino: 1 rue Normandie-Niémen\n\n👉 Vi preghiamo di richiudere bene il locale dietro di voi.",
    },
  "La boîte à clés contient le badge de la résidence et la clé de l'appartement (qui ouvre aussi le local poubelles)":
    {
      en: "The key box contains the residence badge and the apartment key (which also opens the bin room)",
      de: "Der Schlüsselkasten enthält den Residenz-Badge und den Wohnungsschlüssel (der auch den Müllraum öffnet)",
      es: "La caja de llaves contiene el mando de la residencia y la llave del apartamento (que también abre el cuarto de basuras)",
      it: "La cassetta delle chiavi contiene il badge della residenza e la chiave dell'appartamento (che apre anche il locale rifiuti)",
    },
  "À votre départ, déposez le badge de la résidence et la clé de l'appartement dans la boîte aux lettres de l'appartement (boîte n°89), dans le hall de la résidence, au 18 avenue Maréchal Montgomery. Vous la reconnaîtrez à l'autocollant « CAEN & MER IMMO / STOP PUB » (voir photo).\n\n(Pour rappel, la récupération des clés se fait à votre arrivée au 46 rue Caponière — pas à la même adresse.)":
    {
      en: "When you leave, drop the residence badge and the apartment key into the apartment's mailbox (box no. 89), in the lobby of the residence, at 18 Avenue Maréchal Montgomery. You'll recognise it by the “CAEN & MER IMMO / STOP PUB” sticker (see photo).\n\n(As a reminder, the keys are picked up on arrival at 46 Rue Caponière — a different address.)",
      de: "Werfen Sie bei Ihrer Abreise den Residenz-Badge und den Wohnungsschlüssel in den Briefkasten der Wohnung (Fach Nr. 89) im Eingangsbereich der Residenz, 18 Avenue Maréchal Montgomery. Sie erkennen ihn am Aufkleber „CAEN & MER IMMO / STOP PUB“ (siehe Foto).\n\n(Zur Erinnerung: Die Schlüssel werden bei der Anreise am 46 Rue Caponière abgeholt — eine andere Adresse.)",
      es: "Al marcharse, deposite el mando de la residencia y la llave del apartamento en el buzón del apartamento (buzón n.º 89), en el vestíbulo de la residencia, en el 18 Avenue Maréchal Montgomery. Lo reconocerá por la pegatina “CAEN & MER IMMO / STOP PUB” (ver foto).\n\n(Recuerde que las llaves se recogen a la llegada en el 46 Rue Caponière — una dirección distinta.)",
      it: "Alla partenza, deponete il badge della residenza e la chiave dell'appartamento nella cassetta delle lettere dell'appartamento (cassetta n. 89), nell'atrio della residenza, al 18 Avenue Maréchal Montgomery. La riconoscerete dall'adesivo “CAEN & MER IMMO / STOP PUB” (vedi foto).\n\n(Per ricordo, le chiavi si ritirano all'arrivo al 46 Rue Caponière — un indirizzo diverso.)",
    },
  "♻️ Le tri se fait au local poubelles, au sous-sol de la résidence (niveau -1), qui s'ouvre avec la clé de l'appartement.\n\n🟡 Bac jaune — emballages & recyclables\n⚫ Bac gris — ordures ménagères\n🍷 Verre — borne à verre la plus proche : 1 rue Normandie-Niémen\n\n👉 Merci de bien refermer le local derrière vous.":
    {
      en: "♻️ Waste is sorted in the bin room, in the basement of the residence (level -1), which opens with the apartment key.\n\n🟡 Yellow bin — packaging & recyclables\n⚫ Grey bin — household waste\n🍷 Glass — nearest glass container: 1 Rue Normandie-Niémen\n\n👉 Please close the room properly behind you.",
      de: "♻️ Der Müll wird im Müllraum getrennt, im Untergeschoss der Residenz (Ebene -1), der sich mit dem Wohnungsschlüssel öffnen lässt.\n\n🟡 Gelbe Tonne — Verpackungen & Wertstoffe\n⚫ Graue Tonne — Restmüll\n🍷 Glas — nächster Glascontainer: 1 Rue Normandie-Niémen\n\n👉 Bitte schließen Sie den Raum hinter sich gut.",
      es: "♻️ La basura se separa en el cuarto de basuras, en el sótano de la residencia (nivel -1), que se abre con la llave del apartamento.\n\n🟡 Contenedor amarillo — envases y reciclables\n⚫ Contenedor gris — residuos domésticos\n🍷 Vidrio — contenedor de vidrio más cercano: 1 rue Normandie-Niémen\n\n👉 Por favor, cierre bien el cuarto al salir.",
      it: "♻️ I rifiuti si differenziano nel locale rifiuti, nel seminterrato della residenza (livello -1), che si apre con la chiave dell'appartamento.\n\n🟡 Bidone giallo — imballaggi e riciclabili\n⚫ Bidone grigio — rifiuti domestici\n🍷 Vetro — contenitore del vetro più vicino: 1 rue Normandie-Niémen\n\n👉 Vi preghiamo di richiudere bene il locale dietro di voi.",
    },
  "Déposer le badge de la résidence et la clé de l'appartement dans la boîte aux lettres de l'appartement (boîte n°89, dans le hall de la résidence — autocollant « CAEN & MER IMMO / STOP PUB »), au 18 avenue Maréchal Montgomery":
    {
      en: "Drop the residence badge and the apartment key into the apartment's mailbox (box no. 89, in the lobby of the residence — “CAEN & MER IMMO / STOP PUB” sticker), at 18 Avenue Maréchal Montgomery",
      de: "Den Residenz-Badge und den Wohnungsschlüssel in den Briefkasten der Wohnung werfen (Fach Nr. 89, im Eingangsbereich der Residenz — Aufkleber „CAEN & MER IMMO / STOP PUB“), 18 Avenue Maréchal Montgomery",
      es: "Depositar el mando de la residencia y la llave del apartamento en el buzón del apartamento (buzón n.º 89, en el vestíbulo de la residencia — pegatina “CAEN & MER IMMO / STOP PUB”), en el 18 Avenue Maréchal Montgomery",
      it: "Deporre il badge della residenza e la chiave dell'appartamento nella cassetta delle lettere dell'appartamento (cassetta n. 89, nell'atrio della residenza — adesivo “CAEN & MER IMMO / STOP PUB”), al 18 Avenue Maréchal Montgomery",
    },
  "♻️ Le tri se fait au local poubelles, au sous-sol de la résidence (niveau -1), qui s'ouvre avec la clé de l'appartement.\n\n🟡 Bac jaune — emballages & recyclables\n⚫ Bac gris — ordures ménagères\n🍷 Verre — borne à verre la plus proche : 1 rue Normandie-Niémen":
    {
      en: "♻️ Waste is sorted in the bin room, in the basement of the residence (level -1), which opens with the apartment key.\n\n🟡 Yellow bin — packaging & recyclables\n⚫ Grey bin — household waste\n🍷 Glass — nearest glass container: 1 Rue Normandie-Niémen",
      de: "♻️ Der Müll wird im Müllraum getrennt, im Untergeschoss der Residenz (Ebene -1), der sich mit dem Wohnungsschlüssel öffnen lässt.\n\n🟡 Gelbe Tonne — Verpackungen & Wertstoffe\n⚫ Graue Tonne — Restmüll\n🍷 Glas — nächster Glascontainer: 1 Rue Normandie-Niémen",
      es: "♻️ La basura se separa en el cuarto de basuras, en el sótano de la residencia (nivel -1), que se abre con la llave del apartamento.\n\n🟡 Contenedor amarillo — envases y reciclables\n⚫ Contenedor gris — residuos domésticos\n🍷 Vidrio — contenedor de vidrio más cercano: 1 rue Normandie-Niémen",
      it: "♻️ I rifiuti si differenziano nel locale rifiuti, nel seminterrato della residenza (livello -1), che si apre con la chiave dell'appartamento.\n\n🟡 Bidone giallo — imballaggi e riciclabili\n⚫ Bidone grigio — rifiuti domestici\n🍷 Vetro — contenitore del vetro più vicino: 1 rue Normandie-Niémen",
    },

  // ------------------------------------- Chez Malo (cles, ajout)
  "🔑 Porte du logement": {
    en: "🔑 Flat door",
    de: "🔑 Wohnungstür",
    es: "🔑 Puerta del apartamento",
    it: "🔑 Porta dell'appartamento",
  },
  "La boîte contient 3 clés : porte de l'immeuble, poignée du logement, et serrure du haut (montée à l'envers : elle s'ouvre dans le sens inverse des aiguilles d'une montre)": {
    en: "The box contains 3 keys: for the building door, for the flat's door handle, and for the upper lock (mounted upside down: it opens counterclockwise)",
    de: "Der Kasten enthält 3 Schlüssel: für die Haustür, für den Türgriff der Wohnung und für das obere Schloss (verkehrt herum eingebaut: es öffnet gegen den Uhrzeigersinn)",
    es: "La caja contiene 3 llaves: la de la puerta del edificio, la de la manilla del apartamento y la de la cerradura superior (montada al revés: se abre en sentido antihorario)",
    it: "La cassetta contiene 3 chiavi: quella del portone, quella della maniglia dell'appartamento e quella della serratura superiore (montata al contrario: si apre in senso antiorario)",
  },
  "Composez le code reçu sur la conversation le jour de votre arrivée, ouvrez la boîte comme le montre la vidéo ci-dessous, puis prenez les 3 clés à l'intérieur.": {
    en: "Enter the code sent to you in the conversation on the day of your arrival, open the box as shown in the video below, then take the 3 keys inside.",
    de: "Geben Sie den Code ein, den Sie am Tag Ihrer Ankunft im Chatverlauf erhalten haben, öffnen Sie den Kasten wie im Video unten gezeigt und nehmen Sie die 3 Schlüssel heraus.",
    es: "Introduzca el código que recibió en la conversación el día de su llegada, abra la caja como se muestra en el vídeo de abajo y coja las 3 llaves que hay dentro.",
    it: "Componete il codice ricevuto nella conversazione il giorno del vostro arrivo, aprite la cassetta come mostrato nel video qui sotto, quindi prendete le 3 chiavi all'interno.",
  },
  "Ouvrez la porte bleue de l'immeuble avec la clé correspondante.": {
    en: "Open the building's blue door with the matching key.",
    de: "Öffnen Sie die blaue Haustür mit dem passenden Schlüssel.",
    es: "Abra la puerta azul del edificio con la llave correspondiente.",
    it: "Aprite la porta blu del portone con la chiave corrispondente.",
  },
  "La porte du logement s'ouvre avec les deux autres clés : une pour la poignée, une pour la serrure du haut. ⚠️ Cette dernière est montée à l'envers : tournez-la dans le sens inverse des aiguilles d'une montre pour déverrouiller.": {
    en: "The flat's door opens with the two other keys: one for the handle, one for the upper lock. ⚠️ This one is mounted upside down: turn it counterclockwise to unlock.",
    de: "Die Wohnungstür öffnet sich mit den beiden anderen Schlüsseln: einer für den Türgriff, einer für das obere Schloss. ⚠️ Dieses ist verkehrt herum eingebaut: Drehen Sie den Schlüssel gegen den Uhrzeigersinn, um aufzuschließen.",
    es: "La puerta del apartamento se abre con las otras dos llaves: una para la manilla, otra para la cerradura superior. ⚠️ Esta última está montada al revés: gírela en sentido antihorario para abrir.",
    it: "La porta dell'appartamento si apre con le altre due chiavi: una per la maniglia, una per la serratura superiore. ⚠️ Quest'ultima è montata al contrario: giratela in senso antiorario per aprire.",
  },
  "Fermer l'appartement à clé (les deux serrures), puis remettre les 3 clés dans la boîte à clés": {
    en: "Lock the flat (both locks), then put the 3 keys back in the key box",
    de: "Die Wohnung abschließen (beide Schlösser) und die 3 Schlüssel wieder in den Schlüsselkasten legen",
    es: "Cerrar el apartamento con llave (las dos cerraduras) y volver a colocar las 3 llaves en la caja de llaves",
    it: "Chiudere l'appartamento a chiave (entrambe le serrature), quindi rimettere le 3 chiavi nella cassetta",
  },
  "La porte du logement s'ouvre avec deux clés : une pour la poignée, une pour la serrure du haut (verrou). ⚠️ Cette dernière est montée à l'envers : il faut tourner la clé dans le sens inverse des aiguilles d'une montre pour l'ouvrir, et donc dans le sens des aiguilles d'une montre pour la refermer.": {
    en: "The flat's door opens with two keys: one for the handle, one for the upper lock (deadbolt). ⚠️ This one is mounted upside down: turn the key counterclockwise to open it, and clockwise to lock it again.",
    de: "Die Wohnungstür öffnet sich mit zwei Schlüsseln: einer für den Türgriff, einer für das obere Schloss (Riegel). ⚠️ Dieses ist verkehrt herum eingebaut: Drehen Sie den Schlüssel gegen den Uhrzeigersinn, um zu öffnen, und im Uhrzeigersinn, um wieder abzuschließen.",
    es: "La puerta del apartamento se abre con dos llaves: una para la manilla, otra para la cerradura superior (cerrojo). ⚠️ Esta última está montada al revés: gire la llave en sentido antihorario para abrir, y en sentido horario para volver a cerrar.",
    it: "La porta dell'appartamento si apre con due chiavi: una per la maniglia, una per la serratura superiore (catenaccio). ⚠️ Quest'ultima è montata al contrario: girate la chiave in senso antiorario per aprire, e in senso orario per richiudere.",
  },
  "📍 Au 46 rue Caponière, la boîte à clés est au fond de la cour, à gauche — c'est la deuxième boîte en partant de la droite":
    {
      en: "📍 At 46 Rue Caponière, the key box is at the back of the courtyard, on the left — it is the second box from the right",
      de: "📍 In der Rue Caponière 46 befindet sich der Schlüsselkasten hinten im Hof, links — es ist der zweite Kasten von rechts",
      es: "📍 En el 46 de la rue Caponière, la caja de llaves está al fondo del patio, a la izquierda — es la segunda caja empezando por la derecha",
      it: "📍 Al 46 di rue Caponière, la cassetta delle chiavi si trova in fondo al cortile, a sinistra — è la seconda cassetta partendo da destra",
    },

  // ------------------------------------------ Tilleul 3 (Caen, 38 rue des Tilleuls)
  "Bienvenue au Tilleul 3 ! Votre studio, pensé pour deux personnes maximum, est niché dans une rue calme, à deux pas de l'université, du Jardin des Plantes et de la Vallée des Jardins. Le château et le centre historique sont à une dizaine de minutes à pied. Très bon séjour à Caen ! 🌳": {
    en: "Welcome to Tilleul 3! Your studio, designed for up to two people, is tucked away on a quiet street, a stone's throw from the university, the Jardin des Plantes and the Vallée des Jardins. The castle and the historic centre are about ten minutes' walk away. Enjoy your stay in Caen! 🌳",
    de: "Willkommen im Tilleul 3! Ihr Studio für maximal zwei Personen liegt in einer ruhigen Straße, nur wenige Schritte von der Universität, dem Jardin des Plantes und der Vallée des Jardins entfernt. Schloss und Altstadt erreichen Sie in etwa zehn Gehminuten. Einen schönen Aufenthalt in Caen! 🌳",
    es: "¡Bienvenido a Tilleul 3! Su estudio, pensado para dos personas como máximo, se encuentra en una calle tranquila, a dos pasos de la universidad, del Jardin des Plantes y de la Vallée des Jardins. El castillo y el centro histórico están a unos diez minutos a pie. ¡Que disfrute de su estancia en Caen! 🌳",
    it: "Benvenuti al Tilleul 3! Il vostro monolocale, pensato per massimo due persone, si trova in una via tranquilla, a due passi dall'università, dal Jardin des Plantes e dalla Vallée des Jardins. Il castello e il centro storico sono a una decina di minuti a piedi. Buon soggiorno a Caen! 🌳",
  },
  "Pièce de vie avec lit et rangements": {
    en: "Living area with a bed and storage",
    de: "Wohnbereich mit Bett und Stauraum",
    es: "Sala de estar con cama y armarios",
    it: "Zona giorno con letto e spazi per riporre",
  },
  "Lit": {
    en: "Bed",
    de: "Bett",
    es: "Cama",
    it: "Letto",
  },
  "📶 WiFi (pas de télévision)": {
    en: "📶 WiFi (no television)",
    de: "📶 WLAN (kein Fernseher)",
    es: "📶 WiFi (sin televisión)",
    it: "📶 WiFi (niente televisione)",
  },
  "🪟 Store occultant (Velux)": {
    en: "🪟 Blackout blind (Velux)",
    de: "🪟 Verdunklungsrollo (Velux)",
    es: "🪟 Estor opaco (Velux)",
    it: "🪟 Tenda oscurante (Velux)",
  },
  "Une perche est à votre disposition dans la chambre, à côté du dressing, pour fermer le store du Velux et occulter totalement la lumière du jour.": {
    en: "A pole is available in the bedroom, next to the dressing area, to close the Velux blind and block out daylight completely.",
    de: "Im Schlafzimmer, neben dem Ankleidebereich, steht eine Stange bereit, um das Velux-Rollo zu schließen und das Tageslicht vollständig auszublenden.",
    es: "En el dormitorio, junto al vestidor, hay una pértiga a su disposición para cerrar el estor de la ventana Velux y bloquear por completo la luz del día.",
    it: "In camera, accanto alla cabina armadio, è a vostra disposizione un'asta per chiudere la tenda del Velux e oscurare completamente la luce del giorno.",
  },
  "Le studio est équipé du WiFi : le réseau et le mot de passe sont indiqués dans l'onglet WiFi. En revanche, il ne dispose pas de télévision.": {
    en: "The studio has WiFi: the network and password are shown in the WiFi tab. However, it does not have a television.",
    de: "Das Studio verfügt über WLAN: Netzwerk und Passwort finden Sie im Reiter WLAN. Einen Fernseher gibt es jedoch nicht.",
    es: "El estudio dispone de WiFi: la red y la contraseña figuran en la pestaña WiFi. No cuenta, en cambio, con televisión.",
    it: "Il monolocale dispone di WiFi: rete e password sono indicate nella scheda WiFi. Non è invece presente la televisione.",
  },
  "Linge de qualité hôtelière, traité par une blanchisserie professionnelle :\n\n• 🛏️ Draps fournis pour le lit\n• 🛁 Une serviette de toilette par voyageur + un tapis de bain\n• 🍽️ Un torchon de cuisine\n• 👕 Cintres, rangements & fer à repasser à disposition": {
    en: "Hotel-quality linen, laundered by a professional service:\n\n• 🛏️ Sheets provided for the bed\n• 🛁 One bath towel per guest + a bath mat\n• 🍽️ A kitchen towel\n• 👕 Hangers, storage & an iron available",
    de: "Wäsche in Hotelqualität, von einer professionellen Wäscherei aufbereitet:\n\n• 🛏️ Bettwäsche für das Bett gestellt\n• 🛁 Ein Handtuch pro Gast + eine Badematte\n• 🍽️ Ein Geschirrtuch\n• 👕 Kleiderbügel, Stauraum & Bügeleisen vorhanden",
    es: "Ropa de calidad hotelera, tratada por una lavandería profesional:\n\n• 🛏️ Sábanas incluidas para la cama\n• 🛁 Una toalla de baño por huésped + una alfombrilla de baño\n• 🍽️ Un paño de cocina\n• 👕 Perchas, armarios y plancha a disposición",
    it: "Biancheria di qualità alberghiera, trattata da una lavanderia professionale:\n\n• 🛏️ Lenzuola fornite per il letto\n• 🛁 Un asciugamano da bagno per ospite + un tappetino da bagno\n• 🍽️ Uno strofinaccio da cucina\n• 👕 Grucce, spazi per riporre e ferro da stiro a disposizione",
  },
  "La boîte à clés se trouve sur le côté gauche de l'immeuble, au 38 rue des Tilleuls (passez le portillon rouge) : c'est la boîte du haut à gauche — celle entourée en vert sur la photo": {
    en: "The key box is on the left-hand side of the building, at 38 rue des Tilleuls (go through the red gate): it's the top-left one — the one circled in green in the photo",
    de: "Der Schlüsselkasten befindet sich auf der linken Seite des Gebäudes, Rue des Tilleuls 38 (gehen Sie durch das rote Törchen): Es ist der oben links — der auf dem Foto grün eingekreiste",
    es: "La caja de llaves se encuentra en el lado izquierdo del edificio, en el 38 de la rue des Tilleuls (pase la pequeña puerta roja): es la de arriba a la izquierda — la rodeada en verde en la foto",
    it: "La cassetta delle chiavi si trova sul lato sinistro dell'edificio, al 38 di rue des Tilleuls (passate il cancelletto rosso): è quella in alto a sinistra — quella cerchiata in verde nella foto",
  },
  "Votre logement est au rez-de-chaussée, deuxième porte à gauche (porte n°3)": {
    en: "Your apartment is on the ground floor, second door on the left (door no. 3)",
    de: "Ihre Unterkunft befindet sich im Erdgeschoss, zweite Tür links (Tür Nr. 3)",
    es: "Su alojamiento está en la planta baja, la segunda puerta a la izquierda (puerta n.º 3)",
    it: "Il vostro alloggio è al piano terra, seconda porta a sinistra (porta n° 3)",
  },
  "Dirigez-vous sur la gauche de l'immeuble. Trois boîtes à clés sont fixées au mur : la vôtre est celle du haut à gauche (entourée en vert sur la photo).": {
    en: "Head to the left-hand side of the building. Three key boxes are fixed to the wall: yours is the top-left one (circled in green in the photo).",
    de: "Gehen Sie zur linken Seite des Gebäudes. An der Wand hängen drei Schlüsselkästen: Ihrer ist der oben links (auf dem Foto grün eingekreist).",
    es: "Diríjase al lado izquierdo del edificio. Hay tres cajas de llaves en la pared: la suya es la de arriba a la izquierda (rodeada en verde en la foto).",
    it: "Dirigetevi sul lato sinistro dell'edificio. Al muro sono fissate tre cassette delle chiavi: la vostra è quella in alto a sinistra (cerchiata in verde nella foto).",
  },
  "Une fois dans la résidence, votre logement est au rez-de-chaussée : c'est la deuxième porte à gauche, porte n°3. Bienvenue !": {
    en: "Once inside the residence, your apartment is on the ground floor: it's the second door on the left, door no. 3. Welcome!",
    de: "In der Wohnanlage befindet sich Ihre Unterkunft im Erdgeschoss: Es ist die zweite Tür links, Tür Nr. 3. Willkommen!",
    es: "Una vez dentro de la residencia, su alojamiento está en la planta baja: es la segunda puerta a la izquierda, puerta n.º 3. ¡Bienvenido!",
    it: "Una volta dentro la residenza, il vostro alloggio è al piano terra: è la seconda porta a sinistra, porta n° 3. Benvenuti!",
  },
  // ------------------------------------------ Tilleul 8 (Caen, 38 rue des Tilleuls)
  "Le code de la boîte à clés vous est communiqué par message le jour de votre arrivée": {
    en: "The key box code is sent to you by message on the day of your arrival",
    de: "Den Code des Schlüsselkastens erhalten Sie am Anreisetag per Nachricht",
    es: "El código de la caja de llaves se le enviará por mensaje el día de su llegada",
    it: "Il codice della cassetta delle chiavi vi sarà comunicato per messaggio il giorno del vostro arrivo",
  },
  "La porte de la résidence (porte blanche sous le balcon) est toujours ouverte, pas besoin de clé": {
    en: "The residence's front door (white door under the balcony) is always open, no key needed",
    de: "Die Eingangstür der Wohnanlage (weiße Tür unter dem Balkon) ist immer offen, kein Schlüssel nötig",
    es: "La puerta de la residencia (puerta blanca bajo el balcón) siempre está abierta, no necesita llave",
    it: "La porta della residenza (porta bianca sotto il balcone) è sempre aperta, non serve la chiave",
  },
  "Votre logement est au 1er étage, porte n°8": {
    en: "Your apartment is on the 1st floor, door no. 8",
    de: "Ihre Unterkunft befindet sich im 1. Stock, Tür Nr. 8",
    es: "Su alojamiento está en la 1.ª planta, puerta n.º 8",
    it: "Il vostro alloggio è al 1° piano, porta n° 8",
  },
  "Composez le code, puis faites descendre le bouton noir pour ouvrir la boîte et récupérer la clé.": {
    en: "Enter the code, then slide the black button down to open the box and take the key.",
    de: "Geben Sie den Code ein und schieben Sie dann den schwarzen Knopf nach unten, um den Kasten zu öffnen und den Schlüssel zu entnehmen.",
    es: "Marque el código y deslice hacia abajo el botón negro para abrir la caja y coger la llave.",
    it: "Digitate il codice, poi fate scendere il pulsante nero per aprire la cassetta e prendere la chiave.",
  },
  "Montez au 1er étage : votre logement est la porte n°8. Bienvenue !": {
    en: "Go up to the 1st floor: your apartment is door no. 8. Welcome!",
    de: "Gehen Sie in den 1. Stock: Ihre Unterkunft ist Tür Nr. 8. Willkommen!",
    es: "Suba a la 1.ª planta: su alojamiento es la puerta n.º 8. ¡Bienvenido!",
    it: "Salite al 1° piano: il vostro alloggio è la porta n° 8. Benvenuti!",
  },
  "Coin cuisine équipé": {
    en: "Equipped kitchenette",
    de: "Ausgestattete Küchenecke",
    es: "Rincón de cocina equipado",
    it: "Angolo cottura attrezzato",
  },
  "🛋️ Canapé-lit": {
    en: "🛋️ Sofa bed",
    de: "🛋️ Schlafsofa",
    es: "🛋️ Sofá cama",
    it: "🛋️ Divano letto",
  },
  "Nous accueillons avec plaisir votre animal de compagnie (un seul animal par séjour). Un supplément tarifaire est appliqué pour son accueil.": {
    en: "Your pet is very welcome (one pet per stay). An extra fee applies.",
    de: "Ihr Haustier ist herzlich willkommen (ein Tier pro Aufenthalt). Dafür wird ein Aufpreis berechnet.",
    es: "Su mascota es bienvenida (un solo animal por estancia). Se aplica un suplemento.",
    it: "Il vostro animale domestico è il benvenuto (un solo animale per soggiorno). È previsto un supplemento.",
  },
  "Logement non-fumeur : merci de descendre dans la rue pour fumer ou vapoter. Les fêtes et les soirées sont strictement interdites. Merci de veiller à la tranquillité du voisinage en limitant les nuisances sonores, à l'intérieur du logement comme dans les parties communes.": {
    en: "Non-smoking apartment: please go down to the street to smoke or vape. Parties and events are strictly forbidden. Please respect the neighbours' peace and quiet by keeping noise down, both inside the apartment and in the common areas.",
    de: "Nichtraucherunterkunft: Bitte gehen Sie zum Rauchen oder Dampfen auf die Straße. Feiern und Partys sind streng verboten. Bitte achten Sie auf die Ruhe der Nachbarn und vermeiden Sie Lärm, in der Unterkunft wie in den Gemeinschaftsbereichen.",
    es: "Alojamiento para no fumadores: le rogamos bajar a la calle para fumar o vapear. Las fiestas y celebraciones están estrictamente prohibidas. Respete la tranquilidad de los vecinos limitando el ruido, tanto dentro del alojamiento como en las zonas comunes.",
    it: "Alloggio per non fumatori: vi preghiamo di scendere in strada per fumare o svapare. Feste e serate sono severamente vietate. Rispettate la tranquillità del vicinato limitando i rumori, sia all'interno dell'alloggio sia nelle parti comuni.",
  },
  "♻️ Les bacs se trouvent dans la rue des Tilleuls, à la sortie du portail. Merci de bien trier vos déchets.\n\n🟡 Bac jaune — emballages & recyclables\n⚫ Bac gris — ordures ménagères\n🍷 Verre — conteneur au 9 rue des Tilleuls": {
    en: "♻️ The bins are on rue des Tilleuls, just outside the gate. Please sort your waste carefully.\n\n🟡 Yellow bin — packaging & recyclables\n⚫ Grey bin — general waste\n🍷 Glass — bottle bank at 9 rue des Tilleuls",
    de: "♻️ Die Tonnen stehen in der Rue des Tilleuls, direkt am Ausgang des Tors. Bitte trennen Sie Ihren Müll sorgfältig.\n\n🟡 Gelbe Tonne — Verpackungen & Wertstoffe\n⚫ Graue Tonne — Restmüll\n🍷 Glas — Container in der Rue des Tilleuls 9",
    es: "♻️ Los contenedores están en la rue des Tilleuls, a la salida del portón. Le rogamos separar bien sus residuos.\n\n🟡 Contenedor amarillo — envases y reciclables\n⚫ Contenedor gris — residuos domésticos\n🍷 Vidrio — contenedor en el 9 de la rue des Tilleuls",
    it: "♻️ I bidoni si trovano in rue des Tilleuls, all'uscita del cancello. Vi preghiamo di fare con cura la raccolta differenziata.\n\n🟡 Bidone giallo — imballaggi e riciclabili\n⚫ Bidone grigio — rifiuti indifferenziati\n🍷 Vetro — campana al 9 di rue des Tilleuls",
  },
  "Les animaux de compagnie sont les bienvenus (un seul par séjour), avec un supplément tarifaire.": {
    en: "Pets are welcome (one per stay), for an extra fee.",
    de: "Haustiere sind willkommen (eines pro Aufenthalt), gegen Aufpreis.",
    es: "Las mascotas son bienvenidas (una por estancia), con un suplemento.",
    it: "Gli animali domestici sono i benvenuti (uno per soggiorno), con un supplemento.",
  },
  "Animaux acceptés": {
    en: "Pets allowed",
    de: "Haustiere erlaubt",
    es: "Se admiten mascotas",
    it: "Animali ammessi",
  },
  "Vider les poubelles dans les bacs de la rue des Tilleuls (à la sortie du portail)": {
    en: "Empty the bins into the containers on rue des Tilleuls (just outside the gate)",
    de: "Den Müll in die Tonnen in der Rue des Tilleuls (am Ausgang des Tors) bringen",
    es: "Vaciar la basura en los contenedores de la rue des Tilleuls (a la salida del portón)",
    it: "Svuotare la spazzatura nei bidoni di rue des Tilleuls (all'uscita del cancello)",
  },
  "Fermer l'appartement à clé et remettre la clé dans la boîte à clés": {
    en: "Lock the apartment and put the key back in the key box",
    de: "Die Wohnung abschließen und den Schlüssel wieder in den Schlüsselkasten legen",
    es: "Cerrar el apartamento con llave y volver a dejar la llave en la caja de llaves",
    it: "Chiudere l'appartamento a chiave e rimettere la chiave nella cassetta",
  },
  "Arrêt de tram « CROUS - SUAPS » (~3 min)": {
    en: "\"CROUS - SUAPS\" tram stop (~3 min)",
    de: "Straßenbahnhaltestelle „CROUS - SUAPS“ (~3 Min.)",
    es: "Parada de tranvía «CROUS - SUAPS» (~3 min)",
    it: "Fermata del tram «CROUS - SUAPS» (~3 min)",
  },
  "Carrefour City et boulangeries du Calvaire Saint-Pierre (~7 min)": {
    en: "Carrefour City and the Calvaire Saint-Pierre bakeries (~7 min)",
    de: "Carrefour City und die Bäckereien am Calvaire Saint-Pierre (~7 Min.)",
    es: "Carrefour City y las panaderías del Calvaire Saint-Pierre (~7 min)",
    it: "Carrefour City e le panetterie del Calvaire Saint-Pierre (~7 min)",
  },
  "Le Jardin des Plantes (~7 min)": {
    en: "The Jardin des Plantes (~7 min)",
    de: "Der Jardin des Plantes (~7 Min.)",
    es: "El Jardin des Plantes (~7 min)",
    it: "Il Jardin des Plantes (~7 min)",
  },
  "La Vallée des Jardins (~7 min)": {
    en: "The Vallée des Jardins (~7 min)",
    de: "Die Vallée des Jardins (~7 Min.)",
    es: "La Vallée des Jardins (~7 min)",
    it: "La Vallée des Jardins (~7 min)",
  },
  "Château de Caen (~11 min)": {
    en: "Caen Castle (~11 min)",
    de: "Schloss von Caen (~11 Min.)",
    es: "Castillo de Caen (~11 min)",
    it: "Castello di Caen (~11 min)",
  },
  "Rue Saint-Pierre et le centre historique (~15 min)": {
    en: "Rue Saint-Pierre and the historic centre (~15 min)",
    de: "Rue Saint-Pierre und die Altstadt (~15 Min.)",
    es: "Rue Saint-Pierre y el centro histórico (~15 min)",
    it: "Rue Saint-Pierre e il centro storico (~15 min)",
  },
  "Le Mémorial de Caen (~17 min)": {
    en: "The Caen Memorial (~17 min)",
    de: "Das Mémorial de Caen (~17 Min.)",
    es: "El Memorial de Caen (~17 min)",
    it: "Il Memoriale di Caen (~17 min)",
  },
  "Vous êtes au nord du centre-ville, dans un quartier résidentiel et calme, entre le Jardin des Plantes, la Vallée des Jardins et le campus universitaire. Le château et le centre historique se rejoignent à pied en une dizaine de minutes, et le tram (arrêt CROUS - SUAPS, à 3 minutes) dessert la gare et la presqu'île.": {
    en: "You are just north of the city centre, in a quiet residential area between the Jardin des Plantes, the Vallée des Jardins and the university campus. The castle and the historic centre are about ten minutes' walk away, and the tram (CROUS - SUAPS stop, 3 minutes away) serves the station and the presqu'île.",
    de: "Sie wohnen nördlich des Stadtzentrums in einem ruhigen Wohnviertel zwischen dem Jardin des Plantes, der Vallée des Jardins und dem Universitätscampus. Schloss und Altstadt erreichen Sie in etwa zehn Gehminuten, und die Straßenbahn (Haltestelle CROUS - SUAPS, 3 Minuten entfernt) fährt zum Bahnhof und zur Presqu'île.",
    es: "Está al norte del centro, en un barrio residencial y tranquilo, entre el Jardin des Plantes, la Vallée des Jardins y el campus universitario. El castillo y el centro histórico están a unos diez minutos a pie, y el tranvía (parada CROUS - SUAPS, a 3 minutos) lleva a la estación y a la presqu'île.",
    it: "Siete a nord del centro, in un quartiere residenziale e tranquillo, tra il Jardin des Plantes, la Vallée des Jardins e il campus universitario. Il castello e il centro storico si raggiungono a piedi in una decina di minuti, e il tram (fermata CROUS - SUAPS, a 3 minuti) serve la stazione e la presqu'île.",
  },
  "Forteresse fondée par Guillaume le Conquérant vers 1060, l'une des plus vastes enceintes médiévales d'Europe. Remparts, jardins et belle vue sur la ville. Accès libre à l'enceinte, à ~11 min à pied. Tél. 02 31 30 47 60.": {
    en: "Fortress founded by William the Conqueror around 1060, one of the largest medieval enclosures in Europe. Ramparts, gardens and a fine view over the city. Free access to the grounds, ~11 min on foot. Tel. 02 31 30 47 60.",
    de: "Von Wilhelm dem Eroberer um 1060 gegründete Festung, eine der größten mittelalterlichen Anlagen Europas. Wälle, Gärten und schöner Blick über die Stadt. Freier Zugang zum Gelände, ~11 Min. zu Fuß. Tel. 02 31 30 47 60.",
    es: "Fortaleza fundada por Guillermo el Conquistador hacia 1060, uno de los mayores recintos medievales de Europa. Murallas, jardines y bonitas vistas de la ciudad. Acceso libre al recinto, a ~11 min a pie. Tel. 02 31 30 47 60.",
    it: "Fortezza fondata da Guglielmo il Conquistatore verso il 1060, una delle più vaste cinte medievali d'Europa. Bastioni, giardini e bella vista sulla città. Accesso libero alla cinta, a ~11 min a piedi. Tel. 02 31 30 47 60.",
  },
  "La grande bibliothèque de Caen, sur la presqu'île, face au port : architecture spectaculaire et belle vue depuis les étages.": {
    en: "Caen's main library, on the presqu'île facing the harbour: spectacular architecture and a fine view from the upper floors.",
    de: "Die große Bibliothek von Caen auf der Presqu'île gegenüber dem Hafen: spektakuläre Architektur und schöner Blick aus den oberen Etagen.",
    es: "La gran biblioteca de Caen, en la presqu'île, frente al puerto: arquitectura espectacular y bonitas vistas desde los pisos superiores.",
    it: "La grande biblioteca di Caen, sulla presqu'île, di fronte al porto: architettura spettacolare e bella vista dai piani alti.",
  },
  "Esplanade Général Eisenhower. Le grand musée pour la Paix : Seconde Guerre mondiale, Débarquement et Bataille de Normandie. L'incontournable de Caen, à ~17 min à pied. Tél. 02 31 06 06 45.": {
    en: "Esplanade Général Eisenhower. The great museum for Peace: Second World War, D-Day and the Battle of Normandy. Caen's must-see, ~17 min on foot. Tel. 02 31 06 06 45.",
    de: "Esplanade Général Eisenhower. Das große Museum für den Frieden: Zweiter Weltkrieg, Landung und Schlacht um die Normandie. Das Muss in Caen, ~17 Min. zu Fuß. Tel. 02 31 06 06 45.",
    es: "Esplanade Général Eisenhower. El gran museo por la Paz: Segunda Guerra Mundial, Desembarco y Batalla de Normandía. Imprescindible en Caen, a ~17 min a pie. Tel. 02 31 06 06 45.",
    it: "Esplanade Général Eisenhower. Il grande museo per la Pace: Seconda guerra mondiale, Sbarco e Battaglia di Normandia. Imperdibile a Caen, a ~17 min a piedi. Tel. 02 31 06 06 45.",
  },
  "Rue Jean de la Varende, près de la Prairie : patinage en famille ou entre amis.": {
    en: "Rue Jean de la Varende, near the Prairie: ice skating with family or friends.",
    de: "Rue Jean de la Varende, nahe der Prairie: Schlittschuhlaufen mit Familie oder Freunden.",
    es: "Rue Jean de la Varende, cerca de la Prairie: patinaje en familia o con amigos.",
    it: "Rue Jean de la Varende, vicino alla Prairie: pattinaggio in famiglia o tra amici.",
  },
  "Boulevard Yves Guillou : la grande piscine de Caen, bassins intérieurs et extérieurs.": {
    en: "Boulevard Yves Guillou: Caen's main swimming pool, with indoor and outdoor pools.",
    de: "Boulevard Yves Guillou: das große Schwimmbad von Caen mit Innen- und Außenbecken.",
    es: "Boulevard Yves Guillou: la gran piscina de Caen, con piscinas cubiertas y al aire libre.",
    it: "Boulevard Yves Guillou: la grande piscina di Caen, con vasche interne ed esterne.",
  },
  "Quai Amiral Hamelin : balade en pédalo sur l'Orne, aux beaux jours.": {
    en: "Quai Amiral Hamelin: pedal-boat rides on the Orne in fine weather.",
    de: "Quai Amiral Hamelin: Tretbootfahrten auf der Orne bei schönem Wetter.",
    es: "Quai Amiral Hamelin: paseos en hidropedal por el Orne cuando hace buen tiempo.",
    it: "Quai Amiral Hamelin: giri in pedalò sull'Orne nella bella stagione.",
  },
  "Parc d'attractions familial à Bretteville-sur-Odon, à ~10 min en voiture.": {
    en: "Family amusement park in Bretteville-sur-Odon, ~10 min by car.",
    de: "Familien-Freizeitpark in Bretteville-sur-Odon, ~10 Min. mit dem Auto.",
    es: "Parque de atracciones familiar en Bretteville-sur-Odon, a ~10 min en coche.",
    it: "Parco divertimenti per famiglie a Bretteville-sur-Odon, a ~10 min in auto.",
  },
  "Avenue de la Voie au Coq, à Bretteville-sur-Odon : bowling et jeux, à ~12 min en voiture.": {
    en: "Avenue de la Voie au Coq, in Bretteville-sur-Odon: bowling and games, ~12 min by car.",
    de: "Avenue de la Voie au Coq in Bretteville-sur-Odon: Bowling und Spiele, ~12 Min. mit dem Auto.",
    es: "Avenue de la Voie au Coq, en Bretteville-sur-Odon: bolos y juegos, a ~12 min en coche.",
    it: "Avenue de la Voie au Coq, a Bretteville-sur-Odon: bowling e giochi, a ~12 min in auto.",
  },
  "Parcours de golf au Vallon, à Biéville-Beuville, à ~15 min en voiture.": {
    en: "Golf course at Le Vallon, in Biéville-Beuville, ~15 min by car.",
    de: "Golfplatz Le Vallon in Biéville-Beuville, ~15 Min. mit dem Auto.",
    es: "Campo de golf en Le Vallon, en Biéville-Beuville, a ~15 min en coche.",
    it: "Campo da golf a Le Vallon, a Biéville-Beuville, a ~15 min in auto.",
  },
  "Zoo dans un beau cadre vallonné du Bocage normand, à ~35 min de route. Idéal en famille.": {
    en: "Zoo in a lovely hilly setting in the Norman bocage, ~35 min by road. Great for families.",
    de: "Zoo in schöner hügeliger Landschaft der normannischen Bocage, ~35 Min. Fahrt. Ideal für Familien.",
    es: "Zoo en un bonito entorno de colinas del bocage normando, a ~35 min por carretera. Ideal en familia.",
    it: "Zoo in un bel paesaggio collinare del bocage normanno, a ~35 min di strada. Ideale per le famiglie.",
  },
  "Place Blot. Jardin botanique gratuit, serres et collections : un havre de verdure à ~7 min à pied du logement. Tél. 02 31 30 48 38.": {
    en: "Place Blot. Free botanical garden, greenhouses and collections: a green haven ~7 min on foot from the apartment. Tel. 02 31 30 48 38.",
    de: "Place Blot. Kostenloser botanischer Garten, Gewächshäuser und Sammlungen: eine grüne Oase ~7 Gehminuten von der Unterkunft. Tel. 02 31 30 48 38.",
    es: "Place Blot. Jardín botánico gratuito, invernaderos y colecciones: un remanso verde a ~7 min a pie del alojamiento. Tel. 02 31 30 48 38.",
    it: "Place Blot. Giardino botanico gratuito, serre e collezioni: un'oasi di verde a ~7 min a piedi dall'alloggio. Tel. 02 31 30 48 38.",
  },
  "Avenue de Courseulles, tout près du logement : grand parc paysager avec rivière, ponts et grands arbres. Parfait pour une balade ou un footing.": {
    en: "Avenue de Courseulles, very close to the apartment: a large landscaped park with a stream, bridges and tall trees. Perfect for a stroll or a jog.",
    de: "Avenue de Courseulles, ganz in der Nähe der Unterkunft: großer Landschaftspark mit Bach, Brücken und hohen Bäumen. Perfekt für einen Spaziergang oder zum Joggen.",
    es: "Avenue de Courseulles, muy cerca del alojamiento: gran parque paisajístico con riachuelo, puentes y grandes árboles. Perfecto para pasear o correr.",
    it: "Avenue de Courseulles, vicinissimo all'alloggio: grande parco paesaggistico con ruscello, ponti e grandi alberi. Perfetto per una passeggiata o una corsa.",
  },
  "Le port de plaisance en plein centre : terrasses, balades le long des quais et marché du dimanche matin.": {
    en: "The marina right in the centre: terraces, walks along the quays and the Sunday-morning market.",
    de: "Der Yachthafen mitten im Zentrum: Terrassen, Spaziergänge entlang der Kais und der Sonntagsmarkt.",
    es: "El puerto deportivo en pleno centro: terrazas, paseos por los muelles y mercado del domingo por la mañana.",
    it: "Il porto turistico in pieno centro: terrazze, passeggiate lungo le banchine e mercato della domenica mattina.",
  },
  "Au cœur de la Suisse normande : falaises, boucles de l'Orne et belles randonnées, à ~40 min de route.": {
    en: "In the heart of the 'Norman Switzerland': cliffs, the loops of the Orne and lovely hikes, ~40 min by road.",
    de: "Im Herzen der Normannischen Schweiz: Felsen, Orne-Schleifen und schöne Wanderungen, ~40 Min. Fahrt.",
    es: "En el corazón de la Suiza normanda: acantilados, meandros del Orne y bonitas rutas de senderismo, a ~40 min por carretera.",
    it: "Nel cuore della Svizzera normanna: falesie, anse dell'Orne e belle escursioni, a ~40 min di strada.",
  },
  "Grande plage de sable de la Côte de Nacre (Sword Beach), à ~20 min en voiture.": {
    en: "Large sandy beach on the Côte de Nacre (Sword Beach), ~20 min by car.",
    de: "Großer Sandstrand an der Côte de Nacre (Sword Beach), ~20 Min. mit dem Auto.",
    es: "Gran playa de arena de la Côte de Nacre (Sword Beach), a ~20 min en coche.",
    it: "Grande spiaggia di sabbia della Côte de Nacre (Sword Beach), a ~20 min in auto.",
  },
  "Le restaurant le plus proche, juste à côté du logement.": {
    en: "The nearest restaurant, right next to the apartment.",
    de: "Das nächstgelegene Restaurant, direkt neben der Unterkunft.",
    es: "El restaurante más cercano, justo al lado del alojamiento.",
    it: "Il ristorante più vicino, proprio accanto all'alloggio.",
  },
  "Cuisine française, à ~8 min à pied du logement.": {
    en: "French cuisine, ~8 min on foot from the apartment.",
    de: "Französische Küche, ~8 Gehminuten von der Unterkunft.",
    es: "Cocina francesa, a ~8 min a pie del alojamiento.",
    it: "Cucina francese, a ~8 min a piedi dall'alloggio.",
  },
  "Rue aux Namps, dans le quartier Saint-Sauveur : une adresse que nous recommandons.": {
    en: "Rue aux Namps, in the Saint-Sauveur district: a place we recommend.",
    de: "Rue aux Namps im Viertel Saint-Sauveur: eine Adresse, die wir empfehlen.",
    es: "Rue aux Namps, en el barrio de Saint-Sauveur: un lugar que recomendamos.",
    it: "Rue aux Namps, nel quartiere Saint-Sauveur: un indirizzo che vi consigliamo.",
  },
  "Rue de Geôle, au pied du château : une adresse que nous recommandons.": {
    en: "Rue de Geôle, at the foot of the castle: a place we recommend.",
    de: "Rue de Geôle, am Fuß des Schlosses: eine Adresse, die wir empfehlen.",
    es: "Rue de Geôle, a los pies del castillo: un lugar que recomendamos.",
    it: "Rue de Geôle, ai piedi del castello: un indirizzo che vi consigliamo.",
  },
  "Burgers maison, 6 rue Buquet. Tél. 02 31 39 55 03.": {
    en: "Homemade burgers, 6 rue Buquet. Tel. 02 31 39 55 03.",
    de: "Hausgemachte Burger, Rue Buquet 6. Tel. 02 31 39 55 03.",
    es: "Hamburguesas caseras, 6 rue Buquet. Tel. 02 31 39 55 03.",
    it: "Hamburger fatti in casa, 6 rue Buquet. Tel. 02 31 39 55 03.",
  },
  "Rue Écuyère, en centre-ville : une adresse que nous recommandons.": {
    en: "Rue Écuyère, in the city centre: a place we recommend.",
    de: "Rue Écuyère im Stadtzentrum: eine Adresse, die wir empfehlen.",
    es: "Rue Écuyère, en el centro: un lugar que recomendamos.",
    it: "Rue Écuyère, in centro: un indirizzo che vi consigliamo.",
  },
  "Rue Montoir-Poissonnerie : coffee shop, idéal pour une pause café.": {
    en: "Rue Montoir-Poissonnerie: a coffee shop, ideal for a coffee break.",
    de: "Rue Montoir-Poissonnerie: Coffeeshop, ideal für eine Kaffeepause.",
    es: "Rue Montoir-Poissonnerie: cafetería, ideal para una pausa para el café.",
    it: "Rue Montoir-Poissonnerie: coffee shop, ideale per una pausa caffè.",
  },
  "Coffee shop de la rue Écuyère : cafés de spécialité et douceurs.": {
    en: "Coffee shop on rue Écuyère: specialty coffee and sweet treats.",
    de: "Coffeeshop in der Rue Écuyère: Spezialitätenkaffee und Süßes.",
    es: "Cafetería de la rue Écuyère: cafés de especialidad y dulces.",
    it: "Coffee shop di rue Écuyère: caffè specialty e dolcetti.",
  },
  "Rue Buquet, près du port : un bar que nous recommandons.": {
    en: "Rue Buquet, near the harbour: a bar we recommend.",
    de: "Rue Buquet, nahe dem Hafen: eine Bar, die wir empfehlen.",
    es: "Rue Buquet, cerca del puerto: un bar que recomendamos.",
    it: "Rue Buquet, vicino al porto: un bar che vi consigliamo.",
  },
  "Avenue de Tourville, près du port : bar rock et concerts.": {
    en: "Avenue de Tourville, near the harbour: rock bar and live gigs.",
    de: "Avenue de Tourville, nahe dem Hafen: Rockbar und Konzerte.",
    es: "Avenue de Tourville, cerca del puerto: bar de rock y conciertos.",
    it: "Avenue de Tourville, vicino al porto: bar rock e concerti.",
  },
  "L'épicentre de la vie nocturne caennaise : bars et pubs à la suite, à ~15 min à pied.": {
    en: "The heart of Caen's nightlife: one bar and pub after another, ~15 min on foot.",
    de: "Das Zentrum des Nachtlebens von Caen: Bars und Pubs aneinandergereiht, ~15 Min. zu Fuß.",
    es: "El epicentro de la vida nocturna de Caen: bares y pubs uno tras otro, a ~15 min a pie.",
    it: "L'epicentro della vita notturna di Caen: bar e pub uno dopo l'altro, a ~15 min a piedi.",
  },
  "Rue Guynemer, face à la mer : machines à sous, jeux de table et restaurant, à ~25 min en voiture.": {
    en: "Rue Guynemer, facing the sea: slot machines, table games and a restaurant, ~25 min by car.",
    de: "Rue Guynemer, direkt am Meer: Spielautomaten, Tischspiele und Restaurant, ~25 Min. mit dem Auto.",
    es: "Rue Guynemer, frente al mar: máquinas tragaperras, juegos de mesa y restaurante, a ~25 min en coche.",
    it: "Rue Guynemer, di fronte al mare: slot machine, giochi da tavolo e ristorante, a ~25 min in auto.",
  },
  "Le grand marché du vendredi matin, place Saint-Sauveur : produits frais, fromages, poissons et primeurs.": {
    en: "The big Friday-morning market on place Saint-Sauveur: fresh produce, cheese, fish, fruit and vegetables.",
    de: "Der große Freitagsmarkt auf der Place Saint-Sauveur: frische Produkte, Käse, Fisch, Obst und Gemüse.",
    es: "El gran mercado del viernes por la mañana en la place Saint-Sauveur: productos frescos, quesos, pescado, frutas y verduras.",
    it: "Il grande mercato del venerdì mattina in place Saint-Sauveur: prodotti freschi, formaggi, pesce, frutta e verdura.",
  },
  "Rue des Croisiers, dans le centre historique : une galerie que nous recommandons.": {
    en: "Rue des Croisiers, in the historic centre: a gallery we recommend.",
    de: "Rue des Croisiers in der Altstadt: eine Galerie, die wir empfehlen.",
    es: "Rue des Croisiers, en el centro histórico: una galería que recomendamos.",
    it: "Rue des Croisiers, nel centro storico: una galleria che vi consigliamo.",
  },
  "Caviste rue aux Namps : de jolies bouteilles à offrir ou partager.": {
    en: "Wine shop on rue aux Namps: lovely bottles to give or to share.",
    de: "Weinhandlung in der Rue aux Namps: schöne Flaschen zum Verschenken oder Teilen.",
    es: "Vinoteca en la rue aux Namps: bonitas botellas para regalar o compartir.",
    it: "Enoteca in rue aux Namps: belle bottiglie da regalare o condividere.",
  },
  "L'artère commerçante de Caen : boutiques, enseignes et grands magasins, à ~15 min à pied.": {
    en: "Caen's main shopping street: boutiques, chain stores and department stores, ~15 min on foot.",
    de: "Die Einkaufsstraße von Caen: Boutiquen, Ketten und Kaufhäuser, ~15 Min. zu Fuß.",
    es: "La gran calle comercial de Caen: tiendas, cadenas y grandes almacenes, a ~15 min a pie.",
    it: "La via dello shopping di Caen: boutique, catene e grandi magazzini, a ~15 min a piedi.",
  },
  "Place Saint-Pierre : plans, idées de visites et billetterie.": {
    en: "Place Saint-Pierre: maps, ideas for visits and tickets.",
    de: "Place Saint-Pierre: Stadtpläne, Ausflugstipps und Ticketverkauf.",
    es: "Place Saint-Pierre: planos, ideas de visitas y venta de entradas.",
    it: "Place Saint-Pierre: mappe, idee di visita e biglietteria.",
  },
  "Bureau de poste rue Georges Lebret, près de la Prairie.": {
    en: "Post office on rue Georges Lebret, near the Prairie.",
    de: "Postamt in der Rue Georges Lebret, nahe der Prairie.",
    es: "Oficina de correos en la rue Georges Lebret, cerca de la Prairie.",
    it: "Ufficio postale in rue Georges Lebret, vicino alla Prairie.",
  },
  "Rue de la Défense Passive, au Calvaire Saint-Pierre : la supérette la plus pratique (~8 min à pied).": {
    en: "Rue de la Défense Passive, at Calvaire Saint-Pierre: the handiest convenience store (~8 min on foot).",
    de: "Rue de la Défense Passive, am Calvaire Saint-Pierre: der praktischste Supermarkt (~8 Min. zu Fuß).",
    es: "Rue de la Défense Passive, en el Calvaire Saint-Pierre: el supermercado más práctico (~8 min a pie).",
    it: "Rue de la Défense Passive, al Calvaire Saint-Pierre: il minimarket più comodo (~8 min a piedi).",
  },
  "Rue Lanfranc : hypermarché pour les courses complètes, à ~5 min en voiture.": {
    en: "Rue Lanfranc: hypermarket for a full shop, ~5 min by car.",
    de: "Rue Lanfranc: großer Supermarkt für den Wocheneinkauf, ~5 Min. mit dem Auto.",
    es: "Rue Lanfranc: hipermercado para la compra completa, a ~5 min en coche.",
    it: "Rue Lanfranc: ipermercato per la spesa completa, a ~5 min in auto.",
  },
  "Rue Saint-Pierre : supérette de centre-ville pour le dépannage.": {
    en: "Rue Saint-Pierre: city-centre convenience store for the essentials.",
    de: "Rue Saint-Pierre: kleiner Supermarkt im Zentrum für das Nötigste.",
    es: "Rue Saint-Pierre: tienda de conveniencia en el centro para lo básico.",
    it: "Rue Saint-Pierre: minimarket in centro per le necessità.",
  },
  "Rue Basse, près du port : supérette de dépannage.": {
    en: "Rue Basse, near the harbour: convenience store.",
    de: "Rue Basse, nahe dem Hafen: kleiner Supermarkt.",
    es: "Rue Basse, cerca del puerto: tienda de conveniencia.",
    it: "Rue Basse, vicino al porto: minimarket.",
  },
  "Boulangerie du Calvaire Saint-Pierre, à ~7 min à pied : pain frais et viennoiseries du matin.": {
    en: "Bakery at Calvaire Saint-Pierre, ~7 min on foot: fresh bread and morning pastries.",
    de: "Bäckerei am Calvaire Saint-Pierre, ~7 Min. zu Fuß: frisches Brot und Gebäck zum Frühstück.",
    es: "Panadería del Calvaire Saint-Pierre, a ~7 min a pie: pan recién hecho y bollería por la mañana.",
    it: "Panetteria del Calvaire Saint-Pierre, a ~7 min a piedi: pane fresco e viennoiserie del mattino.",
  },
  "Boulangerie-pâtisserie, à ~8 min à pied côté rue de la Délivrande.": {
    en: "Bakery and pâtisserie, ~8 min on foot towards rue de la Délivrande.",
    de: "Bäckerei-Konditorei, ~8 Min. zu Fuß Richtung Rue de la Délivrande.",
    es: "Panadería-pastelería, a ~8 min a pie hacia la rue de la Délivrande.",
    it: "Panetteria-pasticceria, a ~8 min a piedi verso rue de la Délivrande.",
  },
  "Place Saint-Sauveur : boulangerie-pâtisserie, pain au levain et viennoiseries.": {
    en: "Place Saint-Sauveur: bakery and pâtisserie, sourdough bread and pastries.",
    de: "Place Saint-Sauveur: Bäckerei-Konditorei, Sauerteigbrot und Gebäck.",
    es: "Place Saint-Sauveur: panadería-pastelería, pan de masa madre y bollería.",
    it: "Place Saint-Sauveur: panetteria-pasticceria, pane a lievitazione naturale e viennoiserie.",
  },
  "Rue Guillaume le Conquérant : fromages normands et d'ailleurs, de bon conseil.": {
    en: "Rue Guillaume le Conquérant: cheeses from Normandy and beyond, with good advice.",
    de: "Rue Guillaume le Conquérant: Käse aus der Normandie und anderswo, gute Beratung.",
    es: "Rue Guillaume le Conquérant: quesos normandos y de otras regiones, con buenos consejos.",
    it: "Rue Guillaume le Conquérant: formaggi normanni e non solo, ottimi consigli.",
  },
  "Rue Guillaume le Conquérant : poissons et fruits de mer de la côte normande.": {
    en: "Rue Guillaume le Conquérant: fish and seafood from the Normandy coast.",
    de: "Rue Guillaume le Conquérant: Fisch und Meeresfrüchte von der normannischen Küste.",
    es: "Rue Guillaume le Conquérant: pescado y marisco de la costa normanda.",
    it: "Rue Guillaume le Conquérant: pesce e frutti di mare della costa normanna.",
  },
  "Boulevard des Alliés : boucherie-charcuterie artisanale.": {
    en: "Boulevard des Alliés: traditional butcher and delicatessen.",
    de: "Boulevard des Alliés: handwerkliche Metzgerei.",
    es: "Boulevard des Alliés: carnicería-charcutería artesanal.",
    it: "Boulevard des Alliés: macelleria-salumeria artigianale.",
  },
  "Rue Saint-Jean : crémerie-fromagerie, beurre et produits laitiers normands.": {
    en: "Rue Saint-Jean: dairy and cheese shop, Normandy butter and dairy products.",
    de: "Rue Saint-Jean: Käse- und Milchladen, normannische Butter und Milchprodukte.",
    es: "Rue Saint-Jean: quesería-lechería, mantequilla y lácteos normandos.",
    it: "Rue Saint-Jean: latteria-formaggeria, burro e latticini normanni.",
  },
  "L'arrêt de tram le plus proche du logement (~3 min à pied) : rejoignez le centre, la gare et la presqu'île.": {
    en: "The nearest tram stop to the apartment (~3 min on foot): reach the city centre, the station and the presqu'île.",
    de: "Die nächstgelegene Straßenbahnhaltestelle (~3 Min. zu Fuß): ins Zentrum, zum Bahnhof und zur Presqu'île.",
    es: "La parada de tranvía más cercana al alojamiento (~3 min a pie): vaya al centro, a la estación y a la presqu'île.",
    it: "La fermata del tram più vicina all'alloggio (~3 min a piedi): raggiungete il centro, la stazione e la presqu'île.",
  },
  "Arrêt de tram et de bus de l'esplanade de la Paix (~6 min à pied), au pied du campus.": {
    en: "Tram and bus stop on the esplanade de la Paix (~6 min on foot), at the foot of the campus.",
    de: "Straßenbahn- und Bushaltestelle an der Esplanade de la Paix (~6 Min. zu Fuß), am Fuß des Campus.",
    es: "Parada de tranvía y autobús de la esplanade de la Paix (~6 min a pie), a los pies del campus.",
    it: "Fermata del tram e del bus dell'esplanade de la Paix (~6 min a piedi), ai piedi del campus.",
  },
  "Liaisons directes vers Paris Saint-Lazare (~2h). À ~15 min en tram depuis l'arrêt CROUS - SUAPS.": {
    en: "Direct trains to Paris Saint-Lazare (~2h). ~15 min by tram from the CROUS - SUAPS stop.",
    de: "Direktverbindungen nach Paris Saint-Lazare (~2 Std.). ~15 Min. mit der Straßenbahn ab der Haltestelle CROUS - SUAPS.",
    es: "Conexiones directas a París Saint-Lazare (~2 h). A ~15 min en tranvía desde la parada CROUS - SUAPS.",
    it: "Collegamenti diretti per Parigi Saint-Lazare (~2 h). A ~15 min in tram dalla fermata CROUS - SUAPS.",
  },
  "Bus régionaux (Nomad) vers les plages, Bayeux et le reste du Calvados, à côté de la gare SNCF.": {
    en: "Regional buses (Nomad) to the beaches, Bayeux and the rest of Calvados, next to the train station.",
    de: "Regionalbusse (Nomad) zu den Stränden, nach Bayeux und in den restlichen Calvados, neben dem Bahnhof.",
    es: "Autobuses regionales (Nomad) hacia las playas, Bayeux y el resto de Calvados, junto a la estación de tren.",
    it: "Autobus regionali (Nomad) verso le spiagge, Bayeux e il resto del Calvados, accanto alla stazione ferroviaria.",
  },
  "Place de la Gare : location de voitures pour explorer la Normandie.": {
    en: "Place de la Gare: car hire to explore Normandy.",
    de: "Place de la Gare: Autovermietung, um die Normandie zu erkunden.",
    es: "Place de la Gare: alquiler de coches para explorar Normandía.",
    it: "Place de la Gare: noleggio auto per esplorare la Normandia.",
  },
  "Station-service boulevard Yves Guillou.": {
    en: "Petrol station on boulevard Yves Guillou.",
    de: "Tankstelle am Boulevard Yves Guillou.",
    es: "Gasolinera en el boulevard Yves Guillou.",
    it: "Distributore di benzina in boulevard Yves Guillou.",
  },
  "La pharmacie la plus proche du logement (~7 min à pied). Pharmacie de garde : composez le 3237.": {
    en: "The nearest pharmacy to the apartment (~7 min on foot). Duty pharmacy: dial 3237.",
    de: "Die nächstgelegene Apotheke (~7 Min. zu Fuß). Notdienstapotheke: 3237 wählen.",
    es: "La farmacia más cercana al alojamiento (~7 min a pie). Farmacia de guardia: marque el 3237.",
    it: "La farmacia più vicina all'alloggio (~7 min a piedi). Farmacia di turno: chiamate il 3237.",
  },
  "Rue Saint-Pierre, en centre-ville.": {
    en: "Rue Saint-Pierre, in the city centre.",
    de: "Rue Saint-Pierre, im Stadtzentrum.",
    es: "Rue Saint-Pierre, en el centro.",
    it: "Rue Saint-Pierre, in centro.",
  },
  "Place Malherbe, en bas de la rue Écuyère.": {
    en: "Place Malherbe, at the bottom of rue Écuyère.",
    de: "Place Malherbe, am unteren Ende der Rue Écuyère.",
    es: "Place Malherbe, al final de la rue Écuyère.",
    it: "Place Malherbe, in fondo a rue Écuyère.",
  },
  "Boulevard Dunois : pour votre compagnon à quatre pattes en cas de besoin.": {
    en: "Boulevard Dunois: for your four-legged friend if needed.",
    de: "Boulevard Dunois: für Ihren Vierbeiner im Bedarfsfall.",
    es: "Boulevard Dunois: para su compañero de cuatro patas si lo necesita.",
    it: "Boulevard Dunois: per il vostro amico a quattro zampe in caso di necessità.",
  },
  "Fossés Saint-Julien, à ~12 min à pied : l'établissement de santé le plus proche du logement.": {
    en: "Fossés Saint-Julien, ~12 min on foot: the nearest healthcare facility to the apartment.",
    de: "Fossés Saint-Julien, ~12 Min. zu Fuß: die nächstgelegene Gesundheitseinrichtung.",
    es: "Fossés Saint-Julien, a ~12 min a pie: el centro sanitario más cercano al alojamiento.",
    it: "Fossés Saint-Julien, a ~12 min a piedi: la struttura sanitaria più vicina all'alloggio.",
  },
  "Rue des Roquemonts, près du Mémorial (urgences privées). Tél. 02 31 15 51 51.": {
    en: "Rue des Roquemonts, near the Mémorial (private A&E). Tel. 02 31 15 51 51.",
    de: "Rue des Roquemonts, nahe dem Mémorial (private Notaufnahme). Tel. 02 31 15 51 51.",
    es: "Rue des Roquemonts, cerca del Memorial (urgencias privadas). Tel. 02 31 15 51 51.",
    it: "Rue des Roquemonts, vicino al Memoriale (pronto soccorso privato). Tel. 02 31 15 51 51.",
  },
  "Rue des Teinturiers : laverie automatique, près du château.": {
    en: "Rue des Teinturiers: self-service launderette, near the castle.",
    de: "Rue des Teinturiers: Waschsalon, nahe dem Schloss.",
    es: "Rue des Teinturiers: lavandería autoservicio, cerca del castillo.",
    it: "Rue des Teinturiers: lavanderia self-service, vicino al castello.",
  },
  "Rue Écuyère : laverie automatique en centre-ville.": {
    en: "Rue Écuyère: self-service launderette in the city centre.",
    de: "Rue Écuyère: Waschsalon im Stadtzentrum.",
    es: "Rue Écuyère: lavandería autoservicio en el centro.",
    it: "Rue Écuyère: lavanderia self-service in centro.",
  },
  "Rue du Pont Saint-Jacques : pressing et nettoyage.": {
    en: "Rue du Pont Saint-Jacques: dry cleaning.",
    de: "Rue du Pont Saint-Jacques: chemische Reinigung.",
    es: "Rue du Pont Saint-Jacques: tintorería.",
    it: "Rue du Pont Saint-Jacques: lavanderia e tintoria.",
  },
  "114 rue de Geôle : le bar-tabac le plus proche du logement (~9 min à pied).": {
    en: "114 rue de Geôle: the nearest bar-tabac to the apartment (~9 min on foot).",
    de: "Rue de Geôle 114: die nächstgelegene Tabak-Bar (~9 Min. zu Fuß).",
    es: "114 rue de Geôle: el bar-estanco más cercano al alojamiento (~9 min a pie).",
    it: "114 rue de Geôle: il bar-tabacchi più vicino all'alloggio (~9 min a piedi).",
  },
  "Rue Pemagnie : tabac et presse, dans le centre historique.": {
    en: "Rue Pemagnie: tobacconist and newsagent, in the historic centre.",
    de: "Rue Pemagnie: Tabakladen und Zeitschriften, in der Altstadt.",
    es: "Rue Pemagnie: estanco y prensa, en el centro histórico.",
    it: "Rue Pemagnie: tabacchi e giornali, nel centro storico.",
  },
  "Commencez la journée par une balade dans la Vallée des Jardins, juste à côté, puis descendez par le Jardin des Plantes jusqu'au château : tout se fait à pied. Le vendredi matin, ne manquez pas le marché de la place Saint-Sauveur — et pour les gourmands, goûtez les tripes à la mode de Caen, la spécialité locale !": {
    en: "Start your day with a stroll through the Vallée des Jardins, right next door, then walk down via the Jardin des Plantes to the castle: everything is within walking distance. On Friday morning, don't miss the market on place Saint-Sauveur — and foodies should try tripes à la mode de Caen, the local speciality!",
    de: "Beginnen Sie den Tag mit einem Spaziergang durch die Vallée des Jardins gleich nebenan und gehen Sie dann über den Jardin des Plantes hinunter zum Schloss: alles zu Fuß erreichbar. Verpassen Sie freitagmorgens nicht den Markt auf der Place Saint-Sauveur — und Feinschmecker sollten die Kutteln nach Caener Art probieren, die lokale Spezialität!",
    es: "Empiece el día con un paseo por la Vallée des Jardins, justo al lado, y después baje por el Jardin des Plantes hasta el castillo: todo se hace a pie. El viernes por la mañana, no se pierda el mercado de la place Saint-Sauveur — y si es goloso, pruebe los callos a la moda de Caen, ¡la especialidad local!",
    it: "Iniziate la giornata con una passeggiata nella Vallée des Jardins, proprio accanto, poi scendete attraverso il Jardin des Plantes fino al castello: tutto si fa a piedi. Il venerdì mattina non perdetevi il mercato di place Saint-Sauveur — e per i golosi, assaggiate la trippa alla moda di Caen, la specialità locale!",
  },
  "Au 38 rue des Tilleuls, passez le portillon rouge, puis montez les escaliers.": {
    en: "At 38 rue des Tilleuls, go through the red gate, then climb the stairs.",
    de: "Gehen Sie in der Rue des Tilleuls 38 durch das rote Törchen und dann die Treppe hinauf.",
    es: "En el 38 de la rue des Tilleuls, pase la pequeña puerta roja y suba las escaleras.",
    it: "Al 38 di rue des Tilleuls, passate il cancelletto rosso, poi salite le scale.",
  },
  "Remontez l'allée jusqu'à la maison.": {
    en: "Walk up the path to the house.",
    de: "Gehen Sie den Weg hinauf bis zum Haus.",
    es: "Suba por el camino hasta la casa.",
    it: "Risalite il vialetto fino alla casa.",
  },
  "Dirigez-vous sur la gauche de l'immeuble. Trois boîtes à clés sont fixées au mur : la vôtre est la boîte seule, en bas à gauche.": {
    en: "Head to the left-hand side of the building. Three key boxes are fixed to the wall: yours is the one on its own, at the bottom left.",
    de: "Gehen Sie zur linken Seite des Gebäudes. An der Wand hängen drei Schlüsselkästen: Ihrer ist der einzelne, unten links.",
    es: "Diríjase al lado izquierdo del edificio. Hay tres cajas de llaves en la pared: la suya es la que está sola, abajo a la izquierda.",
    it: "Dirigetevi sul lato sinistro dell'edificio. Al muro sono fissate tre cassette delle chiavi: la vostra è quella da sola, in basso a sinistra.",
  },
  "Montez ensuite les escaliers sur votre droite pour accéder à la résidence. La porte blanche, sous le balcon, est la porte de la résidence : elle est toujours ouverte, pas besoin de clé.": {
    en: "Then climb the stairs on your right to reach the residence. The white door under the balcony is the residence's front door: it is always open, no key needed.",
    de: "Gehen Sie dann die Treppe zu Ihrer Rechten hinauf zur Wohnanlage. Die weiße Tür unter dem Balkon ist die Eingangstür der Wohnanlage: Sie ist immer offen, kein Schlüssel nötig.",
    es: "Después suba las escaleras a su derecha para acceder a la residencia. La puerta blanca, bajo el balcón, es la puerta de la residencia: siempre está abierta, no necesita llave.",
    it: "Salite poi le scale alla vostra destra per accedere alla residenza. La porta bianca, sotto il balcone, è la porta della residenza: è sempre aperta, non serve la chiave.",
  },
  "La boîte à clés se trouve sur le côté gauche de l'immeuble, au 38 rue des Tilleuls (passez le portillon rouge) : c'est la boîte seule, en bas à gauche — celle entourée en vert sur la photo": {
    en: "The key box is on the left-hand side of the building, at 38 rue des Tilleuls (go through the red gate): it's the one on its own, at the bottom left — the one circled in green in the photo",
    de: "Der Schlüsselkasten befindet sich auf der linken Seite des Gebäudes, Rue des Tilleuls 38 (gehen Sie durch das rote Törchen): Es ist der einzelne, unten links — der auf dem Foto grün eingekreiste",
    es: "La caja de llaves se encuentra en el lado izquierdo del edificio, en el 38 de la rue des Tilleuls (pase la pequeña puerta roja): es la que está sola, abajo a la izquierda — la rodeada en verde en la foto",
    it: "La cassetta delle chiavi si trova sul lato sinistro dell'edificio, al 38 di rue des Tilleuls (passate il cancelletto rosso): è quella da sola, in basso a sinistra — quella cerchiata in verde nella foto",
  },
  "Pour allumer le radiateur, soulevez le petit capot et appuyez sur le bouton marche/arrêt (au centre) : l'écran affiche « Con » (mode confort). Réglez ensuite la température avec les touches + et −. Merci de limiter votre consommation et de baisser le chauffage avant de partir.\n\n🎬 La vidéo ci-dessous montre la manipulation.": {
    en: "To switch on the radiator, lift the small cover and press the on/off button (in the centre): the screen shows \"Con\" (comfort mode). Then set the temperature with the + and − buttons. Please keep your energy use reasonable and turn the heating down before leaving.\n\n🎬 The video below shows how to do it.",
    de: "Um den Heizkörper einzuschalten, heben Sie die kleine Abdeckung an und drücken Sie die Ein-/Aus-Taste (in der Mitte): Das Display zeigt „Con“ (Komfortmodus). Stellen Sie dann die Temperatur mit den Tasten + und − ein. Bitte achten Sie auf Ihren Verbrauch und drehen Sie die Heizung vor der Abreise herunter.\n\n🎬 Das Video unten zeigt die Bedienung.",
    es: "Para encender el radiador, levante la pequeña tapa y pulse el botón de encendido/apagado (en el centro): la pantalla muestra «Con» (modo confort). Después ajuste la temperatura con los botones + y −. Le rogamos moderar el consumo y bajar la calefacción antes de irse.\n\n🎬 El vídeo de abajo muestra cómo hacerlo.",
    it: "Per accendere il radiatore, sollevate il piccolo coperchio e premete il pulsante on/off (al centro): lo schermo mostra «Con» (modalità comfort). Regolate poi la temperatura con i tasti + e −. Vi preghiamo di limitare i consumi e di abbassare il riscaldamento prima di partire.\n\n🎬 Il video qui sotto mostra come fare.",
  },
  "Bienvenue au Tilleul 8 ! Votre studio, pensé pour une personne, est niché dans une rue calme, à deux pas de l'université, du Jardin des Plantes et de la Vallée des Jardins. Son coin bureau avec vue sur la verdure est idéal pour étudier ou télétravailler, et le château comme le centre historique sont à une dizaine de minutes à pied. Très bon séjour à Caen ! 🌳": {
    en: "Welcome to Tilleul 8! Your studio, designed for one person, is tucked away on a quiet street, a stone's throw from the university, the Jardin des Plantes and the Vallée des Jardins. Its desk area overlooking the greenery is ideal for studying or remote working, and the castle and the historic centre are about ten minutes' walk away. Enjoy your stay in Caen! 🌳",
    de: "Willkommen im Tilleul 8! Ihr Studio für eine Person liegt in einer ruhigen Straße, nur wenige Schritte von der Universität, dem Jardin des Plantes und der Vallée des Jardins entfernt. Die Schreibecke mit Blick ins Grüne ist ideal zum Lernen oder für Homeoffice, und Schloss und Altstadt erreichen Sie in etwa zehn Gehminuten. Einen schönen Aufenthalt in Caen! 🌳",
    es: "¡Bienvenido a Tilleul 8! Su estudio, pensado para una persona, se encuentra en una calle tranquila, a dos pasos de la universidad, del Jardin des Plantes y de la Vallée des Jardins. Su rincón de trabajo con vistas a la vegetación es ideal para estudiar o teletrabajar, y el castillo y el centro histórico están a unos diez minutos a pie. ¡Que disfrute de su estancia en Caen! 🌳",
    it: "Benvenuti al Tilleul 8! Il vostro monolocale, pensato per una persona, si trova in una via tranquilla, a due passi dall'università, dal Jardin des Plantes e dalla Vallée des Jardins. L'angolo scrivania con vista sul verde è ideale per studiare o lavorare da remoto, e il castello e il centro storico sono a una decina di minuti a piedi. Buon soggiorno a Caen! 🌳",
  },
  "🅿️ Pas de parking privé : le stationnement se fait gratuitement dans la rue des Tilleuls, où les places sont faciles à trouver.\n🅿️ Vous pouvez aussi vous garer dans les rues voisines : rue Branly, rue du Magasin à Poudre et avenue de Courseulles.\n🅿️ Parkings souterrains payants dans le centre : Mairie, Château et Paul Doumer (tarifs sur indigoneo.fr).": {
    en: "🅿️ No private car park: parking is free on rue des Tilleuls itself, where spaces are easy to find.\n🅿️ You can also park in the nearby streets: rue Branly, rue du Magasin à Poudre and avenue de Courseulles.\n🅿️ Paid underground car parks in the centre: Mairie, Château and Paul Doumer (rates on indigoneo.fr).",
    de: "🅿️ Kein privater Parkplatz: Sie parken kostenlos direkt in der Rue des Tilleuls, wo man leicht einen Platz findet.\n🅿️ Sie können auch in den Nachbarstraßen parken: Rue Branly, Rue du Magasin à Poudre und Avenue de Courseulles.\n🅿️ Kostenpflichtige Tiefgaragen im Zentrum: Mairie, Château und Paul Doumer (Tarife auf indigoneo.fr).",
    es: "🅿️ No hay aparcamiento privado: se aparca gratis en la propia rue des Tilleuls, donde es fácil encontrar sitio.\n🅿️ También puede aparcar en las calles cercanas: rue Branly, rue du Magasin à Poudre y avenue de Courseulles.\n🅿️ Aparcamientos subterráneos de pago en el centro: Mairie, Château y Paul Doumer (tarifas en indigoneo.fr).",
    it: "🅿️ Nessun parcheggio privato: si parcheggia gratuitamente in rue des Tilleuls, dove è facile trovare posto.\n🅿️ Potete anche parcheggiare nelle vie vicine: rue Branly, rue du Magasin à Poudre e avenue de Courseulles.\n🅿️ Parcheggi sotterranei a pagamento in centro: Mairie, Château e Paul Doumer (tariffe su indigoneo.fr).",
  },
  "Pièce de vie avec canapé convertible (vrai matelas) et rangements": {
    en: "Living space with a sofa bed (real mattress) and storage",
    de: "Wohnraum mit Schlafsofa (echte Matratze) und Stauraum",
    es: "Sala de estar con sofá cama (colchón de verdad) y espacio de almacenamiento",
    it: "Zona giorno con divano letto (vero materasso) e spazi di rimessaggio",
  },
  "Coin bureau avec vue dégagée sur la verdure": {
    en: "Desk area with an open view over the greenery",
    de: "Schreibecke mit freiem Blick ins Grüne",
    es: "Rincón de trabajo con vistas despejadas a la vegetación",
    it: "Angolo scrivania con vista aperta sul verde",
  },
  "📶 Pas de WiFi ni de TV": {
    en: "📶 No WiFi or TV",
    de: "📶 Kein WLAN und kein Fernseher",
    es: "📶 Sin WiFi ni televisión",
    it: "📶 Niente WiFi né TV",
  },
  "Le studio ne dispose ni du WiFi ni de la télévision. Pensez à prévoir votre connexion mobile (4G/5G) pour toute la durée de votre séjour.": {
    en: "The studio has neither WiFi nor a television. Please make sure you have mobile data (4G/5G) for the whole of your stay.",
    de: "Das Studio verfügt weder über WLAN noch über einen Fernseher. Bitte sorgen Sie für mobiles Internet (4G/5G) für die gesamte Dauer Ihres Aufenthalts.",
    es: "El estudio no dispone de WiFi ni de televisión. Prevea su conexión móvil (4G/5G) para toda su estancia.",
    it: "Il monolocale non dispone né di WiFi né di televisione. Prevedete la vostra connessione mobile (4G/5G) per tutta la durata del soggiorno.",
  },
  "À votre arrivée, quelques essentiels vous attendent :\n\n• 🧻 Papier toilette & savon\n• 🧴 Gel douche & shampoing\n• 🧂 Huile, sel & poivre\n• 🧽 Produit vaisselle & éponge": {
    en: "When you arrive, a few essentials are waiting for you:\n\n• 🧻 Toilet paper & soap\n• 🧴 Shower gel & shampoo\n• 🧂 Oil, salt & pepper\n• 🧽 Washing-up liquid & sponge",
    de: "Bei Ihrer Ankunft erwarten Sie einige Grundausstattungen:\n\n• 🧻 Toilettenpapier & Seife\n• 🧴 Duschgel & Shampoo\n• 🧂 Öl, Salz & Pfeffer\n• 🧽 Spülmittel & Schwamm",
    es: "A su llegada, le esperan algunos productos básicos:\n\n• 🧻 Papel higiénico y jabón\n• 🧴 Gel de ducha y champú\n• 🧂 Aceite, sal y pimienta\n• 🧽 Lavavajillas y esponja",
    it: "Al vostro arrivo troverete alcuni prodotti essenziali:\n\n• 🧻 Carta igienica e sapone\n• 🧴 Bagnoschiuma e shampoo\n• 🧂 Olio, sale e pepe\n• 🧽 Detersivo per piatti e spugna",
  },
  "Le studio accueille 1 personne sur le canapé convertible, équipé d'un vrai matelas pour un couchage confortable. Les draps sont fournis.\n\n🎬 La vidéo ci-dessous montre comment déplier le canapé-lit.": {
    en: "The studio sleeps 1 person on the sofa bed, fitted with a real mattress for a comfortable night. Bed linen is provided.\n\n🎬 The video below shows how to unfold the sofa bed.",
    de: "Das Studio bietet 1 Person Platz auf dem Schlafsofa mit echter Matratze für bequemen Schlaf. Bettwäsche wird gestellt.\n\n🎬 Das Video unten zeigt, wie man das Schlafsofa ausklappt.",
    es: "El estudio acoge a 1 persona en el sofá cama, equipado con un colchón de verdad para dormir cómodamente. Se proporcionan sábanas.\n\n🎬 El vídeo de abajo muestra cómo desplegar el sofá cama.",
    it: "Il monolocale ospita 1 persona sul divano letto, dotato di un vero materasso per dormire comodamente. Le lenzuola sono fornite.\n\n🎬 Il video qui sotto mostra come aprire il divano letto.",
  },
  "Linge de qualité hôtelière, traité par une blanchisserie professionnelle :\n\n• 🛏️ Draps fournis pour le canapé-lit\n• 🛁 Une serviette de toilette par voyageur + un tapis de bain\n• 🍽️ Un torchon de cuisine\n• 👕 Cintres, rangements & fer à repasser à disposition": {
    en: "Hotel-quality linen, cleaned by a professional laundry:\n\n• 🛏️ Bed linen provided for the sofa bed\n• 🛁 One bath towel per guest + a bath mat\n• 🍽️ A tea towel\n• 👕 Hangers, storage & an iron available",
    de: "Wäsche in Hotelqualität, von einer professionellen Wäscherei gereinigt:\n\n• 🛏️ Bettwäsche für das Schlafsofa wird gestellt\n• 🛁 Ein Badetuch pro Gast + eine Badematte\n• 🍽️ Ein Geschirrtuch\n• 👕 Kleiderbügel, Stauraum & Bügeleisen vorhanden",
    es: "Ropa de calidad hotelera, tratada por una lavandería profesional:\n\n• 🛏️ Sábanas incluidas para el sofá cama\n• 🛁 Una toalla de baño por huésped + una alfombrilla de baño\n• 🍽️ Un paño de cocina\n• 👕 Perchas, espacio de almacenamiento y plancha a su disposición",
    it: "Biancheria di qualità alberghiera, trattata da una lavanderia professionale:\n\n• 🛏️ Lenzuola fornite per il divano letto\n• 🛁 Un asciugamano a ospite + un tappetino da bagno\n• 🍽️ Uno strofinaccio da cucina\n• 👕 Grucce, spazi di rimessaggio e ferro da stiro a disposizione",
  },
  "Le coin cuisine est équipé pour préparer vos repas :\n\n• 🔥 Plaques de cuisson\n• ❄️ Réfrigérateur\n• 🍲 Four à micro-ondes\n• ☕ Cafetière, bouilloire & grille-pain\n• 🍴 Vaisselle, couverts, casseroles & poêles\n• 🧂 Huile, sel & poivre fournis": {
    en: "The kitchenette is equipped for cooking your meals:\n\n• 🔥 Hob\n• ❄️ Fridge\n• 🍲 Microwave\n• ☕ Coffee maker, kettle & toaster\n• 🍴 Crockery, cutlery, pots & pans\n• 🧂 Oil, salt & pepper provided",
    de: "Die Küchenecke ist zum Kochen ausgestattet:\n\n• 🔥 Kochplatten\n• ❄️ Kühlschrank\n• 🍲 Mikrowelle\n• ☕ Kaffeemaschine, Wasserkocher & Toaster\n• 🍴 Geschirr, Besteck, Töpfe & Pfannen\n• 🧂 Öl, Salz & Pfeffer vorhanden",
    es: "El rincón de cocina está equipado para preparar sus comidas:\n\n• 🔥 Placas de cocción\n• ❄️ Frigorífico\n• 🍲 Microondas\n• ☕ Cafetera, hervidor y tostadora\n• 🍴 Vajilla, cubiertos, ollas y sartenes\n• 🧂 Aceite, sal y pimienta incluidos",
    it: "L'angolo cottura è attrezzato per preparare i vostri pasti:\n\n• 🔥 Piastre di cottura\n• ❄️ Frigorifero\n• 🍲 Forno a microonde\n• ☕ Macchina del caffè, bollitore e tostapane\n• 🍴 Stoviglie, posate, pentole e padelle\n• 🧂 Olio, sale e pepe forniti",
  },
  "🪑 Espace de travail": {
    en: "🪑 Workspace",
    de: "🪑 Arbeitsplatz",
    es: "🪑 Espacio de trabajo",
    it: "🪑 Spazio di lavoro",
  },
  "Un coin bureau, face à la fenêtre et à la verdure, vous permet d'étudier ou de télétravailler confortablement. Pour la connexion, prévoyez votre partage de connexion mobile (pas de WiFi).": {
    en: "A desk area facing the window and the greenery lets you study or work remotely in comfort. For internet, plan to use your mobile hotspot (no WiFi).",
    de: "Eine Schreibecke mit Blick aus dem Fenster ins Grüne ermöglicht bequemes Lernen oder Homeoffice. Für Internet nutzen Sie bitte Ihren mobilen Hotspot (kein WLAN).",
    es: "Un rincón de trabajo, frente a la ventana y a la vegetación, le permite estudiar o teletrabajar con comodidad. Para la conexión, prevea compartir los datos de su móvil (no hay WiFi).",
    it: "Un angolo scrivania, di fronte alla finestra e al verde, vi permette di studiare o lavorare da remoto comodamente. Per la connessione, prevedete l'hotspot del vostro telefono (niente WiFi).",
  },
  "🚿 Salle d'eau": {
    en: "🚿 Shower room",
    de: "🚿 Duschbad",
    es: "🚿 Baño",
    it: "🚿 Bagno",
  },
  "La salle d'eau dispose d'une douche, d'un lavabo, d'un WC et d'un sèche-cheveux.": {
    en: "The shower room has a shower, a washbasin, a toilet and a hairdryer.",
    de: "Das Duschbad verfügt über Dusche, Waschbecken, WC und Haartrockner.",
    es: "El baño dispone de ducha, lavabo, inodoro y secador de pelo.",
    it: "Il bagno dispone di doccia, lavabo, WC e asciugacapelli.",
  },
  "Canapé convertible (vrai matelas)": {
    en: "Sofa bed (real mattress)",
    de: "Schlafsofa (echte Matratze)",
    es: "Sofá cama (colchón de verdad)",
    it: "Divano letto (vero materasso)",
  },
  "Four à micro-ondes": {
    en: "Microwave",
    de: "Mikrowelle",
    es: "Microondas",
    it: "Forno a microonde",
  },
  "Espace de travail dédié": {
    en: "Dedicated workspace",
    de: "Eigener Arbeitsplatz",
    es: "Espacio de trabajo",
    it: "Spazio di lavoro dedicato",
  },
  "Stores ou rideaux occultants": {
    en: "Blackout blinds or curtains",
    de: "Verdunkelungsrollos oder -vorhänge",
    es: "Persianas o cortinas opacas",
    it: "Tende o tapparelle oscuranti",
  },
  "⚠️ Serrure du portail cassée : ouvrez le portail directement à la poignée (vidéo dans les étapes ci-dessous)":
    {
      en: "⚠️ Gate lock broken: open the gate directly using the handle (video in the steps below)",
      de: "⚠️ Torschloss defekt: Öffnen Sie das Tor direkt am Griff (Video in den Schritten unten)",
      es: "⚠️ Cerradura de la verja rota: abra la verja directamente con la manilla (vídeo en los pasos de abajo)",
      it: "⚠️ Serratura del cancello rotta: aprite il cancello direttamente con la maniglia (video nei passaggi qui sotto)",
    },
  "⚠️ Le portail d'entrée a une serrure cassée : la clé ne fonctionne pas, mais le portail n'est pas verrouillé. Pour l'ouvrir, actionnez directement la poignée — deux façons sont possibles, montrées dans la vidéo ci-dessous. Pensez à bien refermer le portail derrière vous.":
    {
      en: "⚠️ The entrance gate has a broken lock: the key does not work, but the gate is not locked. To open it, use the handle directly — there are two ways, shown in the video below. Please close the gate properly behind you.",
      de: "⚠️ Das Eingangstor hat ein defektes Schloss: Der Schlüssel funktioniert nicht, aber das Tor ist nicht verriegelt. Zum Öffnen betätigen Sie direkt den Griff — es gibt zwei Möglichkeiten, die im Video unten gezeigt werden. Bitte schließen Sie das Tor hinter sich wieder richtig.",
      es: "⚠️ La verja de entrada tiene la cerradura rota: la llave no funciona, pero la verja no está cerrada con llave. Para abrirla, use directamente la manilla — hay dos formas, mostradas en el vídeo de abajo. Por favor, cierre bien la verja tras usted.",
      it: "⚠️ Il cancello d'ingresso ha la serratura rotta: la chiave non funziona, ma il cancello non è chiuso a chiave. Per aprirlo, usate direttamente la maniglia — ci sono due modi, mostrati nel video qui sotto. Vi preghiamo di richiudere bene il cancello dietro di voi.",
    },

  // =================================================================
  // Vaugueux 1 — Caen, 18 rue Graindorge
  // =================================================================
  "Duplex : salon-séjour et cuisine au rez-de-chaussée, chambre à l'étage": {
    en: "Duplex: living room and kitchen on the ground floor, bedroom upstairs",
    de: "Maisonette: Wohnzimmer und Küche im Erdgeschoss, Schlafzimmer im Obergeschoss",
    es: "Dúplex: salón y cocina en la planta baja, dormitorio arriba",
    it: "Duplex: soggiorno e cucina al piano terra, camera al piano superiore",
  },
  "Accès par un portillon vert, au fond du passage du 18 rue Graindorge": {
    en: "Access through a green gate, at the end of the passage at 18 rue Graindorge",
    de: "Zugang durch ein grünes Tor, am Ende des Durchgangs in der Rue Graindorge 18",
    es: "Acceso por una verja verde, al fondo del pasaje del 18 rue Graindorge",
    it: "Accesso tramite un cancelletto verde, in fondo al passaggio del 18 rue Graindorge",
  },
  "Clés dans une boîte à clé à code (le code vous est communiqué le jour de l'arrivée)":
    {
      en: "Keys in a code lockbox (the code is sent to you on the day of arrival)",
      de: "Schlüssel in einem Code-Schlüsselkasten (den Code erhalten Sie am Anreisetag)",
      es: "Llaves en una caja de seguridad con código (el código se le comunica el día de llegada)",
      it: "Chiavi in una cassetta con codice (il codice vi viene comunicato il giorno dell'arrivo)",
    },
  "Arrivée anticipée possible sur demande préalable": {
    en: "Early check-in possible on prior request",
    de: "Frühe Anreise auf vorherige Anfrage möglich",
    es: "Entrada anticipada posible previa solicitud",
    it: "Check-in anticipato possibile su richiesta preventiva",
  },
  "Le code de la boîte à clé vous est communiqué le jour de votre arrivée, par message.":
    {
      en: "The lockbox code is sent to you by message on the day of your arrival.",
      de: "Der Code des Schlüsselkastens wird Ihnen am Anreisetag per Nachricht mitgeteilt.",
      es: "El código de la caja de llaves se le comunica por mensaje el día de su llegada.",
      it: "Il codice della cassetta delle chiavi vi viene comunicato via messaggio il giorno dell'arrivo.",
    },
  "Rendez-vous au 18 rue Graindorge. Avancez sous le passage et empruntez les escaliers, puis tournez à droite : vous trouverez un portillon vert.":
    {
      en: "Go to 18 rue Graindorge. Walk through the passage and take the stairs, then turn right: you'll find a green gate.",
      de: "Gehen Sie zur Rue Graindorge 18. Gehen Sie durch den Durchgang und nehmen Sie die Treppe, dann rechts: Sie finden ein grünes Tor.",
      es: "Diríjase al 18 rue Graindorge. Avance por el pasaje y suba las escaleras, luego gire a la derecha: encontrará una verja verde.",
      it: "Recatevi al 18 di rue Graindorge. Proseguite sotto il passaggio e salite le scale, poi girate a destra: troverete un cancelletto verde.",
    },
  "Sur la boîte à clés du dessus, composez le code reçu par message, appuyez simultanément sur les boutons latéraux pour l'ouvrir, récupérez les clés, puis refermez la boîte et brouillez le code.":
    {
      en: "On the upper lockbox, enter the code received by message, press the side buttons at the same time to open it, take the keys, then close the box and scramble the code.",
      de: "Geben Sie am oberen Schlüsselkasten den per Nachricht erhaltenen Code ein, drücken Sie gleichzeitig die seitlichen Tasten zum Öffnen, nehmen Sie die Schlüssel, schließen Sie dann den Kasten und verstellen Sie den Code.",
      es: "En la caja de llaves de arriba, introduzca el código recibido por mensaje, pulse a la vez los botones laterales para abrirla, coja las llaves, luego cierre la caja y descomponga el código.",
      it: "Sulla cassetta delle chiavi in alto, componete il codice ricevuto via messaggio, premete contemporaneamente i pulsanti laterali per aprirla, prendete le chiavi, poi richiudete la cassetta e azzerate il codice.",
    },
  "Une fois dans la cour, montez les escaliers et passez la porte en bois. Votre porte est la première à droite : ouvrez-la avec l'autre clé. Pour verrouiller, levez la poignée puis tournez la clé. Bienvenue chez vous !":
    {
      en: "Once in the courtyard, go up the stairs and through the wooden door. Your door is the first on the right: open it with the other key. To lock, lift the handle then turn the key. Welcome!",
      de: "Im Hof angekommen, gehen Sie die Treppe hinauf und durch die Holztür. Ihre Tür ist die erste rechts: Öffnen Sie sie mit dem anderen Schlüssel. Zum Abschließen den Griff anheben und den Schlüssel drehen. Herzlich willkommen!",
      es: "Una vez en el patio, suba las escaleras y cruce la puerta de madera. Su puerta es la primera a la derecha: ábrala con la otra llave. Para cerrar, levante la manilla y gire la llave. ¡Bienvenido!",
      it: "Una volta nel cortile, salite le scale e varcate la porta di legno. La vostra porta è la prima a destra: apritela con l'altra chiave. Per chiudere, sollevate la maniglia e girate la chiave. Benvenuti!",
    },
  "Stationnement payant en journée (de 9h30 à 12h30 et de 14h à 19h) dans les rues Graindorge, du Vaugueux, avenue de la Libération et Montoir-Poissonnerie.\nParkings souterrains payants : Mairie, Château, Paul Doumer.\nTarifs des parkings : indigoneo.fr\nEn voirie : 1 h gratuite le mercredi et 2 h gratuites le samedi.":
    {
      en: "Paid parking during the day (9:30 a.m.–12:30 p.m. and 2–7 p.m.) on rue Graindorge, rue du Vaugueux, avenue de la Libération and rue Montoir-Poissonnerie.\nPaid underground car parks: Mairie, Château, Paul Doumer.\nParking rates: indigoneo.fr\nOn-street parking: 1 hour free on Wednesdays and 2 hours free on Saturdays.",
      de: "Kostenpflichtiges Parken tagsüber (9:30–12:30 Uhr und 14–19 Uhr) in der Rue Graindorge, Rue du Vaugueux, Avenue de la Libération und Rue Montoir-Poissonnerie.\nKostenpflichtige Tiefgaragen: Mairie, Château, Paul Doumer.\nParkgebühren: indigoneo.fr\nParken am Straßenrand: mittwochs 1 Stunde und samstags 2 Stunden gratis.",
      es: "Aparcamiento de pago durante el día (de 9:30 a 12:30 y de 14 a 19 h) en rue Graindorge, rue du Vaugueux, avenue de la Libération y rue Montoir-Poissonnerie.\nAparcamientos subterráneos de pago: Mairie, Château, Paul Doumer.\nTarifas: indigoneo.fr\nEn la calle: 1 hora gratis los miércoles y 2 horas gratis los sábados.",
      it: "Parcheggio a pagamento di giorno (dalle 9:30 alle 12:30 e dalle 14 alle 19) in rue Graindorge, rue du Vaugueux, avenue de la Libération e rue Montoir-Poissonnerie.\nParcheggi sotterranei a pagamento: Mairie, Château, Paul Doumer.\nTariffe: indigoneo.fr\nParcheggio su strada: 1 ora gratuita il mercoledì e 2 ore gratuite il sabato.",
    },
  "Dépôt de bagages possible, sous réserve de disponibilité du logement et sur demande préalable.":
    {
      en: "Luggage drop-off possible, subject to the flat's availability and on prior request.",
      de: "Gepäckaufbewahrung möglich, vorbehaltlich der Verfügbarkeit der Wohnung und auf vorherige Anfrage.",
      es: "Posibilidad de dejar el equipaje, según la disponibilidad del alojamiento y previa solicitud.",
      it: "Possibilità di deposito bagagli, salvo disponibilità dell'alloggio e su richiesta preventiva.",
    },
  "Salon-séjour avec canapé-lit (140 × 200)": {
    en: "Living room with sofa bed (140 × 200)",
    de: "Wohnzimmer mit Schlafsofa (140 × 200)",
    es: "Salón con sofá cama (140 × 200)",
    it: "Soggiorno con divano letto (140 × 200)",
  },
  "Salle de bain": {
    en: "Bathroom",
    de: "Badezimmer",
    es: "Baño",
    it: "Bagno",
  },
  "Grande chambre avec lit double (140 × 200)": {
    en: "Large bedroom with double bed (140 × 200)",
    de: "Großes Schlafzimmer mit Doppelbett (140 × 200)",
    es: "Amplio dormitorio con cama doble (140 × 200)",
    it: "Ampia camera con letto matrimoniale (140 × 200)",
  },
  "Les draps sont fournis pour les deux couchages (lit double et canapé-lit). Chaque voyageur dispose d'une serviette de toilette ; un tapis de bain et un torchon de cuisine sont également à disposition.":
    {
      en: "Bed linen is provided for both beds (double bed and sofa bed). Each guest has a bath towel; a bath mat and a kitchen towel are also available.",
      de: "Bettwäsche wird für beide Betten gestellt (Doppelbett und Schlafsofa). Jeder Gast hat ein Handtuch; eine Badematte und ein Geschirrtuch stehen ebenfalls bereit.",
      es: "Se proporcionan sábanas para las dos camas (cama doble y sofá cama). Cada huésped dispone de una toalla; también hay una alfombrilla de baño y un paño de cocina.",
      it: "Le lenzuola sono fornite per entrambi i letti (letto matrimoniale e divano letto). Ogni ospite dispone di un asciugamano; sono disponibili anche un tappetino da bagno e uno strofinaccio.",
    },
  "À votre arrivée, vous trouverez : papier toilette, une miniature de gel douche/shampooing par personne, sel et poivre, quelques capsules de café ainsi que du thé, du produit vaisselle et une éponge.":
    {
      en: "On arrival you'll find: toilet paper, a mini shower gel/shampoo per person, salt and pepper, a few coffee capsules and tea, washing-up liquid and a sponge.",
      de: "Bei Ihrer Ankunft finden Sie: Toilettenpapier, ein Mini-Duschgel/Shampoo pro Person, Salz und Pfeffer, einige Kaffeekapseln sowie Tee, Spülmittel und einen Schwamm.",
      es: "A su llegada encontrará: papel higiénico, una miniatura de gel de ducha/champú por persona, sal y pimienta, algunas cápsulas de café y té, lavavajillas y una esponja.",
      it: "Al vostro arrivo troverete: carta igienica, un mini bagnoschiuma/shampoo a persona, sale e pepe, qualche capsula di caffè e del tè, detersivo per piatti e una spugna.",
    },
  "1. Appuyez sur le bouton On/Off pour allumer l'écran du téléviseur (si aucune image ne s'affiche, vérifiez que la source sélectionnée est bien HDMI 1).\n2. Avec la télécommande de la box, appuyez sur le bouton On/Off pour allumer le décodeur.\n3. Utilisez cette télécommande pour changer de chaîne et régler le volume.":
    {
      en: "1. Press the On/Off button to turn on the TV screen (if no picture appears, check that the selected source is HDMI 1).\n2. With the box remote, press On/Off to turn on the set-top box.\n3. Use this remote to change channels and adjust the volume.",
      de: "1. Drücken Sie die Ein/Aus-Taste, um den Fernsehbildschirm einzuschalten (wenn kein Bild erscheint, prüfen Sie, ob die Quelle HDMI 1 gewählt ist).\n2. Schalten Sie mit der Fernbedienung der Box über Ein/Aus den Receiver ein.\n3. Mit dieser Fernbedienung wechseln Sie die Sender und stellen die Lautstärke ein.",
      es: "1. Pulse el botón On/Off para encender la pantalla del televisor (si no aparece imagen, compruebe que la fuente seleccionada sea HDMI 1).\n2. Con el mando del decodificador, pulse On/Off para encenderlo.\n3. Use este mando para cambiar de canal y ajustar el volumen.",
      it: "1. Premete il tasto On/Off per accendere lo schermo del televisore (se non appare l'immagine, verificate che la sorgente selezionata sia HDMI 1).\n2. Con il telecomando del decoder, premete On/Off per accenderlo.\n3. Usate questo telecomando per cambiare canale e regolare il volume.",
    },
  "Les boutons sont tactiles. Si la plaque se verrouille, restez appuyé longuement sur le cadenas pour la déverrouiller.":
    {
      en: "The controls are touch-sensitive. If the hob locks, press and hold the padlock icon to unlock it.",
      de: "Die Tasten sind berührungsempfindlich. Wenn das Kochfeld sperrt, halten Sie das Schloss-Symbol gedrückt, um es zu entsperren.",
      es: "Los botones son táctiles. Si la placa se bloquea, mantenga pulsado el candado para desbloquearla.",
      it: "I pulsanti sono tattili. Se il piano si blocca, tenete premuto a lungo il lucchetto per sbloccarlo.",
    },
  "Tournez les boutons pour choisir la température et le type de cuisson.": {
    en: "Turn the knobs to choose the temperature and the cooking mode.",
    de: "Drehen Sie die Knöpfe, um Temperatur und Garart zu wählen.",
    es: "Gire los mandos para elegir la temperatura y el tipo de cocción.",
    it: "Girate le manopole per scegliere la temperatura e il tipo di cottura.",
  },
  "🌡️ Chauffage": {
    en: "🌡️ Heating",
    de: "🌡️ Heizung",
    es: "🌡️ Calefacción",
    it: "🌡️ Riscaldamento",
  },
  "Pour allumer les radiateurs, appuyez sur le bouton central (symbole Power), puis réglez la température avec les touches + et − de chaque côté. Merci de couper ou de baisser le chauffage lors de vos absences ou quand vous aérez, pour limiter la consommation.":
    {
      en: "To turn on the radiators, press the central button (Power symbol), then set the temperature with the + and − keys on each side. Please turn the heating off or down when you're out or airing the flat, to limit consumption.",
      de: "Zum Einschalten der Heizkörper drücken Sie die mittlere Taste (Power-Symbol) und stellen dann die Temperatur mit den Tasten + und − an jeder Seite ein. Bitte schalten Sie die Heizung aus oder herunter, wenn Sie abwesend sind oder lüften, um den Verbrauch zu begrenzen.",
      es: "Para encender los radiadores, pulse el botón central (símbolo Power) y ajuste la temperatura con las teclas + y − de cada lado. Apague o baje la calefacción cuando se ausente o ventile, para limitar el consumo.",
      it: "Per accendere i radiatori, premete il tasto centrale (simbolo Power), poi regolate la temperatura con i tasti + e − ai lati. Vi preghiamo di spegnere o abbassare il riscaldamento quando siete fuori o arieggiate, per limitare i consumi.",
    },
  "🧹 Aspirateur": {
    en: "🧹 Vacuum cleaner",
    de: "🧹 Staubsauger",
    es: "🧹 Aspiradora",
    it: "🧹 Aspirapolvere",
  },
  "L'aspirateur et la serpillière se situent dans la chambre.": {
    en: "The vacuum cleaner and the mop are in the bedroom.",
    de: "Der Staubsauger und der Wischmopp befinden sich im Schlafzimmer.",
    es: "La aspiradora y la fregona están en el dormitorio.",
    it: "L'aspirapolvere e il mocio si trovano in camera.",
  },
  "TV (décodeur box)": {
    en: "TV (set-top box)",
    de: "TV (Receiver-Box)",
    es: "TV (decodificador)",
    it: "TV (decoder)",
  },
  "Merci de veiller à la tranquillité du voisinage et de limiter les nuisances sonores, de jour comme de nuit.":
    {
      en: "Please respect the neighbours' peace and keep noise to a minimum, day and night.",
      de: "Bitte achten Sie auf die Ruhe der Nachbarschaft und begrenzen Sie Lärm, tags wie nachts.",
      es: "Le rogamos que respete la tranquilidad del vecindario y limite los ruidos, de día y de noche.",
      it: "Vi preghiamo di rispettare la tranquillità del vicinato e di limitare i rumori, di giorno e di notte.",
    },
  "Logement non-fumeur : merci de descendre dans la rue pour fumer. Les animaux de compagnie sont acceptés (1 maximum) avec supplément. Les fêtes et soirées sont strictement interdites. Merci de respecter le calme et le voisinage.":
    {
      en: "Non-smoking flat: please go down to the street to smoke. Pets are allowed (1 maximum) with a surcharge. Parties and events are strictly forbidden. Please respect the quiet and the neighbours.",
      de: "Nichtraucherwohnung: Bitte gehen Sie zum Rauchen auf die Straße. Haustiere sind erlaubt (max. 1) gegen Aufpreis. Partys und Feiern sind streng verboten. Bitte respektieren Sie die Ruhe und die Nachbarschaft.",
      es: "Alojamiento para no fumadores: baje a la calle para fumar. Se admiten mascotas (1 máximo) con suplemento. Las fiestas y veladas están estrictamente prohibidas. Respete la tranquilidad y el vecindario.",
      it: "Alloggio per non fumatori: scendete in strada per fumare. Gli animali sono ammessi (1 al massimo) con supplemento. Feste e serate sono severamente vietate. Vi preghiamo di rispettare la quiete e il vicinato.",
    },
  "Les poubelles sont à déposer dans les bacs situés à côté du restaurant « Bo Bun ». S'ils ne sont pas présents, déposez vos déchets au 47 avenue de la Libération. Merci de trier avec soin : bac jaune (emballages et recyclables), bac gris (ordures ménagères), verre (conteneur avenue de la Libération).":
    {
      en: "Rubbish should be left in the bins next to the « Bo Bun » restaurant. If they are not there, take your waste to 47 avenue de la Libération. Please sort it carefully: yellow bin (packaging and recyclables), grey bin (household waste), glass (container on avenue de la Libération).",
      de: "Der Müll gehört in die Tonnen neben dem Restaurant « Bo Bun ». Falls sie nicht da sind, bringen Sie Ihren Abfall zur Avenue de la Libération 47. Bitte sorgfältig trennen: gelbe Tonne (Verpackungen und Wertstoffe), graue Tonne (Restmüll), Glas (Container an der Avenue de la Libération).",
      es: "La basura se deposita en los contenedores situados junto al restaurante « Bo Bun ». Si no están, lleve sus residuos al 47 avenue de la Libération. Separe con cuidado: contenedor amarillo (envases y reciclables), contenedor gris (basura doméstica), vidrio (contenedor en avenue de la Libération).",
      it: "I rifiuti vanno depositati nei bidoni accanto al ristorante « Bo Bun ». Se non ci sono, portate i rifiuti al 47 di avenue de la Libération. Differenziate con cura: bidone giallo (imballaggi e riciclabili), bidone grigio (indifferenziata), vetro (contenitore in avenue de la Libération).",
    },
  "Les animaux de compagnie sont acceptés (1 maximum), avec un supplément tarifaire.":
    {
      en: "Pets are allowed (1 maximum), with a surcharge.",
      de: "Haustiere sind erlaubt (max. 1), gegen Aufpreis.",
      es: "Se admiten mascotas (1 máximo), con suplemento.",
      it: "Gli animali domestici sono ammessi (1 al massimo), con supplemento.",
    },
  "TV (box)": {
    en: "TV (box)",
    de: "TV (Box)",
    es: "TV (box)",
    it: "TV (box)",
  },
  "Rendre l'appartement propre et rangé : faire la vaisselle et la ranger, vider les poubelles":
    {
      en: "Leave the flat clean and tidy: wash and put away the dishes, empty the bins",
      de: "Die Wohnung sauber und aufgeräumt hinterlassen: Geschirr spülen und wegräumen, Mülleimer leeren",
      es: "Dejar el apartamento limpio y ordenado: lavar y guardar la vajilla, vaciar las papeleras",
      it: "Lasciare l'appartamento pulito e in ordine: lavare e riporre i piatti, svuotare i cestini",
    },
  "Laisser les draps sur les lits (l'équipe de ménage s'en charge) ; laisser les serviettes utilisées dans la salle de bain":
    {
      en: "Leave the sheets on the beds (the cleaning team will handle them); leave used towels in the bathroom",
      de: "Die Laken auf den Betten lassen (das Reinigungsteam kümmert sich darum); benutzte Handtücher im Bad lassen",
      es: "Dejar las sábanas en las camas (se encarga el equipo de limpieza); dejar las toallas usadas en el baño",
      it: "Lasciare le lenzuola sui letti (ci pensa il team delle pulizie); lasciare gli asciugamani usati in bagno",
    },
  "Fermer les fenêtres, éteindre les lumières et baisser les radiateurs (écran de commande dans l'entrée)":
    {
      en: "Close the windows, turn off the lights and turn down the radiators (control screen in the entrance)",
      de: "Fenster schließen, Licht ausschalten und Heizkörper herunterdrehen (Bedienfeld im Eingang)",
      es: "Cerrar las ventanas, apagar las luces y bajar los radiadores (pantalla de control en la entrada)",
      it: "Chiudere le finestre, spegnere le luci e abbassare i radiatori (schermo di comando all'ingresso)",
    },
  "Pensez à vous déconnecter de vos comptes (Netflix, Prime…) sur la TV": {
    en: "Remember to log out of your accounts (Netflix, Prime…) on the TV",
    de: "Denken Sie daran, sich auf dem Fernseher von Ihren Konten (Netflix, Prime …) abzumelden",
    es: "Acuérdese de cerrar sesión en sus cuentas (Netflix, Prime…) en la TV",
    it: "Ricordatevi di disconnettervi dai vostri account (Netflix, Prime…) sulla TV",
  },
  // ------------------------------------------ Cinéma Room (Moult-Chicheboville, 27 rue Éole)
  "Bienvenue à la Cinéma Room ! Installez-vous dans le canapé : écran XXL, pack streaming, borne d'arcade et jacuzzi vous attendent dans ce corps de ferme rénové, au calme de la campagne, à seulement 15 minutes de Caen. Petit défi : nous avons glissé des références cinématographiques un peu partout dans le logement… saurez-vous toutes les retrouver ? 🎬🍿": {
    en: "Welcome to the Cinéma Room! Sink into the sofa: a giant screen, a streaming pack, an arcade machine and a hot tub await you in this renovated farmhouse, in the peace of the countryside, just 15 minutes from Caen. A little challenge: we have hidden film references all over the place… can you find them all? 🎬🍿",
    de: "Willkommen im Cinéma Room! Machen Sie es sich auf dem Sofa bequem: Riesenleinwand, Streaming-Paket, Arcade-Automat und Whirlpool erwarten Sie in diesem renovierten Bauernhof, in der Ruhe des Landes und nur 15 Minuten von Caen entfernt. Eine kleine Herausforderung: Wir haben überall in der Unterkunft Filmanspielungen versteckt… finden Sie sie alle? 🎬🍿",
    es: "¡Bienvenido a la Cinéma Room! Acomódese en el sofá: pantalla XXL, pack de streaming, máquina arcade y jacuzzi le esperan en esta granja renovada, en la tranquilidad del campo y a solo 15 minutos de Caen. Un pequeño reto: hemos escondido referencias cinematográficas por todo el alojamiento… ¿sabrá encontrarlas todas? 🎬🍿",
    it: "Benvenuti alla Cinéma Room! Accomodatevi sul divano: schermo XXL, pacchetto streaming, cabinato arcade e jacuzzi vi aspettano in questo casale ristrutturato, nella quiete della campagna, a soli 15 minuti da Caen. Una piccola sfida: abbiamo nascosto riferimenti cinematografici un po' ovunque nell'alloggio… riuscirete a trovarli tutti? 🎬🍿",
  },
  "Arrivée autonome de 16h à 2h du matin": {
    en: "Self check-in from 4 pm to 2 am",
    de: "Selbstständiger Check-in von 16 Uhr bis 2 Uhr nachts",
    es: "Llegada autónoma de 16:00 a 2:00 de la madrugada",
    it: "Arrivo autonomo dalle 16:00 alle 2:00 di notte",
  },
  "⚠️ Le logement n'est pas adapté aux personnes à mobilité réduite": {
    en: "⚠️ The accommodation is not suitable for people with reduced mobility",
    de: "⚠️ Die Unterkunft ist nicht für Personen mit eingeschränkter Mobilität geeignet",
    es: "⚠️ El alojamiento no está adaptado a personas con movilidad reducida",
    it: "⚠️ L'alloggio non è adatto a persone con mobilità ridotta",
  },
  "Salon cinéma avec vidéoprojecteur XXL et système audio": {
    en: "Cinema lounge with XXL projector and sound system",
    de: "Kino-Wohnzimmer mit XXL-Beamer und Soundsystem",
    es: "Salón cine con videoproyector XXL y equipo de sonido",
    it: "Salotto cinema con videoproiettore XXL e impianto audio",
  },
  "Espace gaming : PlayStation 3 et borne d'arcade rétro": {
    en: "Gaming area: PlayStation 3 and retro arcade machine",
    de: "Gaming-Ecke: PlayStation 3 und Retro-Arcade-Automat",
    es: "Zona de juegos: PlayStation 3 y máquina arcade retro",
    it: "Angolo gaming: PlayStation 3 e cabinato arcade retrò",
  },
  "Chambre spacieuse avec lit queen size et armoire": {
    en: "Spacious bedroom with queen-size bed and wardrobe",
    de: "Geräumiges Schlafzimmer mit Queen-Size-Bett und Kleiderschrank",
    es: "Dormitorio amplio con cama queen size y armario",
    it: "Camera spaziosa con letto queen size e armadio",
  },
  "Cuisine équipée avec table à manger": {
    en: "Equipped kitchen with dining table",
    de: "Ausgestattete Küche mit Esstisch",
    es: "Cocina equipada con mesa de comedor",
    it: "Cucina attrezzata con tavolo da pranzo",
  },
  "Salle de bain avec douche et lavabo": {
    en: "Bathroom with shower and washbasin",
    de: "Badezimmer mit Dusche und Waschbecken",
    es: "Baño con ducha y lavabo",
    it: "Bagno con doccia e lavabo",
  },
  "Espace de travail": {
    en: "Workspace",
    de: "Arbeitsplatz",
    es: "Espacio de trabajo",
    it: "Spazio di lavoro",
  },
  "Jacuzzi privatif avec vidéoprojecteur, sans supplément (d'avril à octobre)": {
    en: "Private hot tub with projector, at no extra cost (April to October)",
    de: "Privater Whirlpool mit Beamer, ohne Aufpreis (April bis Oktober)",
    es: "Jacuzzi privado con videoproyector, sin suplemento (de abril a octubre)",
    it: "Jacuzzi privata con videoproiettore, senza supplemento (da aprile a ottobre)",
  },
  "🚱 Eau non potable": {
    en: "🚱 Non-drinking water",
    de: "🚱 Kein Trinkwasser",
    es: "🚱 Agua no potable",
    it: "🚱 Acqua non potabile",
  },
  "⚠️ L'eau froide du robinet provient d'un puits : elle n'est PAS potable. Des bouteilles d'eau sont mises à votre disposition pour boire et cuisiner. L'eau chaude peut être utilisée normalement pour la douche et la vaisselle.": {
    en: "⚠️ The cold tap water comes from a well: it is NOT drinkable. Bottles of water are provided for drinking and cooking. Hot water can be used normally for showering and washing up.",
    de: "⚠️ Das kalte Leitungswasser stammt aus einem Brunnen: Es ist KEIN Trinkwasser. Zum Trinken und Kochen stehen Ihnen Wasserflaschen zur Verfügung. Warmes Wasser kann normal zum Duschen und Abwaschen verwendet werden.",
    es: "⚠️ El agua fría del grifo procede de un pozo: NO es potable. Tiene a su disposición botellas de agua para beber y cocinar. El agua caliente puede usarse con normalidad para la ducha y para fregar.",
    it: "⚠️ L'acqua fredda del rubinetto proviene da un pozzo: NON è potabile. Sono a vostra disposizione bottiglie d'acqua per bere e cucinare. L'acqua calda può essere usata normalmente per la doccia e per i piatti.",
  },
  "🎬 Salle cinéma & streaming": {
    en: "🎬 Cinema room & streaming",
    de: "🎬 Kinosaal & Streaming",
    es: "🎬 Sala de cine y streaming",
    it: "🎬 Sala cinema e streaming",
  },
  "Le salon est pensé comme une vraie salle de cinéma : vidéoprojecteur XXL, système audio et stores occultants.\n\n• 📺 Pack streaming inclus : Netflix, Disney+, Canal+ et bien d'autres\n• ❌ Prime Video n'est pas proposé\n• 🔑 Pensez à vous déconnecter de vos comptes personnels avant de partir\n\nEt ouvrez l'œil : des clins d'œil à des films cultes sont cachés un peu partout dans le logement ! 🔍": {
    en: "The lounge is designed like a real cinema: XXL projector, sound system and blackout blinds.\n\n• 📺 Streaming pack included: Netflix, Disney+, Canal+ and many more\n• ❌ Prime Video is not available\n• 🔑 Remember to log out of your personal accounts before leaving\n\nAnd keep your eyes open: nods to cult films are hidden all over the accommodation! 🔍",
    de: "Das Wohnzimmer ist wie ein echtes Kino gestaltet: XXL-Beamer, Soundsystem und Verdunkelungsrollos.\n\n• 📺 Streaming-Paket inklusive: Netflix, Disney+, Canal+ und viele mehr\n• ❌ Prime Video ist nicht verfügbar\n• 🔑 Denken Sie daran, sich vor der Abreise von Ihren persönlichen Konten abzumelden\n\nUnd halten Sie die Augen offen: Überall in der Unterkunft sind Anspielungen auf Kultfilme versteckt! 🔍",
    es: "El salón está pensado como una auténtica sala de cine: videoproyector XXL, equipo de sonido y estores opacos.\n\n• 📺 Pack de streaming incluido: Netflix, Disney+, Canal+ y muchos más\n• ❌ Prime Video no está disponible\n• 🔑 Recuerde cerrar la sesión de sus cuentas personales antes de irse\n\nY esté atento: ¡hay guiños a películas de culto escondidos por todo el alojamiento! 🔍",
    it: "Il salotto è pensato come una vera sala cinematografica: videoproiettore XXL, impianto audio e tende oscuranti.\n\n• 📺 Pacchetto streaming incluso: Netflix, Disney+, Canal+ e molti altri\n• ❌ Prime Video non è disponibile\n• 🔑 Ricordatevi di disconnettervi dai vostri account personali prima di partire\n\nE tenete gli occhi aperti: riferimenti a film cult sono nascosti un po' ovunque nell'alloggio! 🔍",
  },
  "🎮 Espace gaming": {
    en: "🎮 Gaming area",
    de: "🎮 Gaming-Ecke",
    es: "🎮 Zona de juegos",
    it: "🎮 Angolo gaming",
  },
  "Une PlayStation 3 et une borne d'arcade rétro sont à votre disposition pour des parties entre amis ou en famille. Merci d'en prendre soin et de les éteindre après utilisation.": {
    en: "A PlayStation 3 and a retro arcade machine are available for games with friends or family. Please take care of them and switch them off after use.",
    de: "Eine PlayStation 3 und ein Retro-Arcade-Automat stehen Ihnen für Spiele mit Freunden oder der Familie zur Verfügung. Bitte gehen Sie sorgsam damit um und schalten Sie sie nach der Benutzung aus.",
    es: "Tiene a su disposición una PlayStation 3 y una máquina arcade retro para jugar con amigos o en familia. Por favor, cuídelas y apáguelas después de usarlas.",
    it: "Una PlayStation 3 e un cabinato arcade retrò sono a vostra disposizione per partite tra amici o in famiglia. Vi preghiamo di averne cura e di spegnerli dopo l'uso.",
  },
  "🛁 Jacuzzi privatif": {
    en: "🛁 Private hot tub",
    de: "🛁 Privater Whirlpool",
    es: "🛁 Jacuzzi privado",
    it: "🛁 Jacuzzi privata",
  },
  "🚴 Vélos": {
    en: "🚴 Bikes",
    de: "🚴 Fahrräder",
    es: "🚴 Bicicletas",
    it: "🚴 Biciclette",
  },
  "Des vélos et une remorque enfant sont proposés à la location : idéal pour explorer les marais et la campagne alentour. Contactez-nous pour en profiter.": {
    en: "Bikes and a child trailer are available to rent: ideal for exploring the marshes and the surrounding countryside. Contact us to book them.",
    de: "Fahrräder und ein Kinderanhänger können gemietet werden: ideal, um die Sümpfe und die umliegende Landschaft zu erkunden. Kontaktieren Sie uns, um sie zu nutzen.",
    es: "Se ofrecen en alquiler bicicletas y un remolque para niños: ideal para explorar las marismas y el campo de los alrededores. Contáctenos para disfrutarlas.",
    it: "Sono disponibili a noleggio biciclette e un carrellino per bambini: ideali per esplorare le paludi e la campagna circostante. Contattateci per approfittarne.",
  },
  "🛏️ Couchage & linge": {
    en: "🛏️ Beds & linen",
    de: "🛏️ Betten & Wäsche",
    es: "🛏️ Camas y ropa de cama",
    it: "🛏️ Letti e biancheria",
  },
  "• 🛏️ Chambre avec lit queen size, literie en coton\n• 👶 Lit bébé disponible\n• ➕ Oreillers et couvertures supplémentaires\n• 👕 Armoire, cintres et fer à repasser": {
    en: "• 🛏️ Bedroom with queen-size bed, cotton bedding\n• 👶 Baby cot available\n• ➕ Extra pillows and blankets\n• 👕 Wardrobe, hangers and iron",
    de: "• 🛏️ Schlafzimmer mit Queen-Size-Bett, Bettwäsche aus Baumwolle\n• 👶 Babybett verfügbar\n• ➕ Zusätzliche Kissen und Decken\n• 👕 Kleiderschrank, Kleiderbügel und Bügeleisen",
    es: "• 🛏️ Dormitorio con cama queen size, ropa de cama de algodón\n• 👶 Cuna disponible\n• ➕ Almohadas y mantas adicionales\n• 👕 Armario, perchas y plancha",
    it: "• 🛏️ Camera con letto queen size, biancheria in cotone\n• 👶 Lettino per neonati disponibile\n• ➕ Cuscini e coperte aggiuntivi\n• 👕 Armadio, grucce e ferro da stiro",
  },
  "La cuisine est équipée pour préparer vos repas :\n\n• 🔥 Cuisinière gaz et four\n• 🍲 Four à micro-ondes\n• ❄️ Réfrigérateur et congélateur\n• ☕ Cafetière et bouilloire\n• 🍴 Vaisselle, couverts, verres à vin, casseroles et poêles\n• 🧂 Huile, sel et poivre fournis\n• 🪑 Table à manger": {
    en: "The kitchen is equipped for preparing your meals:\n\n• 🔥 Gas cooker and oven\n• 🍲 Microwave\n• ❄️ Fridge and freezer\n• ☕ Coffee maker and kettle\n• 🍴 Crockery, cutlery, wine glasses, pots and pans\n• 🧂 Oil, salt and pepper provided\n• 🪑 Dining table",
    de: "Die Küche ist für die Zubereitung Ihrer Mahlzeiten ausgestattet:\n\n• 🔥 Gasherd und Backofen\n• 🍲 Mikrowelle\n• ❄️ Kühlschrank und Gefrierschrank\n• ☕ Kaffeemaschine und Wasserkocher\n• 🍴 Geschirr, Besteck, Weingläser, Töpfe und Pfannen\n• 🧂 Öl, Salz und Pfeffer vorhanden\n• 🪑 Esstisch",
    es: "La cocina está equipada para preparar sus comidas:\n\n• 🔥 Cocina de gas y horno\n• 🍲 Microondas\n• ❄️ Frigorífico y congelador\n• ☕ Cafetera y hervidor\n• 🍴 Vajilla, cubiertos, copas de vino, ollas y sartenes\n• 🧂 Aceite, sal y pimienta incluidos\n• 🪑 Mesa de comedor",
    it: "La cucina è attrezzata per preparare i vostri pasti:\n\n• 🔥 Cucina a gas e forno\n• 🍲 Microonde\n• ❄️ Frigorifero e congelatore\n• ☕ Macchina da caffè e bollitore\n• 🍴 Stoviglie, posate, bicchieri da vino, pentole e padelle\n• 🧂 Olio, sale e pepe forniti\n• 🪑 Tavolo da pranzo",
  },
  "🚿 Salle de bain": {
    en: "🚿 Bathroom",
    de: "🚿 Badezimmer",
    es: "🚿 Baño",
    it: "🚿 Bagno",
  },
  "La salle de bain dispose d'une douche, d'un lavabo, de rangements et d'un sèche-cheveux.": {
    en: "The bathroom has a shower, a washbasin, storage and a hairdryer.",
    de: "Das Badezimmer verfügt über eine Dusche, ein Waschbecken, Stauraum und einen Haartrockner.",
    es: "El baño dispone de ducha, lavabo, espacio de almacenamiento y secador de pelo.",
    it: "Il bagno dispone di doccia, lavabo, spazi per riporre le cose e asciugacapelli.",
  },
  "🌡️ Chauffage & climatisation": {
    en: "🌡️ Heating & air conditioning",
    de: "🌡️ Heizung & Klimaanlage",
    es: "🌡️ Calefacción y aire acondicionado",
    it: "🌡️ Riscaldamento e aria condizionata",
  },
  "Le logement est équipé de radiateurs et de la climatisation. Merci de limiter votre consommation, de fermer les fenêtres quand le chauffage ou la clim fonctionne, et de tout baisser avant de partir.": {
    en: "The accommodation has radiators and air conditioning. Please limit your consumption, close the windows when the heating or air conditioning is on, and turn everything down before leaving.",
    de: "Die Unterkunft ist mit Heizkörpern und Klimaanlage ausgestattet. Bitte begrenzen Sie Ihren Verbrauch, schließen Sie die Fenster, wenn Heizung oder Klimaanlage laufen, und drehen Sie vor der Abreise alles herunter.",
    es: "El alojamiento cuenta con radiadores y aire acondicionado. Por favor, limite su consumo, cierre las ventanas cuando la calefacción o el aire acondicionado estén en marcha y bájelo todo antes de irse.",
    it: "L'alloggio è dotato di termosifoni e aria condizionata. Vi preghiamo di limitare i consumi, di chiudere le finestre quando il riscaldamento o il condizionatore sono accesi e di abbassare tutto prima di partire.",
  },
  "👥 Visiteurs": {
    en: "👥 Visitors",
    de: "👥 Besucher",
    es: "👥 Visitas",
    it: "👥 Visitatori",
  },
  "Vous pouvez recevoir jusqu'à 3 personnes en journée, à condition qu'elles ne passent pas la nuit sur place et n'utilisent pas la douche. Toute personne non prévue dans la réservation sera facturée 20 € par nuit, pour toute la durée du séjour.": {
    en: "You may receive up to 3 visitors during the day, provided they do not stay overnight and do not use the shower. Anyone not included in the booking will be charged €20 per night for the entire stay.",
    de: "Sie dürfen tagsüber bis zu 3 Besucher empfangen, sofern diese nicht über Nacht bleiben und die Dusche nicht benutzen. Jede nicht in der Buchung angegebene Person wird mit 20 € pro Nacht für die gesamte Aufenthaltsdauer berechnet.",
    es: "Puede recibir hasta 3 personas durante el día, siempre que no pasen la noche en el alojamiento ni utilicen la ducha. Toda persona no incluida en la reserva se facturará a 20 € por noche durante toda la estancia.",
    it: "Potete ricevere fino a 3 persone durante il giorno, a condizione che non pernottino e non utilizzino la doccia. Ogni persona non prevista nella prenotazione sarà addebitata 20 € a notte per tutta la durata del soggiorno.",
  },
  "📹 Vidéosurveillance": {
    en: "📹 Video surveillance",
    de: "📹 Videoüberwachung",
    es: "📹 Videovigilancia",
    it: "📹 Videosorveglianza",
  },
  "Une caméra de surveillance filme l'accès extérieur du logement (aucune caméra à l'intérieur).": {
    en: "A security camera films the outdoor access to the accommodation (no cameras inside).",
    de: "Eine Überwachungskamera filmt den Außenzugang der Unterkunft (keine Kamera im Inneren).",
    es: "Una cámara de vigilancia graba el acceso exterior del alojamiento (ninguna cámara en el interior).",
    it: "Una telecamera di sorveglianza riprende l'accesso esterno dell'alloggio (nessuna telecamera all'interno).",
  },
  "Vidéoprojecteur": {
    en: "Projector",
    de: "Beamer",
    es: "Videoproyector",
    it: "Videoproiettore",
  },
  "Système audio": {
    en: "Sound system",
    de: "Soundsystem",
    es: "Equipo de sonido",
    it: "Impianto audio",
  },
  "Borne d'arcade": {
    en: "Arcade machine",
    de: "Arcade-Automat",
    es: "Máquina arcade",
    it: "Cabinato arcade",
  },
  "Cuisinière gaz": {
    en: "Gas cooker",
    de: "Gasherd",
    es: "Cocina de gas",
    it: "Cucina a gas",
  },
  "Merci de respecter le calme entre 22h00 et 8h00, notamment dans la cour et au jacuzzi, par égard pour le voisinage.": {
    en: "Please keep noise down between 10 pm and 8 am, especially in the courtyard and in the hot tub, out of respect for the neighbours.",
    de: "Bitte halten Sie zwischen 22 und 8 Uhr Ruhe, insbesondere im Hof und im Whirlpool, aus Rücksicht auf die Nachbarn.",
    es: "Le rogamos respetar el silencio entre las 22:00 y las 8:00, sobre todo en el patio y en el jacuzzi, por respeto a los vecinos.",
    it: "Vi preghiamo di rispettare il silenzio tra le 22:00 e le 8:00, in particolare nel cortile e nella jacuzzi, per rispetto del vicinato.",
  },
  "Logement non-fumeur (cigarette électronique et vapotage compris). Les fêtes et les événements sont interdits. Les animaux ne sont pas acceptés. La recharge de voiture électrique est interdite sur place. Les photos et tournages commerciaux ne sont pas autorisés.": {
    en: "Non-smoking accommodation (including e-cigarettes and vaping). Parties and events are not allowed. Pets are not allowed. Charging electric cars is not allowed on site. Commercial photography and filming are not permitted.",
    de: "Nichtraucherunterkunft (einschließlich E-Zigaretten und Dampfen). Partys und Veranstaltungen sind verboten. Haustiere sind nicht erlaubt. Das Laden von Elektroautos ist vor Ort nicht erlaubt. Gewerbliche Foto- und Filmaufnahmen sind nicht gestattet.",
    es: "Alojamiento para no fumadores (incluidos cigarrillos electrónicos y vapeo). Las fiestas y los eventos están prohibidos. No se admiten animales. Está prohibido recargar coches eléctricos en el lugar. No se permiten fotografías ni rodajes comerciales.",
    it: "Alloggio per non fumatori (sigarette elettroniche e svapo compresi). Feste ed eventi sono vietati. Gli animali non sono ammessi. È vietato ricaricare auto elettriche in loco. Non sono consentiti servizi fotografici o riprese commerciali.",
  },
  "Connexion Ethernet": {
    en: "Ethernet connection",
    de: "Ethernet-Anschluss",
    es: "Conexión Ethernet",
    it: "Connessione Ethernet",
  },
  "Salle cinéma avec vidéoprojecteur XXL": {
    en: "Cinema room with XXL projector",
    de: "Kinosaal mit XXL-Beamer",
    es: "Sala de cine con videoproyector XXL",
    it: "Sala cinema con videoproiettore XXL",
  },
  "Jacuzzi privatif inclus (avril → octobre)": {
    en: "Private hot tub included (April → October)",
    de: "Privater Whirlpool inklusive (April → Oktober)",
    es: "Jacuzzi privado incluido (abril → octubre)",
    it: "Jacuzzi privata inclusa (aprile → ottobre)",
  },
  "Lit queen size": {
    en: "Queen-size bed",
    de: "Queen-Size-Bett",
    es: "Cama queen size",
    it: "Letto queen size",
  },
  "Lit bébé": {
    en: "Baby cot",
    de: "Babybett",
    es: "Cuna",
    it: "Lettino per neonati",
  },
  "Climatisation": {
    en: "Air conditioning",
    de: "Klimaanlage",
    es: "Aire acondicionado",
    it: "Aria condizionata",
  },
  "Linge de lit": {
    en: "Bed linen",
    de: "Bettwäsche",
    es: "Ropa de cama",
    it: "Biancheria da letto",
  },
  "Vélos (location)": {
    en: "Bikes (to rent)",
    de: "Fahrräder (zur Miete)",
    es: "Bicicletas (alquiler)",
    it: "Biciclette (a noleggio)",
  },
  "Fermer les fenêtres, éteindre les lumières, le vidéoprojecteur et la borne d'arcade, et baisser le chauffage ou la climatisation": {
    en: "Close the windows, switch off the lights, the projector and the arcade machine, and turn down the heating or air conditioning",
    de: "Fenster schließen, Licht, Beamer und Arcade-Automat ausschalten und Heizung bzw. Klimaanlage herunterdrehen",
    es: "Cerrar las ventanas, apagar las luces, el videoproyector y la máquina arcade, y bajar la calefacción o el aire acondicionado",
    it: "Chiudere le finestre, spegnere le luci, il videoproiettore e il cabinato arcade, e abbassare il riscaldamento o il condizionatore",
  },
  "Penser à vous déconnecter des plateformes utilisées avec vos identifiants (Netflix, Disney+, etc.)": {
    en: "Remember to log out of the platforms you used with your own credentials (Netflix, Disney+, etc.)",
    de: "Denken Sie daran, sich von den Plattformen abzumelden, die Sie mit Ihren Zugangsdaten genutzt haben (Netflix, Disney+ usw.)",
    es: "Recuerde cerrar la sesión de las plataformas que haya usado con sus credenciales (Netflix, Disney+, etc.)",
    it: "Ricordatevi di disconnettervi dalle piattaforme utilizzate con le vostre credenziali (Netflix, Disney+, ecc.)",
  },
  "Fermer le logement à clé et remettre les clés dans la boîte à clés": {
    en: "Lock the accommodation and put the keys back in the key box",
    de: "Die Unterkunft abschließen und die Schlüssel zurück in den Schlüsselkasten legen",
    es: "Cerrar el alojamiento con llave y volver a dejar las llaves en la caja de llaves",
    it: "Chiudere l'alloggio a chiave e rimettere le chiavi nella cassetta portachiavi",
  },
  "Observatoire ornithologique des marais (~15 min)": {
    en: "Marsh bird-watching hide (~15 min)",
    de: "Vogelbeobachtungsstand im Sumpf (~15 Min.)",
    es: "Observatorio de aves de las marismas (~15 min)",
    it: "Osservatorio ornitologico delle paludi (~15 min)",
  },
  "Étangs du Grand Marais (~15 min)": {
    en: "Étangs du Grand Marais ponds (~15 min)",
    de: "Teiche Étangs du Grand Marais (~15 Min.)",
    es: "Lagunas Étangs du Grand Marais (~15 min)",
    it: "Stagni Étangs du Grand Marais (~15 min)",
  },
  "Sentiers de randonnée du Val ès Dunes (sur place)": {
    en: "Val ès Dunes hiking trails (right here)",
    de: "Wanderwege des Val ès Dunes (direkt vor Ort)",
    es: "Senderos del Val ès Dunes (en el mismo lugar)",
    it: "Sentieri escursionistici del Val ès Dunes (sul posto)",
  },
  "Vous êtes à la campagne, dans un hameau calme de Moult-Chicheboville, au bord des marais de Chicheboville-Bellengreville : idéal pour les balades à pied ou à vélo. Une voiture est conseillée : les premiers commerces sont à Bellengreville (~3 min), le supermarché et les services à Argences (~6 min), Caen et le Mémorial à 15–20 min, les plages de la Côte Fleurie à 25 min.": {
    en: "You are in the countryside, in a quiet hamlet of Moult-Chicheboville, on the edge of the Chicheboville-Bellengreville marshes: ideal for walks and bike rides. A car is recommended: the nearest shops are in Bellengreville (~3 min), the supermarket and services in Argences (~6 min), Caen and the Memorial 15–20 min away, and the Côte Fleurie beaches 25 min away.",
    de: "Sie wohnen auf dem Land, in einem ruhigen Weiler von Moult-Chicheboville, am Rand der Sümpfe von Chicheboville-Bellengreville: ideal für Spaziergänge und Radtouren. Ein Auto ist empfehlenswert: Die nächsten Geschäfte liegen in Bellengreville (~3 Min.), Supermarkt und Dienstleistungen in Argences (~6 Min.), Caen und das Mémorial sind 15–20 Min. entfernt, die Strände der Côte Fleurie 25 Min.",
    es: "Está en pleno campo, en una tranquila aldea de Moult-Chicheboville, junto a las marismas de Chicheboville-Bellengreville: ideal para pasear a pie o en bicicleta. Se recomienda disponer de coche: las primeras tiendas están en Bellengreville (~3 min), el supermercado y los servicios en Argences (~6 min), Caen y el Memorial a 15–20 min y las playas de la Côte Fleurie a 25 min.",
    it: "Siete in campagna, in una tranquilla frazione di Moult-Chicheboville, ai margini delle paludi di Chicheboville-Bellengreville: ideale per passeggiate a piedi o in bicicletta. È consigliata l'auto: i primi negozi sono a Bellengreville (~3 min), il supermercato e i servizi ad Argences (~6 min), Caen e il Memoriale a 15–20 min, le spiagge della Côte Fleurie a 25 min.",
  },
  "Observatoire ornithologique des marais": {
    en: "Marsh bird-watching hide",
    de: "Vogelbeobachtungsstand im Sumpf",
    es: "Observatorio de aves de las marismas",
    it: "Osservatorio ornitologico delle paludi",
  },
  "À ~15 min à pied du logement : un affût pour observer les oiseaux des marais de Chicheboville-Bellengreville. Pensez aux jumelles !": {
    en: "About 15 min on foot from the accommodation: a hide for watching the birds of the Chicheboville-Bellengreville marshes. Don't forget your binoculars!",
    de: "Etwa 15 Gehminuten von der Unterkunft entfernt: ein Beobachtungsstand für die Vögel der Sümpfe von Chicheboville-Bellengreville. Vergessen Sie Ihr Fernglas nicht!",
    es: "A unos 15 min a pie del alojamiento: un observatorio para ver las aves de las marismas de Chicheboville-Bellengreville. ¡No olvide los prismáticos!",
    it: "A circa 15 minuti a piedi dall'alloggio: un capanno per osservare gli uccelli delle paludi di Chicheboville-Bellengreville. Non dimenticate il binocolo!",
  },
  "Marais de Chicheboville-Bellengreville": {
    en: "Chicheboville-Bellengreville marshes",
    de: "Sümpfe von Chicheboville-Bellengreville",
    es: "Marismas de Chicheboville-Bellengreville",
    it: "Paludi di Chicheboville-Bellengreville",
  },
  "Espace naturel protégé, l'un des derniers marais alcalins de la plaine de Caen : roselières, orchidées et oiseaux. Sentier de découverte balisé, parfait à pied ou à vélo.": {
    en: "Protected natural area, one of the last alkaline marshes of the Caen plain: reed beds, orchids and birds. Signposted discovery trail, perfect on foot or by bike.",
    de: "Geschütztes Naturgebiet, einer der letzten kalkreichen Sümpfe der Ebene von Caen: Schilf, Orchideen und Vögel. Ausgeschilderter Lehrpfad, perfekt zu Fuß oder mit dem Rad.",
    es: "Espacio natural protegido, una de las últimas marismas alcalinas de la llanura de Caen: carrizales, orquídeas y aves. Sendero de descubrimiento señalizado, perfecto a pie o en bicicleta.",
    it: "Area naturale protetta, una delle ultime paludi alcaline della pianura di Caen: canneti, orchidee e uccelli. Sentiero didattico segnalato, perfetto a piedi o in bicicletta.",
  },
  "Étangs du Grand Marais": {
    en: "Étangs du Grand Marais ponds",
    de: "Teiche Étangs du Grand Marais",
    es: "Lagunas Étangs du Grand Marais",
    it: "Stagni Étangs du Grand Marais",
  },
  "Plans d'eau au cœur des marais, à ~1 km : une jolie balade au calme.": {
    en: "Ponds in the heart of the marshes, ~1 km away: a lovely, peaceful walk.",
    de: "Teiche mitten in den Sümpfen, ~1 km entfernt: ein schöner, ruhiger Spaziergang.",
    es: "Lagunas en el corazón de las marismas, a ~1 km: un bonito paseo tranquilo.",
    it: "Specchi d'acqua nel cuore delle paludi, a ~1 km: una bella passeggiata tranquilla.",
  },
  "Circuits de randonnée du Val ès Dunes": {
    en: "Val ès Dunes hiking trails",
    de: "Wanderwege des Val ès Dunes",
    es: "Senderos del Val ès Dunes",
    it: "Sentieri escursionistici del Val ès Dunes",
  },
  "Plusieurs boucles balisées au départ des villages alentour, à travers champs, bois et marais. Plans affichés sur les panneaux d'information.": {
    en: "Several waymarked loops starting from the surrounding villages, through fields, woods and marshes. Maps are displayed on the information boards.",
    de: "Mehrere ausgeschilderte Rundwege ab den umliegenden Dörfern, durch Felder, Wälder und Sümpfe. Karten hängen an den Informationstafeln aus.",
    es: "Varias rutas circulares señalizadas que salen de los pueblos de los alrededores, entre campos, bosques y marismas. Los planos están en los paneles informativos.",
    it: "Diversi percorsi ad anello segnalati che partono dai paesi vicini, tra campi, boschi e paludi. Le mappe sono esposte sui pannelli informativi.",
  },
  "Le parc de Bellengreville, à ~2 km : espace vert et aire de jeux pour les enfants.": {
    en: "Bellengreville's park, ~2 km away: green space and a playground for children.",
    de: "Der Park von Bellengreville, ~2 km entfernt: Grünfläche und Spielplatz für Kinder.",
    es: "El parque de Bellengreville, a ~2 km: zona verde y parque infantil.",
    it: "Il parco di Bellengreville, a ~2 km: area verde e parco giochi per bambini.",
  },
  "Labyrinthe géant dans un champ de maïs, à ~3 km : jeux et énigmes en famille (ouvert en été, vérifiez les dates).": {
    en: "Giant maze in a maize field, ~3 km away: games and puzzles for the whole family (open in summer, check the dates).",
    de: "Riesiges Labyrinth in einem Maisfeld, ~3 km entfernt: Spiele und Rätsel für die ganze Familie (im Sommer geöffnet, Termine prüfen).",
    es: "Laberinto gigante en un campo de maíz, a ~3 km: juegos y enigmas en familia (abierto en verano, consulte las fechas).",
    it: "Labirinto gigante in un campo di mais, a ~3 km: giochi ed enigmi per tutta la famiglia (aperto in estate, verificate le date).",
  },
  "Cueillette et vente de fraises à la ferme, à ~3 km (en saison).": {
    en: "Pick-your-own and farm sale of strawberries, ~3 km away (in season).",
    de: "Erdbeeren zum Selberpflücken und Hofverkauf, ~3 km entfernt (in der Saison).",
    es: "Recolección y venta de fresas en la granja, a ~3 km (en temporada).",
    it: "Raccolta e vendita di fragole in fattoria, a ~3 km (in stagione).",
  },
  "Cueillette de fruits, légumes et fleurs, avec boutique de produits fermiers, à ~10 min en voiture.": {
    en: "Pick-your-own fruit, vegetables and flowers, with a farm produce shop, ~10 min by car.",
    de: "Obst, Gemüse und Blumen zum Selberpflücken, mit Hofladen, ~10 Min. mit dem Auto.",
    es: "Recolección de frutas, verduras y flores, con tienda de productos de la granja, a ~10 min en coche.",
    it: "Raccolta di frutta, verdura e fiori, con negozio di prodotti agricoli, a ~10 min in auto.",
  },
  "Le grand musée pour la Paix : Seconde Guerre mondiale, Débarquement et Bataille de Normandie. L'incontournable de Caen, à ~20 min en voiture. Tél. 02 31 06 06 45.": {
    en: "The great museum for Peace: the Second World War, D-Day and the Battle of Normandy. Caen's must-see, ~20 min by car. Tel. 02 31 06 06 45.",
    de: "Das große Museum für den Frieden: Zweiter Weltkrieg, D-Day und die Schlacht um die Normandie. Das Highlight von Caen, ~20 Min. mit dem Auto. Tel. 02 31 06 06 45.",
    es: "El gran museo por la Paz: Segunda Guerra Mundial, Desembarco y Batalla de Normandía. Imprescindible en Caen, a ~20 min en coche. Tel. 02 31 06 06 45.",
    it: "Il grande museo per la Pace: Seconda guerra mondiale, Sbarco e Battaglia di Normandia. Imperdibile a Caen, a ~20 min in auto. Tel. 02 31 06 06 45.",
  },
  "Le pont libéré dans la nuit du 5 au 6 juin 1944 et son musée, à Ranville, à ~20 min en voiture.": {
    en: "The bridge liberated on the night of 5–6 June 1944 and its museum, in Ranville, ~20 min by car.",
    de: "Die in der Nacht vom 5. auf den 6. Juni 1944 befreite Brücke und ihr Museum in Ranville, ~20 Min. mit dem Auto.",
    es: "El puente liberado en la noche del 5 al 6 de junio de 1944 y su museo, en Ranville, a ~20 min en coche.",
    it: "Il ponte liberato nella notte tra il 5 e il 6 giugno 1944 e il suo museo, a Ranville, a ~20 min in auto.",
  },
  "Arromanches et ses musées, sur la Côte de Nacre : le D-Day à ~45 min de route.": {
    en: "Arromanches and its museums, on the Côte de Nacre: D-Day history ~45 min away by road.",
    de: "Arromanches und seine Museen an der Côte de Nacre: der D-Day, ~45 Min. Fahrt entfernt.",
    es: "Arromanches y sus museos, en la Côte de Nacre: el Día D a ~45 min por carretera.",
    it: "Arromanches e i suoi musei, sulla Côte de Nacre: il D-Day a ~45 min di strada.",
  },
  "Charmant port pittoresque : galeries d'art, le Vieux Bassin, les bateaux et les boutiques. À ~50 min.": {
    en: "Charming, picturesque harbour: art galleries, the Vieux Bassin, boats and shops. ~50 min away.",
    de: "Bezaubernder, malerischer Hafen: Kunstgalerien, das Vieux Bassin, Boote und Geschäfte. ~50 Min. entfernt.",
    es: "Encantador puerto pintoresco: galerías de arte, el Vieux Bassin, los barcos y las tiendas. A ~50 min.",
    it: "Affascinante porto pittoresco: gallerie d'arte, il Vieux Bassin, le barche e i negozi. A ~50 min.",
  },
  "Site de la bataille du Val-ès-Dunes": {
    en: "Site of the Battle of Val-ès-Dunes",
    de: "Schauplatz der Schlacht von Val-ès-Dunes",
    es: "Lugar de la batalla de Val-ès-Dunes",
    it: "Luogo della battaglia di Val-ès-Dunes",
  },
  "À ~2 km : c'est ici qu'en 1047 le jeune Guillaume, futur Conquérant, remporta sa première grande victoire et s'imposa comme duc de Normandie. Panneaux d'interprétation sur place.": {
    en: "~2 km away: it was here in 1047 that the young William, the future Conqueror, won his first great victory and established himself as Duke of Normandy. Information panels on site.",
    de: "~2 km entfernt: Hier errang der junge Wilhelm, der spätere Eroberer, 1047 seinen ersten großen Sieg und setzte sich als Herzog der Normandie durch. Informationstafeln vor Ort.",
    es: "A ~2 km: aquí, en 1047, el joven Guillermo, futuro Conquistador, logró su primera gran victoria y se impuso como duque de Normandía. Paneles informativos en el lugar.",
    it: "A ~2 km: fu qui che nel 1047 il giovane Guglielmo, futuro Conquistatore, riportò la sua prima grande vittoria e si impose come duca di Normandia. Pannelli informativi sul posto.",
  },
  "Grande plage de sable à l'embouchure de l'Orne, à ~25 min. La batterie de Merville se visite.": {
    en: "Large sandy beach at the mouth of the Orne, ~25 min away. The Merville Battery can be visited.",
    de: "Großer Sandstrand an der Mündung der Orne, ~25 Min. entfernt. Die Batterie von Merville kann besichtigt werden.",
    es: "Gran playa de arena en la desembocadura del Orne, a ~25 min. Se puede visitar la batería de Merville.",
    it: "Grande spiaggia di sabbia alla foce dell'Orne, a ~25 min. La batteria di Merville è visitabile.",
  },
  "Station Belle Époque de la Côte Fleurie, sa promenade Marcel-Proust et son Grand Hôtel, à ~25 min.": {
    en: "Belle Époque resort on the Côte Fleurie, with its Marcel-Proust promenade and its Grand Hôtel, ~25 min away.",
    de: "Belle-Époque-Badeort an der Côte Fleurie mit seiner Promenade Marcel-Proust und seinem Grand Hôtel, ~25 Min. entfernt.",
    es: "Localidad Belle Époque de la Côte Fleurie, con su paseo Marcel-Proust y su Grand Hôtel, a ~25 min.",
    it: "Località Belle Époque della Côte Fleurie, con la passeggiata Marcel-Proust e il suo Grand Hôtel, a ~25 min.",
  },
  "Jolie station balnéaire aux villas Belle Époque et sa plage de sable, à ~30 min.": {
    en: "Pretty seaside resort with Belle Époque villas and a sandy beach, ~30 min away.",
    de: "Hübscher Badeort mit Belle-Époque-Villen und Sandstrand, ~30 Min. entfernt.",
    es: "Bonita localidad costera con villas Belle Époque y playa de arena, a ~30 min.",
    it: "Graziosa località balneare con ville Belle Époque e spiaggia di sabbia, a ~30 min.",
  },
  "Grande plage de sable, casino et front de mer animé, à ~30 min.": {
    en: "Large sandy beach, casino and lively seafront, ~30 min away.",
    de: "Großer Sandstrand, Casino und belebte Strandpromenade, ~30 Min. entfernt.",
    es: "Gran playa de arena, casino y animado paseo marítimo, a ~30 min.",
    it: "Grande spiaggia di sabbia, casinò e lungomare animato, a ~30 min.",
  },
  "La plage chic et ses célèbres Planches, à ~40 min. Tél. 02 31 14 40 00.": {
    en: "The chic beach and its famous Planches boardwalk, ~40 min away. Tel. 02 31 14 40 00.",
    de: "Der schicke Strand und seine berühmten Planches, ~40 Min. entfernt. Tel. 02 31 14 40 00.",
    es: "La elegante playa y sus famosas Planches, a ~40 min. Tel. 02 31 14 40 00.",
    it: "L'elegante spiaggia e le sue celebri Planches, a ~40 min. Tel. 02 31 14 40 00.",
  },
  "Pizzeria à Bellengreville, la plus proche (~3 min en voiture).": {
    en: "Pizzeria in Bellengreville, the nearest one (~3 min by car).",
    de: "Pizzeria in Bellengreville, die nächstgelegene (~3 Min. mit dem Auto).",
    es: "Pizzería en Bellengreville, la más cercana (~3 min en coche).",
    it: "Pizzeria a Bellengreville, la più vicina (~3 min in auto).",
  },
  "Pizzeria au bord de la route de Paris, à Bellengreville.": {
    en: "Pizzeria on the Paris road, in Bellengreville.",
    de: "Pizzeria an der Route de Paris, in Bellengreville.",
    es: "Pizzería junto a la carretera de París, en Bellengreville.",
    it: "Pizzeria sulla strada per Parigi, a Bellengreville.",
  },
  "Grillades et barbecue, à Argences.": {
    en: "Grilled food and barbecue, in Argences.",
    de: "Gegrilltes und Barbecue, in Argences.",
    es: "Parrilladas y barbacoa, en Argences.",
    it: "Grigliate e barbecue, ad Argences.",
  },
  "Bistrot, dans la zone commerciale d'Argences.": {
    en: "Bistro in the Argences shopping area.",
    de: "Bistro im Gewerbegebiet von Argences.",
    es: "Bistró en la zona comercial de Argences.",
    it: "Bistrot nella zona commerciale di Argences.",
  },
  "Restaurant dans le centre d'Argences. Tél. 02 31 85 62 23.": {
    en: "Restaurant in the centre of Argences. Tel. 02 31 85 62 23.",
    de: "Restaurant im Zentrum von Argences. Tel. 02 31 85 62 23.",
    es: "Restaurante en el centro de Argences. Tel. 02 31 85 62 23.",
    it: "Ristorante nel centro di Argences. Tel. 02 31 85 62 23.",
  },
  "Restaurant à Frénouville.": {
    en: "Restaurant in Frénouville.",
    de: "Restaurant in Frénouville.",
    es: "Restaurante en Frénouville.",
    it: "Ristorante a Frénouville.",
  },
  "Cuisine régionale, à Cagny.": {
    en: "Regional cuisine, in Cagny.",
    de: "Regionale Küche, in Cagny.",
    es: "Cocina regional, en Cagny.",
    it: "Cucina regionale, a Cagny.",
  },
  "Restaurant-pub, à Moult.": {
    en: "Restaurant-pub, in Moult.",
    de: "Restaurant-Pub, in Moult.",
    es: "Restaurante-pub, en Moult.",
    it: "Ristorante-pub, a Moult.",
  },
  "Kebab à emporter, à Bellengreville.": {
    en: "Takeaway kebab, in Bellengreville.",
    de: "Kebab zum Mitnehmen, in Bellengreville.",
    es: "Kebab para llevar, en Bellengreville.",
    it: "Kebab da asporto, a Bellengreville.",
  },
  "Burgers, à Argences (zone commerciale).": {
    en: "Burgers, in Argences (shopping area).",
    de: "Burger, in Argences (Gewerbegebiet).",
    es: "Hamburguesas, en Argences (zona comercial).",
    it: "Hamburger, ad Argences (zona commerciale).",
  },
  "Pizzas à emporter.": {
    en: "Takeaway pizzas.",
    de: "Pizza zum Mitnehmen.",
    es: "Pizzas para llevar.",
    it: "Pizze da asporto.",
  },
  "Le bar le plus proche, à Bellengreville.": {
    en: "The nearest bar, in Bellengreville.",
    de: "Die nächstgelegene Bar, in Bellengreville.",
    es: "El bar más cercano, en Bellengreville.",
    it: "Il bar più vicino, a Bellengreville.",
  },
  "Bar du centre d'Argences.": {
    en: "Bar in the centre of Argences.",
    de: "Bar im Zentrum von Argences.",
    es: "Bar del centro de Argences.",
    it: "Bar nel centro di Argences.",
  },
  "Café-bar à Argences.": {
    en: "Café-bar in Argences.",
    de: "Café-Bar in Argences.",
    es: "Café-bar en Argences.",
    it: "Caffè-bar ad Argences.",
  },
  "Bar de Moult.": {
    en: "Bar in Moult.",
    de: "Bar in Moult.",
    es: "Bar de Moult.",
    it: "Bar di Moult.",
  },
  "Bar à Frénouville.": {
    en: "Bar in Frénouville.",
    de: "Bar in Frénouville.",
    es: "Bar en Frénouville.",
    it: "Bar a Frénouville.",
  },
  "La boulangerie la plus proche, à Bellengreville : pain frais et viennoiseries.": {
    en: "The nearest bakery, in Bellengreville: fresh bread and pastries.",
    de: "Die nächstgelegene Bäckerei, in Bellengreville: frisches Brot und Gebäck.",
    es: "La panadería más cercana, en Bellengreville: pan recién hecho y bollería.",
    it: "Il panificio più vicino, a Bellengreville: pane fresco e viennoiserie.",
  },
  "Boulangerie à Moult, sandwichs.": {
    en: "Bakery in Moult, sandwiches.",
    de: "Bäckerei in Moult, Sandwiches.",
    es: "Panadería en Moult, bocadillos.",
    it: "Panificio a Moult, panini.",
  },
  "Boulangerie-pâtisserie du centre d'Argences.": {
    en: "Bakery and pastry shop in the centre of Argences.",
    de: "Bäckerei und Konditorei im Zentrum von Argences.",
    es: "Panadería-pastelería del centro de Argences.",
    it: "Panetteria-pasticceria nel centro di Argences.",
  },
  "Boulangerie-pâtisserie à Argences. Tél. 02 31 23 61 10.": {
    en: "Bakery and pastry shop in Argences. Tel. 02 31 23 61 10.",
    de: "Bäckerei und Konditorei in Argences. Tel. 02 31 23 61 10.",
    es: "Panadería-pastelería en Argences. Tel. 02 31 23 61 10.",
    it: "Panetteria-pasticceria ad Argences. Tel. 02 31 23 61 10.",
  },
  "Boulangerie à Frénouville.": {
    en: "Bakery in Frénouville.",
    de: "Bäckerei in Frénouville.",
    es: "Panadería en Frénouville.",
    it: "Panificio a Frénouville.",
  },
  "Boucherie-charcuterie à Argences. Tél. 02 31 23 60 80.": {
    en: "Butcher and delicatessen in Argences. Tel. 02 31 23 60 80.",
    de: "Metzgerei und Feinkost in Argences. Tel. 02 31 23 60 80.",
    es: "Carnicería-charcutería en Argences. Tel. 02 31 23 60 80.",
    it: "Macelleria-salumeria ad Argences. Tel. 02 31 23 60 80.",
  },
  "Boucherie-traiteur à Argences.": {
    en: "Butcher and caterer in Argences.",
    de: "Metzgerei und Partyservice in Argences.",
    es: "Carnicería y comidas preparadas en Argences.",
    it: "Macelleria e gastronomia ad Argences.",
  },
  "La supérette la plus proche, à Bellengreville (~3 min), pour le dépannage du quotidien.": {
    en: "The nearest convenience store, in Bellengreville (~3 min), for everyday essentials.",
    de: "Der nächstgelegene Mini-Markt, in Bellengreville (~3 Min.), für den täglichen Bedarf.",
    es: "El supermercado de proximidad más cercano, en Bellengreville (~3 min), para lo básico del día a día.",
    it: "Il minimarket più vicino, a Bellengreville (~3 min), per le necessità quotidiane.",
  },
  "Supermarché à Argences.": {
    en: "Supermarket in Argences.",
    de: "Supermarkt in Argences.",
    es: "Supermercado en Argences.",
    it: "Supermercato ad Argences.",
  },
  "Hypermarché avec station-service, à ~6 min en voiture.": {
    en: "Hypermarket with petrol station, ~6 min by car.",
    de: "Hypermarkt mit Tankstelle, ~6 Min. mit dem Auto.",
    es: "Hipermercado con gasolinera, a ~6 min en coche.",
    it: "Ipermercato con distributore di benzina, a ~6 min in auto.",
  },
  "Supérette du centre d'Argences.": {
    en: "Convenience store in the centre of Argences.",
    de: "Mini-Markt im Zentrum von Argences.",
    es: "Tienda de proximidad del centro de Argences.",
    it: "Minimarket nel centro di Argences.",
  },
  "Supermarché à Cagny.": {
    en: "Supermarket in Cagny.",
    de: "Supermarkt in Cagny.",
    es: "Supermercado en Cagny.",
    it: "Supermercato a Cagny.",
  },
  "Supérette à Cagny.": {
    en: "Convenience store in Cagny.",
    de: "Mini-Markt in Cagny.",
    es: "Tienda de proximidad en Cagny.",
    it: "Minimarket a Cagny.",
  },
  "Gare de Moult-Argences": {
    en: "Moult-Argences station",
    de: "Bahnhof Moult-Argences",
    es: "Estación de Moult-Argences",
    it: "Stazione di Moult-Argences",
  },
  "La gare la plus proche (~3 km) : trains TER vers Caen (~10 min) et Lisieux.": {
    en: "The nearest station (~3 km): TER trains to Caen (~10 min) and Lisieux.",
    de: "Der nächstgelegene Bahnhof (~3 km): TER-Züge nach Caen (~10 Min.) und Lisieux.",
    es: "La estación más cercana (~3 km): trenes TER hacia Caen (~10 min) y Lisieux.",
    it: "La stazione più vicina (~3 km): treni TER per Caen (~10 min) e Lisieux.",
  },
  "Gare de Frénouville-Cagny": {
    en: "Frénouville-Cagny station",
    de: "Bahnhof Frénouville-Cagny",
    es: "Estación de Frénouville-Cagny",
    it: "Stazione di Frénouville-Cagny",
  },
  "Autre halte TER sur la ligne Caen–Lisieux, à ~4 km.": {
    en: "Another TER stop on the Caen–Lisieux line, ~4 km away.",
    de: "Ein weiterer TER-Halt an der Linie Caen–Lisieux, ~4 km entfernt.",
    es: "Otra parada TER en la línea Caen–Lisieux, a ~4 km.",
    it: "Un'altra fermata TER sulla linea Caen–Lisieux, a ~4 km.",
  },
  "Station Service E.Leclerc": {
    en: "E.Leclerc petrol station",
    de: "Tankstelle E.Leclerc",
    es: "Gasolinera E.Leclerc",
    it: "Distributore E.Leclerc",
  },
  "Carburant 24 h/24 et bornes de recharge pour voiture électrique, à Argences (~6 min).": {
    en: "Fuel 24/7 and electric car charging points, in Argences (~6 min).",
    de: "Kraftstoff rund um die Uhr und Ladestationen für Elektroautos, in Argences (~6 Min.).",
    es: "Carburante las 24 h y puntos de recarga para coches eléctricos, en Argences (~6 min).",
    it: "Carburante 24 ore su 24 e colonnine di ricarica per auto elettriche, ad Argences (~6 min).",
  },
  "La pharmacie la plus proche, à Moult (~4 km). Pharmacie de garde : composez le 3237.": {
    en: "The nearest pharmacy, in Moult (~4 km). On-duty pharmacy: dial 3237.",
    de: "Die nächstgelegene Apotheke, in Moult (~4 km). Notdienstapotheke: 3237 wählen.",
    es: "La farmacia más cercana, en Moult (~4 km). Farmacia de guardia: marque el 3237.",
    it: "La farmacia più vicina, a Moult (~4 km). Farmacia di turno: chiamate il 3237.",
  },
  "Pharmacie du centre d'Argences. Tél. 02 31 23 60 35.": {
    en: "Pharmacy in the centre of Argences. Tel. 02 31 23 60 35.",
    de: "Apotheke im Zentrum von Argences. Tel. 02 31 23 60 35.",
    es: "Farmacia del centro de Argences. Tel. 02 31 23 60 35.",
    it: "Farmacia nel centro di Argences. Tel. 02 31 23 60 35.",
  },
  "Pharmacie à Frénouville.": {
    en: "Pharmacy in Frénouville.",
    de: "Apotheke in Frénouville.",
    es: "Farmacia en Frénouville.",
    it: "Farmacia a Frénouville.",
  },
  "Cabinet médical de Moult": {
    en: "Moult medical practice",
    de: "Arztpraxis Moult",
    es: "Consultorio médico de Moult",
    it: "Studio medico di Moult",
  },
  "Médecins généralistes, à ~4 km.": {
    en: "General practitioners, ~4 km away.",
    de: "Allgemeinärzte, ~4 km entfernt.",
    es: "Médicos generalistas, a ~4 km.",
    it: "Medici di base, a ~4 km.",
  },
  "Centre hospitalier universitaire (urgences), à ~20 min en voiture. Tél. 02 31 06 31 06.": {
    en: "University hospital (emergency department), ~20 min by car. Tel. 02 31 06 31 06.",
    de: "Universitätsklinikum (Notaufnahme), ~20 Min. mit dem Auto. Tel. 02 31 06 31 06.",
    es: "Hospital universitario (urgencias), a ~20 min en coche. Tel. 02 31 06 31 06.",
    it: "Ospedale universitario (pronto soccorso), a ~20 min in auto. Tel. 02 31 06 31 06.",
  },
  "Gendarmerie d'Argences": {
    en: "Argences gendarmerie",
    de: "Gendarmerie Argences",
    es: "Gendarmería de Argences",
    it: "Gendarmeria di Argences",
  },
  "Gendarmerie nationale, à ~4 km. En cas d'urgence, composez le 17.": {
    en: "National gendarmerie, ~4 km away. In an emergency, dial 17.",
    de: "Nationale Gendarmerie, ~4 km entfernt. Im Notfall die 17 wählen.",
    es: "Gendarmería nacional, a ~4 km. En caso de urgencia, marque el 17.",
    it: "Gendarmeria nazionale, a ~4 km. In caso di emergenza, chiamate il 17.",
  },
  "Profitez du calme de la campagne : enfourchez un vélo pour une balade dans les marais de Chicheboville-Bellengreville et poussez jusqu'à l'observatoire pour guetter les oiseaux. Le soir, installez-vous dans la salle cinéma avec un bol de pop-corn… et à la belle saison, offrez-vous une séance au jacuzzi sous les étoiles ! 🍿": {
    en: "Enjoy the peace of the countryside: hop on a bike for a ride through the Chicheboville-Bellengreville marshes and carry on to the hide to watch the birds. In the evening, settle into the cinema room with a bowl of popcorn… and in the warmer months, treat yourself to a session in the hot tub under the stars! 🍿",
    de: "Genießen Sie die Ruhe des Landes: Schwingen Sie sich aufs Rad für eine Tour durch die Sümpfe von Chicheboville-Bellengreville und fahren Sie bis zum Beobachtungsstand, um Vögel zu beobachten. Abends machen Sie es sich mit einer Schüssel Popcorn im Kinosaal gemütlich… und in der warmen Jahreszeit gönnen Sie sich ein Bad im Whirlpool unter den Sternen! 🍿",
    es: "Disfrute de la tranquilidad del campo: súbase a una bicicleta para pasear por las marismas de Chicheboville-Bellengreville y llegue hasta el observatorio para ver las aves. Por la noche, instálese en la sala de cine con un bol de palomitas… y en temporada, ¡regálese una sesión de jacuzzi bajo las estrellas! 🍿",
    it: "Godetevi la quiete della campagna: inforcate una bici per un giro nelle paludi di Chicheboville-Bellengreville e spingetevi fino all'osservatorio per avvistare gli uccelli. La sera, accomodatevi nella sala cinema con una ciotola di popcorn… e nella bella stagione concedetevi una seduta in jacuzzi sotto le stelle! 🍿",
  },
  // ------------------------------------------ L'Apto (même ferme que la Cinéma Room)
  "Bienvenue à l'Apto, « le domaine de la pomme » en vieux normand ! Ce gîte éco-rénové en paille, terre et chaux vous offre une vraie parenthèse au vert, au calme de la campagne et à seulement 15 minutes de Caen. Côté jardin : plancha, chaises longues, piscine et trampoline ; côté intérieur : poêle à bois et filet suspendu pour paresser. Il ne vous reste plus qu'à ralentir et profiter ! 🍏": {
    en: "Welcome to L'Apto, \"the apple estate\" in old Norman! This eco-renovated cottage built with straw, earth and lime offers you a true green getaway, in the peace of the countryside and just 15 minutes from Caen. Outside: plancha, sun loungers, pool and trampoline; inside: a wood-burning stove and a suspended net for lazing around. All that's left is to slow down and enjoy! 🍏",
    de: "Willkommen im L'Apto, „dem Apfelgut“ auf Altnormannisch! Dieses mit Stroh, Lehm und Kalk ökologisch renovierte Ferienhaus bietet Ihnen eine echte Auszeit im Grünen, in der Ruhe des Landes und nur 15 Minuten von Caen entfernt. Draußen: Plancha, Liegestühle, Pool und Trampolin; drinnen: Holzofen und ein Hängenetz zum Faulenzen. Jetzt heißt es nur noch: entschleunigen und genießen! 🍏",
    es: "¡Bienvenido a L'Apto, «la finca de la manzana» en antiguo normando! Esta casa rural eco-renovada con paja, tierra y cal le ofrece un auténtico paréntesis verde, en la tranquilidad del campo y a solo 15 minutos de Caen. En el jardín: plancha, tumbonas, piscina y cama elástica; en el interior: estufa de leña y red suspendida para holgazanear. ¡Solo le queda relajarse y disfrutar! 🍏",
    it: "Benvenuti a L'Apto, «la tenuta della mela» in antico normanno! Questo gîte eco-ristrutturato con paglia, terra e calce vi offre una vera parentesi nel verde, nella quiete della campagna e a soli 15 minuti da Caen. In giardino: plancha, sdraio, piscina e trampolino; all'interno: stufa a legna e rete sospesa per oziare. Non vi resta che rallentare e godervela! 🍏",
  },
  "Arrivée autonome à partir de 16h": {
    en: "Self check-in from 4 pm",
    de: "Selbstständiger Check-in ab 16 Uhr",
    es: "Llegada autónoma a partir de las 16:00",
    it: "Arrivo autonomo a partire dalle 16:00",
  },
  "Le gîte se trouve dans un corps de ferme en rénovation avec une verrière centrale": {
    en: "The cottage is in a farmhouse under renovation with a central glass roof",
    de: "Das Ferienhaus befindet sich in einem Bauernhof im Umbau mit einem zentralen Glasdach",
    es: "La casa se encuentra en una granja en renovación con una cristalera central",
    it: "Il gîte si trova in un casale in ristrutturazione con una vetrata centrale",
  },
  "Présentez-vous au 27 rue Éole, à Chicheboville : un corps de ferme en rénovation, avec une verrière centrale.": {
    en: "Go to 27 rue Éole, in Chicheboville: a farmhouse under renovation, with a central glass roof.",
    de: "Kommen Sie zur 27 rue Éole in Chicheboville: ein Bauernhof im Umbau mit einem zentralen Glasdach.",
    es: "Diríjase al 27 rue Éole, en Chicheboville: una granja en renovación, con una cristalera central.",
    it: "Presentatevi al 27 rue Éole, a Chicheboville: un casale in ristrutturazione, con una vetrata centrale.",
  },
  "Allez jusqu'au fond de l'allée : c'est le gîte Apto.": {
    en: "Go to the end of the driveway: that's the Apto cottage.",
    de: "Gehen Sie bis zum Ende der Einfahrt: Das ist das Ferienhaus Apto.",
    es: "Vaya hasta el fondo del camino: es la casa Apto.",
    it: "Andate fino in fondo al viale: è il gîte Apto.",
  },
  "Salon chaleureux avec canapé, vidéoprojecteur et poêle à bois": {
    en: "Cosy lounge with sofa, projector and wood-burning stove",
    de: "Gemütliches Wohnzimmer mit Sofa, Beamer und Holzofen",
    es: "Acogedor salón con sofá, videoproyector y estufa de leña",
    it: "Salotto accogliente con divano, videoproiettore e stufa a legna",
  },
  "Espace bureau pour le télétravail": {
    en: "Office area for remote working",
    de: "Arbeitsecke fürs Homeoffice",
    es: "Espacio de oficina para teletrabajar",
    it: "Angolo ufficio per lo smart working",
  },
  "Chambre en mezzanine avec lit double 160 × 200, filet suspendu et hamac intérieur": {
    en: "Mezzanine bedroom with 160 × 200 double bed, suspended net and indoor hammock",
    de: "Schlafzimmer auf der Galerie mit Doppelbett 160 × 200, Hängenetz und Indoor-Hängematte",
    es: "Dormitorio en altillo con cama doble de 160 × 200, red suspendida y hamaca interior",
    it: "Camera soppalcata con letto matrimoniale 160 × 200, rete sospesa e amaca interna",
  },
  "Seconde chambre avec lit double 160 × 200": {
    en: "Second bedroom with 160 × 200 double bed",
    de: "Zweites Schlafzimmer mit Doppelbett 160 × 200",
    es: "Segundo dormitorio con cama doble de 160 × 200",
    it: "Seconda camera con letto matrimoniale 160 × 200",
  },
  "Lit enfant, lit bébé et lit parapluie à disposition": {
    en: "Child bed, baby cot and travel cot available",
    de: "Kinderbett, Babybett und Reisebett verfügbar",
    es: "Cama infantil, cuna y cuna de viaje disponibles",
    it: "Lettino per bambini, culla e lettino da viaggio a disposizione",
  },
  "Jardin privé entièrement clos": {
    en: "Fully enclosed private garden",
    de: "Vollständig umzäunter Privatgarten",
    es: "Jardín privado totalmente cerrado",
    it: "Giardino privato completamente recintato",
  },
  "Terrasse en bois avec cuisine extérieure, plancha et chaises longues": {
    en: "Wooden terrace with outdoor kitchen, plancha and sun loungers",
    de: "Holzterrasse mit Außenküche, Plancha und Liegestühlen",
    es: "Terraza de madera con cocina exterior, plancha y tumbonas",
    it: "Terrazza in legno con cucina esterna, plancha e sdraio",
  },
  "Trampoline de 5 m, balançoire et toboggan": {
    en: "5 m trampoline, swing and slide",
    de: "Trampolin (5 m), Schaukel und Rutsche",
    es: "Cama elástica de 5 m, columpio y tobogán",
    it: "Trampolino di 5 m, altalena e scivolo",
  },
  "⚠️ L'eau du robinet provient d'un puits : elle n'est PAS potable à froid. Des bouteilles d'eau sont mises à votre disposition pour boire et cuisiner. Une fois chauffée, l'eau peut être utilisée normalement, notamment pour la toilette et la vaisselle.": {
    en: "⚠️ The tap water comes from a well: it is NOT drinkable when cold. Bottles of water are provided for drinking and cooking. Once heated, the water can be used normally, especially for washing and washing up.",
    de: "⚠️ Das Leitungswasser stammt aus einem Brunnen: Kalt ist es KEIN Trinkwasser. Zum Trinken und Kochen stehen Ihnen Wasserflaschen zur Verfügung. Erwärmt kann das Wasser normal verwendet werden, vor allem zum Waschen und Abwaschen.",
    es: "⚠️ El agua del grifo procede de un pozo: NO es potable en frío. Tiene a su disposición botellas de agua para beber y cocinar. Una vez calentada, el agua puede usarse con normalidad, sobre todo para el aseo y para fregar.",
    it: "⚠️ L'acqua del rubinetto proviene da un pozzo: NON è potabile a freddo. Sono a vostra disposizione bottiglie d'acqua per bere e cucinare. Una volta riscaldata, l'acqua può essere usata normalmente, in particolare per l'igiene personale e i piatti.",
  },
  "🌿 Un gîte éco-rénové": {
    en: "🌿 An eco-renovated cottage",
    de: "🌿 Ein ökologisch renoviertes Ferienhaus",
    es: "🌿 Una casa eco-renovada",
    it: "🌿 Un gîte eco-ristrutturato",
  },
  "Le gîte a été rénové dans une démarche écologique, avec des matériaux naturels (paille, terre, chaux). Le confort est assuré par une pompe à chaleur (chauffage et climatisation) et un poêle à bois. Merci de limiter votre consommation et de tout baisser avant de partir.": {
    en: "The cottage was renovated with an ecological approach, using natural materials (straw, earth, lime). Comfort is provided by a heat pump (heating and air conditioning) and a wood-burning stove. Please limit your consumption and turn everything down before leaving.",
    de: "Das Ferienhaus wurde ökologisch mit natürlichen Materialien (Stroh, Lehm, Kalk) renoviert. Für Komfort sorgen eine Wärmepumpe (Heizung und Klimaanlage) und ein Holzofen. Bitte begrenzen Sie Ihren Verbrauch und drehen Sie vor der Abreise alles herunter.",
    es: "La casa se renovó con criterios ecológicos, con materiales naturales (paja, tierra, cal). El confort lo aportan una bomba de calor (calefacción y aire acondicionado) y una estufa de leña. Por favor, limite su consumo y bájelo todo antes de irse.",
    it: "Il gîte è stato ristrutturato con un approccio ecologico, utilizzando materiali naturali (paglia, terra, calce). Il comfort è garantito da una pompa di calore (riscaldamento e aria condizionata) e da una stufa a legna. Vi preghiamo di limitare i consumi e di abbassare tutto prima di partire.",
  },
  "🔥 Poêle à bois": {
    en: "🔥 Wood-burning stove",
    de: "🔥 Holzofen",
    es: "🔥 Estufa de leña",
    it: "🔥 Stufa a legna",
  },
  "Le poêle à bois est à votre disposition pour des soirées conviviales. Ne laissez jamais le feu sans surveillance. Si vous l'utilisez, merci de vider les cendres froides dans le compost situé derrière le cabanon.": {
    en: "The wood-burning stove is yours to enjoy for cosy evenings. Never leave the fire unattended. If you use it, please empty the cold ashes into the compost bin behind the shed.",
    de: "Der Holzofen steht Ihnen für gemütliche Abende zur Verfügung. Lassen Sie das Feuer nie unbeaufsichtigt. Wenn Sie ihn benutzen, leeren Sie bitte die kalte Asche in den Kompost hinter dem Schuppen.",
    es: "La estufa de leña está a su disposición para veladas agradables. No deje nunca el fuego sin vigilancia. Si la utiliza, vacíe las cenizas frías en el compost situado detrás de la caseta.",
    it: "La stufa a legna è a vostra disposizione per serate conviviali. Non lasciate mai il fuoco incustodito. Se la utilizzate, svuotate la cenere fredda nel compost che si trova dietro il capanno.",
  },
  "🎬 Vidéoprojecteur": {
    en: "🎬 Projector",
    de: "🎬 Beamer",
    es: "🎬 Videoproyector",
    it: "🎬 Videoproiettore",
  },
  "Le salon est équipé d'un vidéoprojecteur qui donne accès aux principales applications de streaming (Netflix, etc.).\n\n⚠️ Aucun abonnement n'est fourni : merci d'utiliser vos propres comptes, et pensez à vous déconnecter avant de partir.": {
    en: "The lounge has a projector giving access to the main streaming apps (Netflix, etc.).\n\n⚠️ No subscription is provided: please use your own accounts, and remember to log out before leaving.",
    de: "Das Wohnzimmer ist mit einem Beamer ausgestattet, der Zugang zu den wichtigsten Streaming-Apps bietet (Netflix usw.).\n\n⚠️ Es wird kein Abonnement bereitgestellt: Bitte nutzen Sie Ihre eigenen Konten und melden Sie sich vor der Abreise ab.",
    es: "El salón dispone de un videoproyector con acceso a las principales aplicaciones de streaming (Netflix, etc.).\n\n⚠️ No se incluye ninguna suscripción: utilice sus propias cuentas y recuerde cerrar la sesión antes de irse.",
    it: "Il salotto è dotato di un videoproiettore che dà accesso alle principali app di streaming (Netflix, ecc.).\n\n⚠️ Non è fornito alcun abbonamento: utilizzate i vostri account e ricordatevi di disconnettervi prima di partire.",
  },
  "🌳 Jardin, piscine & jeux": {
    en: "🌳 Garden, pool & games",
    de: "🌳 Garten, Pool & Spiele",
    es: "🌳 Jardín, piscina y juegos",
    it: "🌳 Giardino, piscina e giochi",
  },
  "Des vélos et une remorque enfant sont proposés à la location (10 € par vélo pour le séjour) : idéal pour explorer les marais et les petites routes de campagne. Contactez-nous pour en profiter.": {
    en: "Bikes and a child trailer are available to rent (€10 per bike for the stay): ideal for exploring the marshes and quiet country lanes. Contact us to book them.",
    de: "Fahrräder und ein Kinderanhänger können gemietet werden (10 € pro Fahrrad für den Aufenthalt): ideal, um die Sümpfe und die ruhigen Landstraßen zu erkunden. Kontaktieren Sie uns, um sie zu nutzen.",
    es: "Se ofrecen en alquiler bicicletas y un remolque para niños (10 € por bicicleta para toda la estancia): ideal para explorar las marismas y las carreteras secundarias. Contáctenos para disfrutarlas.",
    it: "Sono disponibili a noleggio biciclette e un carrellino per bambini (10 € a bicicletta per il soggiorno): ideali per esplorare le paludi e le stradine di campagna. Contattateci per approfittarne.",
  },
  "🛏️ Couchages & linge": {
    en: "🛏️ Beds & linen",
    de: "🛏️ Betten & Wäsche",
    es: "🛏️ Camas y ropa de cama",
    it: "🛏️ Letti e biancheria",
  },
  "• 🛏️ Deux lits doubles 160 × 200 avec literie confortable\n• 🕸️ Chambre en mezzanine avec filet suspendu et hamac intérieur\n• 👶 Lit enfant, lit bébé et lit parapluie\n• ➕ Oreillers et couvertures supplémentaires\n• 🧺 Draps, serviettes, savon et papier toilette fournis\n• 👕 Rangements, cintres, fer à repasser et étendoir à linge": {
    en: "• 🛏️ Two 160 × 200 double beds with comfortable bedding\n• 🕸️ Mezzanine bedroom with suspended net and indoor hammock\n• 👶 Child bed, baby cot and travel cot\n• ➕ Extra pillows and blankets\n• 🧺 Sheets, towels, soap and toilet paper provided\n• 👕 Storage, hangers, iron and clothes drying rack",
    de: "• 🛏️ Zwei Doppelbetten 160 × 200 mit bequemer Bettwäsche\n• 🕸️ Schlafzimmer auf der Galerie mit Hängenetz und Indoor-Hängematte\n• 👶 Kinderbett, Babybett und Reisebett\n• ➕ Zusätzliche Kissen und Decken\n• 🧺 Bettwäsche, Handtücher, Seife und Toilettenpapier vorhanden\n• 👕 Stauraum, Kleiderbügel, Bügeleisen und Wäscheständer",
    es: "• 🛏️ Dos camas dobles de 160 × 200 con ropa de cama cómoda\n• 🕸️ Dormitorio en altillo con red suspendida y hamaca interior\n• 👶 Cama infantil, cuna y cuna de viaje\n• ➕ Almohadas y mantas adicionales\n• 🧺 Sábanas, toallas, jabón y papel higiénico incluidos\n• 👕 Armarios, perchas, plancha y tendedero",
    it: "• 🛏️ Due letti matrimoniali 160 × 200 con biancheria confortevole\n• 🕸️ Camera soppalcata con rete sospesa e amaca interna\n• 👶 Lettino per bambini, culla e lettino da viaggio\n• ➕ Cuscini e coperte aggiuntivi\n• 🧺 Lenzuola, asciugamani, sapone e carta igienica forniti\n• 👕 Spazi per riporre, grucce, ferro da stiro e stendibiancheria",
  },
  "La cuisine est équipée pour préparer vos repas :\n\n• 🔥 Cuisinière gaz 5 feux et four\n• 🍲 Four à micro-ondes\n• ❄️ Réfrigérateur et mini-réfrigérateur\n• ☕ Cafetière filtre (café fourni), bouilloire et grille-pain\n• 🍴 Vaisselle, couverts, verres à vin, casseroles et poêles\n• 🧂 Huile, sel et poivre fournis\n• 🪑 Table à manger": {
    en: "The kitchen is equipped for preparing your meals:\n\n• 🔥 5-burner gas cooker and oven\n• 🍲 Microwave\n• ❄️ Fridge and mini-fridge\n• ☕ Filter coffee maker (coffee provided), kettle and toaster\n• 🍴 Crockery, cutlery, wine glasses, pots and pans\n• 🧂 Oil, salt and pepper provided\n• 🪑 Dining table",
    de: "Die Küche ist für die Zubereitung Ihrer Mahlzeiten ausgestattet:\n\n• 🔥 Gasherd mit 5 Flammen und Backofen\n• 🍲 Mikrowelle\n• ❄️ Kühlschrank und Minikühlschrank\n• ☕ Filterkaffeemaschine (Kaffee vorhanden), Wasserkocher und Toaster\n• 🍴 Geschirr, Besteck, Weingläser, Töpfe und Pfannen\n• 🧂 Öl, Salz und Pfeffer vorhanden\n• 🪑 Esstisch",
    es: "La cocina está equipada para preparar sus comidas:\n\n• 🔥 Cocina de gas de 5 fuegos y horno\n• 🍲 Microondas\n• ❄️ Frigorífico y minifrigorífico\n• ☕ Cafetera de filtro (café incluido), hervidor y tostadora\n• 🍴 Vajilla, cubiertos, copas de vino, ollas y sartenes\n• 🧂 Aceite, sal y pimienta incluidos\n• 🪑 Mesa de comedor",
    it: "La cucina è attrezzata per preparare i vostri pasti:\n\n• 🔥 Cucina a gas a 5 fuochi e forno\n• 🍲 Microonde\n• ❄️ Frigorifero e minifrigo\n• ☕ Macchina da caffè americano (caffè fornito), bollitore e tostapane\n• 🍴 Stoviglie, posate, bicchieri da vino, pentole e padelle\n• 🧂 Olio, sale e pepe forniti\n• 🪑 Tavolo da pranzo",
  },
  "🎲 Jeux & lecture": {
    en: "🎲 Games & reading",
    de: "🎲 Spiele & Lektüre",
    es: "🎲 Juegos y lectura",
    it: "🎲 Giochi e lettura",
  },
  "Des jeux de société et des livres sont à votre disposition. Vous trouverez aussi dans le gîte deux classeurs de documentation touristique pour préparer vos sorties.": {
    en: "Board games and books are available. You will also find two folders of tourist information in the cottage to help you plan your outings.",
    de: "Gesellschaftsspiele und Bücher stehen Ihnen zur Verfügung. Im Ferienhaus finden Sie außerdem zwei Ordner mit touristischen Informationen für Ihre Ausflugsplanung.",
    es: "Tiene a su disposición juegos de mesa y libros. En la casa encontrará también dos carpetas de documentación turística para preparar sus excursiones.",
    it: "Sono a vostra disposizione giochi da tavolo e libri. Nel gîte troverete anche due raccoglitori di documentazione turistica per organizzare le vostre uscite.",
  },
  "Cuisinière gaz 5 feux": {
    en: "5-burner gas cooker",
    de: "Gasherd mit 5 Flammen",
    es: "Cocina de gas de 5 fuegos",
    it: "Cucina a gas a 5 fuochi",
  },
  "Mini-réfrigérateur": {
    en: "Mini-fridge",
    de: "Minikühlschrank",
    es: "Minifrigorífico",
    it: "Minifrigo",
  },
  "Cafetière filtre": {
    en: "Filter coffee maker",
    de: "Filterkaffeemaschine",
    es: "Cafetera de filtro",
    it: "Macchina da caffè americano",
  },
  "Plancha": {
    en: "Plancha griddle",
    de: "Plancha-Grillplatte",
    es: "Plancha",
    it: "Piastra plancha",
  },
  "Merci de respecter le calme entre 22h00 et 9h00, notamment dans le jardin, par égard pour le voisinage et les autres voyageurs de la ferme.": {
    en: "Please keep noise down between 10 pm and 9 am, especially in the garden, out of respect for the neighbours and the farm's other guests.",
    de: "Bitte halten Sie zwischen 22 und 9 Uhr Ruhe, insbesondere im Garten, aus Rücksicht auf die Nachbarn und die anderen Gäste des Hofs.",
    es: "Le rogamos respetar el silencio entre las 22:00 y las 9:00, sobre todo en el jardín, por respeto a los vecinos y a los demás huéspedes de la granja.",
    it: "Vi preghiamo di rispettare il silenzio tra le 22:00 e le 9:00, in particolare in giardino, per rispetto del vicinato e degli altri ospiti del casale.",
  },
  "Logement non-fumeur (cigarette électronique et vapotage compris). Les fêtes et les événements sont interdits. Les animaux ne sont pas acceptés. Le branchement de voiture électrique est interdit sur place. Les photos et tournages commerciaux ne sont pas autorisés. Merci de fermer le logement à clé à votre départ.": {
    en: "Non-smoking accommodation (including e-cigarettes and vaping). Parties and events are not allowed. Pets are not allowed. Plugging in electric cars is not allowed on site. Commercial photography and filming are not permitted. Please lock the accommodation when you leave.",
    de: "Nichtraucherunterkunft (einschließlich E-Zigaretten und Dampfen). Partys und Veranstaltungen sind verboten. Haustiere sind nicht erlaubt. Das Anschließen von Elektroautos ist vor Ort nicht erlaubt. Gewerbliche Foto- und Filmaufnahmen sind nicht gestattet. Bitte schließen Sie die Unterkunft bei Ihrer Abreise ab.",
    es: "Alojamiento para no fumadores (incluidos cigarrillos electrónicos y vapeo). Las fiestas y los eventos están prohibidos. No se admiten animales. Está prohibido enchufar coches eléctricos en el lugar. No se permiten fotografías ni rodajes comerciales. Cierre el alojamiento con llave al marcharse.",
    it: "Alloggio per non fumatori (sigarette elettroniche e svapo compresi). Feste ed eventi sono vietati. Gli animali non sono ammessi. È vietato collegare auto elettriche in loco. Non sono consentiti servizi fotografici o riprese commerciali. Vi preghiamo di chiudere l'alloggio a chiave alla partenza.",
  },
  "Routeur WiFi portable": {
    en: "Portable WiFi router",
    de: "Mobiler WLAN-Router",
    es: "Router WiFi portátil",
    it: "Router WiFi portatile",
  },
  "Vidéoprojecteur (vos comptes de streaming)": {
    en: "Projector (your own streaming accounts)",
    de: "Beamer (Ihre eigenen Streaming-Konten)",
    es: "Videoproyector (sus propias cuentas de streaming)",
    it: "Videoproiettore (i vostri account di streaming)",
  },
  "Poêle à bois": {
    en: "Wood-burning stove",
    de: "Holzofen",
    es: "Estufa de leña",
    it: "Stufa a legna",
  },
  "Climatisation (pompe à chaleur)": {
    en: "Air conditioning (heat pump)",
    de: "Klimaanlage (Wärmepumpe)",
    es: "Aire acondicionado (bomba de calor)",
    it: "Aria condizionata (pompa di calore)",
  },
  "Deux lits doubles 160 × 200": {
    en: "Two 160 × 200 double beds",
    de: "Zwei Doppelbetten 160 × 200",
    es: "Dos camas dobles de 160 × 200",
    it: "Due letti matrimoniali 160 × 200",
  },
  "Filet suspendu & hamac intérieur": {
    en: "Suspended net & indoor hammock",
    de: "Hängenetz & Indoor-Hängematte",
    es: "Red suspendida y hamaca interior",
    it: "Rete sospesa e amaca interna",
  },
  "Lit enfant, lit bébé & lit parapluie": {
    en: "Child bed, baby cot & travel cot",
    de: "Kinderbett, Babybett & Reisebett",
    es: "Cama infantil, cuna y cuna de viaje",
    it: "Lettino per bambini, culla e lettino da viaggio",
  },
  "Four & micro-ondes": {
    en: "Oven & microwave",
    de: "Backofen & Mikrowelle",
    es: "Horno y microondas",
    it: "Forno e microonde",
  },
  "Cafetière filtre & café": {
    en: "Filter coffee maker & coffee",
    de: "Filterkaffeemaschine & Kaffee",
    es: "Cafetera de filtro y café",
    it: "Macchina da caffè americano e caffè",
  },
  "Grille-pain & bouilloire": {
    en: "Toaster & kettle",
    de: "Toaster & Wasserkocher",
    es: "Tostadora y hervidor",
    it: "Tostapane e bollitore",
  },
  "Jeux de société & livres": {
    en: "Board games & books",
    de: "Gesellschaftsspiele & Bücher",
    es: "Juegos de mesa y libros",
    it: "Giochi da tavolo e libri",
  },
  "Jardin privé clos": {
    en: "Enclosed private garden",
    de: "Umzäunter Privatgarten",
    es: "Jardín privado cerrado",
    it: "Giardino privato recintato",
  },
  "Terrasse avec cuisine extérieure & plancha": {
    en: "Terrace with outdoor kitchen & plancha",
    de: "Terrasse mit Außenküche & Plancha",
    es: "Terraza con cocina exterior y plancha",
    it: "Terrazza con cucina esterna e plancha",
  },
  "Chaises longues": {
    en: "Sun loungers",
    de: "Liegestühle",
    es: "Tumbonas",
    it: "Sdraio",
  },
  "Trampoline, balançoire & toboggan": {
    en: "Trampoline, swing & slide",
    de: "Trampolin, Schaukel & Rutsche",
    es: "Cama elástica, columpio y tobogán",
    it: "Trampolino, altalena e scivolo",
  },
  "Jacuzzi (en option)": {
    en: "Hot tub (optional)",
    de: "Whirlpool (optional)",
    es: "Jacuzzi (opcional)",
    it: "Jacuzzi (opzionale)",
  },
  "Étendoir à linge": {
    en: "Clothes drying rack",
    de: "Wäscheständer",
    es: "Tendedero",
    it: "Stendibiancheria",
  },
  "Regrouper les draps, serviettes et torchons utilisés dans le bac à linge": {
    en: "Gather the used sheets, towels and tea towels in the laundry basket",
    de: "Die benutzte Bettwäsche, Handtücher und Geschirrtücher im Wäschekorb sammeln",
    es: "Reunir las sábanas, toallas y paños de cocina usados en el cesto de la ropa",
    it: "Raccogliere lenzuola, asciugamani e strofinacci usati nel cesto della biancheria",
  },
  "Vider les cendres froides du poêle dans le compost derrière le cabanon (si vous l'avez utilisé)": {
    en: "Empty the cold ashes from the stove into the compost bin behind the shed (if you used it)",
    de: "Die kalte Asche des Ofens in den Kompost hinter dem Schuppen leeren (falls Sie ihn benutzt haben)",
    es: "Vaciar las cenizas frías de la estufa en el compost detrás de la caseta (si la ha utilizado)",
    it: "Svuotare la cenere fredda della stufa nel compost dietro il capanno (se l'avete utilizzata)",
  },
  "Fermer les fenêtres, éteindre les lumières et le vidéoprojecteur, et baisser le chauffage ou la climatisation": {
    en: "Close the windows, switch off the lights and the projector, and turn down the heating or air conditioning",
    de: "Fenster schließen, Licht und Beamer ausschalten und Heizung bzw. Klimaanlage herunterdrehen",
    es: "Cerrar las ventanas, apagar las luces y el videoproyector, y bajar la calefacción o el aire acondicionado",
    it: "Chiudere le finestre, spegnere le luci e il videoproiettore, e abbassare il riscaldamento o il condizionatore",
  },
  "Penser à vous déconnecter des plateformes utilisées avec vos identifiants (Netflix, etc.)": {
    en: "Remember to log out of the platforms you used with your own credentials (Netflix, etc.)",
    de: "Denken Sie daran, sich von den Plattformen abzumelden, die Sie mit Ihren Zugangsdaten genutzt haben (Netflix usw.)",
    es: "Recuerde cerrar la sesión de las plataformas que haya usado con sus credenciales (Netflix, etc.)",
    it: "Ricordatevi di disconnettervi dalle piattaforme utilizzate con le vostre credenziali (Netflix, ecc.)",
  },
  "Profitez du calme de la campagne : enfourchez un vélo pour une balade dans les marais de Chicheboville-Bellengreville et poussez jusqu'à l'observatoire pour guetter les oiseaux. De retour au gîte, allumez la plancha sur la terrasse pendant que les enfants s'amusent sur le trampoline, puis terminez la soirée au coin du poêle à bois. 🍏": {
    en: "Enjoy the peace of the countryside: hop on a bike for a ride through the Chicheboville-Bellengreville marshes and carry on to the hide to watch the birds. Back at the cottage, fire up the plancha on the terrace while the children play on the trampoline, then end the evening by the wood-burning stove. 🍏",
    de: "Genießen Sie die Ruhe des Landes: Schwingen Sie sich aufs Rad für eine Tour durch die Sümpfe von Chicheboville-Bellengreville und fahren Sie bis zum Beobachtungsstand, um Vögel zu beobachten. Zurück im Ferienhaus heizen Sie die Plancha auf der Terrasse an, während die Kinder auf dem Trampolin toben, und lassen den Abend am Holzofen ausklingen. 🍏",
    es: "Disfrute de la tranquilidad del campo: súbase a una bicicleta para pasear por las marismas de Chicheboville-Bellengreville y llegue hasta el observatorio para ver las aves. De vuelta en la casa, encienda la plancha en la terraza mientras los niños se divierten en la cama elástica, y termine la velada junto a la estufa de leña. 🍏",
    it: "Godetevi la quiete della campagna: inforcate una bici per un giro nelle paludi di Chicheboville-Bellengreville e spingetevi fino all'osservatorio per avvistare gli uccelli. Tornati al gîte, accendete la plancha sulla terrazza mentre i bambini si divertono sul trampolino, poi concludete la serata accanto alla stufa a legna. 🍏",
  },
  "Arrivée autonome grâce à une boîte à clés sécurisée, située devant la porte du logement": {
    en: "Self check-in with a secure key box, located in front of the accommodation's door",
    de: "Selbstständiger Check-in dank eines sicheren Schlüsselkastens vor der Tür der Unterkunft",
    es: "Llegada autónoma gracias a una caja de llaves segura, situada delante de la puerta del alojamiento",
    it: "Arrivo autonomo grazie a una cassetta portachiavi sicura, situata davanti alla porta dell'alloggio",
  },
  "Vous souhaitez arriver plus tôt ? Une arrivée anticipée à partir de 14h30 est possible sur demande, selon disponibilité, moyennant un supplément de 10 €. Contactez-nous pour la réserver.": {
    en: "Would you like to arrive earlier? Early check-in from 2:30 pm is possible on request, subject to availability, for an extra €10. Contact us to book it.",
    de: "Sie möchten früher anreisen? Ein früher Check-in ab 14:30 Uhr ist auf Anfrage und je nach Verfügbarkeit gegen einen Aufpreis von 10 € möglich. Kontaktieren Sie uns, um ihn zu buchen.",
    es: "¿Desea llegar antes? Es posible una llegada anticipada a partir de las 14:30 bajo petición, según disponibilidad, con un suplemento de 10 €. Contáctenos para reservarla.",
    it: "Desiderate arrivare prima? Un arrivo anticipato a partire dalle 14:30 è possibile su richiesta, in base alla disponibilità, con un supplemento di 10 €. Contattateci per prenotarlo.",
  },
  "Cour privative avec parking": {
    en: "Private courtyard with parking",
    de: "Privater Hof mit Parkplatz",
    es: "Patio privado con aparcamiento",
    it: "Cortile privato con parcheggio",
  },
  "Le jacuzzi privatif, équipé d'un vidéoprojecteur, est inclus dans votre séjour, sans supplément (disponible d'avril à octobre, de 18h à 22h).\n\n⚠️ Merci de nous prévenir à l'avance si vous comptez l'utiliser ou non pendant votre séjour : cela nous permet de l'organiser au mieux.": {
    en: "The private hot tub, equipped with a projector, is included in your stay at no extra cost (available from April to October, from 6 pm to 10 pm).\n\n⚠️ Please let us know in advance whether or not you plan to use it during your stay: this helps us organise it as well as possible.",
    de: "Der private Whirlpool mit Beamer ist ohne Aufpreis in Ihrem Aufenthalt inbegriffen (verfügbar von April bis Oktober, von 18 bis 22 Uhr).\n\n⚠️ Bitte teilen Sie uns im Voraus mit, ob Sie ihn während Ihres Aufenthalts nutzen möchten oder nicht: So können wir alles bestmöglich organisieren.",
    es: "El jacuzzi privado, equipado con videoproyector, está incluido en su estancia sin suplemento (disponible de abril a octubre, de 18:00 a 22:00).\n\n⚠️ Por favor, avísenos con antelación si piensa utilizarlo o no durante su estancia: así podremos organizarlo lo mejor posible.",
    it: "La jacuzzi privata, dotata di videoproiettore, è inclusa nel vostro soggiorno senza supplemento (disponibile da aprile a ottobre, dalle 18:00 alle 22:00).\n\n⚠️ Vi preghiamo di avvisarci in anticipo se intendete utilizzarla o meno durante il soggiorno: questo ci permette di organizzarla al meglio.",
  },
  "Le départ est prévu au plus tard à 10h. Un départ tardif jusqu'à 12h maximum est possible sur demande, selon disponibilité, moyennant un supplément de 10 €. Contactez-nous pour le réserver.": {
    en: "Check-out is at 10 am at the latest. A late check-out until 12 pm at the latest is possible on request, subject to availability, for an extra €10. Contact us to book it.",
    de: "Die Abreise ist spätestens um 10 Uhr. Ein später Check-out bis spätestens 12 Uhr ist auf Anfrage und je nach Verfügbarkeit gegen einen Aufpreis von 10 € möglich. Kontaktieren Sie uns, um ihn zu buchen.",
    es: "La salida está prevista a las 10:00 como muy tarde. Es posible una salida tardía hasta las 12:00 como máximo bajo petición, según disponibilidad, con un suplemento de 10 €. Contáctenos para reservarla.",
    it: "La partenza è prevista entro le 10:00. Una partenza posticipata fino alle 12:00 al massimo è possibile su richiesta, in base alla disponibilità, con un supplemento di 10 €. Contattateci per prenotarla.",
  },
  "Arrivée autonome grâce à une boîte à clés sécurisée, située devant la porte du logement : le code vous est communiqué par message avant votre arrivée": {
    en: "Self check-in with a secure key box, located in front of the accommodation's door: the code is sent to you by message before your arrival",
    de: "Selbstständiger Check-in dank eines sicheren Schlüsselkastens vor der Tür der Unterkunft: Den Code erhalten Sie vor Ihrer Ankunft per Nachricht",
    es: "Llegada autónoma gracias a una caja de llaves segura, situada delante de la puerta del alojamiento: el código se le envía por mensaje antes de su llegada",
    it: "Arrivo autonomo grazie a una cassetta portachiavi sicura, situata davanti alla porta dell'alloggio: il codice vi viene inviato per messaggio prima dell'arrivo",
  },
  "La boîte à clés se trouve devant la porte du gîte : composez le code reçu par message et récupérez la clé. Bienvenue !": {
    en: "The key box is in front of the cottage door: enter the code you received by message and collect the key. Welcome!",
    de: "Der Schlüsselkasten befindet sich vor der Tür des Ferienhauses: Geben Sie den per Nachricht erhaltenen Code ein und nehmen Sie den Schlüssel. Willkommen!",
    es: "La caja de llaves está delante de la puerta de la casa: introduzca el código recibido por mensaje y recoja la llave. ¡Bienvenido!",
    it: "La cassetta portachiavi si trova davanti alla porta del gîte: inserite il codice ricevuto per messaggio e prendete la chiave. Benvenuti!",
  },
  "Le dépôt de bagages est possible avant ou après votre séjour, sur demande et selon disponibilité, moyennant un supplément de 10 €.": {
    en: "Luggage drop-off is possible before or after your stay, on request and subject to availability, for an extra €10.",
    de: "Die Gepäckaufbewahrung ist vor oder nach Ihrem Aufenthalt auf Anfrage und je nach Verfügbarkeit gegen einen Aufpreis von 10 € möglich.",
    es: "Es posible dejar el equipaje antes o después de su estancia, bajo petición y según disponibilidad, con un suplemento de 10 €.",
    it: "Il deposito bagagli è possibile prima o dopo il soggiorno, su richiesta e in base alla disponibilità, con un supplemento di 10 €.",
  },
  "Parking privé dans la cour": {
    en: "Private parking in the courtyard",
    de: "Privatparkplatz im Hof",
    es: "Aparcamiento privado en el patio",
    it: "Parcheggio privato nel cortile",
  },
  "Le jacuzzi privatif, équipé d'un vidéoprojecteur, est proposé en option d'avril à octobre. Chaque créneau dure 4 heures, de 18h à 22h :\n\n• 1er créneau : 20 €\n• 2e créneau : 15 €\n• 3e créneau : offert\n\nPar exemple, 3 créneaux réservés = 12 heures d'accès au total, par tranches de 4 heures. À réserver idéalement 24 h à l'avance, selon les disponibilités : le jacuzzi est partagé avec un autre logement. Contactez-nous pour réserver vos créneaux !": {
    en: "The private hot tub, equipped with a projector, is available as an option from April to October. Each slot lasts 4 hours, from 6 pm to 10 pm:\n\n• 1st slot: €20\n• 2nd slot: €15\n• 3rd slot: free\n\nFor example, 3 slots booked = 12 hours of access in total, in 4-hour blocks. Ideally book 24 hours in advance, subject to availability: the hot tub is shared with another accommodation. Contact us to book your slots!",
    de: "Der private Whirlpool mit Beamer ist von April bis Oktober optional buchbar. Jedes Zeitfenster dauert 4 Stunden, von 18 bis 22 Uhr:\n\n• 1. Zeitfenster: 20 €\n• 2. Zeitfenster: 15 €\n• 3. Zeitfenster: gratis\n\nBeispiel: 3 gebuchte Zeitfenster = insgesamt 12 Stunden Nutzung, in Blöcken von 4 Stunden. Am besten 24 Stunden im Voraus buchen, je nach Verfügbarkeit: Der Whirlpool wird mit einer anderen Unterkunft geteilt. Kontaktieren Sie uns, um Ihre Zeitfenster zu reservieren!",
    es: "El jacuzzi privado, equipado con videoproyector, se ofrece de forma opcional de abril a octubre. Cada franja dura 4 horas, de 18:00 a 22:00:\n\n• 1.ª franja: 20 €\n• 2.ª franja: 15 €\n• 3.ª franja: gratis\n\nPor ejemplo, 3 franjas reservadas = 12 horas de acceso en total, en tramos de 4 horas. Lo ideal es reservar con 24 h de antelación, según disponibilidad: el jacuzzi se comparte con otro alojamiento. ¡Contáctenos para reservar sus franjas!",
    it: "La jacuzzi privata, dotata di videoproiettore, è proposta come opzione da aprile a ottobre. Ogni fascia dura 4 ore, dalle 18:00 alle 22:00:\n\n• 1ª fascia: 20 €\n• 2ª fascia: 15 €\n• 3ª fascia: gratuita\n\nAd esempio, 3 fasce prenotate = 12 ore di accesso in totale, a blocchi di 4 ore. Da prenotare idealmente 24 ore prima, in base alla disponibilità: la jacuzzi è condivisa con un altro alloggio. Contattateci per prenotare le vostre fasce!",
  },
  "Le portail de la cour s'ouvre avec le code 1437# : entrez et garez-vous sur le parking privé": {
    en: "The courtyard gate opens with the code 1437#: drive in and park in the private car park",
    de: "Das Hoftor öffnet sich mit dem Code 1437#: Fahren Sie hinein und parken Sie auf dem Privatparkplatz",
    es: "El portón del patio se abre con el código 1437#: entre y aparque en el aparcamiento privado",
    it: "Il cancello del cortile si apre con il codice 1437#: entrate e parcheggiate nel parcheggio privato",
  },
  "Parking privé gratuit sur place, dans la cour (portail à code : 1437#).\n⚠️ La recharge de voiture électrique est interdite sur place. Bornes de recharge les plus proches : à Bellengreville (~2 km) et au E.Leclerc d'Argences (~4 km).": {
    en: "Free private parking on site, in the courtyard (gate code: 1437#).\n⚠️ Charging electric cars is not allowed on site. Nearest charging points: in Bellengreville (~2 km) and at E.Leclerc in Argences (~4 km).",
    de: "Kostenloser Privatparkplatz vor Ort, im Hof (Torcode: 1437#).\n⚠️ Das Laden von Elektroautos ist vor Ort nicht erlaubt. Nächste Ladestationen: in Bellengreville (~2 km) und beim E.Leclerc in Argences (~4 km).",
    es: "Aparcamiento privado gratuito en el lugar, en el patio (código del portón: 1437#).\n⚠️ Está prohibido recargar coches eléctricos en el lugar. Puntos de recarga más cercanos: en Bellengreville (~2 km) y en el E.Leclerc de Argences (~4 km).",
    it: "Parcheggio privato gratuito in loco, nel cortile (codice del cancello: 1437#).\n⚠️ È vietato ricaricare auto elettriche in loco. Colonnine più vicine: a Bellengreville (~2 km) e all'E.Leclerc di Argences (~4 km).",
  },
  "Les conteneurs à poubelles se trouvent dans l'allée, à droite en sortant de la Cinéma Room. Merci de trier vos déchets :\n🟡 Bac jaune : emballages et déchets recyclables\n⚫ Bac gris : ordures ménagères\n🍷 Verre : à déposer au point de collecte du village": {
    en: "The bins are in the driveway, on the right as you leave the Cinéma Room. Please sort your waste:\n🟡 Yellow bin: packaging and recyclable waste\n⚫ Grey bin: household waste\n🍷 Glass: take it to the village collection point",
    de: "Die Mülltonnen stehen in der Einfahrt, rechts, wenn Sie aus dem Cinéma Room kommen. Bitte trennen Sie Ihren Müll:\n🟡 Gelbe Tonne: Verpackungen und Wertstoffe\n⚫ Graue Tonne: Restmüll\n🍷 Glas: zur Sammelstelle im Dorf bringen",
    es: "Los contenedores de basura están en el camino, a la derecha al salir de la Cinéma Room. Por favor, clasifique sus residuos:\n🟡 Contenedor amarillo: envases y residuos reciclables\n⚫ Contenedor gris: residuos domésticos\n🍷 Vidrio: depositar en el punto de recogida del pueblo",
    it: "I bidoni della spazzatura si trovano nel viale, a destra uscendo dalla Cinéma Room. Vi preghiamo di differenziare i rifiuti:\n🟡 Contenitore giallo: imballaggi e rifiuti riciclabili\n⚫ Contenitore grigio: rifiuti indifferenziati\n🍷 Vetro: da portare al punto di raccolta del paese",
  },
  "Le portail noir de la cour s'ouvre avec le code 1437# : entrez et allez jusqu'au fond de l'allée, vous êtes arrivés à l'Apto": {
    en: "The black courtyard gate opens with the code 1437#: drive in and go to the end of the driveway, you have arrived at L'Apto",
    de: "Das schwarze Hoftor öffnet sich mit dem Code 1437#: Fahren Sie hinein und bis zum Ende der Einfahrt, Sie sind am L'Apto angekommen",
    es: "El portón negro del patio se abre con el código 1437#: entre y vaya hasta el fondo del camino, ha llegado a L'Apto",
    it: "Il cancello nero del cortile si apre con il codice 1437#: entrate e proseguite fino in fondo al viale, siete arrivati a L'Apto",
  },
  "Ouvrez le portail noir avec le code 1437#, entrez dans la cour et garez-vous sur le parking privé.": {
    en: "Open the black gate with the code 1437#, enter the courtyard and park in the private car park.",
    de: "Öffnen Sie das schwarze Tor mit dem Code 1437#, fahren Sie in den Hof und parken Sie auf dem Privatparkplatz.",
    es: "Abra el portón negro con el código 1437#, entre en el patio y aparque en el aparcamiento privado.",
    it: "Aprite il cancello nero con il codice 1437#, entrate nel cortile e parcheggiate nel parcheggio privato.",
  },
  "Piscine (en général de début juin à début septembre, selon la météo)": {
    en: "Swimming pool (usually from early June to early September, weather permitting)",
    de: "Pool (meist von Anfang Juni bis Anfang September, je nach Wetter)",
    es: "Piscina (normalmente de principios de junio a principios de septiembre, según el tiempo)",
    it: "Piscina (di solito da inizio giugno a inizio settembre, meteo permettendo)",
  },
  "Le jardin privé est entièrement clos :\n\n• 🍖 Terrasse en bois avec cuisine extérieure et plancha\n• 🪑 Mobilier d'extérieur et chaises longues\n• 🏊 Piscine, ouverte en général de début juin à début septembre (selon la météo)\n• 🤸 Trampoline de 5 m de diamètre, balançoire et toboggan\n\n⚠️ Les enfants doivent rester sous la surveillance d'un adulte, en particulier autour de la piscine et sur les jeux.": {
    en: "The private garden is fully enclosed:\n\n• 🍖 Wooden terrace with outdoor kitchen and plancha\n• 🪑 Garden furniture and sun loungers\n• 🏊 Swimming pool, usually open from early June to early September (weather permitting)\n• 🤸 5 m diameter trampoline, swing and slide\n\n⚠️ Children must be supervised by an adult at all times, especially around the pool and on the play equipment.",
    de: "Der Privatgarten ist vollständig umzäunt:\n\n• 🍖 Holzterrasse mit Außenküche und Plancha\n• 🪑 Gartenmöbel und Liegestühle\n• 🏊 Pool, meist von Anfang Juni bis Anfang September geöffnet (je nach Wetter)\n• 🤸 Trampolin mit 5 m Durchmesser, Schaukel und Rutsche\n\n⚠️ Kinder müssen stets von einem Erwachsenen beaufsichtigt werden, insbesondere am Pool und auf den Spielgeräten.",
    es: "El jardín privado está totalmente cerrado:\n\n• 🍖 Terraza de madera con cocina exterior y plancha\n• 🪑 Mobiliario de exterior y tumbonas\n• 🏊 Piscina, abierta normalmente de principios de junio a principios de septiembre (según el tiempo)\n• 🤸 Cama elástica de 5 m de diámetro, columpio y tobogán\n\n⚠️ Los niños deben estar siempre bajo la vigilancia de un adulto, sobre todo cerca de la piscina y en los juegos.",
    it: "Il giardino privato è completamente recintato:\n\n• 🍖 Terrazza in legno con cucina esterna e plancha\n• 🪑 Arredi da esterno e sdraio\n• 🏊 Piscina, aperta di solito da inizio giugno a inizio settembre (meteo permettendo)\n• 🤸 Trampolino di 5 m di diametro, altalena e scivolo\n\n⚠️ I bambini devono restare sotto la sorveglianza di un adulto, in particolare vicino alla piscina e sui giochi.",
  },
  "Les conteneurs à poubelles se trouvent dans l'allée, sur la gauche en venant du gîte. Merci de trier vos déchets :\n🟡 Bac jaune : emballages et déchets recyclables\n⚫ Bac gris : ordures ménagères\n🍷 Verre : à déposer au point de collecte du village": {
    en: "The bins are in the driveway, on the left as you come from the cottage. Please sort your waste:\n🟡 Yellow bin: packaging and recyclable waste\n⚫ Grey bin: household waste\n🍷 Glass: take it to the village collection point",
    de: "Die Mülltonnen stehen in der Einfahrt, links, wenn Sie vom Ferienhaus kommen. Bitte trennen Sie Ihren Müll:\n🟡 Gelbe Tonne: Verpackungen und Wertstoffe\n⚫ Graue Tonne: Restmüll\n🍷 Glas: zur Sammelstelle im Dorf bringen",
    es: "Los contenedores de basura están en el camino, a la izquierda viniendo desde la casa. Por favor, clasifique sus residuos:\n🟡 Contenedor amarillo: envases y residuos reciclables\n⚫ Contenedor gris: residuos domésticos\n🍷 Vidrio: depositar en el punto de recogida del pueblo",
    it: "I bidoni della spazzatura si trovano nel viale, sulla sinistra venendo dal gîte. Vi preghiamo di differenziare i rifiuti:\n🟡 Contenitore giallo: imballaggi e rifiuti riciclabili\n⚫ Contenitore grigio: rifiuti indifferenziati\n🍷 Vetro: da portare al punto di raccolta del paese",
  },
  "Piscine (juin → septembre)": {
    en: "Swimming pool (June → September)",
    de: "Pool (Juni → September)",
    es: "Piscina (junio → septiembre)",
    it: "Piscina (giugno → settembre)",
  },

  // ------------------------------------------ La Vacherie — Moisson (78840)
  "Par la route : A13, sortie Vernon, puis GPS « La Vacherie, 78840 Moisson »": {
    en: "By road: take the A13 motorway, Vernon exit, then enter « La Vacherie, 78840 Moisson » in your GPS.",
    de: "Mit dem Auto: Autobahn A13, Ausfahrt Vernon, dann « La Vacherie, 78840 Moisson » ins Navi eingeben.",
    es: "Por carretera: autopista A13, salida Vernon, luego introduzca « La Vacherie, 78840 Moisson » en el GPS.",
    it: "In auto: autostrada A13, uscita Vernon, poi inserite « La Vacherie, 78840 Moisson » nel GPS.",
  },
  "En cas de difficulté, visez le village de Moisson : la propriété est à 5 km, en bord de Seine vers l'aval": {
    en: "If you have any trouble, head for the village of Moisson: the estate is 5 km away, along the Seine downstream.",
    de: "Bei Schwierigkeiten steuern Sie das Dorf Moisson an: Das Anwesen liegt 5 km entfernt, an der Seine flussabwärts.",
    es: "Si tiene dificultades, diríjase al pueblo de Moisson: la propiedad está a 5 km, a orillas del Sena, aguas abajo.",
    it: "In caso di difficoltà, puntate al villaggio di Moisson: la proprietà è a 5 km, lungo la Senna a valle.",
  },
  "Le chemin d'accès longe la Seine : la barrière rouge et blanche à main s'ouvre et se referme librement": {
    en: "The access lane runs along the Seine: the red-and-white manual barrier can be opened and closed freely by hand.",
    de: "Der Zufahrtsweg verläuft entlang der Seine: Die rot-weiße Handschranke lässt sich von Hand frei öffnen und schließen.",
    es: "El camino de acceso bordea el Sena: la barrera manual roja y blanca se abre y se cierra libremente a mano.",
    it: "La strada d'accesso costeggia la Senna: la barriera manuale bianca e rossa si apre e si chiude liberamente a mano.",
  },
  "Nos gardiens, présents sur place, vous accueillent et vous remettent les clés": {
    en: "Our caretakers, who are on site, will welcome you and hand over the keys.",
    de: "Unsere vor Ort anwesenden Hausmeister empfangen Sie und übergeben Ihnen die Schlüssel.",
    es: "Nuestros guardeses, presentes en la propiedad, le reciben y le entregan las llaves.",
    it: "I nostri custodi, presenti sul posto, vi accolgono e vi consegnano le chiavi.",
  },
  "En train : gare de Bonnières-sur-Seine (10 min), ou Mantes-la-Jolie / Vernon (20–25 min)": {
    en: "By train: Bonnières-sur-Seine station (10 min), or Mantes-la-Jolie / Vernon (20–25 min).",
    de: "Mit dem Zug: Bahnhof Bonnières-sur-Seine (10 Min.) oder Mantes-la-Jolie / Vernon (20–25 Min.).",
    es: "En tren: estación de Bonnières-sur-Seine (10 min), o Mantes-la-Jolie / Vernon (20–25 min).",
    it: "In treno: stazione di Bonnières-sur-Seine (10 min), oppure Mantes-la-Jolie / Vernon (20–25 min).",
  },
  "Salon convivial": {
    en: "Welcoming living room",
    de: "Gemütliches Wohnzimmer",
    es: "Salón acogedor",
    it: "Salotto accogliente",
  },
  "Salle à manger": {
    en: "Dining room",
    de: "Esszimmer",
    es: "Comedor",
    it: "Sala da pranzo",
  },
  "Dégagement et chaufferie à la suite de la cuisine": {
    en: "Passage and boiler room leading off the kitchen",
    de: "Durchgang und Heizraum hinter der Küche",
    es: "Pasillo y cuarto de calderas contiguos a la cocina",
    it: "Disimpegno e locale caldaia accanto alla cucina",
  },
  "Suite parentale (Master Bedroom) avec salle de bain attenante et dressing": {
    en: "Master bedroom suite with en-suite bathroom and dressing room",
    de: "Elternsuite (Master Bedroom) mit eigenem Bad und Ankleidezimmer",
    es: "Suite principal (Master Bedroom) con baño en suite y vestidor",
    it: "Suite padronale (Master Bedroom) con bagno privato e cabina armadio",
  },
  "Deux chambres supplémentaires": {
    en: "Two further bedrooms",
    de: "Zwei weitere Schlafzimmer",
    es: "Dos dormitorios más",
    it: "Due camere aggiuntive",
  },
  "Seconde salle de bain partagée": {
    en: "A second, shared bathroom",
    de: "Ein zweites, gemeinsames Badezimmer",
    es: "Un segundo baño compartido",
    it: "Un secondo bagno condiviso",
  },
  "Grande salle de jeux faisant office de salle de cinéma": {
    en: "A large games room that doubles as a cinema room",
    de: "Großer Spielraum, der auch als Kinoraum dient",
    es: "Gran sala de juegos que hace las veces de sala de cine",
    it: "Grande sala giochi che funge anche da sala cinema",
  },
  "Bibliothèque pour les enfants": {
    en: "A children's library",
    de: "Eine Kinderbibliothek",
    es: "Una biblioteca para los niños",
    it: "Una biblioteca per i bambini",
  },
  "Lits d'appoint pour des couchages supplémentaires": {
    en: "Extra beds for additional sleeping space",
    de: "Zustellbetten für zusätzliche Schlafplätze",
    es: "Camas supletorias para plazas adicionales",
    it: "Letti aggiuntivi per posti letto supplementari",
  },
  "Jardin à la française clos de 0,5 ha": {
    en: "Enclosed formal French garden of 0.5 ha",
    de: "Eingefriedeter französischer Garten von 0,5 ha",
    es: "Jardín a la francesa cerrado de 0,5 ha",
    it: "Giardino alla francese recintato di 0,5 ha",
  },
  "Piscine chauffée, protégée par une barrière — ouverte d'avril à septembre (en fonction de la météo)": {
    en: "Heated pool, enclosed by a safety fence — open from April to September (weather permitting)",
    de: "Beheizter Pool, durch einen Sicherheitszaun gesichert – geöffnet von April bis September (je nach Wetter)",
    es: "Piscina climatizada, protegida por una valla: abierta de abril a septiembre (según el tiempo)",
    it: "Piscina riscaldata, protetta da una barriera: aperta da aprile a settembre (in base al meteo)",
  },
  "Maison d'amis près de la piscine (chambre, salle de bain, salon et cuisine)": {
    en: "Guest house by the pool (bedroom, bathroom, living room and kitchen)",
    de: "Gästehaus am Pool (Schlafzimmer, Bad, Wohnzimmer und Küche)",
    es: "Casa de invitados junto a la piscina (dormitorio, baño, salón y cocina)",
    it: "Casa degli ospiti vicino alla piscina (camera, bagno, salotto e cucina)",
  },
  "Chapelle reconsacrée en 2023": {
    en: "Chapel, reconsecrated in 2023",
    de: "2023 neu geweihte Kapelle",
    es: "Capilla reconsagrada en 2023",
    it: "Cappella riconsacrata nel 2023",
  },
  "Ponton privatif sur la Seine": {
    en: "Private pontoon on the Seine",
    de: "Privater Bootssteg an der Seine",
    es: "Embarcadero privado sobre el Sena",
    it: "Pontile privato sulla Senna",
  },
  "Billard et salle de gym": {
    en: "Billiard room and gym",
    de: "Billardzimmer und Fitnessraum",
    es: "Billar y gimnasio",
    it: "Sala biliardo e palestra",
  },
  "Cave voûtée avec salle à manger d'été": {
    en: "Vaulted cellar with a summer dining room",
    de: "Gewölbekeller mit Sommer-Esszimmer",
    es: "Bodega abovedada con comedor de verano",
    it: "Cantina a volta con sala da pranzo estiva",
  },
  "Barbecue, balançoires et trampoline": {
    en: "Barbecue, swings and trampoline",
    de: "Grill, Schaukeln und Trampolin",
    es: "Barbacoa, columpios y trampolín",
    it: "Barbecue, altalene e trampolino",
  },
  "Petit bois privé et pas de tir à l'arc": {
    en: "Private woodland and archery ranges",
    de: "Privates Wäldchen und Bogenschießbahnen",
    es: "Pequeño bosque privado y líneas de tiro con arco",
    it: "Piccolo bosco privato e linee di tiro con l'arco",
  },
  "Garage avec recharge pour véhicules électriques": {
    en: "Garage with electric-vehicle charging",
    de: "Garage mit Ladestation für Elektrofahrzeuge",
    es: "Garaje con recarga para vehículos eléctricos",
    it: "Garage con ricarica per veicoli elettrici",
  },
  "Cuisinière à gaz": {
    en: "Gas cooker",
    de: "Gasherd",
    es: "Cocina de gas",
    it: "Cucina a gas",
  },
  "Télévision": {
    en: "Television",
    de: "Fernseher",
    es: "Televisión",
    it: "Televisione",
  },
  "Cheminées": {
    en: "Fireplaces",
    de: "Kamine",
    es: "Chimeneas",
    it: "Camini",
  },
  "Lit pour bébé": {
    en: "Cot",
    de: "Babybett",
    es: "Cuna",
    it: "Lettino per bebè",
  },
  "Piscine chauffée": {
    en: "Heated pool",
    de: "Beheizter Pool",
    es: "Piscina climatizada",
    it: "Piscina riscaldata",
  },
  "Jardin à la française (0,5 ha)": {
    en: "Formal French garden (0.5 ha)",
    de: "Französischer Garten (0,5 ha)",
    es: "Jardín a la francesa (0,5 ha)",
    it: "Giardino alla francese (0,5 ha)",
  },
  "Petit bois privé": {
    en: "Private woodland",
    de: "Privates Wäldchen",
    es: "Pequeño bosque privado",
    it: "Piccolo bosco privato",
  },
  "Chapelle": {
    en: "Chapel",
    de: "Kapelle",
    es: "Capilla",
    it: "Cappella",
  },
  "Billard & salle de gym": {
    en: "Billiards & gym",
    de: "Billard & Fitnessraum",
    es: "Billar y gimnasio",
    it: "Biliardo e palestra",
  },
  "Tir à l'arc": {
    en: "Archery",
    de: "Bogenschießen",
    es: "Tiro con arco",
    it: "Tiro con l'arco",
  },
  "Cave & salle à manger d'été": {
    en: "Cellar & summer dining room",
    de: "Keller & Sommer-Esszimmer",
    es: "Bodega y comedor de verano",
    it: "Cantina e sala da pranzo estiva",
  },
  "Barbecue": {
    en: "Barbecue",
    de: "Grill",
    es: "Barbacoa",
    it: "Barbecue",
  },
  "Balançoires & trampoline": {
    en: "Swings & trampoline",
    de: "Schaukeln & Trampolin",
    es: "Columpios y trampolín",
    it: "Altalene e trampolino",
  },
  "Maison d'amis": {
    en: "Guest house",
    de: "Gästehaus",
    es: "Casa de invitados",
    it: "Casa degli ospiti",
  },
  "Mobilier d'extérieur": {
    en: "Outdoor furniture",
    de: "Gartenmöbel",
    es: "Mobiliario de exterior",
    it: "Mobili da esterno",
  },
  "Au bord de l'eau": {
    en: "Waterfront",
    de: "Am Wasser",
    es: "A orillas del agua",
    it: "In riva all'acqua",
  },
  "Stationnement gratuit sur place": {
    en: "Free parking on site",
    de: "Kostenlose Parkplätze vor Ort",
    es: "Aparcamiento gratuito en la propiedad",
    it: "Parcheggio gratuito in loco",
  },
  "Recharge véhicule électrique": {
    en: "Electric-vehicle charging",
    de: "Ladestation für Elektrofahrzeuge",
    es: "Recarga para vehículos eléctricos",
    it: "Ricarica per veicoli elettrici",
  },
  "Ménage de fin de séjour inclus": {
    en: "End-of-stay cleaning included",
    de: "Endreinigung inbegriffen",
    es: "Limpieza de fin de estancia incluida",
    it: "Pulizie di fine soggiorno incluse",
  },
  "Le ponton privatif sur la Seine": {
    en: "The private pontoon on the Seine",
    de: "Der private Bootssteg an der Seine",
    es: "El embarcadero privado sobre el Sena",
    it: "Il pontile privato sulla Senna",
  },
  "Le jardin à la française et le petit bois": {
    en: "The formal French garden and the little wood",
    de: "Der französische Garten und das Wäldchen",
    es: "El jardín a la francesa y el pequeño bosque",
    it: "Il giardino alla francese e il boschetto",
  },
  "La Promenade des Roches, ancien chemin de halage en bord de Seine": {
    en: "The Promenade des Roches, a former towpath along the Seine",
    de: "Die Promenade des Roches, ein ehemaliger Treidelpfad an der Seine",
    es: "La Promenade des Roches, antiguo camino de sirga a orillas del Sena",
    it: "La Promenade des Roches, antica strada alzaia lungo la Senna",
  },
  "La boucle de Moisson, havre de calme": {
    en: "The Boucle de Moisson, a haven of calm",
    de: "Die Boucle de Moisson, eine Oase der Ruhe",
    es: "El meandro de Moisson, un remanso de calma",
    it: "L'ansa di Moisson, un'oasi di pace",
  },

  // ------------------------------------------ Apto & Cinéma Room — tri des déchets (verre bac bleu + compost)
  "Les conteneurs à poubelles se trouvent dans l'allée, sur la gauche en venant du gîte. Merci de bien trier vos déchets :\n🟡 Bac jaune : emballages et déchets recyclables\n⚫ Bac gris : ordures ménagères\n🍷 Verre : à déposer dans le bac bleu, à côté des poubelles\n🌱 Compost : pour vos déchets alimentaires (épluchures de légumes, fruits, etc.)": {
    en: "The waste bins are in the lane, on the left as you come from the gîte. Please sort your waste carefully:\n🟡 Yellow bin: packaging and recyclables\n⚫ Grey bin: general household waste\n🍷 Glass: in the blue bin, next to the waste bins\n🌱 Compost: for your food waste (vegetable peelings, fruit, etc.)",
    de: "Die Mülltonnen befinden sich im Weg, links, wenn Sie vom Gîte kommen. Bitte trennen Sie Ihren Abfall sorgfältig:\n🟡 Gelbe Tonne: Verpackungen und Wertstoffe\n⚫ Graue Tonne: Restmüll\n🍷 Glas: in die blaue Tonne neben den Mülltonnen\n🌱 Kompost: für Ihre Lebensmittelabfälle (Gemüseschalen, Obst usw.)",
    es: "Los contenedores de basura están en el camino, a la izquierda según se viene del alojamiento. Separe bien sus residuos:\n🟡 Contenedor amarillo: envases y reciclables\n⚫ Contenedor gris: residuos domésticos\n🍷 Vidrio: en el contenedor azul, junto a las basuras\n🌱 Compost: para sus residuos de comida (peladuras de verduras, fruta, etc.)",
    it: "I bidoni della spazzatura si trovano nel vialetto, a sinistra arrivando dalla casa. Vi preghiamo di differenziare bene i rifiuti:\n🟡 Bidone giallo: imballaggi e riciclabili\n⚫ Bidone grigio: rifiuti indifferenziati\n🍷 Vetro: nel bidone blu, accanto ai bidoni\n🌱 Compost: per i rifiuti alimentari (bucce di verdura, frutta, ecc.)",
  },
  "Les conteneurs à poubelles se trouvent dans l'allée, à droite en sortant de la Cinéma Room. Merci de bien trier vos déchets :\n🟡 Bac jaune : emballages et déchets recyclables\n⚫ Bac gris : ordures ménagères\n🍷 Verre : à déposer dans le bac bleu, à côté des poubelles\n🌱 Compost : pour vos déchets alimentaires (épluchures de légumes, fruits, etc.)": {
    en: "The waste bins are in the lane, on the right as you leave the Cinéma Room. Please sort your waste carefully:\n🟡 Yellow bin: packaging and recyclables\n⚫ Grey bin: general household waste\n🍷 Glass: in the blue bin, next to the waste bins\n🌱 Compost: for your food waste (vegetable peelings, fruit, etc.)",
    de: "Die Mülltonnen befinden sich im Weg, rechts, wenn Sie den Cinéma Room verlassen. Bitte trennen Sie Ihren Abfall sorgfältig:\n🟡 Gelbe Tonne: Verpackungen und Wertstoffe\n⚫ Graue Tonne: Restmüll\n🍷 Glas: in die blaue Tonne neben den Mülltonnen\n🌱 Kompost: für Ihre Lebensmittelabfälle (Gemüseschalen, Obst usw.)",
    es: "Los contenedores de basura están en el camino, a la derecha al salir de la Cinéma Room. Separe bien sus residuos:\n🟡 Contenedor amarillo: envases y reciclables\n⚫ Contenedor gris: residuos domésticos\n🍷 Vidrio: en el contenedor azul, junto a las basuras\n🌱 Compost: para sus residuos de comida (peladuras de verduras, fruta, etc.)",
    it: "I bidoni della spazzatura si trovano nel vialetto, a destra uscendo dalla Cinéma Room. Vi preghiamo di differenziare bene i rifiuti:\n🟡 Bidone giallo: imballaggi e riciclabili\n⚫ Bidone grigio: rifiuti indifferenziati\n🍷 Vetro: nel bidone blu, accanto ai bidoni\n🌱 Compost: per i rifiuti alimentari (bucce di verdura, frutta, ecc.)",
  },
  // ------------------------------------------ ADN (Caen, 12 rue des Croisiers)
  "Bienvenue à ADN, votre cocon en pierres de Caen ! Niché dans une rue calme et donnant sur cour, ce studio plein de charme vous offre une tranquillité rare en plein hypercentre. Le château, la place Saint-Sauveur et les meilleures adresses de la ville sont à quelques minutes à pied. Très bon séjour à Caen ! 🏰": {
    en: "Welcome to ADN, your cosy nest built in Caen stone! Tucked away on a quiet street and overlooking a courtyard, this charming studio offers rare peace and quiet right in the city centre. The castle, Place Saint-Sauveur and the city's best spots are just a few minutes' walk away. Enjoy your stay in Caen! 🏰",
    de: "Willkommen im ADN, Ihrem gemütlichen Nest aus Caen-Stein! In einer ruhigen Straße gelegen und zum Innenhof hin ausgerichtet, bietet Ihnen dieses charmante Studio eine seltene Ruhe mitten im Stadtzentrum. Das Schloss, die Place Saint-Sauveur und die besten Adressen der Stadt erreichen Sie in wenigen Gehminuten. Einen schönen Aufenthalt in Caen! 🏰",
    es: "¡Bienvenido a ADN, su nido acogedor de piedra de Caen! Situado en una calle tranquila y con vistas a un patio, este estudio lleno de encanto le ofrece una tranquilidad poco común en pleno centro. El castillo, la plaza Saint-Sauveur y las mejores direcciones de la ciudad están a pocos minutos a pie. ¡Que disfrute de su estancia en Caen! 🏰",
    it: "Benvenuti ad ADN, il vostro nido accogliente in pietra di Caen! Situato in una via tranquilla e affacciato su un cortile, questo monolocale pieno di fascino vi offre una tranquillità rara in pieno centro. Il castello, la piazza Saint-Sauveur e i migliori indirizzi della città sono a pochi minuti a piedi. Buon soggiorno a Caen! 🏰",
  },
  "Vous souhaitez arriver avant 16h ? Une arrivée anticipée est possible sur demande (supplément), selon disponibilité. Réservez-la ci-dessous, puis indiquez-moi votre heure d'arrivée une fois le paiement effectué.": {
    en: "Would you like to arrive before 4 pm? Early check-in is possible on request (extra charge), subject to availability. Book it below, then let me know your arrival time once payment is made.",
    de: "Sie möchten vor 16 Uhr anreisen? Ein früher Check-in ist auf Anfrage (gegen Aufpreis) und je nach Verfügbarkeit möglich. Buchen Sie ihn unten und teilen Sie mir nach der Zahlung Ihre Ankunftszeit mit.",
    es: "¿Desea llegar antes de las 16:00? Es posible una llegada anticipada bajo petición (suplemento), según disponibilidad. Resérvela a continuación y, una vez realizado el pago, indíqueme su hora de llegada.",
    it: "Desiderate arrivare prima delle 16:00? Un arrivo anticipato è possibile su richiesta (supplemento), in base alla disponibilità. Prenotatelo qui sotto, poi comunicatemi l'orario di arrivo una volta effettuato il pagamento.",
  },
  "Le logement est en hypercentre : il n'y a pas de place de parking privée.\nStationnement payant en voirie dans le secteur. Parkings publics à proximité : place Jean Letellier (~200 m), Paul Doumer (~300 m) et Château.\nTarifs des parkings : indigoneo.fr": {
    en: "The accommodation is in the city centre: there is no private parking space.\nPaid street parking in the area. Public car parks nearby: Place Jean Letellier (~200 m), Paul Doumer (~300 m) and Château.\nCar park rates: indigoneo.fr",
    de: "Die Unterkunft liegt im Stadtzentrum: Es gibt keinen privaten Parkplatz.\nKostenpflichtiges Parken an der Straße in der Umgebung. Öffentliche Parkhäuser in der Nähe: Place Jean Letellier (~200 m), Paul Doumer (~300 m) und Château.\nParkgebühren: indigoneo.fr",
    es: "El alojamiento está en pleno centro: no dispone de plaza de aparcamiento privada.\nAparcamiento de pago en la calle en la zona. Aparcamientos públicos cercanos: plaza Jean Letellier (~200 m), Paul Doumer (~300 m) y Château.\nTarifas de los aparcamientos: indigoneo.fr",
    it: "L'alloggio è in pieno centro: non c'è un posto auto privato.\nParcheggio a pagamento in strada nella zona. Parcheggi pubblici nelle vicinanze: piazza Jean Letellier (~200 m), Paul Doumer (~300 m) e Château.\nTariffe dei parcheggi: indigoneo.fr",
  },
  "Espace nuit avec lit double (queen) sous de jolies poutres apparentes": {
    en: "Sleeping area with a queen-size double bed under lovely exposed beams",
    de: "Schlafbereich mit Doppelbett (Queen) unter schönen Sichtbalken",
    es: "Zona de noche con cama doble (queen) bajo bonitas vigas vistas",
    it: "Zona notte con letto matrimoniale (queen) sotto belle travi a vista",
  },
  "Coin salon et petit espace bureau près de la fenêtre": {
    en: "Seating area and small desk space by the window",
    de: "Sitzecke und kleiner Arbeitsplatz am Fenster",
    es: "Zona de estar y pequeño espacio de escritorio junto a la ventana",
    it: "Angolo salotto e piccolo spazio scrivania vicino alla finestra",
  },
  "Kitchenette équipée avec coin repas (bar et tabourets)": {
    en: "Equipped kitchenette with dining area (bar and stools)",
    de: "Ausgestattete Küchenzeile mit Essbereich (Bar und Hocker)",
    es: "Cocina americana equipada con zona de comedor (barra y taburetes)",
    it: "Angolo cottura attrezzato con zona pranzo (bancone e sgabelli)",
  },
  "Café et thé sont offerts à votre arrivée, pour vous installer en douceur. Vous trouverez aussi le nécessaire de base : papier toilette, savon, et de quoi faire la vaisselle.": {
    en: "Coffee and tea are offered on arrival, so you can settle in gently. You will also find the basics: toilet paper, soap and everything you need for washing up.",
    de: "Kaffee und Tee stehen bei Ihrer Ankunft bereit, damit Sie in Ruhe ankommen können. Außerdem finden Sie das Nötigste: Toilettenpapier, Seife und alles zum Abwaschen.",
    es: "A su llegada le ofrecemos café y té, para que se instale con calma. También encontrará lo básico: papel higiénico, jabón y lo necesario para fregar.",
    it: "Caffè e tè sono offerti al vostro arrivo, per sistemarvi con calma. Troverete anche il necessario di base: carta igienica, sapone e il necessario per lavare i piatti.",
  },
  "Linge de qualité hôtelière, traité par une blanchisserie professionnelle : les draps sont fournis pour le lit double et chaque voyageur dispose d'une serviette de toilette.": {
    en: "Hotel-quality linen, cleaned by a professional laundry: sheets are provided for the double bed and each guest has a bath towel.",
    de: "Wäsche in Hotelqualität, von einer professionellen Wäscherei gereinigt: Bettwäsche für das Doppelbett ist vorhanden und jeder Gast erhält ein Handtuch.",
    es: "Ropa de calidad hotelera, tratada por una lavandería profesional: se incluyen las sábanas de la cama doble y cada huésped dispone de una toalla.",
    it: "Biancheria di qualità alberghiera, trattata da una lavanderia professionale: le lenzuola per il letto matrimoniale sono fornite e ogni ospite ha a disposizione un asciugamano.",
  },
  "🍳 Kitchenette": {
    en: "🍳 Kitchenette",
    de: "🍳 Küchenzeile",
    es: "🍳 Cocina americana",
    it: "🍳 Angolo cottura",
  },
  "La kitchenette est équipée pour préparer vos repas sur place :\n\n• 🔥 Plaque de cuisson à induction (2 feux)\n• ❄️ Réfrigérateur\n• ☕ Cafetière et bouilloire\n• 🍴 Vaisselle et ustensiles de cuisine\n• 🪑 Coin repas avec bar et tabourets": {
    en: "The kitchenette is equipped for preparing your meals:\n\n• 🔥 Induction hob (2 zones)\n• ❄️ Fridge\n• ☕ Coffee maker and kettle\n• 🍴 Crockery and cooking utensils\n• 🪑 Dining area with bar and stools",
    de: "Die Küchenzeile ist für die Zubereitung Ihrer Mahlzeiten ausgestattet:\n\n• 🔥 Induktionskochfeld (2 Zonen)\n• ❄️ Kühlschrank\n• ☕ Kaffeemaschine und Wasserkocher\n• 🍴 Geschirr und Küchenutensilien\n• 🪑 Essbereich mit Bar und Hockern",
    es: "La cocina americana está equipada para preparar sus comidas:\n\n• 🔥 Placa de inducción (2 fuegos)\n• ❄️ Frigorífico\n• ☕ Cafetera y hervidor\n• 🍴 Vajilla y utensilios de cocina\n• 🪑 Zona de comedor con barra y taburetes",
    it: "L'angolo cottura è attrezzato per preparare i vostri pasti:\n\n• 🔥 Piano a induzione (2 fuochi)\n• ❄️ Frigorifero\n• ☕ Macchina da caffè e bollitore\n• 🍴 Stoviglie e utensili da cucina\n• 🪑 Zona pranzo con bancone e sgabelli",
  },
  "💻 Télétravail": {
    en: "💻 Remote working",
    de: "💻 Homeoffice",
    es: "💻 Teletrabajo",
    it: "💻 Smart working",
  },
  "Un petit espace bureau est aménagé près de la fenêtre. Le WiFi est disponible dans tout le studio, et une prise Ethernet permet aussi une connexion filaire.": {
    en: "A small desk space is set up by the window. WiFi is available throughout the studio, and an Ethernet socket also allows a wired connection.",
    de: "Am Fenster ist ein kleiner Arbeitsplatz eingerichtet. WLAN ist im ganzen Studio verfügbar, und ein Ethernet-Anschluss ermöglicht auch eine Kabelverbindung.",
    es: "Junto a la ventana hay un pequeño espacio de escritorio. El WiFi está disponible en todo el estudio, y una toma Ethernet permite también una conexión por cable.",
    it: "Vicino alla finestra è allestito un piccolo spazio scrivania. Il WiFi è disponibile in tutto il monolocale e una presa Ethernet consente anche una connessione via cavo.",
  },
  "La salle d'eau dispose d'une douche, d'un lavabo et d'un WC.": {
    en: "The shower room has a shower, a washbasin and a toilet.",
    de: "Das Duschbad verfügt über Dusche, Waschbecken und WC.",
    es: "El cuarto de baño dispone de ducha, lavabo y WC.",
    it: "Il bagno dispone di doccia, lavabo e WC.",
  },
  "Plaque induction (2 feux)": {
    en: "Induction hob (2 zones)",
    de: "Induktionskochfeld (2 Zonen)",
    es: "Placa de inducción (2 fuegos)",
    it: "Piano a induzione (2 fuochi)",
  },
  "Merci d'être particulièrement vigilants entre 22h00 et 8h00 afin de respecter le sommeil de chacun, dans le logement comme dans les parties communes.": {
    en: "Please be especially careful to keep noise down between 10 pm and 8 am so as not to disturb anyone's sleep, both in the accommodation and in the common areas.",
    de: "Bitte achten Sie zwischen 22 und 8 Uhr besonders auf Ruhe, um den Schlaf aller zu respektieren, in der Unterkunft wie in den Gemeinschaftsbereichen.",
    es: "Le rogamos que sea especialmente cuidadoso entre las 22:00 y las 8:00 para respetar el descanso de todos, tanto en el alojamiento como en las zonas comunes.",
    it: "Vi preghiamo di prestare particolare attenzione tra le 22:00 e le 8:00 per rispettare il sonno di tutti, nell'alloggio come nelle parti comuni.",
  },
  "Logement non-fumeur (cigarette électronique et vapotage compris) : merci de descendre dans la rue pour fumer. Les fêtes et les événements sont interdits. Les animaux ne sont pas acceptés.": {
    en: "Non-smoking accommodation (including e-cigarettes and vaping): please go down to the street to smoke. Parties and events are not allowed. Pets are not allowed.",
    de: "Nichtraucherunterkunft (einschließlich E-Zigaretten und Dampfen): Bitte gehen Sie zum Rauchen auf die Straße. Partys und Veranstaltungen sind verboten. Haustiere sind nicht erlaubt.",
    es: "Alojamiento para no fumadores (incluidos cigarrillos electrónicos y vapeo): por favor, baje a la calle para fumar. Las fiestas y los eventos están prohibidos. No se admiten animales.",
    it: "Alloggio per non fumatori (sigarette elettroniche e svapo compresi): per fumare vi preghiamo di scendere in strada. Feste ed eventi sono vietati. Gli animali non sono ammessi.",
  },
  "Les poubelles se trouvent dans la cour du 12 rue des Croisiers, alignées le long du mur (voir photo). Merci de bien trier vos déchets :\n🟡 Bac jaune : emballages et déchets recyclables\n⚫ Bac gris : ordures ménagères\n🍷 Verre : conteneur à verre au 28 rue Saint-Sauveur": {
    en: "The bins are in the courtyard at 12 rue des Croisiers, lined up along the wall (see photo). Please sort your waste carefully:\n🟡 Yellow bin: packaging and recyclable waste\n⚫ Grey bin: household waste\n🍷 Glass: bottle bank at 28 rue Saint-Sauveur",
    de: "Die Mülltonnen stehen im Hof der 12 rue des Croisiers, entlang der Mauer (siehe Foto). Bitte trennen Sie Ihren Müll sorgfältig:\n🟡 Gelbe Tonne: Verpackungen und recycelbare Abfälle\n⚫ Graue Tonne: Restmüll\n🍷 Glas: Glascontainer in der 28 rue Saint-Sauveur",
    es: "Los cubos de basura están en el patio del 12 rue des Croisiers, alineados a lo largo del muro (ver foto). Por favor, separe bien sus residuos:\n🟡 Cubo amarillo: envases y residuos reciclables\n⚫ Cubo gris: residuos domésticos\n🍷 Vidrio: contenedor de vidrio en el 28 rue Saint-Sauveur",
    it: "I bidoni della spazzatura si trovano nel cortile del 12 rue des Croisiers, allineati lungo il muro (vedi foto). Vi preghiamo di differenziare bene i rifiuti:\n🟡 Bidone giallo: imballaggi e rifiuti riciclabili\n⚫ Bidone grigio: rifiuti indifferenziati\n🍷 Vetro: campana del vetro al 28 rue Saint-Sauveur",
  },
  "Lit double (queen)": {
    en: "Double bed (queen)",
    de: "Doppelbett (Queen)",
    es: "Cama doble (queen)",
    it: "Letto matrimoniale (queen)",
  },
  "Kitchenette équipée": {
    en: "Equipped kitchenette",
    de: "Ausgestattete Küchenzeile",
    es: "Cocina americana equipada",
    it: "Angolo cottura attrezzato",
  },
  "Plaque induction": {
    en: "Induction hob",
    de: "Induktionskochfeld",
    es: "Placa de inducción",
    it: "Piano a induzione",
  },
  "Café et thé offerts": {
    en: "Coffee and tea provided",
    de: "Kaffee und Tee inklusive",
    es: "Café y té de cortesía",
    it: "Caffè e tè offerti",
  },
  "Place Saint-Sauveur — cafés & marché du vendredi (~3 min)": {
    en: "Place Saint-Sauveur — cafés & Friday market (~3 min)",
    de: "Place Saint-Sauveur — Cafés & Freitagsmarkt (~3 Min.)",
    es: "Plaza Saint-Sauveur — cafés y mercado del viernes (~3 min)",
    it: "Piazza Saint-Sauveur — caffè e mercato del venerdì (~3 min)",
  },
  "Rue Écuyère — bars & restaurants (~3 min)": {
    en: "Rue Écuyère — bars & restaurants (~3 min)",
    de: "Rue Écuyère — Bars & Restaurants (~3 Min.)",
    es: "Rue Écuyère — bares y restaurantes (~3 min)",
    it: "Rue Écuyère — bar e ristoranti (~3 min)",
  },
  "Château de Caen (~4 min)": {
    en: "Caen Castle (~4 min)",
    de: "Schloss von Caen (~4 Min.)",
    es: "Castillo de Caen (~4 min)",
    it: "Castello di Caen (~4 min)",
  },
  "Église Saint-Pierre & rue Saint-Pierre — shopping (~5 min)": {
    en: "Saint-Pierre Church & Rue Saint-Pierre — shopping (~5 min)",
    de: "Kirche Saint-Pierre & Rue Saint-Pierre — Shopping (~5 Min.)",
    es: "Iglesia Saint-Pierre y rue Saint-Pierre — compras (~5 min)",
    it: "Chiesa di Saint-Pierre e rue Saint-Pierre — shopping (~5 min)",
  },
  "Abbaye aux Hommes (~8 min)": {
    en: "Abbaye aux Hommes (~8 min)",
    de: "Abbaye aux Hommes (~8 Min.)",
    es: "Abbaye aux Hommes (~8 min)",
    it: "Abbaye aux Hommes (~8 min)",
  },
  "Quartier du Vaugueux — restaurants (~8 min)": {
    en: "Vaugueux district — restaurants (~8 min)",
    de: "Vaugueux-Viertel — Restaurants (~8 Min.)",
    es: "Barrio del Vaugueux — restaurantes (~8 min)",
    it: "Quartiere del Vaugueux — ristoranti (~8 min)",
  },
  "Vous êtes en plein hypercentre de Caen, entre le château et la place Saint-Sauveur, dans une rue calme. Tout se fait à pied : restaurants, bars, commerces et monuments. L'arrêt de tram « Château Quatrans » est à 2 minutes.": {
    en: "You are right in the heart of Caen, between the castle and Place Saint-Sauveur, on a quiet street. Everything is within walking distance: restaurants, bars, shops and monuments. The \"Château Quatrans\" tram stop is 2 minutes away.",
    de: "Sie wohnen mitten im Zentrum von Caen, zwischen dem Schloss und der Place Saint-Sauveur, in einer ruhigen Straße. Alles ist zu Fuß erreichbar: Restaurants, Bars, Geschäfte und Sehenswürdigkeiten. Die Straßenbahnhaltestelle „Château Quatrans“ ist 2 Minuten entfernt.",
    es: "Está en pleno centro de Caen, entre el castillo y la plaza Saint-Sauveur, en una calle tranquila. Todo se hace a pie: restaurantes, bares, tiendas y monumentos. La parada de tranvía «Château Quatrans» está a 2 minutos.",
    it: "Siete in pieno centro di Caen, tra il castello e piazza Saint-Sauveur, in una via tranquilla. Tutto è raggiungibile a piedi: ristoranti, bar, negozi e monumenti. La fermata del tram «Château Quatrans» è a 2 minuti.",
  },
  "Restaurant à deux pas du studio.": {
    en: "Restaurant a stone's throw from the studio.",
    de: "Restaurant nur wenige Schritte vom Studio entfernt.",
    es: "Restaurante a dos pasos del estudio.",
    it: "Ristorante a due passi dal monolocale.",
  },
  "Cuisine vietnamienne.": {
    en: "Vietnamese cuisine.",
    de: "Vietnamesische Küche.",
    es: "Cocina vietnamita.",
    it: "Cucina vietnamita.",
  },
  "Restaurant tout proche.": {
    en: "Restaurant very close by.",
    de: "Restaurant ganz in der Nähe.",
    es: "Restaurante muy cerca.",
    it: "Ristorante vicinissimo.",
  },
  "Bistrot, bières et bons petits plats.": {
    en: "Bistro, beers and tasty dishes.",
    de: "Bistro, Biere und leckere Gerichte.",
    es: "Bistró, cervezas y buenos platos.",
    it: "Bistrot, birre e buoni piatti.",
  },
  "Pizzeria.": {
    en: "Pizzeria.",
    de: "Pizzeria.",
    es: "Pizzería.",
    it: "Pizzeria.",
  },
  "Spécialités libanaises.": {
    en: "Lebanese specialities.",
    de: "Libanesische Spezialitäten.",
    es: "Especialidades libanesas.",
    it: "Specialità libanesi.",
  },
  "Cuisine italienne, près de la place Saint-Sauveur.": {
    en: "Italian cuisine, near Place Saint-Sauveur.",
    de: "Italienische Küche, nahe der Place Saint-Sauveur.",
    es: "Cocina italiana, cerca de la plaza Saint-Sauveur.",
    it: "Cucina italiana, vicino a piazza Saint-Sauveur.",
  },
  "Cuisine normande.": {
    en: "Norman cuisine.",
    de: "Normannische Küche.",
    es: "Cocina normanda.",
    it: "Cucina normanna.",
  },
  "Sandwichs et salades, le plus proche.": {
    en: "Sandwiches and salads, the closest one.",
    de: "Sandwiches und Salate, am nächsten gelegen.",
    es: "Bocadillos y ensaladas, el más cercano.",
    it: "Panini e insalate, il più vicino.",
  },
  "Kebab.": {
    en: "Kebab.",
    de: "Kebab.",
    es: "Kebab.",
    it: "Kebab.",
  },
  "Burgers.": {
    en: "Burgers.",
    de: "Burger.",
    es: "Hamburguesas.",
    it: "Hamburger.",
  },
  "Gaufres à emporter.": {
    en: "Takeaway waffles.",
    de: "Waffeln zum Mitnehmen.",
    es: "Gofres para llevar.",
    it: "Waffle da asporto.",
  },
  "Sandwichs et formules à emporter.": {
    en: "Sandwiches and takeaway meal deals.",
    de: "Sandwiches und Menüs zum Mitnehmen.",
    es: "Bocadillos y menús para llevar.",
    it: "Panini e menù da asporto.",
  },
  "Burgers, près du château.": {
    en: "Burgers, near the castle.",
    de: "Burger, in der Nähe des Schlosses.",
    es: "Hamburguesas, cerca del castillo.",
    it: "Hamburger, vicino al castello.",
  },
  "Bagels.": {
    en: "Bagels.",
    de: "Bagels.",
    es: "Bagels.",
    it: "Bagel.",
  },
  "Le bar le plus proche, juste à côté du studio.": {
    en: "The nearest bar, right next to the studio.",
    de: "Die nächste Bar, direkt neben dem Studio.",
    es: "El bar más cercano, justo al lado del estudio.",
    it: "Il bar più vicino, proprio accanto al monolocale.",
  },
  "Bar à bières.": {
    en: "Beer bar.",
    de: "Bierbar.",
    es: "Bar de cervezas.",
    it: "Birreria.",
  },
  "Bar de quartier, produits locaux.": {
    en: "Neighbourhood bar, local products.",
    de: "Nachbarschaftsbar, regionale Produkte.",
    es: "Bar de barrio, productos locales.",
    it: "Bar di quartiere, prodotti locali.",
  },
  "Bar convivial.": {
    en: "Friendly bar.",
    de: "Gemütliche Bar.",
    es: "Bar acogedor.",
    it: "Bar conviviale.",
  },
  "Bar à cocktails.": {
    en: "Cocktail bar.",
    de: "Cocktailbar.",
    es: "Coctelería.",
    it: "Cocktail bar.",
  },
  "Café-bar face au château.": {
    en: "Café-bar facing the castle.",
    de: "Café-Bar gegenüber dem Schloss.",
    es: "Café-bar frente al castillo.",
    it: "Caffè-bar di fronte al castello.",
  },
  "Bar à vins et tapas.": {
    en: "Wine and tapas bar.",
    de: "Wein- und Tapasbar.",
    es: "Bar de vinos y tapas.",
    it: "Wine bar e tapas.",
  },
  "Pub.": {
    en: "Pub.",
    de: "Pub.",
    es: "Pub.",
    it: "Pub.",
  },
  "Épicerie en vrac, la plus proche (~100 m).": {
    en: "Bulk grocery shop, the closest (~100 m).",
    de: "Unverpackt-Laden, am nächsten gelegen (~100 m).",
    es: "Tienda a granel, la más cercana (~100 m).",
    it: "Negozio di prodotti sfusi, il più vicino (~100 m).",
  },
  "Épicerie de dépannage, ouverte tard.": {
    en: "Convenience store, open late.",
    de: "Mini-Markt, lange geöffnet.",
    es: "Tienda de conveniencia, abierta hasta tarde.",
    it: "Minimarket, aperto fino a tardi.",
  },
  "Supérette, rue Écuyère.": {
    en: "Convenience store, Rue Écuyère.",
    de: "Mini-Markt, Rue Écuyère.",
    es: "Supermercado de proximidad, rue Écuyère.",
    it: "Minimarket, rue Écuyère.",
  },
  "Supérette, côté Saint-Pierre.": {
    en: "Convenience store, Saint-Pierre side.",
    de: "Mini-Markt, Richtung Saint-Pierre.",
    es: "Supermercado de proximidad, lado Saint-Pierre.",
    it: "Minimarket, lato Saint-Pierre.",
  },
  "Épicerie de dépannage ouverte tard.": {
    en: "Convenience store open late.",
    de: "Mini-Markt, lange geöffnet.",
    es: "Tienda de conveniencia abierta hasta tarde.",
    it: "Minimarket aperto fino a tardi.",
  },
  "La boulangerie la plus proche (~70 m) : pain frais et viennoiseries.": {
    en: "The nearest bakery (~70 m): fresh bread and pastries.",
    de: "Die nächstgelegene Bäckerei (~70 m): frisches Brot und Gebäck.",
    es: "La panadería más cercana (~70 m): pan recién hecho y bollería.",
    it: "Il panificio più vicino (~70 m): pane fresco e viennoiserie.",
  },
  "Pâtisserie.": {
    en: "Pastry shop.",
    de: "Konditorei.",
    es: "Pastelería.",
    it: "Pasticceria.",
  },
  "Épicerie fine, à deux pas.": {
    en: "Delicatessen, a stone's throw away.",
    de: "Feinkostladen, nur wenige Schritte entfernt.",
    es: "Tienda gourmet, a dos pasos.",
    it: "Gastronomia, a due passi.",
  },
  "Boulangerie.": {
    en: "Bakery.",
    de: "Bäckerei.",
    es: "Panadería.",
    it: "Panificio.",
  },
  "Boucherie, près de la place Saint-Sauveur.": {
    en: "Butcher's, near Place Saint-Sauveur.",
    de: "Metzgerei, nahe der Place Saint-Sauveur.",
    es: "Carnicería, cerca de la plaza Saint-Sauveur.",
    it: "Macelleria, vicino a piazza Saint-Sauveur.",
  },
  "L'arrêt de tram le plus proche (~175 m) — réseau Twisto, vers la gare et les campus.": {
    en: "The nearest tram stop (~175 m) — Twisto network, to the station and the campuses.",
    de: "Die nächste Straßenbahnhaltestelle (~175 m) — Twisto-Netz, zum Bahnhof und zu den Campus.",
    es: "La parada de tranvía más cercana (~175 m) — red Twisto, hacia la estación y los campus.",
    it: "La fermata del tram più vicina (~175 m) — rete Twisto, verso la stazione e i campus.",
  },
  "Arrêt de tram « Saint-Pierre »": {
    en: "\"Saint-Pierre\" tram stop",
    de: "Straßenbahnhaltestelle „Saint-Pierre“",
    es: "Parada de tranvía «Saint-Pierre»",
    it: "Fermata del tram «Saint-Pierre»",
  },
  "Arrêt de tram au pied de l'église Saint-Pierre (~400 m).": {
    en: "Tram stop at the foot of Saint-Pierre Church (~400 m).",
    de: "Straßenbahnhaltestelle am Fuß der Kirche Saint-Pierre (~400 m).",
    es: "Parada de tranvía al pie de la iglesia Saint-Pierre (~400 m).",
    it: "Fermata del tram ai piedi della chiesa di Saint-Pierre (~400 m).",
  },
  "Arrêt de tram côté université (~300 m).": {
    en: "Tram stop on the university side (~300 m).",
    de: "Straßenbahnhaltestelle Richtung Universität (~300 m).",
    es: "Parada de tranvía del lado de la universidad (~300 m).",
    it: "Fermata del tram lato università (~300 m).",
  },
  "La pharmacie la plus proche (~220 m). Pharmacie de garde : composez le 3237.": {
    en: "The nearest pharmacy (~220 m). On-duty pharmacy: dial 3237.",
    de: "Die nächstgelegene Apotheke (~220 m). Notdienstapotheke: 3237 wählen.",
    es: "La farmacia más cercana (~220 m). Farmacia de guardia: marque el 3237.",
    it: "La farmacia più vicina (~220 m). Farmacia di turno: chiamate il 3237.",
  },
  "Pharmacie rue Écuyère. Tél. 02 31 30 78 17.": {
    en: "Pharmacy on Rue Écuyère. Tel. 02 31 30 78 17.",
    de: "Apotheke in der Rue Écuyère. Tel. 02 31 30 78 17.",
    es: "Farmacia en la rue Écuyère. Tel. 02 31 30 78 17.",
    it: "Farmacia in rue Écuyère. Tel. 02 31 30 78 17.",
  },
  "Pharmacie près du parking Paul Doumer. Tél. 02 31 86 07 37.": {
    en: "Pharmacy near the Paul Doumer car park. Tel. 02 31 86 07 37.",
    de: "Apotheke beim Parkhaus Paul Doumer. Tel. 02 31 86 07 37.",
    es: "Farmacia cerca del aparcamiento Paul Doumer. Tel. 02 31 86 07 37.",
    it: "Farmacia vicino al parcheggio Paul Doumer. Tel. 02 31 86 07 37.",
  },
  "Laverie automatique (~200 m).": {
    en: "Self-service launderette (~200 m).",
    de: "Waschsalon (~200 m).",
    es: "Lavandería autoservicio (~200 m).",
    it: "Lavanderia self-service (~200 m).",
  },
  "Laverie automatique, près du château.": {
    en: "Self-service launderette, near the castle.",
    de: "Waschsalon, in der Nähe des Schlosses.",
    es: "Lavandería autoservicio, cerca del castillo.",
    it: "Lavanderia self-service, vicino al castello.",
  },
  "Laverie automatique, rue Écuyère.": {
    en: "Self-service launderette, Rue Écuyère.",
    de: "Waschsalon, Rue Écuyère.",
    es: "Lavandería autoservicio, rue Écuyère.",
    it: "Lavanderia self-service, rue Écuyère.",
  },
  "Profitez de l'emplacement : montez sur les remparts du château pour la vue sur la ville, flânez ensuite place Saint-Sauveur et rue Écuyère, puis offrez-vous un verre en terrasse. Le vendredi matin, ne manquez pas le marché de la place Saint-Sauveur, l'un des plus beaux de Caen !": {
    en: "Make the most of the location: climb the castle ramparts for a view over the city, then stroll around Place Saint-Sauveur and Rue Écuyère before treating yourself to a drink on a terrace. On Friday mornings, don't miss the Place Saint-Sauveur market, one of the finest in Caen!",
    de: "Nutzen Sie die Lage: Steigen Sie auf die Schlossmauern für den Blick über die Stadt, bummeln Sie dann über die Place Saint-Sauveur und die Rue Écuyère und gönnen Sie sich einen Drink auf einer Terrasse. Freitagmorgens sollten Sie den Markt auf der Place Saint-Sauveur nicht verpassen, einen der schönsten von Caen!",
    es: "Aproveche la ubicación: suba a las murallas del castillo para ver la ciudad, pasee después por la plaza Saint-Sauveur y la rue Écuyère y tómese algo en una terraza. Los viernes por la mañana, no se pierda el mercado de la plaza Saint-Sauveur, ¡uno de los más bonitos de Caen!",
    it: "Approfittate della posizione: salite sui bastioni del castello per la vista sulla città, poi passeggiate per piazza Saint-Sauveur e rue Écuyère e concedetevi un drink in terrazza. Il venerdì mattina non perdete il mercato di piazza Saint-Sauveur, uno dei più belli di Caen!",
  },
  // ------------------------------------------ ADN — arrivée par le 36 rue Demolombe
  "⚠️ Deux étapes : les clés sont à récupérer au 36 rue Demolombe, à 2 minutes à pied du logement": {
    en: "⚠️ Two steps: the keys are to be collected at 36 rue Demolombe, a 2-minute walk from the accommodation",
    de: "⚠️ Zwei Schritte: Die Schlüssel holen Sie in der 36 rue Demolombe ab, 2 Gehminuten von der Unterkunft entfernt",
    es: "⚠️ Dos etapas: las llaves se recogen en el 36 rue Demolombe, a 2 minutos a pie del alojamiento",
    it: "⚠️ Due tappe: le chiavi vanno ritirate al 36 rue Demolombe, a 2 minuti a piedi dall'alloggio",
  },
  "La boîte à clés contient la clé du studio et le badge bleu qui ouvre la porte du 12 rue des Croisiers. Le code vous est communiqué par message avant votre arrivée": {
    en: "The key box contains the studio key and the blue fob that opens the door at 12 rue des Croisiers. The code is sent to you by message before your arrival",
    de: "Der Schlüsselkasten enthält den Studioschlüssel und den blauen Chip, der die Tür der 12 rue des Croisiers öffnet. Den Code erhalten Sie vor Ihrer Ankunft per Nachricht",
    es: "La caja de llaves contiene la llave del estudio y la tarjeta azul que abre la puerta del 12 rue des Croisiers. El código se le envía por mensaje antes de su llegada",
    it: "La cassetta contiene la chiave del monolocale e il badge blu che apre la porta del 12 rue des Croisiers. Il codice vi viene inviato per messaggio prima dell'arrivo",
  },
  "Le studio se trouve au 1er étage, porte de droite (tapis léopard)": {
    en: "The studio is on the 1st floor, door on the right (leopard-print doormat)",
    de: "Das Studio befindet sich im 1. Stock, rechte Tür (Fußmatte mit Leopardenmuster)",
    es: "El estudio está en la 1.ª planta, puerta de la derecha (felpudo de leopardo)",
    it: "Il monolocale si trova al 1° piano, porta a destra (zerbino leopardato)",
  },
  "Rendez-vous d'abord au 36 rue Demolombe pour récupérer les clés. Passez le portillon en métal : il est ouvert.": {
    en: "First go to 36 rue Demolombe to collect the keys. Go through the metal gate: it is open.",
    de: "Gehen Sie zuerst zur 36 rue Demolombe, um die Schlüssel abzuholen. Gehen Sie durch das Metalltor: Es ist offen.",
    es: "Diríjase primero al 36 rue Demolombe para recoger las llaves. Pase la verja metálica: está abierta.",
    it: "Recatevi prima al 36 rue Demolombe per ritirare le chiavi. Oltrepassate il cancelletto in metallo: è aperto.",
  },
  "La boîte à clés se trouve juste à côté des boîtes aux lettres. Composez le code reçu par message.": {
    en: "The key box is right next to the letterboxes. Enter the code you received by message.",
    de: "Der Schlüsselkasten befindet sich direkt neben den Briefkästen. Geben Sie den per Nachricht erhaltenen Code ein.",
    es: "La caja de llaves está justo al lado de los buzones. Introduzca el código recibido por mensaje.",
    it: "La cassetta portachiavi si trova proprio accanto alle cassette delle lettere. Inserite il codice ricevuto per messaggio.",
  },
  "Baissez la flèche vers le bas et ouvrez la boîte. Prenez bien la clé avec le badge bleu, puis refermez la boîte et brouillez le code.": {
    en: "Push the arrow down and open the box. Make sure you take the key with the blue fob, then close the box and scramble the code.",
    de: "Drücken Sie den Pfeil nach unten und öffnen Sie den Kasten. Nehmen Sie unbedingt den Schlüssel mit dem blauen Chip heraus, schließen Sie den Kasten wieder und verstellen Sie den Code.",
    es: "Baje la flecha hacia abajo y abra la caja. Asegúrese de coger la llave con la tarjeta azul, luego cierre la caja y mezcle el código.",
    it: "Abbassate la freccia verso il basso e aprite la cassetta. Prendete proprio la chiave con il badge blu, poi richiudete la cassetta e mescolate il codice.",
  },
  "Rendez-vous ensuite au 12 rue des Croisiers, à 2 minutes à pied (grande porte bleue). Entrez en passant le badge devant l'interphone.": {
    en: "Then go to 12 rue des Croisiers, a 2-minute walk away (large blue door). Enter by holding the fob in front of the intercom.",
    de: "Gehen Sie dann zur 12 rue des Croisiers, 2 Gehminuten entfernt (große blaue Tür). Halten Sie den Chip vor die Gegensprechanlage, um einzutreten.",
    es: "Diríjase después al 12 rue des Croisiers, a 2 minutos a pie (gran puerta azul). Entre pasando la tarjeta por delante del interfono.",
    it: "Recatevi poi al 12 rue des Croisiers, a 2 minuti a piedi (grande portone blu). Entrate passando il badge davanti al citofono.",
  },
  "Une fois dans la cour, passez les boîtes aux lettres et empruntez la porte juste à gauche.": {
    en: "Once in the courtyard, walk past the letterboxes and take the door just to the left.",
    de: "Gehen Sie im Hof an den Briefkästen vorbei und nehmen Sie die Tür direkt links.",
    es: "Una vez en el patio, pase los buzones y tome la puerta justo a la izquierda.",
    it: "Una volta nel cortile, superate le cassette delle lettere e prendete la porta subito a sinistra.",
  },
  "Montez au 1er étage : c'est la porte de droite, avec le tapis léopard. Ouvrez avec la clé. Bienvenue chez vous ! 🙂": {
    en: "Go up to the 1st floor: it's the door on the right, with the leopard-print doormat. Open it with the key. Welcome home! 🙂",
    de: "Gehen Sie in den 1. Stock: Es ist die rechte Tür mit der Leoparden-Fußmatte. Öffnen Sie mit dem Schlüssel. Willkommen zu Hause! 🙂",
    es: "Suba a la 1.ª planta: es la puerta de la derecha, con el felpudo de leopardo. Abra con la llave. ¡Bienvenido a casa! 🙂",
    it: "Salite al 1° piano: è la porta a destra, con lo zerbino leopardato. Aprite con la chiave. Benvenuti a casa! 🙂",
  },
  "Fermer le logement à clé, puis remettre la clé et le badge bleu dans la boîte à clés du 36 rue Demolombe (à côté des boîtes aux lettres)": {
    en: "Lock the accommodation, then put the key and the blue fob back in the key box at 36 rue Demolombe (next to the letterboxes)",
    de: "Die Unterkunft abschließen und dann den Schlüssel und den blauen Chip zurück in den Schlüsselkasten in der 36 rue Demolombe legen (neben den Briefkästen)",
    es: "Cerrar el alojamiento con llave y luego volver a dejar la llave y la tarjeta azul en la caja de llaves del 36 rue Demolombe (junto a los buzones)",
    it: "Chiudere l'alloggio a chiave, poi rimettere la chiave e il badge blu nella cassetta portachiavi del 36 rue Demolombe (accanto alle cassette delle lettere)",
  },
  // ------------------------------------------ Boucherie 1 (Caen, 10 place de l'Ancienne Boucherie)
  "Bienvenue à Boucherie 1 ! Votre appartement se trouve sur une jolie place pavée, à deux pas de l'Abbaye aux Hommes et de l'hôtel de ville. Cafés, restaurants et petits commerces sont en bas de chez vous, et le centre historique de Caen se découvre à pied. Très bon séjour ! 🏰": {
    en: "Welcome to Boucherie 1! Your apartment is on a lovely cobbled square, a stone's throw from the Abbaye aux Hommes and the town hall. Cafés, restaurants and small shops are right downstairs, and Caen's historic centre is easy to explore on foot. Enjoy your stay! 🏰",
    de: "Willkommen im Boucherie 1! Ihre Wohnung liegt an einem hübschen gepflasterten Platz, nur wenige Schritte von der Abbaye aux Hommes und dem Rathaus entfernt. Cafés, Restaurants und kleine Geschäfte finden Sie direkt vor der Haustür, und das historische Zentrum von Caen lässt sich bequem zu Fuß entdecken. Einen schönen Aufenthalt! 🏰",
    es: "¡Bienvenido a Boucherie 1! Su apartamento se encuentra en una bonita plaza adoquinada, a dos pasos de la Abbaye aux Hommes y del ayuntamiento. Cafés, restaurantes y pequeñas tiendas están justo abajo, y el centro histórico de Caen se descubre a pie. ¡Que disfrute de su estancia! 🏰",
    it: "Benvenuti a Boucherie 1! Il vostro appartamento si trova su una graziosa piazza lastricata, a due passi dall'Abbaye aux Hommes e dal municipio. Caffè, ristoranti e piccoli negozi sono proprio sotto casa, e il centro storico di Caen si scopre a piedi. Buon soggiorno! 🏰",
  },
  "L'appartement se trouve au 1er étage du 10 place de l'Ancienne Boucherie, porte de gauche sur le palier": {
    en: "The apartment is on the 1st floor of 10 place de l'Ancienne Boucherie, the door on the left on the landing",
    de: "Die Wohnung befindet sich im 1. Stock der 10 place de l'Ancienne Boucherie, linke Tür auf dem Treppenabsatz",
    es: "El apartamento se encuentra en la 1.ª planta del 10 place de l'Ancienne Boucherie, puerta de la izquierda en el rellano",
    it: "L'appartamento si trova al 1° piano del 10 place de l'Ancienne Boucherie, porta a sinistra sul pianerottolo",
  },
  "Le code de la porte d'entrée et celui de la boîte à clés vous sont communiqués par message le jour de votre arrivée": {
    en: "The entrance door code and the key box code are sent to you by message on the day of your arrival",
    de: "Der Code der Eingangstür und der Code des Schlüsselkastens werden Ihnen am Anreisetag per Nachricht mitgeteilt",
    es: "El código de la puerta de entrada y el de la caja de llaves se le envían por mensaje el día de su llegada",
    it: "Il codice del portone d'ingresso e quello della cassetta portachiavi vi vengono comunicati via messaggio il giorno del vostro arrivo",
  },
  "Suivez la vidéo ci-dessous pour accéder à l'appartement": {
    en: "Follow the video below to get to the apartment",
    de: "Folgen Sie dem Video unten, um zur Wohnung zu gelangen",
    es: "Siga el vídeo de abajo para llegar al apartamento",
    it: "Seguite il video qui sotto per raggiungere l'appartamento",
  },
  "Rendez-vous au 10 place de l'Ancienne Boucherie.": {
    en: "Go to 10 place de l'Ancienne Boucherie.",
    de: "Begeben Sie sich zur 10 place de l'Ancienne Boucherie.",
    es: "Diríjase al 10 place de l'Ancienne Boucherie.",
    it: "Recatevi al 10 place de l'Ancienne Boucherie.",
  },
  "Composez le code de la porte d'entrée reçu par message, puis ouvrez la porte.": {
    en: "Enter the entrance door code you received by message, then open the door.",
    de: "Geben Sie den per Nachricht erhaltenen Code der Eingangstür ein und öffnen Sie die Tür.",
    es: "Marque el código de la puerta de entrada recibido por mensaje y abra la puerta.",
    it: "Digitate il codice del portone ricevuto via messaggio, poi aprite la porta.",
  },
  "Traversez le couloir et allez à gauche : la boîte à clés se trouve à côté des boîtes aux lettres.": {
    en: "Walk through the hallway and turn left: the key box is next to the letterboxes.",
    de: "Gehen Sie durch den Flur und dann nach links: Der Schlüsselkasten befindet sich neben den Briefkästen.",
    es: "Atraviese el pasillo y gire a la izquierda: la caja de llaves está junto a los buzones.",
    it: "Attraversate il corridoio e andate a sinistra: la cassetta portachiavi si trova accanto alle cassette delle lettere.",
  },
  "Composez le code de la boîte à clés reçu par message, puis appuyez sur les boutons latéraux pour l'ouvrir. Récupérez les clés, refermez la boîte et brouillez le code.": {
    en: "Enter the key box code you received by message, then press the side buttons to open it. Take the keys, close the box and scramble the code.",
    de: "Geben Sie den per Nachricht erhaltenen Code des Schlüsselkastens ein und drücken Sie die seitlichen Knöpfe, um ihn zu öffnen. Nehmen Sie die Schlüssel, schließen Sie den Kasten und verstellen Sie den Code.",
    es: "Marque el código de la caja de llaves recibido por mensaje y pulse los botones laterales para abrirla. Recoja las llaves, cierre la caja y desordene el código.",
    it: "Digitate il codice della cassetta portachiavi ricevuto via messaggio, poi premete i pulsanti laterali per aprirla. Prendete le chiavi, richiudete la cassetta e mescolate il codice.",
  },
  "Montez les escaliers jusqu'au 1er étage : votre porte est à gauche sur le palier. Bienvenue chez vous ! 🙂": {
    en: "Take the stairs up to the 1st floor: your door is on the left on the landing. Welcome home! 🙂",
    de: "Gehen Sie die Treppe hinauf in den 1. Stock: Ihre Tür ist links auf dem Treppenabsatz. Willkommen zu Hause! 🙂",
    es: "Suba las escaleras hasta la 1.ª planta: su puerta está a la izquierda en el rellano. ¡Bienvenido a casa! 🙂",
    it: "Salite le scale fino al 1° piano: la vostra porta è a sinistra sul pianerottolo. Benvenuti a casa! 🙂",
  },
  "Vous souhaitez arriver avant 17h ? Une arrivée anticipée est possible, sous réserve de disponibilité et sur demande préalable. Contactez-nous pour la demander.": {
    en: "Would you like to arrive before 5 p.m.? An early check-in is possible, subject to availability and on prior request. Contact us to ask for it.",
    de: "Sie möchten vor 17 Uhr anreisen? Ein früher Check-in ist je nach Verfügbarkeit und auf vorherige Anfrage möglich. Kontaktieren Sie uns dafür.",
    es: "¿Desea llegar antes de las 17 h? Es posible una llegada anticipada, según disponibilidad y previa solicitud. Contáctenos para pedirla.",
    it: "Desiderate arrivare prima delle 17? Un arrivo anticipato è possibile, in base alla disponibilità e su richiesta preventiva. Contattateci per richiederlo.",
  },
  "Stationnement payant en journée (9h30-12h30 et 14h-19h) rue Guillaume le Conquérant, rue Caponière, rue Saint-Martin et rue de Bayeux.\nStationnement gratuit rue Bicoquet, rue Caponière (après le coiffeur Henriette), rue Neuve Bourg l'Abbé, rue de Bretagne, rue de l'Académie et rue d'Hastings.\nParkings souterrains payants : Mairie et Paul Doumer. Tarifs : indigoneo.fr\nEn voirie : 1 h gratuite le mercredi et 2 h gratuites le samedi.": {
    en: "Paid street parking during the day (9:30 a.m.-12.30 p.m. and 2-7 p.m.) on rue Guillaume le Conquérant, rue Caponière, rue Saint-Martin and rue de Bayeux.\nFree parking on rue Bicoquet, rue Caponière (after the Henriette hair salon), rue Neuve Bourg l'Abbé, rue de Bretagne, rue de l'Académie and rue d'Hastings.\nPaid underground car parks: Mairie and Paul Doumer. Rates: indigoneo.fr\nOn-street parking: 1 hour free on Wednesdays and 2 hours free on Saturdays.",
    de: "Tagsüber gebührenpflichtiges Parken (9:30-12.30 Uhr und 14-19 Uhr) in der rue Guillaume le Conquérant, rue Caponière, rue Saint-Martin und rue de Bayeux.\nKostenloses Parken in der rue Bicoquet, rue Caponière (nach dem Friseur Henriette), rue Neuve Bourg l'Abbé, rue de Bretagne, rue de l'Académie und rue d'Hastings.\nGebührenpflichtige Tiefgaragen: Mairie und Paul Doumer. Tarife: indigoneo.fr\nParken am Straßenrand: mittwochs 1 Stunde und samstags 2 Stunden gratis.",
    es: "Aparcamiento de pago durante el día (9:30-12.30 h y 14-19 h) en rue Guillaume le Conquérant, rue Caponière, rue Saint-Martin y rue de Bayeux.\nAparcamiento gratuito en rue Bicoquet, rue Caponière (pasada la peluquería Henriette), rue Neuve Bourg l'Abbé, rue de Bretagne, rue de l'Académie y rue d'Hastings.\nAparcamientos subterráneos de pago: Mairie y Paul Doumer. Tarifas: indigoneo.fr\nEn la calle: 1 hora gratis los miércoles y 2 horas gratis los sábados.",
    it: "Parcheggio a pagamento di giorno (9:30-12.30 e 14-19) in rue Guillaume le Conquérant, rue Caponière, rue Saint-Martin e rue de Bayeux.\nParcheggio gratuito in rue Bicoquet, rue Caponière (dopo il parrucchiere Henriette), rue Neuve Bourg l'Abbé, rue de Bretagne, rue de l'Académie e rue d'Hastings.\nParcheggi sotterranei a pagamento: Mairie e Paul Doumer. Tariffe: indigoneo.fr\nParcheggio su strada: 1 ora gratuita il mercoledì e 2 ore gratuite il sabato.",
  },
  "Pièce de vie avec salon et canapé-lit (2 personnes)": {
    en: "Living area with lounge and sofa bed (2 people)",
    de: "Wohnbereich mit Sitzecke und Schlafsofa (2 Personen)",
    es: "Sala de estar con salón y sofá cama (2 personas)",
    it: "Zona giorno con salotto e divano letto (2 persone)",
  },
  "Espace repas et cuisine équipée": {
    en: "Dining area and fully equipped kitchen",
    de: "Essbereich und voll ausgestattete Küche",
    es: "Zona de comedor y cocina equipada",
    it: "Zona pranzo e cucina attrezzata",
  },
  "Salle de bain et WC séparés": {
    en: "Bathroom and separate toilet",
    de: "Badezimmer und separates WC",
    es: "Baño y aseo independiente",
    it: "Bagno e WC separato",
  },
  "Au fond de l'appartement, chambre indépendante avec lit double (2 personnes)": {
    en: "At the back of the apartment, a separate bedroom with a double bed (2 people)",
    de: "Im hinteren Teil der Wohnung ein separates Schlafzimmer mit Doppelbett (2 Personen)",
    es: "Al fondo del apartamento, dormitorio independiente con cama doble (2 personas)",
    it: "In fondo all'appartamento, camera separata con letto matrimoniale (2 persone)",
  },
  "À votre arrivée, vous trouverez : papier toilette, une miniature de gel douche/shampooing par personne, sel et poivre, quelques capsules de café et du thé, du produit vaisselle et une éponge.": {
    en: "On arrival you will find: toilet paper, a mini shower gel/shampoo per person, salt and pepper, a few coffee capsules and some tea, washing-up liquid and a sponge.",
    de: "Bei Ihrer Ankunft finden Sie: Toilettenpapier, eine Mini-Flasche Duschgel/Shampoo pro Person, Salz und Pfeffer, einige Kaffeekapseln und Tee, Spülmittel und einen Schwamm.",
    es: "A su llegada encontrará: papel higiénico, un gel/champú en miniatura por persona, sal y pimienta, algunas cápsulas de café y té, lavavajillas y una esponja.",
    it: "Al vostro arrivo troverete: carta igienica, un bagnoschiuma/shampoo formato mini a persona, sale e pepe, qualche capsula di caffè e del tè, detersivo per i piatti e una spugna.",
  },
  "Les draps sont fournis pour les deux lits. Chaque voyageur dispose d'une serviette de toilette. Un tapis de bain et un torchon de cuisine sont également à votre disposition.": {
    en: "Sheets are provided for both beds. Each guest has a bath towel. A bath mat and a tea towel are also available.",
    de: "Bettwäsche ist für beide Betten vorhanden. Jeder Gast erhält ein Handtuch. Außerdem stehen eine Badematte und ein Geschirrtuch zur Verfügung.",
    es: "Se proporcionan sábanas para las dos camas. Cada huésped dispone de una toalla. También hay una alfombrilla de baño y un paño de cocina a su disposición.",
    it: "Le lenzuola sono fornite per entrambi i letti. Ogni ospite dispone di un asciugamano. Sono a disposizione anche un tappetino da bagno e uno strofinaccio da cucina.",
  },
  "Pour déplier le canapé-lit, regardez cette courte vidéo.": {
    en: "To unfold the sofa bed, watch this short video.",
    de: "Wie Sie das Schlafsofa ausklappen, zeigt Ihnen dieses kurze Video.",
    es: "Para desplegar el sofá cama, vea este breve vídeo.",
    it: "Per aprire il divano letto, guardate questo breve video.",
  },
  "La machine à café est une Nespresso (capsules). Quelques capsules vous sont offertes à votre arrivée.": {
    en: "The coffee machine is a Nespresso (capsules). A few capsules are offered on arrival.",
    de: "Die Kaffeemaschine ist eine Nespresso (Kapseln). Einige Kapseln stehen bei Ihrer Ankunft bereit.",
    es: "La cafetera es una Nespresso (cápsulas). A su llegada le ofrecemos algunas cápsulas.",
    it: "La macchina del caffè è una Nespresso (capsule). Al vostro arrivo troverete alcune capsule in omaggio.",
  },
  "🔥 Plaque de cuisson": {
    en: "🔥 Hob",
    de: "🔥 Kochfeld",
    es: "🔥 Placa de cocina",
    it: "🔥 Piano cottura",
  },
  "Les boutons sont tactiles. Si la plaque se verrouille, restez appuyé longuement sur le cadenas (ou la clé selon le modèle) pour la déverrouiller.": {
    en: "The controls are touch-sensitive. If the hob locks, press and hold the padlock (or key, depending on the model) to unlock it.",
    de: "Die Tasten sind berührungsempfindlich. Falls das Kochfeld sperrt, halten Sie das Schloss-Symbol (bzw. den Schlüssel, je nach Modell) lange gedrückt, um es zu entsperren.",
    es: "Los botones son táctiles. Si la placa se bloquea, mantenga pulsado el candado (o la llave, según el modelo) para desbloquearla.",
    it: "I comandi sono touch. Se il piano si blocca, tenete premuto a lungo il lucchetto (o la chiave, a seconda del modello) per sbloccarlo.",
  },
  "1. Appuyez sur le bouton On/Off pour allumer le téléviseur (sans image, vérifiez que la source est bien HDMI 1).\n2. Avec la télécommande de la box, appuyez sur On/Off pour allumer le décodeur.\n3. Avec les flèches, sélectionnez « TV Bouygues » puis validez avec OK.\n4. Utilisez ensuite la télécommande de la box pour changer de chaîne et régler le volume.": {
    en: "1. Press the On/Off button to turn on the TV (if there is no picture, check that the source is set to HDMI 1).\n2. With the box remote, press On/Off to turn on the set-top box.\n3. Use the arrows to select \"TV Bouygues\", then confirm with OK.\n4. Then use the box remote to change channels and adjust the volume.",
    de: "1. Drücken Sie die On/Off-Taste, um den Fernseher einzuschalten (ohne Bild prüfen Sie, ob die Quelle HDMI 1 ist).\n2. Schalten Sie mit der Fernbedienung der Box den Decoder mit On/Off ein.\n3. Wählen Sie mit den Pfeiltasten „TV Bouygues“ und bestätigen Sie mit OK.\n4. Mit der Fernbedienung der Box wechseln Sie dann die Sender und regeln die Lautstärke.",
    es: "1. Pulse el botón On/Off para encender el televisor (si no hay imagen, compruebe que la fuente sea HDMI 1).\n2. Con el mando del decodificador, pulse On/Off para encenderlo.\n3. Con las flechas, seleccione «TV Bouygues» y confirme con OK.\n4. Después, use el mando del decodificador para cambiar de canal y ajustar el volumen.",
    it: "1. Premete il pulsante On/Off per accendere il televisore (se non c'è immagine, verificate che la sorgente sia HDMI 1).\n2. Con il telecomando del decoder, premete On/Off per accenderlo.\n3. Con le frecce, selezionate «TV Bouygues» e confermate con OK.\n4. Usate poi il telecomando del decoder per cambiare canale e regolare il volume.",
  },
  "Pour allumer les radiateurs, appuyez sur le bouton On/Off, puis réglez la température avec les flèches. Merci de veiller à limiter votre consommation.": {
    en: "To turn on the radiators, press the On/Off button, then set the temperature with the arrows. Please be mindful of your energy use.",
    de: "Um die Heizkörper einzuschalten, drücken Sie die On/Off-Taste und stellen Sie die Temperatur mit den Pfeiltasten ein. Bitte achten Sie auf einen sparsamen Verbrauch.",
    es: "Para encender los radiadores, pulse el botón On/Off y ajuste la temperatura con las flechas. Le rogamos que modere el consumo.",
    it: "Per accendere i radiatori, premete il pulsante On/Off, poi regolate la temperatura con le frecce. Vi preghiamo di limitare i consumi.",
  },
  "🧹 Ménage": {
    en: "🧹 Cleaning",
    de: "🧹 Reinigung",
    es: "🧹 Limpieza",
    it: "🧹 Pulizie",
  },
  "L'aspirateur et la serpillière se trouvent dans le placard près de la salle de bain.": {
    en: "The vacuum cleaner and the floor cloth are in the cupboard near the bathroom.",
    de: "Staubsauger und Wischtuch finden Sie im Schrank neben dem Badezimmer.",
    es: "La aspiradora y la fregona están en el armario junto al baño.",
    it: "L'aspirapolvere e lo straccio per pavimenti si trovano nell'armadio vicino al bagno.",
  },
  "👶 Équipement bébé": {
    en: "👶 Baby equipment",
    de: "👶 Babyausstattung",
    es: "👶 Equipamiento para bebés",
    it: "👶 Attrezzatura per neonati",
  },
  "Un lit parapluie peut être mis à votre disposition sur demande préalable. Le matelas et les draps ne sont pas fournis.": {
    en: "A travel cot can be provided on prior request. Mattress and sheets are not included.",
    de: "Auf vorherige Anfrage kann ein Reisebett bereitgestellt werden. Matratze und Bettwäsche sind nicht inbegriffen.",
    es: "Bajo petición previa, podemos poner a su disposición una cuna de viaje. No se incluyen colchón ni sábanas.",
    it: "Su richiesta preventiva può essere messo a disposizione un lettino da viaggio. Materasso e lenzuola non sono forniti.",
  },
  "Plaque de cuisson": {
    en: "Hob",
    de: "Kochfeld",
    es: "Placa de cocina",
    it: "Piano cottura",
  },
  "Logement non-fumeur : merci de descendre dans la rue pour fumer. Les fêtes et les soirées sont strictement interdites. Merci de limiter le bruit, dans l'appartement comme dans les couloirs et les escaliers.": {
    en: "Non-smoking accommodation: please go down to the street to smoke. Parties and gatherings are strictly forbidden. Please keep noise down, in the apartment as well as in the hallways and stairs.",
    de: "Nichtraucherunterkunft: Bitte gehen Sie zum Rauchen auf die Straße. Feiern und Partys sind streng verboten. Bitte vermeiden Sie Lärm, in der Wohnung wie auch in Fluren und Treppenhaus.",
    es: "Alojamiento para no fumadores: le rogamos que baje a la calle para fumar. Las fiestas y reuniones están estrictamente prohibidas. Por favor, evite el ruido, tanto en el apartamento como en los pasillos y escaleras.",
    it: "Alloggio per non fumatori: vi preghiamo di scendere in strada per fumare. Feste e serate sono severamente vietate. Vi preghiamo di limitare il rumore, nell'appartamento come nei corridoi e sulle scale.",
  },
  "Les poubelles se trouvent dans le patio extérieur, au rez-de-chaussée. Merci de bien trier vos déchets :\n🟡 Bac jaune : emballages et déchets recyclables\n⚫ Bac gris : ordures ménagères\n🍷 Verre : conteneur au 4 place de l'Ancienne Boucherie": {
    en: "The bins are in the outdoor patio, on the ground floor. Please sort your waste carefully:\n🟡 Yellow bin: packaging and recyclable waste\n⚫ Grey bin: household waste\n🍷 Glass: container at 4 place de l'Ancienne Boucherie",
    de: "Die Mülltonnen stehen im Innenhof im Erdgeschoss. Bitte trennen Sie Ihren Müll sorgfältig:\n🟡 Gelbe Tonne: Verpackungen und Wertstoffe\n⚫ Graue Tonne: Restmüll\n🍷 Glas: Container an der 4 place de l'Ancienne Boucherie",
    es: "Los cubos de basura están en el patio exterior, en la planta baja. Por favor, separe bien sus residuos:\n🟡 Cubo amarillo: envases y residuos reciclables\n⚫ Cubo gris: basura doméstica\n🍷 Vidrio: contenedor en el 4 place de l'Ancienne Boucherie",
    it: "I bidoni si trovano nel patio esterno, al piano terra. Vi preghiamo di differenziare con cura i rifiuti:\n🟡 Bidone giallo: imballaggi e rifiuti riciclabili\n⚫ Bidone grigio: rifiuti indifferenziati\n🍷 Vetro: contenitore al 4 place de l'Ancienne Boucherie",
  },
  "Votre animal de compagnie est le bienvenu (un seul animal par séjour). Un supplément est appliqué pour son accueil.": {
    en: "Your pet is welcome (one pet per stay). An extra charge applies.",
    de: "Ihr Haustier ist willkommen (ein Tier pro Aufenthalt). Dafür wird ein Aufpreis berechnet.",
    es: "Su mascota es bienvenida (un solo animal por estancia). Se aplica un suplemento.",
    it: "Il vostro animale domestico è il benvenuto (un solo animale per soggiorno). È previsto un supplemento.",
  },
  "TV (box Bouygues)": {
    en: "TV (Bouygues box)",
    de: "TV (Bouygues-Box)",
    es: "TV (decodificador Bouygues)",
    it: "TV (decoder Bouygues)",
  },
  "Lit double": {
    en: "Double bed",
    de: "Doppelbett",
    es: "Cama doble",
    it: "Letto matrimoniale",
  },
  "Lit parapluie (sur demande)": {
    en: "Travel cot (on request)",
    de: "Reisebett (auf Anfrage)",
    es: "Cuna de viaje (bajo petición)",
    it: "Lettino da viaggio (su richiesta)",
  },
  "Fermer les fenêtres, éteindre les lumières et baisser ou éteindre les radiateurs": {
    en: "Close the windows, switch off the lights and turn down or switch off the radiators",
    de: "Fenster schließen, Licht ausschalten und Heizkörper herunterdrehen oder ausschalten",
    es: "Cerrar las ventanas, apagar las luces y bajar o apagar los radiadores",
    it: "Chiudere le finestre, spegnere le luci e abbassare o spegnere i radiatori",
  },
  "Fermer l'appartement à clé, puis remettre les clés dans la boîte à clés (à côté des boîtes aux lettres)": {
    en: "Lock the apartment, then put the keys back in the key box (next to the letterboxes)",
    de: "Die Wohnung abschließen und die Schlüssel zurück in den Schlüsselkasten legen (neben den Briefkästen)",
    es: "Cerrar el apartamento con llave y volver a dejar las llaves en la caja de llaves (junto a los buzones)",
    it: "Chiudere l'appartamento a chiave, poi rimettere le chiavi nella cassetta portachiavi (accanto alle cassette delle lettere)",
  },
  "Abbaye aux Hommes & hôtel de ville (~2 min)": {
    en: "Abbaye aux Hommes & town hall (~2 min)",
    de: "Abbaye aux Hommes & Rathaus (~2 Min.)",
    es: "Abbaye aux Hommes y ayuntamiento (~2 min)",
    it: "Abbaye aux Hommes e municipio (~2 min)",
  },
  "Place Saint-Martin (~4 min)": {
    en: "Place Saint-Martin (~4 min)",
    de: "Place Saint-Martin (~4 Min.)",
    es: "Place Saint-Martin (~4 min)",
    it: "Place Saint-Martin (~4 min)",
  },
  "Rue Écuyère — bars & restaurants (~5 min)": {
    en: "Rue Écuyère — bars & restaurants (~5 min)",
    de: "Rue Écuyère — Bars & Restaurants (~5 Min.)",
    es: "Rue Écuyère — bares y restaurantes (~5 min)",
    it: "Rue Écuyère — bar e ristoranti (~5 min)",
  },
  "Place Saint-Sauveur — cafés & marché du vendredi (~5 min)": {
    en: "Place Saint-Sauveur — cafés & Friday market (~5 min)",
    de: "Place Saint-Sauveur — Cafés & Freitagsmarkt (~5 Min.)",
    es: "Place Saint-Sauveur — cafés y mercado del viernes (~5 min)",
    it: "Place Saint-Sauveur — caffè e mercato del venerdì (~5 min)",
  },
  "Jardin des Plantes (~10 min)": {
    en: "Botanical garden (~10 min)",
    de: "Botanischer Garten (~10 Min.)",
    es: "Jardín botánico (~10 min)",
    it: "Orto botanico (~10 min)",
  },
  "Château de Caen (~12 min)": {
    en: "Caen Castle (~12 min)",
    de: "Schloss von Caen (~12 Min.)",
    es: "Castillo de Caen (~12 min)",
    it: "Castello di Caen (~12 min)",
  },
  "Vous êtes dans le quartier de l'Abbaye aux Hommes, à l'ouest du centre historique. La place est calme, avec cafés et restaurants à deux pas. La rue Écuyère, la place Saint-Sauveur et le château se rejoignent facilement à pied.": {
    en: "You are in the Abbaye aux Hommes district, west of the historic centre. The square is quiet, with cafés and restaurants close by. Rue Écuyère, Place Saint-Sauveur and the castle are all within easy walking distance.",
    de: "Sie wohnen im Viertel der Abbaye aux Hommes, westlich des historischen Zentrums. Der Platz ist ruhig, Cafés und Restaurants liegen gleich nebenan. Die Rue Écuyère, die Place Saint-Sauveur und das Schloss erreichen Sie bequem zu Fuß.",
    es: "Está en el barrio de la Abbaye aux Hommes, al oeste del centro histórico. La plaza es tranquila, con cafés y restaurantes a dos pasos. La rue Écuyère, la place Saint-Sauveur y el castillo se alcanzan fácilmente a pie.",
    it: "Siete nel quartiere dell'Abbaye aux Hommes, a ovest del centro storico. La piazza è tranquilla, con caffè e ristoranti a due passi. Rue Écuyère, place Saint-Sauveur e il castello si raggiungono facilmente a piedi.",
  },
  "Commencez par un café sur la place, puis visitez l'Abbaye aux Hommes juste à côté. Le vendredi matin, ne manquez pas le marché de la place Saint-Sauveur. Côté table, les adresses préférées d'Agathe : Les Burgers de Colette, Le Mug, Bœuf & Cow, Le Bistrot Basque et A Contre Sens. Pour un verre : Nonna ou Âmbar.": {
    en: "Start with a coffee on the square, then visit the Abbaye aux Hommes right next door. On Friday morning, don't miss the market on Place Saint-Sauveur. For food, Agathe's favourite spots: Les Burgers de Colette, Le Mug, Bœuf & Cow, Le Bistrot Basque and A Contre Sens. For a drink: Nonna or Âmbar.",
    de: "Beginnen Sie mit einem Kaffee auf dem Platz und besuchen Sie dann die Abbaye aux Hommes gleich nebenan. Am Freitagmorgen sollten Sie den Markt auf der Place Saint-Sauveur nicht verpassen. Zum Essen Agathes Lieblingsadressen: Les Burgers de Colette, Le Mug, Bœuf & Cow, Le Bistrot Basque und A Contre Sens. Für einen Drink: Nonna oder Âmbar.",
    es: "Empiece con un café en la plaza y visite después la Abbaye aux Hommes, justo al lado. El viernes por la mañana, no se pierda el mercado de la place Saint-Sauveur. Para comer, las direcciones favoritas de Agathe: Les Burgers de Colette, Le Mug, Bœuf & Cow, Le Bistrot Basque y A Contre Sens. Para tomar algo: Nonna o Âmbar.",
    it: "Iniziate con un caffè sulla piazza, poi visitate l'Abbaye aux Hommes proprio accanto. Il venerdì mattina non perdete il mercato di place Saint-Sauveur. A tavola, gli indirizzi preferiti di Agathe: Les Burgers de Colette, Le Mug, Bœuf & Cow, Le Bistrot Basque e A Contre Sens. Per un drink: Nonna o Âmbar.",
  },
  "Restaurant sur la place, juste en bas du logement.": {
    en: "Restaurant on the square, right below the apartment.",
    de: "Restaurant am Platz, direkt unter der Wohnung.",
    es: "Restaurante en la plaza, justo debajo del alojamiento.",
    it: "Ristorante sulla piazza, proprio sotto l'alloggio.",
  },
  "Bouillon : cuisine traditionnelle à petits prix.": {
    en: "Bouillon: traditional French food at low prices.",
    de: "Bouillon: traditionelle Küche zu kleinen Preisen.",
    es: "Bouillon: cocina tradicional a precios económicos.",
    it: "Bouillon: cucina tradizionale a prezzi contenuti.",
  },
  "Restaurant de quartier, rue Caponière.": {
    en: "Neighbourhood restaurant, rue Caponière.",
    de: "Nachbarschaftsrestaurant, rue Caponière.",
    es: "Restaurante de barrio, rue Caponière.",
    it: "Ristorante di quartiere, rue Caponière.",
  },
  "Bouillon, place Saint-Martin.": {
    en: "Bouillon (traditional French food), place Saint-Martin.",
    de: "Bouillon (traditionelle Küche), place Saint-Martin.",
    es: "Bouillon (cocina tradicional), place Saint-Martin.",
    it: "Bouillon (cucina tradizionale), place Saint-Martin.",
  },
  "Restaurant de cuisine maison.": {
    en: "Home-style cooking.",
    de: "Hausgemachte Küche.",
    es: "Cocina casera.",
    it: "Cucina casalinga.",
  },
  "Coup de cœur d'Agathe, rue Saint-Pierre.": {
    en: "One of Agathe's favourites, rue Saint-Pierre.",
    de: "Agathes Lieblingsadresse, rue Saint-Pierre.",
    es: "Uno de los favoritos de Agathe, rue Saint-Pierre.",
    it: "Uno dei preferiti di Agathe, rue Saint-Pierre.",
  },
  "Coup de cœur d'Agathe : viandes et burgers.": {
    en: "One of Agathe's favourites: meat and burgers.",
    de: "Agathes Lieblingsadresse: Fleisch und Burger.",
    es: "Uno de los favoritos de Agathe: carnes y hamburguesas.",
    it: "Uno dei preferiti di Agathe: carne e burger.",
  },
  "Coup de cœur d'Agathe, quai Vendeuvre.": {
    en: "One of Agathe's favourites, quai Vendeuvre.",
    de: "Agathes Lieblingsadresse, quai Vendeuvre.",
    es: "Uno de los favoritos de Agathe, quai Vendeuvre.",
    it: "Uno dei preferiti di Agathe, quai Vendeuvre.",
  },
  "Coup de cœur d'Agathe : table gastronomique, quai François Mitterrand.": {
    en: "One of Agathe's favourites: fine dining, quai François Mitterrand.",
    de: "Agathes Lieblingsadresse: Gourmetküche, quai François Mitterrand.",
    es: "Uno de los favoritos de Agathe: cocina gastronómica, quai François Mitterrand.",
    it: "Uno dei preferiti di Agathe: cucina gourmet, quai François Mitterrand.",
  },
  "Coup de cœur d'Agathe : burgers, rue Écuyère.": {
    en: "One of Agathe's favourites: burgers, rue Écuyère.",
    de: "Agathes Lieblingsadresse: Burger, rue Écuyère.",
    es: "Uno de los favoritos de Agathe: hamburguesas, rue Écuyère.",
    it: "Uno dei preferiti di Agathe: burger, rue Écuyère.",
  },
  "Café et pâtisseries, sur la place (on peut aussi y peindre sa céramique).": {
    en: "Coffee and pastries on the square (you can also paint your own ceramics there).",
    de: "Kaffee und Gebäck am Platz (dort können Sie auch Keramik bemalen).",
    es: "Café y pasteles en la plaza (también se puede pintar cerámica).",
    it: "Caffè e dolci sulla piazza (si può anche dipingere la propria ceramica).",
  },
  "Coffee shop, rue Caponière.": {
    en: "Coffee shop, rue Caponière.",
    de: "Café, rue Caponière.",
    es: "Cafetería, rue Caponière.",
    it: "Caffetteria, rue Caponière.",
  },
  "Brunch, rue Écuyère.": {
    en: "Brunch, rue Écuyère.",
    de: "Brunch, rue Écuyère.",
    es: "Brunch, rue Écuyère.",
    it: "Brunch, rue Écuyère.",
  },
  "Coffee shop, rue Écuyère.": {
    en: "Coffee shop, rue Écuyère.",
    de: "Café, rue Écuyère.",
    es: "Cafetería, rue Écuyère.",
    it: "Caffetteria, rue Écuyère.",
  },
  "Bar, rue Pémagnie.": {
    en: "Bar, rue Pémagnie.",
    de: "Bar, rue Pémagnie.",
    es: "Bar, rue Pémagnie.",
    it: "Bar, rue Pémagnie.",
  },
  "Coup de cœur d'Agathe, rue Saint-Sauveur.": {
    en: "One of Agathe's favourites, rue Saint-Sauveur.",
    de: "Agathes Lieblingsadresse, rue Saint-Sauveur.",
    es: "Uno de los favoritos de Agathe, rue Saint-Sauveur.",
    it: "Uno dei preferiti di Agathe, rue Saint-Sauveur.",
  },
  "Coup de cœur d'Agathe, boulevard Maréchal Leclerc.": {
    en: "One of Agathe's favourites, boulevard Maréchal Leclerc.",
    de: "Agathes Lieblingsadresse, boulevard Maréchal Leclerc.",
    es: "Uno de los favoritos de Agathe, boulevard Maréchal Leclerc.",
    it: "Uno dei preferiti di Agathe, boulevard Maréchal Leclerc.",
  },
  "La supérette la plus proche, rue de Bayeux.": {
    en: "The nearest mini-market, rue de Bayeux.",
    de: "Der nächste Minimarkt, rue de Bayeux.",
    es: "El supermercado de barrio más cercano, rue de Bayeux.",
    it: "Il minimarket più vicino, rue de Bayeux.",
  },
  "Supérette, place Malherbe.": {
    en: "Mini-market, place Malherbe.",
    de: "Minimarkt, place Malherbe.",
    es: "Supermercado de barrio, place Malherbe.",
    it: "Minimarket, place Malherbe.",
  },
  "Supermarché, rue Lanfranc.": {
    en: "Supermarket, rue Lanfranc.",
    de: "Supermarkt, rue Lanfranc.",
    es: "Supermercado, rue Lanfranc.",
    it: "Supermercato, rue Lanfranc.",
  },
  "Marché Saint-Sauveur": {
    en: "Saint-Sauveur market",
    de: "Markt Saint-Sauveur",
    es: "Mercado de Saint-Sauveur",
    it: "Mercato di Saint-Sauveur",
  },
  "Le marché du vendredi matin, place Saint-Sauveur : l'un des plus beaux de Caen.": {
    en: "The Friday morning market on Place Saint-Sauveur: one of the finest in Caen.",
    de: "Der Freitagvormittagsmarkt auf der Place Saint-Sauveur: einer der schönsten in Caen.",
    es: "El mercado del viernes por la mañana, en la place Saint-Sauveur: uno de los más bonitos de Caen.",
    it: "Il mercato del venerdì mattina in place Saint-Sauveur: uno dei più belli di Caen.",
  },
  "Poissonnerie, à deux pas du logement.": {
    en: "Fishmonger, a stone's throw from the apartment.",
    de: "Fischhändler, nur wenige Schritte von der Unterkunft.",
    es: "Pescadería, a dos pasos del alojamiento.",
    it: "Pescheria, a due passi dall'alloggio.",
  },
  "Fromagerie, rue Guillaume le Conquérant.": {
    en: "Cheese shop, rue Guillaume le Conquérant.",
    de: "Käsegeschäft, rue Guillaume le Conquérant.",
    es: "Quesería, rue Guillaume le Conquérant.",
    it: "Formaggeria, rue Guillaume le Conquérant.",
  },
  "Boulangerie, place Saint-Sauveur.": {
    en: "Bakery, place Saint-Sauveur.",
    de: "Bäckerei, place Saint-Sauveur.",
    es: "Panadería, place Saint-Sauveur.",
    it: "Panetteria, place Saint-Sauveur.",
  },
  "Coup de cœur d'Agathe : boulangerie, rue Froide.": {
    en: "One of Agathe's favourites: bakery, rue Froide.",
    de: "Agathes Lieblingsadresse: Bäckerei, rue Froide.",
    es: "Uno de los favoritos de Agathe: panadería, rue Froide.",
    it: "Uno dei preferiti di Agathe: panetteria, rue Froide.",
  },
  "Caviste, rue aux Namps.": {
    en: "Wine shop, rue aux Namps.",
    de: "Weinhandlung, rue aux Namps.",
    es: "Vinoteca, rue aux Namps.",
    it: "Enoteca, rue aux Namps.",
  },
  "Coup de cœur d'Agathe : fromagerie, rue Saint-Jean.": {
    en: "One of Agathe's favourites: cheese shop, rue Saint-Jean.",
    de: "Agathes Lieblingsadresse: Käsegeschäft, rue Saint-Jean.",
    es: "Uno de los favoritos de Agathe: quesería, rue Saint-Jean.",
    it: "Uno dei preferiti di Agathe: formaggeria, rue Saint-Jean.",
  },
  "Arrêt de bus « Hôtel de Ville »": {
    en: "\"Hôtel de Ville\" bus stop",
    de: "Bushaltestelle „Hôtel de Ville“",
    es: "Parada de autobús «Hôtel de Ville»",
    it: "Fermata dell'autobus «Hôtel de Ville»",
  },
  "L'arrêt de bus le plus proche, devant l'Abbaye aux Hommes.": {
    en: "The nearest bus stop, in front of the Abbaye aux Hommes.",
    de: "Die nächste Bushaltestelle, vor der Abbaye aux Hommes.",
    es: "La parada de autobús más cercana, frente a la Abbaye aux Hommes.",
    it: "La fermata dell'autobus più vicina, davanti all'Abbaye aux Hommes.",
  },
  "L'arrêt de tram le plus proche (~10 min à pied).": {
    en: "The nearest tram stop (~10 min walk).",
    de: "Die nächste Straßenbahnhaltestelle (~10 Min. zu Fuß).",
    es: "La parada de tranvía más cercana (~10 min a pie).",
    it: "La fermata del tram più vicina (~10 min a piedi).",
  },
  "La pharmacie la plus proche, place Malherbe. Pharmacie de garde : composez le 3237.": {
    en: "The nearest pharmacy, place Malherbe. Out-of-hours pharmacy: dial 3237.",
    de: "Die nächste Apotheke, place Malherbe. Notdienstapotheke: Wählen Sie die 3237.",
    es: "La farmacia más cercana, place Malherbe. Farmacia de guardia: marque el 3237.",
    it: "La farmacia più vicina, place Malherbe. Farmacia di turno: componete il 3237.",
  },
  "Pharmacie, rue Paul Doumer.": {
    en: "Pharmacy, rue Paul Doumer.",
    de: "Apotheke, rue Paul Doumer.",
    es: "Farmacia, rue Paul Doumer.",
    it: "Farmacia, rue Paul Doumer.",
  },
  "Clinique, fossés Saint-Julien.": {
    en: "Private hospital, fossés Saint-Julien.",
    de: "Privatklinik, fossés Saint-Julien.",
    es: "Clínica, fossés Saint-Julien.",
    it: "Clinica, fossés Saint-Julien.",
  },
  "La laverie la plus proche, rue Caponière.": {
    en: "The nearest launderette, rue Caponière.",
    de: "Der nächste Waschsalon, rue Caponière.",
    es: "La lavandería más cercana, rue Caponière.",
    it: "La lavanderia più vicina, rue Caponière.",
  },
};

/** Dictionnaire complet : traductions de base + celles des livrets refaits
 *  depuis StyQR (un fichier par logement dans data/i18n-styqr/). */
export const CONTENT: Record<string, Tr> = { ...STYQR_CONTENT, ...BASE_CONTENT };
