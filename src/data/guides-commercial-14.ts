import type { GuideArticle, GuideLink } from './guides';

// Fourteenth guide batch: one transactional post (ordering an e-bike as a gift) and one commercial-investigation post (Cube vs Haibike).
// Same rules as guides-commercial.ts: facts come from the service pages and the catalogue, paragraphs may contain [label](path) links.
// Gift facts: no gift wrapping, vouchers or delivery dates are offered or promised.
// Brand figures (catalogue, checked 27 Dec 2026): Cube 152 models, 1,849 to 9,999 EUR, 81 up to 4,000 EUR, all Bosch, 91 with 800 Wh and 1 with 1,500 Wh
// (53 trekking, 31 full suspension, 29 hardtail, 23 city, 7 cargo, 7 gravel, 1 folding, 1 speed pedelec).
// Haibike 48 models, 2,999 to 13,000 EUR, 9 up to 4,000 EUR, 31 Bosch, 14 Yamaha, 3 Fazua, 22 with 800 Wh (18 trekking, 27 full suspension, 3 hardtail).

const L: Record<string, GuideLink> = {
  all: { de: '/e-bikes/', en: '/en/e-bikes/', labelDe: 'Alle E-Bikes', labelEn: 'All e-bikes' },
  u2000: { de: '/e-bikes/unter-2000-euro/', en: '/en/e-bikes/under-2000-euro/', labelDe: 'E-Bikes unter 2.000 €', labelEn: 'E-bikes under €2,000' },
  u3000: { de: '/e-bikes/unter-3000-euro/', en: '/en/e-bikes/under-3000-euro/', labelDe: 'E-Bikes unter 3.000 €', labelEn: 'E-bikes under €3,000' },
  trekkingCat: { de: '/e-bikes/e-trekkingbikes/', en: '/en/e-bikes/electric-trekking-bikes/', labelDe: 'E-Trekkingbikes', labelEn: 'Electric trekking bikes' },
  city: { de: '/e-bikes/e-citybikes/', en: '/en/e-bikes/electric-city-bikes/', labelDe: 'E-Citybikes', labelEn: 'Electric city bikes' },
  hardtail: { de: '/e-bikes/e-mountainbikes/hardtail/', en: '/en/e-bikes/electric-mountain-bikes/hardtail/', labelDe: 'E-Mountainbikes Hardtail', labelEn: 'Hardtail e-mountain bikes' },
  fully: { de: '/e-bikes/e-mountainbikes/fully/', en: '/en/e-bikes/electric-mountain-bikes/full-suspension/', labelDe: 'E-Mountainbikes Fully', labelEn: 'Full-suspension e-mountain bikes' },
  bosch: { de: '/e-bikes/antrieb/bosch/', en: '/en/e-bikes/motor/bosch/', labelDe: 'E-Bikes mit Bosch-Motor', labelEn: 'E-bikes with Bosch motor' },
  yamaha: { de: '/e-bikes/antrieb/yamaha/', en: '/en/e-bikes/motor/yamaha/', labelDe: 'E-Bikes mit Yamaha-Motor', labelEn: 'E-bikes with Yamaha motor' },
  accHelmet: { de: '/zubehoer/helme/', en: '/en/accessories/helmets/', labelDe: 'Helme', labelEn: 'Helmets' },
  accLock: { de: '/zubehoer/schloesser/', en: '/en/accessories/locks/', labelDe: 'Schlösser', labelEn: 'Locks' },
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
  quoteGuide: { de: '/ratgeber/e-bike-angebot-anfordern/', en: '/en/guides/request-e-bike-quote/', labelDe: 'E-Bike Angebot anfordern', labelEn: 'Request an e-bike quote' },
  deliveryGuide: { de: '/ratgeber/e-bike-lieferung-versand/', en: '/en/guides/e-bike-delivery/', labelDe: 'E-Bike Lieferung & Versand', labelEn: 'E-bike delivery & shipping' },
  returnGuide: { de: '/ratgeber/e-bike-rueckgabe-widerruf/', en: '/en/guides/return-e-bike/', labelDe: 'E-Bike zurückgeben: Widerruf & Rückgabe', labelEn: 'Returning an e-bike: withdrawal steps' },
  sizeGuide: { de: '/ratgeber/e-bike-rahmengroesse-bestellen/', en: '/en/guides/e-bike-frame-size-order/', labelDe: 'E-Bike Rahmengröße richtig bestellen', labelEn: 'E-bike frame size: order the right one' },
  accGuide: { de: '/ratgeber/e-bike-zubehoer-bestellen/', en: '/en/guides/order-e-bike-accessories/', labelDe: 'E-Bike Zubehör bestellen', labelEn: 'Order e-bike accessories' },
  brandGuide: { de: '/ratgeber/beste-e-bike-marken/', en: '/en/guides/best-e-bike-brands/', labelDe: 'Beste E-Bike Marken im Vergleich', labelEn: 'Best e-bike brands compared' },
  yamahaGuide: { de: '/ratgeber/e-bike-yamaha-motor/', en: '/en/guides/yamaha-motor-e-bike/', labelDe: 'E-Bike mit Yamaha-Motor', labelEn: 'Yamaha motor e-bikes' },
  whGuide: { de: '/ratgeber/e-bike-800-wh-akku/', en: '/en/guides/800-wh-battery-e-bikes/', labelDe: 'E-Bike mit 800-Wh-Akku', labelEn: '800 Wh battery e-bikes' },
  winterGuide: { de: '/ratgeber/e-bike-im-winter-bestellen/', en: '/en/guides/order-e-bike-in-winter/', labelDe: 'E-Bike im Winter kaufen & bestellen', labelEn: 'Buying an e-bike in winter' },
  mtbGuide: { de: '/ratgeber/e-mountainbike-kaufen/', en: '/en/guides/buy-electric-mountain-bike/', labelDe: 'E-Mountainbike kaufen', labelEn: 'Buy an electric mountain bike' },
  trekkingGuide: { de: '/ratgeber/trekking-e-bike-kaufen/', en: '/en/guides/buy-trekking-e-bike/', labelDe: 'Trekking E-Bike kaufen', labelEn: 'Buy a trekking e-bike' },
};

