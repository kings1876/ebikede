import type { GuideArticle, GuideLink } from './guides';

// Tenth guide batch: one transactional post (warranty and reporting a defect) and one commercial-investigation post (electric gravel and road bikes).
// Same rules as guides-commercial.ts: facts come from the service pages and the catalogue, paragraphs may contain [label](path) links.
// Warranty facts (warranty page): new goods, 2 years statutory warranty from delivery, repair or replacement first, then withdrawal or price reduction under the legal conditions;
// many manufacturers add their own guarantee on frame, motor or battery (terms in the documents delivered with the bike); wear and improper use are not defects;
// report a defect by email with order number, short description and photos. No repair times are promised.
// Gravel and road figures (catalogue, checked 17 Dec 2026): 7 Cube Nuroad Hybrid C:62 (3,999 / 4,199 / 4,499 / 4,699 / 4,999 / 5,199 / 5,999 EUR), Bosch Performance SX 60 Nm, 400 Wh, carbon frame, sizes XS to XL,
// Race 400X 13.7 kg with Shimano GRX 12-speed and 45 mm tyres (frame takes up to 50 mm); 4 Canyon Endurace:ONfly (CF 6 3,999, CF 7 5,499, CF 8 6,999, Sub 10 9,999 EUR), TQ HPR40 40 Nm, 292 Wh,
// carbon frame, sizes 2XS to 2XL, 12.1 / 11.72 / 10.94 / 9.86 kg (manufacturer data).

const L: Record<string, GuideLink> = {
  all: { de: '/e-bikes/', en: '/en/e-bikes/', labelDe: 'Alle E-Bikes', labelEn: 'All e-bikes' },
  u3000: { de: '/e-bikes/unter-3000-euro/', en: '/en/e-bikes/under-3000-euro/', labelDe: 'E-Bikes unter 3.000 €', labelEn: 'E-bikes under €3,000' },
  trekkingCat: { de: '/e-bikes/e-trekkingbikes/', en: '/en/e-bikes/electric-trekking-bikes/', labelDe: 'E-Trekkingbikes', labelEn: 'Electric trekking bikes' },
  gravel: { de: '/e-bikes/e-gravelbikes/', en: '/en/e-bikes/electric-gravel-bikes/', labelDe: 'E-Gravelbikes', labelEn: 'Electric gravel bikes' },
  road: { de: '/e-bikes/e-rennraeder/', en: '/en/e-bikes/electric-road-bikes/', labelDe: 'E-Rennräder', labelEn: 'Electric road bikes' },
  bosch: { de: '/e-bikes/antrieb/bosch/', en: '/en/e-bikes/motor/bosch/', labelDe: 'E-Bikes mit Bosch-Motor', labelEn: 'E-bikes with Bosch motor' },
  size: { de: '/groessenberatung/', en: '/en/size-guide/', labelDe: 'Größenberatung', labelEn: 'Size guide' },
  ship: { de: '/versand/', en: '/en/shipping/', labelDe: 'Versand & Lieferung', labelEn: 'Shipping & delivery' },
  pay: { de: '/zahlungsarten/', en: '/en/payment-methods/', labelDe: 'Zahlungsarten & 10 % Krypto-Rabatt', labelEn: 'Payment methods & 10% crypto discount' },
  returns: { de: '/rueckgabe/', en: '/en/returns/', labelDe: 'Rückgabe & Widerruf', labelEn: 'Returns & withdrawal' },
  withdraw: { de: '/widerruf/', en: '/en/withdrawal/', labelDe: 'Widerrufsrecht', labelEn: 'Right of withdrawal' },
  warranty: { de: '/garantie/', en: '/en/warranty/', labelDe: 'Garantie & Gewährleistung', labelEn: 'Warranty' },
  contact: { de: '/kontakt/', en: '/en/contact/', labelDe: 'Kontakt', labelEn: 'Contact' },
  faq: { de: '/faq/', en: '/en/faq/', labelDe: 'Häufige Fragen', labelEn: 'FAQ' },
  cube: { de: '/marken/cube/', en: '/en/brands/cube/', labelDe: 'Cube E-Bikes', labelEn: 'Cube e-bikes' },
  canyon: { de: '/marken/canyon/', en: '/en/brands/canyon/', labelDe: 'Canyon E-Bikes', labelEn: 'Canyon e-bikes' },
  buying: { de: '/ratgeber/e-bike-kaufberatung/', en: '/en/guides/e-bike-buying-guide/', labelDe: 'E-Bike Kaufberatung', labelEn: 'E-bike buying guide' },
  online: { de: '/ratgeber/e-bike-online-kaufen/', en: '/en/guides/buy-e-bike-online/', labelDe: 'E-Bike online kaufen', labelEn: 'Buy an e-bike online' },
  quoteGuide: { de: '/ratgeber/e-bike-angebot-anfordern/', en: '/en/guides/request-e-bike-quote/', labelDe: 'E-Bike Angebot anfordern', labelEn: 'Request an e-bike quote' },
  deliveryGuide: { de: '/ratgeber/e-bike-lieferung-versand/', en: '/en/guides/e-bike-delivery/', labelDe: 'E-Bike Lieferung & Versand', labelEn: 'E-bike delivery & shipping' },
  returnGuide: { de: '/ratgeber/e-bike-rueckgabe-widerruf/', en: '/en/guides/return-e-bike/', labelDe: 'E-Bike zurückgeben: Widerruf & Rückgabe', labelEn: 'Returning an e-bike: withdrawal steps' },
  payGuide: { de: '/ratgeber/e-bike-zahlung/', en: '/en/guides/payment-and-crypto-discount/', labelDe: 'Zahlung & Krypto-Rabatt', labelEn: 'Payment & crypto discount' },
  brandGuide: { de: '/ratgeber/beste-e-bike-marken/', en: '/en/guides/best-e-bike-brands/', labelDe: 'Beste E-Bike Marken im Vergleich', labelEn: 'Best e-bike brands compared' },
  careGuide: { de: '/ratgeber/e-bike-pflege-wartung/', en: '/en/guides/care-and-maintenance/', labelDe: 'Pflege & Wartung', labelEn: 'Care & maintenance' },
  batteryGuide: { de: '/ratgeber/e-bike-akku-reichweite/', en: '/en/guides/battery-and-range/', labelDe: 'Akku & Reichweite', labelEn: 'Battery & range' },
  motorGuide: { de: '/ratgeber/e-bike-motor-mittelmotor-nabenmotor/', en: '/en/guides/e-bike-motor-mid-drive-vs-hub/', labelDe: 'E-Bike Motor: Mittelmotor oder Nabenmotor', labelEn: 'E-bike motor: mid-drive or hub' },
  lawGuide: { de: '/ratgeber/e-bike-recht/', en: '/en/guides/e-bike-laws-germany/', labelDe: 'E-Bike Recht in Deutschland', labelEn: 'E-bike laws in Germany' },
  insuranceGuide: { de: '/ratgeber/e-bike-versicherung/', en: '/en/guides/e-bike-insurance/', labelDe: 'E-Bike Versicherung', labelEn: 'E-bike insurance' },
  mtbGuide: { de: '/ratgeber/e-mountainbike-kaufen/', en: '/en/guides/buy-electric-mountain-bike/', labelDe: 'E-Mountainbike kaufen', labelEn: 'Buy an electric mountain bike' },
  trekkingGuide: { de: '/ratgeber/trekking-e-bike-kaufen/', en: '/en/guides/buy-trekking-e-bike/', labelDe: 'Trekking E-Bike kaufen', labelEn: 'Buy a trekking e-bike' },
  beltGuide: { de: '/ratgeber/e-bike-riemenantrieb/', en: '/en/guides/belt-drive-e-bike/', labelDe: 'E-Bike mit Riemenantrieb', labelEn: 'Belt-drive e-bikes' },
};

