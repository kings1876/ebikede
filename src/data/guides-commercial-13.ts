import type { GuideArticle, GuideLink } from './guides';

// Thirteenth guide batch: one transactional post (ordering an e-bike in winter) and one commercial-investigation post (e-bikes with an 800 Wh battery).
// Same rules as guides-commercial.ts: facts come from the service pages and the catalogue, paragraphs may contain [label](path) links.
// Winter facts: battery care as in the battery guide (warm before the ride, store at about 30 to 60 % in a dry frost-free place, charge at room temperature with the original charger);
// no delivery times or winter discounts are promised.
// 800 Wh figures (catalogue, checked 24 Dec 2026): 135 models with exactly 800 Wh, 2,999 to 11,000 EUR, 45 of them up to 4,000 EUR: 52 trekking, 47 full-suspension MTBs, 28 hardtails,
// 5 cargo bikes, 2 city bikes, 1 speed pedelec; brands Cube 91, Haibike 22, Ghost 15, Winora 6, Canyon 1; motors Bosch 134, Shimano STEPS 1.

const L: Record<string, GuideLink> = {
  all: { de: '/e-bikes/', en: '/en/e-bikes/', labelDe: 'Alle E-Bikes', labelEn: 'All e-bikes' },
  u3000: { de: '/e-bikes/unter-3000-euro/', en: '/en/e-bikes/under-3000-euro/', labelDe: 'E-Bikes unter 3.000 €', labelEn: 'E-bikes under €3,000' },
  trekkingCat: { de: '/e-bikes/e-trekkingbikes/', en: '/en/e-bikes/electric-trekking-bikes/', labelDe: 'E-Trekkingbikes', labelEn: 'Electric trekking bikes' },
  city: { de: '/e-bikes/e-citybikes/', en: '/en/e-bikes/electric-city-bikes/', labelDe: 'E-Citybikes', labelEn: 'Electric city bikes' },
  hardtail: { de: '/e-bikes/e-mountainbikes/hardtail/', en: '/en/e-bikes/electric-mountain-bikes/hardtail/', labelDe: 'E-Mountainbikes Hardtail', labelEn: 'Hardtail e-mountain bikes' },
  fully: { de: '/e-bikes/e-mountainbikes/fully/', en: '/en/e-bikes/electric-mountain-bikes/full-suspension/', labelDe: 'E-Mountainbikes Fully', labelEn: 'Full-suspension e-mountain bikes' },
  bosch: { de: '/e-bikes/antrieb/bosch/', en: '/en/e-bikes/motor/bosch/', labelDe: 'E-Bikes mit Bosch-Motor', labelEn: 'E-bikes with Bosch motor' },
  accLight: { de: '/zubehoer/beleuchtung/', en: '/en/accessories/lights/', labelDe: 'Beleuchtung', labelEn: 'Lights' },
  accCharger: { de: '/zubehoer/ladegeraete/', en: '/en/accessories/chargers/', labelDe: 'Ladegeräte', labelEn: 'Chargers' },
  size: { de: '/groessenberatung/', en: '/en/size-guide/', labelDe: 'Rahmengrößen-Rechner', labelEn: 'Frame size calculator' },
  ship: { de: '/versand/', en: '/en/shipping/', labelDe: 'Versand & Lieferung', labelEn: 'Shipping & delivery' },
  pay: { de: '/zahlungsarten/', en: '/en/payment-methods/', labelDe: 'Zahlungsarten & 10 % Krypto-Rabatt', labelEn: 'Payment methods & 10% crypto discount' },
  returns: { de: '/rueckgabe/', en: '/en/returns/', labelDe: 'Rückgabe & Widerruf', labelEn: 'Returns & withdrawal' },
  warranty: { de: '/garantie/', en: '/en/warranty/', labelDe: 'Garantie & Gewährleistung', labelEn: 'Warranty' },
  contact: { de: '/kontakt/', en: '/en/contact/', labelDe: 'Kontakt', labelEn: 'Contact' },
  faq: { de: '/faq/', en: '/en/faq/', labelDe: 'Häufige Fragen', labelEn: 'FAQ' },
  cube: { de: '/marken/cube/', en: '/en/brands/cube/', labelDe: 'Cube E-Bikes', labelEn: 'Cube e-bikes' },
  haibike: { de: '/marken/haibike/', en: '/en/brands/haibike/', labelDe: 'Haibike E-Bikes', labelEn: 'Haibike e-bikes' },
  buying: { de: '/ratgeber/e-bike-kaufberatung/', en: '/en/guides/e-bike-buying-guide/', labelDe: 'E-Bike Kaufberatung', labelEn: 'E-bike buying guide' },
  online: { de: '/ratgeber/e-bike-online-kaufen/', en: '/en/guides/buy-e-bike-online/', labelDe: 'E-Bike online kaufen', labelEn: 'Buy an e-bike online' },
  quoteGuide: { de: '/ratgeber/e-bike-angebot-anfordern/', en: '/en/guides/request-e-bike-quote/', labelDe: 'E-Bike Angebot anfordern', labelEn: 'Request an e-bike quote' },
  deliveryGuide: { de: '/ratgeber/e-bike-lieferung-versand/', en: '/en/guides/e-bike-delivery/', labelDe: 'E-Bike Lieferung & Versand', labelEn: 'E-bike delivery & shipping' },
  returnGuide: { de: '/ratgeber/e-bike-rueckgabe-widerruf/', en: '/en/guides/return-e-bike/', labelDe: 'E-Bike zurückgeben: Widerruf & Rückgabe', labelEn: 'Returning an e-bike: withdrawal steps' },
  sizeGuide: { de: '/ratgeber/e-bike-rahmengroesse-bestellen/', en: '/en/guides/e-bike-frame-size-order/', labelDe: 'E-Bike Rahmengröße richtig bestellen', labelEn: 'E-bike frame size: order the right one' },
  accGuide: { de: '/ratgeber/e-bike-zubehoer-bestellen/', en: '/en/guides/order-e-bike-accessories/', labelDe: 'E-Bike Zubehör bestellen', labelEn: 'Order e-bike accessories' },
  brandGuide: { de: '/ratgeber/beste-e-bike-marken/', en: '/en/guides/best-e-bike-brands/', labelDe: 'Beste E-Bike Marken im Vergleich', labelEn: 'Best e-bike brands compared' },
  batteryGuide: { de: '/ratgeber/e-bike-akku-reichweite/', en: '/en/guides/battery-and-range/', labelDe: 'Akku & Reichweite', labelEn: 'Battery & range' },
  careGuide: { de: '/ratgeber/e-bike-pflege-wartung/', en: '/en/guides/care-and-maintenance/', labelDe: 'Pflege & Wartung', labelEn: 'Care & maintenance' },
  motorGuide: { de: '/ratgeber/e-bike-motor-mittelmotor-nabenmotor/', en: '/en/guides/e-bike-motor-mid-drive-vs-hub/', labelDe: 'E-Bike Motor: Mittelmotor oder Nabenmotor', labelEn: 'E-bike motor: mid-drive or hub' },
  mtbGuide: { de: '/ratgeber/e-mountainbike-kaufen/', en: '/en/guides/buy-electric-mountain-bike/', labelDe: 'E-Mountainbike kaufen', labelEn: 'Buy an electric mountain bike' },
  trekkingGuide: { de: '/ratgeber/trekking-e-bike-kaufen/', en: '/en/guides/buy-trekking-e-bike/', labelDe: 'Trekking E-Bike kaufen', labelEn: 'Buy a trekking e-bike' },
  cargoGuide: { de: '/ratgeber/e-lastenrad-kaufen/', en: '/en/guides/buy-electric-cargo-bike/', labelDe: 'E-Lastenrad kaufen', labelEn: 'Buy a cargo e-bike' },
  commuterGuide: { de: '/ratgeber/e-bike-pendler-kaufen/', en: '/en/guides/buy-commuter-e-bike/', labelDe: 'E-Bike für Pendler', labelEn: 'E-bike for commuters' },
};