export const COMMERCIAL_GUIDES_14: GuideArticle[] = [
  {
    id: 'e-bike-als-geschenk-bestellen',
    slugDe: 'e-bike-als-geschenk-bestellen',
    slugEn: 'order-e-bike-as-a-gift',
    categoryDe: 'Kaufen',
    categoryEn: 'Buying',
    titleDe: 'E-Bike als Geschenk bestellen',
    titleEn: 'Order an E-Bike as a Gift',
    summaryDe: 'E-Bike verschenken: Rahmengröße klären, Überraschung planen, Lieferung, Zahlung und 14 Tage Widerruf. Mit drei Modellen ab 1.999 € und Angebot.',
    summaryEn: 'Give an e-bike as a gift: settle the frame size, plan the surprise, delivery, payment and 14-day withdrawal. Three models from €1,999 and a free quote.',
    images: {
      dir: 'e-bike-als-geschenk-bestellen',
      heroAltDe: 'Weihnachtlich geschmücktes Schaufenster mit einem Fahrrad mit roter Schleife',
      heroAltEn: 'A festive shop window with a bicycle wearing a red bow',
      inline: [
        { after: 2, altDe: 'Violettes Fahrrad zwischen Geschenken und Blumen in einem Schaufenster', altEn: 'A violet bicycle among gifts and flowers in a shop window' },
        { after: 4, altDe: 'Zwei Radfahrer mit Helm auf einer Küstenstraße', altEn: 'Two cyclists with helmets on a coastal road' },
      ],
    },
    keyTakeawaysDe: [
      'Die Rahmengröße entscheidet: Körpergröße und Schrittlänge der beschenkten Person vorab herausfinden.',
      'Die Lieferung per Spedition ist ab 99 € kostenlos, das Rad kommt fahrfertig montiert. Einen festen Liefertermin sagen wir nicht zu.',
      'Es gilt das 14-tägige Widerrufsrecht, die Rücksendung kostet pauschal 79 € innerhalb Deutschlands.',
      'Bezahlt wird vor dem Versand per Banküberweisung oder Krypto, mit 10 % Rabatt auf den Warenkorb bei Krypto.',
    ],
    keyTakeawaysEn: [
      'Frame size decides: find out the height and inseam of the person in advance.',
      'Freight delivery is free from €99 and the bike arrives assembled. We do not promise a fixed delivery date.',
      'The 14-day right of withdrawal applies, and returning costs a flat €79 within Germany.',
      'You pay before dispatch by bank transfer or crypto, with 10% off the cart for crypto.',
    ],
    noteDe: 'Stand: Dezember 2026. Wir bieten hier weder Geschenkverpackung noch feste Liefertermine an. Fragen zu einer abweichenden Lieferadresse bitte vor der Bestellung stellen.',
    noteEn: 'As of December 2026. We do not offer gift wrapping or fixed delivery dates here. Please ask about a different delivery address before ordering.',
    sectionsDe: [
      {
        heading: 'Die richtige Größe herausfinden',
        content: [
          'Ein E-Bike muss zum Körper passen. Frage nach Körpergröße und Schrittlänge oder miss beides, zum Beispiel unauffällig am vorhandenen Fahrrad. Der [Rahmengrößen-Rechner](/groessenberatung/) hilft beim Umrechnen.',
          'Wie du die Größenangaben liest, erklärt der Ratgeber [E-Bike Rahmengröße richtig bestellen](/ratgeber/e-bike-rahmengroesse-bestellen/).',
        ],
      },
      {
        heading: 'Den passenden Typ wählen',
        content: [
          'Für Stadt und Einkauf passen [E-Citybikes](/e-bikes/e-citybikes/), für Touren [E-Trekkingbikes](/e-bikes/e-trekkingbikes/), fürs Gelände ein Mountainbike. Wer das Budget eng halten will, schaut bei [E-Bikes unter 2.000 €](/e-bikes/unter-2000-euro/) und [unter 3.000 €](/e-bikes/unter-3000-euro/).',
          'Eine Orientierung gibt die [Kaufberatung](/ratgeber/e-bike-kaufberatung/).',
        ],
      },
      {
        heading: 'Überraschung oder gemeinsam aussuchen',
        content: [
          'Eine Überraschung ist schön, ein falsches Rad nicht. Wenn du unsicher bist, wählt gemeinsam aus oder kündige das Geschenk mit einer Karte an und bestellt danach zusammen.',
          'Auch Zubehör lässt sich verschenken, etwa [Helm](/zubehoer/helme/) und [Schloss](/zubehoer/schloesser/). Mehr steht im Ratgeber [E-Bike Zubehör bestellen](/ratgeber/e-bike-zubehoer-bestellen/).',
        ],
      },
      {
        heading: 'Lieferung planen',
        content: [
          'Die Spedition liefert das Rad fahrfertig montiert an die Tür. Ab 99 € ist der Versand kostenlos, darunter kostet er 49 €. Den Ablauf zeigt der Ratgeber [E-Bike Lieferung & Versand](/ratgeber/e-bike-lieferung-versand/).',
          'Plane genug Zeit vor dem Anlass ein. Brauchst du einen bestimmten Termin, frage vor der Bestellung über die [Kontaktseite](/kontakt/) nach.',
        ],
      },
      {
        heading: 'Widerruf und Garantie',
        content: [
          'Du hast 14 Tage Widerrufsrecht. Die Frist beginnt mit der Lieferung, nicht mit dem Schenken. Die Rücksendung eines sperrigen Fahrrads kostet pauschal 79 € innerhalb Deutschlands, mehr im Ratgeber [E-Bike zurückgeben](/ratgeber/e-bike-rueckgabe-widerruf/).',
          'Für neue E-Bikes gelten zwei Jahre gesetzliche Gewährleistung, siehe [Garantie](/garantie/). Bewahre die Rechnung auf.',
        ],
      },
      {
        heading: 'Bestellen oder Angebot anfordern',
        content: [
          'Bezahlt wird vor dem Versand per Banküberweisung oder Krypto, mit 10 % Rabatt auf den Warenkorb bei Krypto, siehe [Zahlungsarten](/zahlungsarten/).',
          'Nenne uns unten Körpergröße, Einsatzzweck und Budget und erhalte ein kostenloses, unverbindliches Angebot. So läuft es ab: [E-Bike Angebot anfordern](/ratgeber/e-bike-angebot-anfordern/).',
        ],
      },
    ],
    sectionsEn: [
      {
        heading: 'Find the right size',
        content: [
          'An e-bike has to fit the body. Ask for height and inseam or measure both, for example discreetly on their current bicycle. The [frame size calculator](/en/size-guide/) helps you convert them.',
          'How to read the size labels is explained in the guide [E-bike frame size: order the right one](/en/guides/e-bike-frame-size-order/).',
        ],
      },
      {
        heading: 'Choose the right type',
        content: [
          'For town and shopping, [electric city bikes](/en/e-bikes/electric-city-bikes/) fit, for tours [electric trekking bikes](/en/e-bikes/electric-trekking-bikes/), for off road a mountain bike. To keep the budget tight, look at [e-bikes under €2,000](/en/e-bikes/under-2000-euro/) and [under €3,000](/en/e-bikes/under-3000-euro/).',
          'The [buying guide](/en/guides/e-bike-buying-guide/) gives an overview.',
        ],
      },
      {
        heading: 'Surprise or choose together',
        content: [
          'A surprise is lovely, the wrong bike is not. If you are unsure, choose together, or announce the gift with a card and order together afterwards.',
          'Accessories make good gifts too, such as a [helmet](/en/accessories/helmets/) and a [lock](/en/accessories/locks/). More in the guide [Order e-bike accessories](/en/guides/order-e-bike-accessories/).',
        ],
      },
      {
        heading: 'Plan delivery',
        content: [
          'The freight carrier brings the bike assembled and ready to ride to the door. Shipping is free from €99, below that it costs €49. The guide [E-bike delivery & shipping](/en/guides/e-bike-delivery/) shows the process.',
          'Leave enough time before the occasion. If you need a specific date, ask before ordering via the [contact page](/en/contact/).',
        ],
      },
      {
        heading: 'Withdrawal and warranty',
        content: [
          'You have a 14-day right of withdrawal. The period starts with delivery, not with handing over the gift. Returning a bulky bicycle costs a flat €79 within Germany, more in the guide [Returning an e-bike](/en/guides/return-e-bike/).',
          'New e-bikes come with two years of statutory warranty, see [warranty](/en/warranty/). Keep the invoice.',
        ],
      },
      {
        heading: 'Order or request a quote',
        content: [
          'You pay before dispatch by bank transfer or crypto, with 10% off the cart for crypto, see [payment methods](/en/payment-methods/).',
          'Tell us height, intended use and budget below and get a free, non-binding quote. Here is how it works: [Request an e-bike quote](/en/guides/request-e-bike-quote/).',
        ],
      },
    ],
    products: ['cube-editor-hybrid-pro-360-fe', 'winora-tria-x7-wtbr1', 'cube-nuride-hybrid-performance-720'],
    faqDe: [
      ['Kann ich ein E-Bike als Geschenk bestellen?', 'Ja. Du bestellst wie gewohnt online. Kläre vorher die Rahmengröße und plane Zeit für die Lieferung ein.'],
      ['Welche Größe soll ich wählen?', 'Sie richtet sich nach Körpergröße und Schrittlänge. Der Rahmengrößen-Rechner hilft dir dabei.'],
      ['Kann ich das Rad an eine andere Adresse liefern lassen?', 'Frage das bitte vor der Bestellung über die Kontaktseite an.'],
      ['Gibt es eine Geschenkverpackung?', 'Nein, wir bieten hier keine Geschenkverpackung an.'],
      ['Was, wenn das Geschenk nicht passt?', 'Du hast 14 Tage Widerrufsrecht ab Lieferung. Die Rücksendung kostet pauschal 79 € innerhalb Deutschlands.'],
      ['Was kostet der Versand?', 'Die Lieferung per Spedition ist ab 99 € kostenlos, darunter kostet sie 49 €.'],
    ],
    faqEn: [
      ['Can I order an e-bike as a gift?', 'Yes. You order online as usual. Settle the frame size first and allow time for delivery.'],
      ['Which size should I choose?', 'It depends on height and inseam. The frame size calculator helps.'],
      ['Can the bike be delivered to a different address?', 'Please ask about this via the contact page before ordering.'],
      ['Is there gift wrapping?', 'No, we do not offer gift wrapping here.'],
      ['What if the gift does not fit?', 'You have a 14-day right of withdrawal from delivery. Returning costs a flat €79 within Germany.'],
      ['What does shipping cost?', 'Freight delivery is free from €99, below that it costs €49.'],
    ],
    quote: true,
    related: [L.all, L.u2000, L.u3000, L.city, L.trekkingCat, L.accHelmet, L.accLock, L.size, L.ship, L.pay, L.returns, L.warranty, L.contact, L.faq, L.buying, L.sizeGuide, L.accGuide, L.deliveryGuide, L.returnGuide, L.quoteGuide],
  },
  {
    id: 'cube-oder-haibike',
    slugDe: 'cube-oder-haibike',
    slugEn: 'cube-vs-haibike',
    categoryDe: 'Vergleich',
    categoryEn: 'Comparison',
    titleDe: 'Cube oder Haibike? E-Bikes im Vergleich',
    titleEn: 'Cube vs Haibike E-Bikes Compared',
    summaryDe: 'Cube oder Haibike: 152 gegen 48 E-Bikes, Preise ab 1.849 € bzw. 2.999 €, Motoren von Bosch, Yamaha und Fazua, Akkus und Kategorien im Vergleich.',
    summaryEn: 'Cube vs Haibike: 152 against 48 e-bikes, prices from €1,849 and €2,999, Bosch, Yamaha and Fazua motors, batteries and categories compared.',
    images: {
      dir: 'cube-oder-haibike',
      heroAltDe: 'Zwei Personen mit Helm fahren E-Bikes auf einer Straße im Grünen',
      heroAltEn: 'Two people with helmets riding e-bikes on a road in the countryside',
      inline: [
        { after: 2, altDe: 'Radfahrer auf einer kurvigen Straße im Nebel', altEn: 'Cyclists on a winding road in fog' },
        { after: 4, altDe: 'Mountainbiker mit Rucksack auf einem Waldweg, Schwarzweißaufnahme', altEn: 'A mountain biker with a backpack on a forest trail, black and white' },
      ],
    },
    keyTakeawaysDe: [
      'Cube ist im Shop mit 152 Modellen breiter aufgestellt, Haibike mit 48 Modellen auf Trekking und Mountainbike konzentriert.',
      'Cube beginnt bei 1.849 €, 81 Modelle kosten höchstens 4.000 €. Haibike beginnt bei 2.999 €, 9 Modelle liegen bis 4.000 €.',
      'Alle Cube-Räder haben Bosch-Motoren. Haibike nutzt Bosch (31), Yamaha (14) und Fazua (3).',
      'Entscheidend sind Einsatz, Budget und Rahmengröße. Fordere unten ein kostenloses Angebot an.',
    ],
    keyTakeawaysEn: [
      'Cube is the broader range in the shop with 152 models, Haibike concentrates on trekking and mountain bikes with 48.',
      'Cube starts at €1,849, and 81 models cost €4,000 or less. Haibike starts at €2,999, with 9 models up to €4,000.',
      'All Cube bikes have Bosch motors. Haibike uses Bosch (31), Yamaha (14) and Fazua (3).',
      'Use, budget and frame size decide. Request a free quote below.',
    ],
    noteDe: 'Stand: Dezember 2026. Zahlen aus dem Katalog dieses Shops, nicht aus dem gesamten Sortiment der Hersteller. Wir bewerten keine Qualität zwischen den Marken.',
    noteEn: 'As of December 2026. Figures come from this shop’s catalogue, not the makers’ full ranges. We do not rank the quality of the two brands.',
    sectionsDe: [
      {
        heading: 'Sortiment im Überblick',
        content: [
          'Im Shop stehen 152 E-Bikes von [Cube](/marken/cube/) und 48 von [Haibike](/marken/haibike/). Cube deckt Trekking (53), Fully (31), Hardtail (29), City (23), Lastenrad (7), Gravel (7), Faltrad (1) und S-Pedelec (1) ab.',
          'Haibike bietet 27 Fullys, 18 Trekkingräder und 3 Hardtails. Wer mehr Marken abwägen will, liest [Beste E-Bike Marken im Vergleich](/ratgeber/beste-e-bike-marken/).',
        ],
      },
      {
        heading: 'Preise',
        content: [
          'Cube reicht von 1.849 € bis 9.999 €, Haibike von 2.999 € bis 13.000 €. Mit kleinerem Budget findest du bei Cube mehr Auswahl, etwa unter [E-Bikes unter 3.000 €](/e-bikes/unter-3000-euro/).',
          'Bei Trekkingrädern liegt Cube zwischen 2.599 € und 5.999 €, Haibike zwischen 2.999 € und 6.499 €.',
        ],
      },
      {
        heading: 'Motoren',
        content: [
          'Alle 152 Cube-Modelle haben einen [Bosch-Motor](/e-bikes/antrieb/bosch/). Haibike kombiniert 31 Bosch-Räder, 14 mit [Yamaha](/e-bikes/antrieb/yamaha/) und 3 mit Fazua.',
          'Mehr zu den Yamaha-Modellen steht im Ratgeber [E-Bike mit Yamaha-Motor](/ratgeber/e-bike-yamaha-motor/).',
        ],
      },
      {
        heading: 'Akkus',
        content: [
          '91 Cube-Räder haben einen 800-Wh-Akku und eines 1.500 Wh, bei Haibike sind es 22 mit 800 Wh und 14 mit 720 Wh.',
          'Was große Akkus bringen, zeigt der Ratgeber [E-Bike mit 800-Wh-Akku](/ratgeber/e-bike-800-wh-akku/).',
        ],
      },
      {
        heading: 'Welche Marke passt?',
        content: [
          'Suchst du City-, Lasten- oder Gravelräder, führt in diesem Shop der Weg zu Cube. Für Fullys mit Yamaha- oder Fazua-Antrieb ist Haibike die Wahl. Im Gelände helfen [Fully](/e-bikes/e-mountainbikes/fully/) und [Hardtail](/e-bikes/e-mountainbikes/hardtail/) beim Eingrenzen.',
          'Vertiefen kannst du das in [E-Mountainbike kaufen](/ratgeber/e-mountainbike-kaufen/) und [Trekking E-Bike kaufen](/ratgeber/trekking-e-bike-kaufen/).',
        ],
      },
      {
        heading: 'Bestellen und Angebot',
        content: [
          'Die Lieferung per Spedition ist ab 99 € kostenlos, bezahlt wird per Banküberweisung oder Krypto mit 10 % Rabatt. Es gilt das 14-tägige [Widerrufsrecht](/rueckgabe/).',
          'Miss mit dem [Rahmengrößen-Rechner](/groessenberatung/) und fordere unten ein kostenloses, unverbindliches Angebot an.',
        ],
      },
    ],
    sectionsEn: [
      {
        heading: 'The ranges at a glance',
        content: [
          'The shop lists 152 e-bikes from [Cube](/en/brands/cube/) and 48 from [Haibike](/en/brands/haibike/). Cube covers trekking (53), full suspension (31), hardtail (29), city (23), cargo (7), gravel (7), folding (1) and speed pedelec (1).',
          'Haibike offers 27 full-suspension bikes, 18 trekking bikes and 3 hardtails. To weigh up more makes, read [Best e-bike brands compared](/en/guides/best-e-bike-brands/).',
        ],
      },
      {
        heading: 'Prices',
        content: [
          'Cube runs from €1,849 to €9,999, Haibike from €2,999 to €13,000. On a smaller budget Cube gives more choice, for example under [e-bikes under €3,000](/en/e-bikes/under-3000-euro/).',
          'Among trekking bikes, Cube is between €2,599 and €5,999, Haibike between €2,999 and €6,499.',
        ],
      },
      {
        heading: 'Motors',
        content: [
          'All 152 Cube models have a [Bosch motor](/en/e-bikes/motor/bosch/). Haibike combines 31 Bosch bikes, 14 with [Yamaha](/en/e-bikes/motor/yamaha/) and 3 with Fazua.',
          'More on the Yamaha models in the guide [Yamaha motor e-bikes](/en/guides/yamaha-motor-e-bike/).',
        ],
      },
      {
        heading: 'Batteries',
        content: [
          '91 Cube bikes have an 800 Wh battery and one has 1,500 Wh; Haibike has 22 with 800 Wh and 14 with 720 Wh.',
          'What large batteries offer is shown in the guide [800 Wh battery e-bikes](/en/guides/800-wh-battery-e-bikes/).',
        ],
      },
      {
        heading: 'Which brand fits?',
        content: [
          'If you want a city, cargo or gravel bike, this shop points you to Cube. For full-suspension bikes with a Yamaha or Fazua drive, choose Haibike. Off road, [full suspension](/en/e-bikes/electric-mountain-bikes/full-suspension/) and [hardtail](/en/e-bikes/electric-mountain-bikes/hardtail/) help narrow it down.',
          'Go deeper in [Buy an electric mountain bike](/en/guides/buy-electric-mountain-bike/) and [Buy a trekking e-bike](/en/guides/buy-trekking-e-bike/).',
        ],
      },
      {
        heading: 'Order and quote',
        content: [
          'Freight delivery is free from €99, and you pay by bank transfer or crypto with 10% off. The 14-day [right of withdrawal](/en/returns/) applies.',
          'Measure with the [frame size calculator](/en/size-guide/) and request a free, non-binding quote below.',
        ],
      },
    ],
    products: ['cube-reaction-hybrid-performance-720', 'haibike-trekking-3-htbu1', 'haibike-alltrail-3-hlht1'],
    faqDe: [
      ['Ist Cube oder Haibike besser?', 'Eine pauschale Antwort gibt es nicht. Entscheidend sind Einsatz, Budget, Motor und Rahmengröße.'],
      ['Welche Marke ist günstiger?', 'Im Shop beginnt Cube bei 1.849 € und Haibike bei 2.999 €.'],
      ['Welche Motoren verbauen die Marken?', 'Cube im Shop Bosch, Haibike Bosch, Yamaha und Fazua.'],
      ['Wie viele Modelle gibt es je Marke?', '152 von Cube und 48 von Haibike.'],
      ['Gibt es Lastenräder von Haibike?', 'Nein, in diesem Shop nicht. Lastenräder gibt es von Cube.'],
      ['Kann ich ein Angebot anfordern?', 'Ja, kostenlos und unverbindlich über das Formular unten.'],
    ],
    faqEn: [
      ['Is Cube or Haibike better?', 'There is no blanket answer. Use, budget, motor and frame size decide.'],
      ['Which brand is cheaper?', 'In the shop, Cube starts at €1,849 and Haibike at €2,999.'],
      ['Which motors do the brands use?', 'Cube in the shop uses Bosch, Haibike uses Bosch, Yamaha and Fazua.'],
      ['How many models are there per brand?', '152 from Cube and 48 from Haibike.'],
      ['Are there Haibike cargo bikes?', 'Not in this shop. Cargo bikes come from Cube.'],
      ['Can I request a quote?', 'Yes, free and non-binding through the form below.'],
    ],
    quote: true,
    related: [L.all, L.u3000, L.trekkingCat, L.fully, L.hardtail, L.cube, L.haibike, L.bosch, L.yamaha, L.size, L.ship, L.pay, L.returns, L.contact, L.brandGuide, L.yamahaGuide, L.whGuide, L.mtbGuide, L.trekkingGuide, L.winterGuide],
  },
];