export const COMMERCIAL_GUIDES_10: GuideArticle[] = [
  {
    id: 'e-bike-garantie-mangel',
    slugDe: 'e-bike-garantie-mangel',
    slugEn: 'e-bike-warranty-claim',
    categoryDe: 'Kaufen',
    categoryEn: 'Buying',
    titleDe: 'E-Bike Garantie & Mangel melden',
    titleEn: 'E-Bike Warranty: Report a Defect',
    summaryDe: 'Zwei Jahre gesetzliche Gewährleistung, Herstellergarantie und Mangel melden: So nutzt du die Garantie beim E-Bike-Kauf in vier Schritten.',
    summaryEn: 'Two years of statutory warranty, the manufacturer guarantee and how to report an e-bike defect in four steps, plus what counts as a defect.',
    images: {
      dir: 'e-bike-garantie-mangel',
      heroAltDe: 'Mechaniker prüft in einer Fahrradwerkstatt ein Fahrrad am Montageständer',
      heroAltEn: 'A mechanic checking a bicycle on a repair stand in a bike workshop',
      inline: [
        {
          after: 2,
          altDe: 'Nahaufnahme von Händen, die an einem Fahrrad arbeiten',
          altEn: 'Close-up of hands working on a bicycle',
        },
        {
          after: 4,
          altDe: 'Person tippt auf einem Laptop eine Nachricht',
          altEn: 'Person typing a message on a laptop',
        },
      ],
    },
    keyTakeawaysDe: [
      'Auf jedes neue E-Bike gilt in Deutschland zwei Jahre gesetzliche Gewährleistung ab Lieferung. Zuerst hast du Anspruch auf Reparatur oder Ersatz.',
      'Viele Hersteller geben zusätzlich eine eigene Garantie auf Rahmen, Motor oder Akku. Sie ergänzt die Gewährleistung und ersetzt sie nicht.',
      'Normaler Verschleiß wie Reifen, Bremsbeläge oder Kette ist kein Mangel. Ein Fehler, der schon bei der Übergabe vorlag, schon.',
      'Melde einen Mangel per E-Mail mit Bestellnummer, kurzer Beschreibung und Fotos. Wir melden uns dann mit dem weiteren Vorgehen.',
    ],
    keyTakeawaysEn: [
      'Every new e-bike in Germany comes with two years of statutory warranty from delivery. You are first entitled to repair or replacement.',
      'Many manufacturers add their own guarantee on the frame, motor or battery. It supplements the warranty and does not replace it.',
      'Normal wear such as tyres, brake pads or chain is not a defect. A fault that already existed at handover is.',
      'Report a defect by email with your order number, a short description and photos. We then get back to you with the next steps.',
    ],
    noteDe: 'Stand: Dezember 2026. Die Angaben stammen von der Seite Garantie. Rechtlich verbindlich sind AGB und gesetzliche Regeln, bei Fragen schreibst du uns vor der Bestellung.',
    noteEn: 'As of December 2026. The details come from the warranty page. The terms and the statutory rules are legally binding, and if you have questions you can write to us before ordering.',
    sectionsDe: [
      {
        heading: 'Zwei Jahre gesetzliche Gewährleistung',
        content: [
          'Alle E-Bikes im Shop sind Neuware. Für neue Waren beträgt die gesetzliche Gewährleistung in Deutschland zwei Jahre ab Lieferung. Zeigt sich in dieser Zeit ein Mangel, der schon bei der Übergabe vorlag, hast du Anspruch auf Nacherfüllung, also auf Reparatur oder Ersatz.',
          'Schlägt die Nacherfüllung fehl, kannst du unter den gesetzlichen Voraussetzungen vom Kauf zurücktreten oder den Preis mindern. Das Recht gilt unabhängig von der Zahlungsart und zusätzlich zum [Widerrufsrecht](/ratgeber/e-bike-rueckgabe-widerruf/) in den ersten 14 Tagen.',
        ],
      },
      {
        heading: 'Herstellergarantie obendrauf',
        content: [
          'Viele Hersteller und Motorenanbieter geben auf Rahmen, Motor oder Akku zusätzlich eine eigene Garantie. Umfang und Dauer unterscheiden sich je nach Hersteller und Modell, die Bedingungen liegen den Unterlagen des Rades bei. Prüfe sie beim Auspacken und hebe sie zusammen mit der Rechnung auf.',
          'Die Herstellergarantie ergänzt die gesetzliche Gewährleistung, sie ersetzt sie nicht. Wer einen Akku- oder Motordefekt hat, kann sich also immer auch auf die gesetzlichen Rechte berufen. Mehr zu den Marken steht im Ratgeber [Beste E-Bike Marken im Vergleich](/ratgeber/beste-e-bike-marken/).',
        ],
      },
      {
        heading: 'Was ein Mangel ist und was nicht',
        content: [
          'Ein Mangel liegt vor, wenn das Rad schon bei der Übergabe nicht in Ordnung war, etwa bei einem Fehler am Motor, an der Elektronik oder am Rahmen. Auch ein Transportschaden gehört dazu und sollte direkt nach der Lieferung gemeldet werden.',
          'Normaler Verschleiß, etwa an Reifen, Bremsbelägen, Kette oder Bremsscheiben, sowie Schäden durch unsachgemäße Benutzung oder fehlende Pflege sind dagegen kein Mangel. Wie du Akku und Antrieb richtig pflegst, zeigt der Ratgeber [E-Bike Pflege & Wartung](/ratgeber/e-bike-pflege-wartung/).',
        ],
      },
      {
        heading: 'Einen Mangel melden in vier Schritten',
        content: [
          'Erstens: Schreibe uns eine E-Mail über die Seite [Kontakt](/kontakt/) mit deiner Bestellnummer. Zweitens: Beschreibe kurz, was nicht funktioniert und wann es aufgefallen ist. Drittens: Hänge Fotos an, bei einem Display-Fehler auch ein Foto der Anzeige. Viertens: Wir melden uns mit dem weiteren Vorgehen.',
          'Je genauer Beschreibung und Fotos sind, desto schneller lässt sich der Fall einordnen. Feste Bearbeitungszeiten versprechen wir nicht, weil sie vom Fehler und vom Hersteller abhängen.',
        ],
      },
      {
        heading: 'Direkt nach der Lieferung prüfen',
        content: [
          'Schau dir Karton und Rad direkt bei der Übergabe an und mache Fotos, wenn die Verpackung beschädigt ist. Wie die Lieferung per Spedition abläuft, beschreibt der Ratgeber [E-Bike Lieferung & Versand](/ratgeber/e-bike-lieferung-versand/).',
          'Ein Transportschaden ist die häufigste Ursache für Reklamationen bei sperrigen Rädern. Meldest du ihn sofort mit Fotos, lässt sich der Fall am einfachsten klären.',
        ],
      },
      {
        heading: 'Mit dem richtigen Rad starten',
        content: [
          'Die beste Garantie ist ein Rad, das zu dir passt. Die [Größenberatung](/groessenberatung/) hilft bei der Rahmenhöhe, und die [Kaufberatung](/ratgeber/e-bike-kaufberatung/) bei der Wahl des Typs. Wer unsicher ist, fordert unten ein kostenloses, unverbindliches Angebot an.',
          'Bezahlt wird vor dem Versand per Banküberweisung oder Krypto, mit 10 % Rabatt auf den Warenkorb bei Krypto. Die Details stehen unter [Zahlungsarten](/zahlungsarten/).',
        ],
      },
    ],
    sectionsEn: [
      {
        heading: 'Two years of statutory warranty',
        content: [
          'Every e-bike in the shop is new. For new goods the statutory warranty in Germany is two years from delivery. If a defect that already existed at handover shows up in that time, you are entitled to repair or replacement.',
          'If the repair fails you may, under the legal conditions, withdraw from the purchase or reduce the price. This right applies to every payment method and comes in addition to the [right of withdrawal](/en/guides/return-e-bike/) in the first 14 days.',
        ],
      },
      {
        heading: 'Manufacturer guarantee on top',
        content: [
          'Many manufacturers and motor suppliers add their own guarantee on the frame, motor or battery. Scope and duration vary by manufacturer and model, and the terms are in the documents delivered with the bike. Check them when you unpack and keep them with the invoice.',
          'The manufacturer guarantee supplements the statutory warranty and does not replace it. If your battery or motor fails, you can always rely on your statutory rights too. More on the makes is in the guide [Best e-bike brands compared](/en/guides/best-e-bike-brands/).',
        ],
      },
      {
        heading: 'What counts as a defect and what does not',
        content: [
          'A defect exists if the bike was not right at handover, for example a fault in the motor, the electronics or the frame. Transport damage belongs here too and should be reported right after delivery.',
          'Normal wear, for example on tyres, brake pads, chain or brake discs, as well as damage from improper use or missing maintenance, is not a defect. How to look after battery and drive is covered in the guide [E-bike care & maintenance](/en/guides/care-and-maintenance/).',
        ],
      },
      {
        heading: 'Reporting a defect in four steps',
        content: [
          'First, email us through the [contact](/en/contact/) page with your order number. Second, briefly describe what does not work and when you noticed it. Third, attach photos, and for a display error a photo of the screen. Fourth, we get back to you with the next steps.',
          'The more precise the description and photos, the faster the case can be assessed. We do not promise fixed processing times, because they depend on the fault and the manufacturer.',
        ],
      },
      {
        heading: 'Check on delivery',
        content: [
          'Look at the box and the bike at handover and take photos if the packaging is damaged. How the freight delivery works is described in the guide [E-bike delivery & shipping](/en/guides/e-bike-delivery/).',
          'Transport damage is the most common cause of complaints for bulky bikes. If you report it straight away with photos, the case is easiest to settle.',
        ],
      },
      {
        heading: 'Start with the right bike',
        content: [
          'The best guarantee is a bike that suits you. The [size guide](/en/size-guide/) helps with frame height, and the [buying guide](/en/guides/e-bike-buying-guide/) with choosing the type. If you are unsure, request a free, non-binding quote below.',
          'You pay before dispatch by bank transfer or crypto, with 10% off the cart for crypto. The details are on the [payment methods](/en/payment-methods/) page.',
        ],
      },
    ],
    products: ['cube-nuride-hybrid-performance-720', 'winora-tria-x7-wtbr1', 'haibike-trekking-3-htbu1'],
    faqDe: [
      ['Wie lange gilt die Gewährleistung auf ein neues E-Bike?', 'Bei neuen Waren beträgt die gesetzliche Gewährleistung in Deutschland zwei Jahre ab Lieferung.'],
      ['Was ist der Unterschied zwischen Gewährleistung und Garantie?', 'Die Gewährleistung ist gesetzlich vorgeschrieben und richtet sich an den Verkäufer. Die Garantie ist eine freiwillige Zusage des Herstellers, etwa auf Rahmen, Motor oder Akku, und ergänzt die Gewährleistung.'],
      ['Ist ein verschlissener Reifen oder Bremsbelag ein Mangel?', 'Nein. Normaler Verschleiß an Reifen, Bremsbelägen, Kette oder Bremsscheiben ist kein Mangel im Sinne der Gewährleistung.'],
      ['Wie melde ich einen Mangel?', 'Schreibe uns eine E-Mail mit Bestellnummer, einer kurzen Beschreibung und Fotos. Wir melden uns mit dem weiteren Vorgehen.'],
      ['Was passiert bei einem Transportschaden?', 'Melde ihn so schnell wie möglich per E-Mail mit Bestellnummer und Fotos. Wir klären den Fall und finden eine Lösung.'],
      ['Wo finde ich die Bedingungen der Herstellergarantie?', 'In den Unterlagen, die dem Rad beiliegen. Umfang und Dauer unterscheiden sich je nach Hersteller und Modell.'],
    ],
    faqEn: [
      ['How long does the warranty on a new e-bike last?', 'For new goods the statutory warranty in Germany is two years from delivery.'],
      ['What is the difference between warranty and guarantee?', 'The warranty is required by law and is owed by the seller. The guarantee is a voluntary promise from the manufacturer, for example on the frame, motor or battery, and supplements the warranty.'],
      ['Is a worn tyre or brake pad a defect?', 'No. Normal wear on tyres, brake pads, chain or brake discs is not a defect under the warranty.'],
      ['How do I report a defect?', 'Email us with your order number, a short description and photos. We get back to you with the next steps.'],
      ['What happens if the bike is damaged in transit?', 'Report it as soon as possible by email with your order number and photos. We look into it and find a solution.'],
      ['Where do I find the manufacturer guarantee terms?', 'In the documents delivered with the bike. Scope and duration vary by manufacturer and model.'],
    ],
    quote: true,
    related: [L.all, L.u3000, L.trekkingCat, L.bosch, L.size, L.ship, L.pay, L.returns, L.withdraw, L.warranty, L.contact, L.faq, L.buying, L.online, L.quoteGuide, L.deliveryGuide, L.returnGuide, L.careGuide, L.batteryGuide, L.brandGuide],
  },
  {
    id: 'e-gravelbike-e-rennrad',
    slugDe: 'e-gravelbike-e-rennrad',
    slugEn: 'electric-gravel-road-bikes',
    categoryDe: 'Vergleich',
    categoryEn: 'Comparison',
    titleDe: 'E-Gravelbike & E-Rennrad: 11 Modelle',
    titleEn: 'E-Gravel & E-Road Bikes: 11 Models',
    summaryDe: 'Alle 11 E-Gravelbikes und E-Rennräder im Shop im Vergleich: 7 Cube Nuroad und 4 Canyon Endurace von 3.999 € bis 9.999 € mit Motor, Akku und Gewicht.',
    summaryEn: 'All 11 electric gravel and road bikes in the shop compared: 7 Cube Nuroad and 4 Canyon Endurace from €3,999 to €9,999, with motor, battery and weight.',
    images: {
      dir: 'e-gravelbike-e-rennrad',
      heroAltDe: 'Radfahrer auf einem Schotterweg mit Rennlenker-Rad bei bedecktem Himmel',
      heroAltEn: 'Cyclist riding a drop-bar bike on a muddy gravel road under an overcast sky',
      inline: [
        {
          after: 2,
          altDe: 'Rennradfahrer auf einer kurvigen Asphaltstraße',
          altEn: 'Road cyclist on a curving paved road',
        },
        {
          after: 4,
          altDe: 'Radfahrer mit Gepäck auf einem Schotterweg im nebligen Wald',
          altEn: 'Cyclist with luggage on a gravel road through a foggy forest',
        },
      ],
    },
    keyTakeawaysDe: [
      'Im Shop gibt es 11 sportliche Räder mit Rennlenker: 7 E-Gravelbikes von Cube (3.999 € bis 5.999 €) und 4 E-Rennräder von Canyon (3.999 € bis 9.999 €).',
      'Das Cube Nuroad hat den Bosch Performance SX mit bis zu 60 Nm und einen 400-Wh-Akku. Das Canyon Endurace:ONfly setzt auf den TQ HPR40 mit 40 Nm und 292 Wh.',
      'Die Canyon-Räder wiegen laut Hersteller zwischen 9,86 kg und 12,1 kg, das Cube Nuroad Race 400X 13,7 kg. Alle haben einen Carbonrahmen.',
      'Gravel für Schotter, Wald und Gepäck, Rennrad für Asphalt und Tempo. Fordere unten ein kostenloses Angebot an, wenn du dich nicht entscheiden kannst.',
    ],
    keyTakeawaysEn: [
      'The shop has 11 sporty drop-bar bikes: 7 electric gravel bikes from Cube (€3,999 to €5,999) and 4 electric road bikes from Canyon (€3,999 to €9,999).',
      'The Cube Nuroad has the Bosch Performance SX with up to 60 Nm and a 400 Wh battery. The Canyon Endurace:ONfly uses the TQ HPR40 with 40 Nm and 292 Wh.',
      'According to the manufacturer the Canyon bikes weigh between 9.86 kg and 12.1 kg, and the Cube Nuroad Race 400X weighs 13.7 kg. All have a carbon frame.',
      'Gravel for dirt roads, forest and luggage, road bike for tarmac and speed. Request a free quote below if you cannot decide.',
    ],
    noteDe: 'Stand: Dezember 2026. Preise, Motoren, Akkus und Gewichte stammen aus dem Katalog, Gewichte sind Herstellerangaben. Die Reichweite hängt von Fahrer, Strecke und Unterstützungsstufe ab.',
    noteEn: 'As of December 2026. Prices, motors, batteries and weights come from the catalogue, and weights are manufacturer data. Range depends on rider, route and assist level.',
    sectionsDe: [
      {
        heading: 'Gravelbike oder Rennrad: der Unterschied',
        content: [
          'Beide Räder haben einen Rennlenker, aber sie sind für unterschiedliche Wege gebaut. Ein [E-Gravelbike](/e-bikes/e-gravelbikes/) hat breitere Reifen, kommt mit Schotter und Waldwegen klar und nimmt Gepäck auf. Ein [E-Rennrad](/e-bikes/e-rennraeder/) ist auf Asphalt, Tempo und geringes Gewicht ausgelegt.',
          'Der Motor hilft bei beiden bis 25 km/h, wie bei jedem Pedelec. Die Rechtslage fasst der Ratgeber [E-Bike Recht in Deutschland](/ratgeber/e-bike-recht/) zusammen.',
        ],
      },
      {
        heading: 'Die 7 E-Gravelbikes von Cube',
        content: [
          'Alle sieben Modelle sind das Cube Nuroad Hybrid C:62 mit Carbonrahmen, Bosch Performance SX (bis 60 Nm) und 400-Wh-Akku, in den Größen XS bis XL. Sie unterscheiden sich in der Ausstattung: Race 400X für 3.999 €, Race 400X FE 4.199 €, EXC 400X 4.499 €, EXC 400X FE 4.699 €, SLX 400X 4.999 €, SLX 400X FE 5.199 € und SLT 400X für 5.999 €.',
          'Das Race 400X wiegt 13,7 kg und hat eine Shimano-GRX-Schaltung mit 12 Gängen, hydraulische Scheibenbremsen und 45-mm-Reifen. Der Rahmen nimmt bis zu 50 mm breite Reifen auf, sogar mit Schutzblechen, und besitzt Aufnahmen für einen Gepäckträger. Die EXC-Modelle fahren mit SRAM Rival XPLR AXS, das SLT mit SRAM Force XPLR AXS (13 Gänge) und die SLX-Modelle mit Shimano GRX Di2. Mehr zur Marke steht unter [Cube E-Bikes](/marken/cube/).',
        ],
      },
      {
        heading: 'Die 4 E-Rennräder von Canyon',
        content: [
          'Das Canyon Endurace:ONfly gibt es in vier Ausführungen: CF 6 für 3.999 € (12,1 kg, Shimano 105), CF 7 für 5.499 € (11,72 kg, Shimano 105 Di2), CF 8 für 6.999 € (10,94 kg, Shimano Ultegra Di2) und Sub 10 für 9.999 € (9,86 kg, Shimano Dura-Ace Di2). Alle haben einen Carbonrahmen, hydraulische Scheibenbremsen und sind in den Größen 2XS bis 2XL erhältlich.',
          'Der Antrieb ist der TQ HPR40 mit bis zu 40 Nm und einem 292-Wh-Akku. Er ist unauffällig und leicht, und das Rad fährt sich wie ein Rennrad mit Rückenwind. Mehr zur Marke unter [Canyon E-Bikes](/marken/canyon/).',
        ],
      },
      {
        heading: 'Motor und Akku: Kraft oder Leichtigkeit',
        content: [
          'Das Cube Nuroad bietet mit 60 Nm und 400 Wh mehr Kraft und einen größeren Akku für lange Touren und Steigungen auf losem Untergrund. Das Canyon Endurace:ONfly tauscht das gegen weniger Gewicht, mit 40 Nm und 292 Wh. Für lange Strecken kann das ein Kompromiss sein, für sportliche Ausfahrten auf Asphalt ist es oft genau richtig.',
          'Wie der Motor die Fahrweise prägt, erklärt der Ratgeber [E-Bike Motor: Mittelmotor oder Nabenmotor](/ratgeber/e-bike-motor-mittelmotor-nabenmotor/), und zur Reichweite der Ratgeber [E-Bike Akku & Reichweite](/ratgeber/e-bike-akku-reichweite/).',
        ],
      },
      {
        heading: 'Welches Rad passt zu wem?',
        content: [
          'Für gemischte Strecken, Schotter, Bikepacking und gelegentlich Gepäck passt ein Nuroad, ab 3.999 €. Für sportliche Asphaltrunden und niedriges Gewicht passt das Endurace, ab 3.999 €. Wer häufig im Gelände fährt, schaut zusätzlich auf den Ratgeber [E-Mountainbike kaufen](/ratgeber/e-mountainbike-kaufen/).',
          'Mit Preisen zwischen 3.999 € und 9.999 € ist das die sportlichste Klasse im Shop. Die Ausstattungsstufe bestimmt den Preis: Mehr Geld kauft vor allem Schaltgruppe und weniger Gewicht, beim Nuroad mit dem gleichen Motor und Akku.',
        ],
      },
      {
        heading: 'Bestellen und Passform sichern',
        content: [
          'Bei Rennlenker-Rädern entscheidet die Rahmengröße über den Fahrspaß. Nutze die [Größenberatung](/groessenberatung/) und schreibe uns über [Kontakt](/kontakt/), wenn du zwischen zwei Größen liegst. Die Lieferung per Spedition ist ab 99 € kostenlos, sonst 49 €.',
          'Du bezahlst vor dem Versand per Banküberweisung oder Krypto, mit 10 % Rabatt auf den Warenkorb bei Krypto. Dazu gilt das 14-tägige Widerrufsrecht, wie der Ratgeber [E-Bike zurückgeben](/ratgeber/e-bike-rueckgabe-widerruf/) zeigt. Oder fordere unten ein kostenloses, unverbindliches Angebot an.',
        ],
      },
    ],
    sectionsEn: [
      {
        heading: 'Gravel bike or road bike: the difference',
        content: [
          'Both have drop bars, but they are built for different roads. An [electric gravel bike](/en/e-bikes/electric-gravel-bikes/) has wider tyres, copes with gravel and forest tracks and takes luggage. An [electric road bike](/en/e-bikes/electric-road-bikes/) is built for tarmac, speed and low weight.',
          'The motor assists up to 25 km/h on both, like any pedelec. The legal situation is summarised in the guide [E-bike laws in Germany](/en/guides/e-bike-laws-germany/).',
        ],
      },
      {
        heading: 'The 7 electric gravel bikes from Cube',
        content: [
          'All seven are the Cube Nuroad Hybrid C:62 with a carbon frame, Bosch Performance SX (up to 60 Nm) and a 400 Wh battery, in sizes XS to XL. They differ in equipment: Race 400X at €3,999, Race 400X FE €4,199, EXC 400X €4,499, EXC 400X FE €4,699, SLX 400X €4,999, SLX 400X FE €5,199 and SLT 400X at €5,999.',
          'The Race 400X weighs 13.7 kg and has a 12-speed Shimano GRX group, hydraulic disc brakes and 45 mm tyres. The frame takes tyres up to 50 mm wide, even with mudguards, and has mounts for a rack. The EXC models run SRAM Rival XPLR AXS, the SLT SRAM Force XPLR AXS (13-speed) and the SLX models Shimano GRX Di2. More on the make at [Cube e-bikes](/en/brands/cube/).',
        ],
      },
      {
        heading: 'The 4 electric road bikes from Canyon',
        content: [
          'The Canyon Endurace:ONfly comes in four versions: CF 6 at €3,999 (12.1 kg, Shimano 105), CF 7 at €5,499 (11.72 kg, Shimano 105 Di2), CF 8 at €6,999 (10.94 kg, Shimano Ultegra Di2) and Sub 10 at €9,999 (9.86 kg, Shimano Dura-Ace Di2). All have a carbon frame and hydraulic disc brakes and come in sizes 2XS to 2XL.',
          'The drive is the TQ HPR40 with up to 40 Nm and a 292 Wh battery. It is discreet and light, and the bike rides like a road bike with a tailwind. More on the make at [Canyon e-bikes](/en/brands/canyon/).',
        ],
      },
      {
        heading: 'Motor and battery: power or lightness',
        content: [
          'With 60 Nm and 400 Wh the Cube Nuroad offers more power and a bigger battery for long tours and climbs on loose ground. The Canyon Endurace:ONfly trades that for less weight, with 40 Nm and 292 Wh. For long distances that can be a compromise, and for sporty rides on tarmac it is often just right.',
          'How the motor shapes the ride is explained in the guide [E-bike motor: mid-drive or hub](/en/guides/e-bike-motor-mid-drive-vs-hub/), and range in the guide [E-bike battery & range](/en/guides/battery-and-range/).',
        ],
      },
      {
        heading: 'Which bike suits whom?',
        content: [
          'For mixed routes, gravel, bikepacking and the occasional load, a Nuroad fits, from €3,999. For sporty tarmac rides and low weight, the Endurace fits, from €3,999. If you ride off-road a lot, also look at the guide [Buy an electric mountain bike](/en/guides/buy-electric-mountain-bike/).',
          'With prices between €3,999 and €9,999 this is the sportiest class in the shop. The equipment level sets the price: more money mainly buys the groupset and less weight, and on the Nuroad the motor and battery stay the same.',
        ],
      },
      {
        heading: 'Order and get the fit right',
        content: [
          'On drop-bar bikes the frame size decides how much you enjoy riding. Use the [size guide](/en/size-guide/) and write to us via [contact](/en/contact/) if you are between two sizes. Freight delivery is free from €99, otherwise €49.',
          'You pay before dispatch by bank transfer or crypto, with 10% off the cart for crypto. The 14-day right of withdrawal applies as well, as the guide [Returning an e-bike](/en/guides/return-e-bike/) shows. Or request a free, non-binding quote below.',
        ],
      },
    ],
    products: ['cube-nuroad-hybrid-c62-race-400x', 'cube-nuroad-hybrid-c-62-exc-400x', 'canyon-endurace-onfly-cf-6'],
    faqDe: [
      ['Wie viele E-Gravelbikes und E-Rennräder gibt es im Shop?', 'Es sind 11 Modelle: 7 E-Gravelbikes (Cube Nuroad Hybrid C:62) von 3.999 € bis 5.999 € und 4 E-Rennräder (Canyon Endurace:ONfly) von 3.999 € bis 9.999 €.'],
      ['Welcher Motor steckt im Cube Nuroad?', 'Der Bosch Performance SX mit bis zu 60 Nm Drehmoment und einem 400-Wh-Akku.'],
      ['Wie schwer ist das leichteste E-Rennrad?', 'Das Canyon Endurace:ONfly Sub 10 wiegt laut Hersteller 9,86 kg. Es hat den TQ HPR40 mit 40 Nm und einen 292-Wh-Akku.'],
      ['Passen Schutzbleche und Gepäckträger ans Nuroad?', 'Der Rahmen des Cube Nuroad nimmt bis zu 50 mm breite Reifen auf, sogar mit Schutzblechen, und besitzt Aufnahmen für einen Gepäckträger.'],
      ['Wie finde ich die richtige Rahmengröße?', 'Nutze die Größenberatung. Das Nuroad gibt es in XS bis XL, das Endurace in 2XS bis 2XL. Bei Unsicherheit schreibe uns oder fordere ein Angebot an.'],
      ['Was kostet die Lieferung?', 'Die Lieferung per Spedition ist ab 99 € kostenlos, darunter kostet sie 49 €. Du bezahlst vor dem Versand per Banküberweisung oder Krypto.'],
    ],
    faqEn: [
      ['How many electric gravel and road bikes does the shop have?', 'There are 11 models: 7 electric gravel bikes (Cube Nuroad Hybrid C:62) from €3,999 to €5,999 and 4 electric road bikes (Canyon Endurace:ONfly) from €3,999 to €9,999.'],
      ['Which motor does the Cube Nuroad have?', 'The Bosch Performance SX with up to 60 Nm of torque and a 400 Wh battery.'],
      ['How heavy is the lightest electric road bike?', 'According to the manufacturer the Canyon Endurace:ONfly Sub 10 weighs 9.86 kg. It has the TQ HPR40 with 40 Nm and a 292 Wh battery.'],
      ['Do mudguards and a rack fit the Nuroad?', 'The Cube Nuroad frame takes tyres up to 50 mm wide, even with mudguards, and has mounts for a rack.'],
      ['How do I find the right frame size?', 'Use the size guide. The Nuroad comes in XS to XL, the Endurace in 2XS to 2XL. If unsure, write to us or request a quote.'],
      ['What does delivery cost?', 'Freight delivery is free from €99, below that it costs €49. You pay before dispatch by bank transfer or crypto.'],
    ],
    quote: true,
    related: [L.all, L.u3000, L.gravel, L.road, L.bosch, L.cube, L.canyon, L.size, L.ship, L.pay, L.returns, L.contact, L.buying, L.motorGuide, L.batteryGuide, L.mtbGuide, L.returnGuide, L.deliveryGuide, L.quoteGuide, L.brandGuide],
  },
];