export const COMMERCIAL_GUIDES_13: GuideArticle[] = [
  {
    id: 'e-bike-im-winter-bestellen',
    slugDe: 'e-bike-im-winter-bestellen',
    slugEn: 'order-e-bike-in-winter',
    categoryDe: 'Kaufen',
    categoryEn: 'Buying',
    titleDe: 'E-Bike im Winter kaufen & bestellen',
    titleEn: 'Buying an E-Bike in Winter',
    summaryDe: 'E-Bike im Winter online bestellen: was bei Lieferung, Akku und erster Fahrt zählt, wie Widerruf und Zahlung laufen und wie du im Frühjahr startklar bist.',
    summaryEn: 'Ordering an e-bike online in winter: what matters for delivery, battery and first ride, how withdrawal and payment work and how to be ready for spring.',
    images: {
      dir: 'e-bike-im-winter-bestellen',
      heroAltDe: 'Radfahrer mit Helm fährt auf einem verschneiten Weg im Sonnenlicht',
      heroAltEn: 'A cyclist with a helmet riding along a snowy track in sunlight',
      inline: [
        { after: 2, altDe: 'Fahrrad mit breiten Reifen steht neben einer Bank im Schnee', altEn: 'A fat-tyre bike standing next to a bench in the snow' },
        { after: 4, altDe: 'Person fährt bei Schneefall mit dem Fahrrad durch eine Straße', altEn: 'A person cycling along a street in falling snow' },
      ],
    },
    keyTakeawaysDe: [
      'Du kannst ein E-Bike auch im Winter bestellen und hast es dann zum Saisonstart bereit. Die Lieferung per Spedition ist ab 99 € kostenlos.',
      'Lade und lagere den Akku im Warmen und Trockenen. Bei längerer Pause sind etwa 30 bis 60 % Ladung richtig.',
      'Das 14-tägige Widerrufsrecht gilt auch im Winter, prüfe das Rad deshalb direkt nach der Lieferung.',
      'Bezahlt wird vor dem Versand per Banküberweisung oder Krypto, mit 10 % Rabatt auf den Warenkorb bei Krypto.',
    ],
    keyTakeawaysEn: [
      'You can order an e-bike in winter too and have it ready when the season starts. Freight delivery is free from €99.',
      'Charge and store the battery somewhere warm and dry. For longer breaks, a charge of about 30 to 60% is right.',
      'The 14-day right of withdrawal applies in winter as well, so check the bike right after delivery.',
      'You pay before dispatch by bank transfer or crypto, with 10% off the cart for crypto.',
    ],
    noteDe: 'Stand: Dezember 2026. Feste Lieferzeiten oder Winterrabatte sagen wir nicht zu. Die Angaben zum Akku sind allgemeine Pflegehinweise, maßgeblich ist die Anleitung des Herstellers.',
    noteEn: 'As of December 2026. We do not promise fixed delivery times or winter discounts. The battery notes are general care advice, and the manufacturer manual takes precedence.',
    sectionsDe: [
      {
        heading: 'Warum im Winter bestellen',
        content: [
          'Wer erst im Frühling sucht, beginnt die Saison mit Vergleichen statt mit Fahren. Im Winter hast du Zeit, Modelle in Ruhe zu prüfen, die Rahmengröße zu klären und das Zubehör zu wählen. Alle E-Bikes im Shop sind Neuware.',
          'Einen guten Startpunkt bieten die [Kaufberatung](/ratgeber/e-bike-kaufberatung/) und die Übersicht [alle E-Bikes](/e-bikes/). Wer täglich fährt, liest dazu den Ratgeber [E-Bike für Pendler](/ratgeber/e-bike-pendler-kaufen/).',
        ],
      },
      {
        heading: 'Größe und Modell vorab klären',
        content: [
          'Miss Körpergröße und Schrittlänge und nutze den [Rahmengrößen-Rechner](/groessenberatung/). Wie du die Angaben liest, erklärt der Ratgeber [E-Bike Rahmengröße richtig bestellen](/ratgeber/e-bike-rahmengroesse-bestellen/).',
          'Für den Winteralltag zählen vor allem Licht, Schutzbleche und ein ausreichend großer Akku. Welche Teile es dazu im Shop gibt, zeigt der Ratgeber [E-Bike Zubehör bestellen](/ratgeber/e-bike-zubehoer-bestellen/), Leuchten stehen unter [Beleuchtung](/zubehoer/beleuchtung/).',
        ],
      },
      {
        heading: 'Lieferung bei kalter Witterung',
        content: [
          'Die Spedition liefert das Rad fahrfertig montiert an deine Tür. Ab 99 € ist der Versand kostenlos, darunter kostet er 49 €. Der Ratgeber [E-Bike Lieferung & Versand](/ratgeber/e-bike-lieferung-versand/) beschreibt den Ablauf.',
          'Schau dir Karton und Rad direkt bei der Übergabe an. War der Akku auf dem Transport kalt, lass ihn vor dem ersten Laden auf Zimmertemperatur kommen.',
        ],
      },
      {
        heading: 'Akku im Winter richtig behandeln',
        content: [
          'Kälte kann die Reichweite spürbar verringern. Lass den Akku vor der Fahrt im Warmen und setze ihn erst kurz vor dem Start ein. Lade ihn bei Zimmertemperatur mit dem Original-Ladegerät, mehr unter [Ladegeräte](/zubehoer/ladegeraete/).',
          'Fährst du länger nicht, lagere den Akku trocken und frostfrei bei etwa 30 bis 60 % Ladung und kontrolliere den Stand alle paar Monate. Die Details stehen im Ratgeber [Akku & Reichweite](/ratgeber/e-bike-akku-reichweite/) und im Ratgeber [Pflege & Wartung](/ratgeber/e-bike-pflege-wartung/).',
        ],
      },
      {
        heading: 'Widerruf und Garantie',
        content: [
          'Du hast 14 Tage Widerrufsrecht, die Rücksendung eines sperrigen Fahrrads kostet pauschal 79 € innerhalb Deutschlands. Prüfe das Rad deshalb bald nach der Lieferung, auch wenn die Saison erst später beginnt. Wie es geht, zeigt der Ratgeber [E-Bike zurückgeben](/ratgeber/e-bike-rueckgabe-widerruf/).',
          'Für neue E-Bikes gelten zwei Jahre gesetzliche Gewährleistung ab Lieferung, mehr auf der Seite [Garantie](/garantie/).',
        ],
      },
      {
        heading: 'Jetzt bestellen oder Angebot anfordern',
        content: [
          'Du bezahlst vor dem Versand per Banküberweisung oder Krypto, mit 10 % Rabatt auf den Warenkorb bei Krypto. Die Details stehen unter [Zahlungsarten](/zahlungsarten/).',
          'Noch unsicher? Fordere unten ein kostenloses, unverbindliches Angebot an und nenne Körpergröße, Strecke und Budget. Wie das abläuft, erklärt der Ratgeber [E-Bike Angebot anfordern](/ratgeber/e-bike-angebot-anfordern/).',
        ],
      },
    ],
    sectionsEn: [
      {
        heading: 'Why order in winter',
        content: [
          'If you only start looking in spring, the season begins with comparing instead of riding. In winter you have time to check models calmly, settle the frame size and choose accessories. Every e-bike in the shop is new.',
          'Good starting points are the [buying guide](/en/guides/e-bike-buying-guide/) and the overview of [all e-bikes](/en/e-bikes/). If you ride daily, also read the guide [E-bike for commuters](/en/guides/buy-commuter-e-bike/).',
        ],
      },
      {
        heading: 'Settle size and model first',
        content: [
          'Measure your height and inseam and use the [frame size calculator](/en/size-guide/). How to read the labels is explained in the guide [E-bike frame size: order the right one](/en/guides/e-bike-frame-size-order/).',
          'For winter days, lights, mudguards and a big enough battery count most. Which parts the shop offers is shown in the guide [Order e-bike accessories](/en/guides/order-e-bike-accessories/), and lamps are under [lights](/en/accessories/lights/).',
        ],
      },
      {
        heading: 'Delivery in cold weather',
        content: [
          'The freight carrier brings the bike assembled and ready to ride to your door. Shipping is free from €99, below that it costs €49. The guide [E-bike delivery & shipping](/en/guides/e-bike-delivery/) describes the process.',
          'Look at the box and the bike right at handover. If the battery was cold in transit, let it reach room temperature before charging it for the first time.',
        ],
      },
      {
        heading: 'Treat the battery right in winter',
        content: [
          'Cold can noticeably reduce range. Keep the battery warm before the ride and insert it just before you set off. Charge it at room temperature with the original charger, more under [chargers](/en/accessories/chargers/).',
          'If you will not ride for a while, store the battery dry and frost-free at about 30 to 60% charge and check the level every few months. Details are in the guides [Battery & range](/en/guides/battery-and-range/) and [Care & maintenance](/en/guides/care-and-maintenance/).',
        ],
      },
      {
        heading: 'Withdrawal and warranty',
        content: [
          'You have a 14-day right of withdrawal, and returning a bulky bicycle costs a flat €79 within Germany. So check the bike soon after delivery, even if your season starts later. How it works is shown in the guide [Returning an e-bike](/en/guides/return-e-bike/).',
          'New e-bikes come with two years of statutory warranty from delivery, more on the [warranty](/en/warranty/) page.',
        ],
      },
      {
        heading: 'Order now or request a quote',
        content: [
          'You pay before dispatch by bank transfer or crypto, with 10% off the cart for crypto. The details are on the [payment methods](/en/payment-methods/) page.',
          'Still unsure? Request a free, non-binding quote below and state your height, route and budget. How that works is explained in the guide [Request an e-bike quote](/en/guides/request-e-bike-quote/).',
        ],
      },
    ],
    products: ['winora-tria-x7-wtbr1', 'cube-nuride-hybrid-performance-720', 'cube-touring-hybrid-pro-800'],
    faqDe: [
      ['Kann ich im Winter ein E-Bike bestellen?', 'Ja. Du bestellst online, bezahlst vor dem Versand, und eine Spedition liefert das Rad an deine Tür.'],
      ['Gibt es feste Lieferzeiten im Winter?', 'Wir sagen keine festen Lieferzeiten zu. Wenn du einen Termin brauchst, schreibe uns vor der Bestellung.'],
      ['Verliert der Akku bei Kälte Reichweite?', 'Kälte kann die Reichweite verringern. Lass den Akku vor der Fahrt im Warmen und setze ihn erst kurz vor dem Start ein.'],
      ['Wie lagere ich den Akku, wenn ich nicht fahre?', 'Trocken und frostfrei bei etwa 30 bis 60 % Ladung, mit gelegentlicher Kontrolle des Ladestands.'],
      ['Gilt das Widerrufsrecht auch im Winter?', 'Ja, du hast 14 Tage. Die Rücksendung eines sperrigen Fahrrads kostet pauschal 79 € innerhalb Deutschlands.'],
      ['Was kostet der Versand?', 'Die Lieferung per Spedition ist ab 99 € kostenlos, darunter kostet sie 49 €.'],
    ],
    faqEn: [
      ['Can I order an e-bike in winter?', 'Yes. You order online, pay before dispatch, and a freight carrier delivers the bike to your door.'],
      ['Are there fixed delivery times in winter?', 'We do not promise fixed delivery times. If you need a date, write to us before ordering.'],
      ['Does the battery lose range in the cold?', 'Cold can reduce range. Keep the battery warm before the ride and insert it just before you set off.'],
      ['How do I store the battery when I am not riding?', 'Dry and frost-free at about 30 to 60% charge, checking the level now and then.'],
      ['Does the right of withdrawal apply in winter?', 'Yes, you have 14 days. Returning a bulky bicycle costs a flat €79 within Germany.'],
      ['What does shipping cost?', 'Freight delivery is free from €99, below that it costs €49.'],
    ],
    quote: true,
    related: [L.all, L.u3000, L.trekkingCat, L.city, L.accLight, L.accCharger, L.size, L.ship, L.pay, L.returns, L.warranty, L.contact, L.faq, L.buying, L.sizeGuide, L.accGuide, L.batteryGuide, L.careGuide, L.quoteGuide, L.commuterGuide],
  },
  {
    id: 'e-bike-800-wh-akku',
    slugDe: 'e-bike-800-wh-akku',
    slugEn: '800-wh-battery-e-bikes',
    categoryDe: 'Vergleich',
    categoryEn: 'Comparison',
    titleDe: 'E-Bike mit 800-Wh-Akku: 135 Modelle',
    titleEn: '800 Wh E-Bikes: 135 Models Compared',
    summaryDe: '135 E-Bikes mit 800-Wh-Akku von 2.999 € bis 11.000 € im Vergleich: Trekking, Fully, Hardtail, Lastenrad und City, mit Marken, Motoren und Preisen.',
    summaryEn: '135 e-bikes with an 800 Wh battery from €2,999 to €11,000 compared: trekking, full suspension, hardtail, cargo and city, with makes, motors and prices.',
    images: {
      dir: 'e-bike-800-wh-akku',
      heroAltDe: 'Radfahrer auf einer kurvigen Straße durch einen Wald',
      heroAltEn: 'A cyclist on a winding road through a forest',
      inline: [
        { after: 2, altDe: 'Silhouette eines Mountainbikers in der Abenddämmerung vor Bergen', altEn: 'Silhouette of a mountain biker at dusk in front of mountains' },
        { after: 4, altDe: 'Person mit Mountainbike blickt von einem Felsen über eine Berglandschaft', altEn: 'A person with a mountain bike looking over a mountain landscape from a rock' },
      ],
    },
    keyTakeawaysDe: [
      '135 Modelle im Shop haben einen 800-Wh-Akku: 52 Trekkingräder, 47 Fullys, 28 Hardtails, 5 Lastenräder, 2 Cityräder und 1 S-Pedelec.',
      'Die Preise reichen von 2.999 € bis 11.000 €, 45 Modelle kosten höchstens 4.000 €.',
      'Die größten Marken sind Cube (91 Modelle), Haibike (22) und Ghost (15). 134 der 135 Räder haben einen Bosch-Motor.',
      'Mehr Wattstunden bedeuten mehr Reichweite, aber auch mehr Gewicht. Fordere unten ein kostenloses Angebot an, wenn du unsicher bist.',
    ],
    keyTakeawaysEn: [
      '135 models in the shop have an 800 Wh battery: 52 trekking bikes, 47 full-suspension bikes, 28 hardtails, 5 cargo bikes, 2 city bikes and 1 speed pedelec.',
      'Prices run from €2,999 to €11,000, and 45 models cost €4,000 or less.',
      'The biggest makes are Cube (91 models), Haibike (22) and Ghost (15). 134 of the 135 bikes have a Bosch motor.',
      'More watt-hours mean more range but also more weight. Request a free quote below if you are unsure.',
    ],
    noteDe: 'Stand: Dezember 2026. Modelle, Preise, Motoren und Akkus stammen aus dem Katalog. Die Reichweite hängt von Fahrer, Strecke, Wetter und Unterstützungsstufe ab.',
    noteEn: 'As of December 2026. Models, prices, motors and batteries come from the catalogue. Range depends on rider, route, weather and assist level.',
    sectionsDe: [
      {
        heading: 'Was 800 Wh bedeuten',
        content: [
          'Die Wattstunden (Wh) geben an, wie viel Energie der Akku speichert. Ein 800-Wh-Akku gehört zu den großen Größen im Shop und lohnt sich für lange Touren, Steigungen, Gepäck und Winterfahrten.',
          'Eine feste Reichweite lässt sich daraus nicht ableiten. Wie Fahrer, Strecke und Stufe sie beeinflussen, erklärt der Ratgeber [E-Bike Akku & Reichweite](/ratgeber/e-bike-akku-reichweite/).',
        ],
      },
      {
        heading: '52 Trekkingräder mit 800 Wh',
        content: [
          'Die größte Gruppe sind die [Trekkingräder](/e-bikes/e-trekkingbikes/). Los geht es mit dem Cube Touring Hybrid Pro 800 für 2.999 €, die Spanne reicht bis 6.499 €. Sie passen zu Alltag, Pendeln und Radreisen.',
          'Worauf es bei der Wahl ankommt, zeigt der Ratgeber [Trekking E-Bike kaufen](/ratgeber/trekking-e-bike-kaufen/).',
        ],
      },
      {
        heading: '47 Fullys und 28 Hardtails',
        content: [
          'Im Gelände hast du die Wahl zwischen [Fully](/e-bikes/e-mountainbikes/fully/) und [Hardtail](/e-bikes/e-mountainbikes/hardtail/). Die Fullys beginnen beim Cube Stereo Hybrid ONE22 Pro 800 für 3.699 € und reichen bis 11.000 €. Die Hardtails beginnen beim Cube Reaction Hybrid Pro 800 für 3.199 € und reichen bis 4.999 €.',
          'Den Unterschied der beiden Bauarten erklärt der Ratgeber [E-Mountainbike kaufen](/ratgeber/e-mountainbike-kaufen/).',
        ],
      },
      {
        heading: 'Lastenrad, City und S-Pedelec',
        content: [
          'Bei den Lastenrädern gibt es 5 Modelle mit 800 Wh, ab dem Cube Longtail Hybrid 800 für 3.899 €, mehr im Ratgeber [E-Lastenrad kaufen](/ratgeber/e-lastenrad-kaufen/). Bei den [Cityrädern](/e-bikes/e-citybikes/) sind es zwei Winora-Sinus-Modelle für 5.699 € und 6.299 €.',
          'Das einzige S-Pedelec mit 800 Wh ist das Cube Kathmandu Hybrid 45 800 für 4.999 €. Es unterstützt bis 45 km/h und braucht Versicherungskennzeichen und Fahrerlaubnis.',
        ],
      },
      {
        heading: 'Marken und Motoren',
        content: [
          '91 der 135 Räder kommen von [Cube](/marken/cube/), 22 von [Haibike](/marken/haibike/), 15 von Ghost, 6 von Winora und 1 von Canyon. 134 haben einen [Bosch-Motor](/e-bikes/antrieb/bosch/), eines Shimano STEPS.',
          'Wer die Marken abwägt, liest den Ratgeber [Beste E-Bike Marken im Vergleich](/ratgeber/beste-e-bike-marken/).',
        ],
      },
      {
        heading: 'Bestellen und Angebot anfordern',
        content: [
          'Die Lieferung per Spedition ist ab 99 € kostenlos. Du bezahlst vor dem Versand per Banküberweisung oder Krypto, mit 10 % Rabatt auf den Warenkorb bei Krypto. Es gilt das 14-tägige Widerrufsrecht, wie der Ratgeber [E-Bike zurückgeben](/ratgeber/e-bike-rueckgabe-widerruf/) zeigt.',
          'Nutze den [Rahmengrößen-Rechner](/groessenberatung/) und fordere unten ein kostenloses, unverbindliches Angebot an.',
        ],
      },
    ],
    sectionsEn: [
      {
        heading: 'What 800 Wh means',
        content: [
          'Watt-hours (Wh) state how much energy the battery stores. An 800 Wh battery is one of the large sizes in the shop and pays off for long tours, climbs, luggage and winter riding.',
          'You cannot derive a fixed range from it. How rider, route and assist level affect it is explained in the guide [E-bike battery & range](/en/guides/battery-and-range/).',
        ],
      },
      {
        heading: '52 trekking bikes with 800 Wh',
        content: [
          'The largest group are the [trekking bikes](/en/e-bikes/electric-trekking-bikes/). It starts with the Cube Touring Hybrid Pro 800 at €2,999, and the range goes up to €6,499. They suit everyday riding, commuting and touring.',
          'What to look for is shown in the guide [Buy a trekking e-bike](/en/guides/buy-trekking-e-bike/).',
        ],
      },
      {
        heading: '47 full-suspension bikes and 28 hardtails',
        content: [
          'Off road you can choose between [full suspension](/en/e-bikes/electric-mountain-bikes/full-suspension/) and [hardtail](/en/e-bikes/electric-mountain-bikes/hardtail/). Full-suspension bikes start with the Cube Stereo Hybrid ONE22 Pro 800 at €3,699 and go up to €11,000. Hardtails start with the Cube Reaction Hybrid Pro 800 at €3,199 and go up to €4,999.',
          'The difference between the two designs is explained in the guide [Buy an electric mountain bike](/en/guides/buy-electric-mountain-bike/).',
        ],
      },
      {
        heading: 'Cargo, city and speed pedelec',
        content: [
          'There are 5 cargo bikes with 800 Wh, from the Cube Longtail Hybrid 800 at €3,899, more in the guide [Buy a cargo e-bike](/en/guides/buy-electric-cargo-bike/). Among the [city bikes](/en/e-bikes/electric-city-bikes/) there are two Winora Sinus models at €5,699 and €6,299.',
          'The only speed pedelec with 800 Wh is the Cube Kathmandu Hybrid 45 800 at €4,999. It assists up to 45 km/h and needs an insurance plate and a driving licence.',
        ],
      },
      {
        heading: 'Makes and motors',
        content: [
          '91 of the 135 bikes are from [Cube](/en/brands/cube/), 22 from [Haibike](/en/brands/haibike/), 15 from Ghost, 6 from Winora and 1 from Canyon. 134 have a [Bosch motor](/en/e-bikes/motor/bosch/), and one has Shimano STEPS.',
          'If you are weighing up makes, read the guide [Best e-bike brands compared](/en/guides/best-e-bike-brands/).',
        ],
      },
      {
        heading: 'Order and request a quote',
        content: [
          'Freight delivery is free from €99. You pay before dispatch by bank transfer or crypto, with 10% off the cart for crypto. The 14-day right of withdrawal applies, as the guide [Returning an e-bike](/en/guides/return-e-bike/) shows.',
          'Use the [frame size calculator](/en/size-guide/) and request a free, non-binding quote below.',
        ],
      },
    ],
    products: ['cube-touring-hybrid-pro-800', 'cube-reaction-hybrid-pro-800', 'cube-stereo-hybrid-one22-pro-800'],
    faqDe: [
      ['Wie viele E-Bikes mit 800-Wh-Akku gibt es im Shop?', 'Es sind 135 Modelle, davon 52 Trekkingräder, 47 Fullys, 28 Hardtails, 5 Lastenräder, 2 Cityräder und 1 S-Pedelec.'],
      ['Was kostet ein E-Bike mit 800-Wh-Akku?', 'Von 2.999 € bis 11.000 €. 45 Modelle kosten höchstens 4.000 €.'],
      ['Wie weit komme ich mit 800 Wh?', 'Eine feste Zahl gibt es nicht. Die Reichweite hängt von Fahrer, Strecke, Wetter und Unterstützungsstufe ab.'],
      ['Welcher Motor ist am häufigsten?', 'Bosch: 134 der 135 Modelle haben einen Bosch-Motor, eines Shimano STEPS.'],
      ['Welches ist das günstigste Modell?', 'Das Cube Touring Hybrid Pro 800 für 2.999 €.'],
      ['Gibt es S-Pedelecs mit 800 Wh?', 'Ja, eines: das Cube Kathmandu Hybrid 45 800 für 4.999 €. Dafür brauchst du Versicherungskennzeichen und Fahrerlaubnis.'],
    ],
    faqEn: [
      ['How many e-bikes with an 800 Wh battery does the shop have?', 'There are 135 models: 52 trekking bikes, 47 full-suspension bikes, 28 hardtails, 5 cargo bikes, 2 city bikes and 1 speed pedelec.'],
      ['What does an 800 Wh e-bike cost?', 'From €2,999 to €11,000. 45 models cost €4,000 or less.'],
      ['How far can I ride on 800 Wh?', 'There is no fixed figure. Range depends on rider, route, weather and assist level.'],
      ['Which motor is most common?', 'Bosch: 134 of the 135 models have a Bosch motor, and one has Shimano STEPS.'],
      ['Which is the cheapest model?', 'The Cube Touring Hybrid Pro 800 at €2,999.'],
      ['Are there speed pedelecs with 800 Wh?', 'Yes, one: the Cube Kathmandu Hybrid 45 800 at €4,999. You need an insurance plate and a driving licence.'],
    ],
    quote: true,
    related: [L.all, L.u3000, L.trekkingCat, L.fully, L.hardtail, L.city, L.bosch, L.cube, L.haibike, L.size, L.ship, L.pay, L.returns, L.contact, L.batteryGuide, L.trekkingGuide, L.mtbGuide, L.cargoGuide, L.motorGuide, L.brandGuide],
  },
];
