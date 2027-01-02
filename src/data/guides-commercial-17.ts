import type { GuideArticle, GuideLink } from './guides';

// Seventeenth guide batch: one transactional post (ordering an e-bike with at least 150 kg permitted total weight) and one commercial-investigation post (full suspension vs hardtail).
// Same rules as guides-commercial.ts: facts come from the service pages and the catalogue, paragraphs may contain [label](path) links.
// Catalogue, checked 2 Jan 2027: 114 of 290 descriptions state a permitted total weight, 42 state 150 kg or more (12 up to 4,000 EUR).
// Haibike 17, Ghost 17, Winora 7, Zuendapp 1; 15 trekking, 14 full suspension, 10 hardtail, 2 city, 1 cargo (the only one with 180 kg). No Cube description states a figure.
// Hardtail 46 (1,299 to 4,999 EUR, 15 up to 3,000, 32 up to 4,000). Full suspension 73 (2,599 to 13,000 EUR, 1 up to 3,000, 5 up to 4,000).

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
  giftGuide: { de: '/ratgeber/e-bike-als-geschenk-bestellen/', en: '/en/guides/order-e-bike-as-a-gift/', labelDe: 'E-Bike als Geschenk bestellen', labelEn: 'Order an e-bike as a gift' },
  cubeGuide: { de: '/ratgeber/cube-oder-haibike/', en: '/en/guides/cube-vs-haibike/', labelDe: 'Cube oder Haibike?', labelEn: 'Cube vs Haibike' },
  u3000Guide: { de: '/ratgeber/beste-e-bikes-unter-3000-euro/', en: '/en/guides/best-e-bikes-under-3000-euro/', labelDe: 'Beste E-Bikes unter 3.000 €', labelEn: 'Best e-bikes under €3,000' },
  cityGuide: { de: '/ratgeber/e-citybike-kaufen/', en: '/en/guides/buy-electric-city-bike/', labelDe: 'E-Citybike kaufen', labelEn: 'Buy an electric city bike' },
  pairGuide: { de: '/ratgeber/zwei-e-bikes-bestellen/', en: '/en/guides/order-two-e-bikes/', labelDe: 'Zwei E-Bikes für Paare bestellen', labelEn: 'Order two e-bikes as a couple' },
  u4000Guide: { de: '/ratgeber/e-bike-bis-4000-euro/', en: '/en/guides/e-bikes-under-4000-euros/', labelDe: 'E-Bike bis 4.000 Euro', labelEn: 'E-bikes under €4,000' },
  motorGuide: { de: '/ratgeber/e-bike-motor-mittelmotor-nabenmotor/', en: '/en/guides/e-bike-motor-mid-drive-vs-hub/', labelDe: 'Mittelmotor oder Nabenmotor?', labelEn: 'Mid-drive or hub motor?' },
  rangeGuide: { de: '/ratgeber/e-bike-akku-reichweite/', en: '/en/guides/battery-and-range/', labelDe: 'E-Bike Akku & Reichweite', labelEn: 'E-bike battery and range' },
  haibike2: { de: '/marken/winora/', en: '/en/brands/winora/', labelDe: 'Winora E-Bikes', labelEn: 'Winora e-bikes' },
  prevGuide: { de: '/ratgeber/e-bike-vorjahresmodell-bestellen/', en: '/en/guides/order-previous-year-e-bike/', labelDe: 'E-Bike Vorjahresmodell bestellen', labelEn: 'Order a previous-year e-bike' },
  motorsGuide: { de: '/ratgeber/bosch-oder-yamaha-motor/', en: '/en/guides/bosch-vs-yamaha-motor/', labelDe: 'Bosch oder Yamaha Motor?', labelEn: 'Bosch vs Yamaha motor' },
  xxlGuide: { de: '/ratgeber/xxl-e-bike-grosse-menschen/', en: '/en/guides/xxl-e-bikes-tall-riders/', labelDe: 'XXL E-Bike für große Menschen', labelEn: 'XXL e-bikes for tall riders' },
  cargoGuide: { de: '/ratgeber/e-lastenrad-kaufen/', en: '/en/guides/buy-electric-cargo-bike/', labelDe: 'E-Lastenrad kaufen', labelEn: 'Buy an electric cargo bike' },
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

export const COMMERCIAL_GUIDES_17: GuideArticle[] = [
  {
    id: 'e-bike-bis-150-kg-bestellen',
    slugDe: 'e-bike-bis-150-kg-bestellen',
    slugEn: 'order-e-bike-150-kg',
    categoryDe: 'Kaufen',
    categoryEn: 'Buying',
    titleDe: 'E-Bike bis 150 kg bestellen',
    titleEn: 'Order an E-Bike Rated for 150 kg',
    summaryDe: 'E-Bike bis 150 kg Gesamtgewicht bestellen: 42 Räder mit mindestens 150 kg, so rechnest du richtig, Preise ab 2.999 € und kostenloses Angebot.',
    summaryEn: 'Order an e-bike rated for 150 kg total weight: 42 bikes at 150 kg or more, how to do the sum, prices from €2,999 and a free quote.',
    images: { dir: 'e-bike-bis-150-kg-bestellen', heroAltDe: 'Radfahrer mit Gepäck auf einer Tour', heroAltEn: 'A cyclist with luggage on a tour', inline: [{ after: 2, altDe: 'Lastenfahrrad in einer Straße', altEn: 'A cargo bike in a street' }, { after: 4, altDe: 'Radfahrer auf einem Weg durch die Landschaft', altEn: 'A cyclist on a path through the countryside' }] },
    keyTakeawaysDe: [
      'Das zulässige Gesamtgewicht zählt Rad, Fahrer und Gepäck zusammen.',
      '42 Räder im Shop nennen mindestens 150 kg, 12 davon kosten höchstens 4.000 €.',
      'Nur ein Rad nennt 180 kg: das Zündapp Longtail M400 Lastenrad für 2.999 €.',
      'Viele Beschreibungen nennen keinen Wert. Dann vor der Bestellung nachfragen.',
    ],
    keyTakeawaysEn: [
      'Permitted total weight counts the bike, the rider and the luggage together.',
      '42 bikes in the shop state 150 kg or more, 12 of them cost €4,000 or less.',
      'Only one states 180 kg: the Zündapp Longtail M400 cargo bike at €2,999.',
      'Many descriptions state no figure. In that case ask before ordering.',
    ],
    noteDe: 'Stand: Januar 2027. Werte aus den Produktbeschreibungen. Verbindlich sind die Angaben des Herstellers zum jeweiligen Rad.',
    noteEn: 'As of January 2027. Figures from the product descriptions. The maker’s data for the individual bike is binding.',
    sectionsDe: [
      { heading: 'So rechnest du richtig', content: [
        'Zieh vom zulässigen Gesamtgewicht das Gewicht des Rades und deines Gepäcks ab. Der Rest ist für dich.',
        'Beispiel: 150 kg Gesamtgewicht minus 28 kg Rad minus 7 kg Gepäck ergibt 115 kg für die Person. Das Radgewicht ist hier ein Rechenbeispiel, prüfe den Wert für dein Modell.',
      ] },
      { heading: 'Welche Räder nennen 150 kg oder mehr?', content: [
        'Von 114 Beschreibungen mit Angabe nennen 42 mindestens 150 kg: 15 [Trekkingräder](/e-bikes/e-trekkingbikes/), 14 [Fullys](/e-bikes/e-mountainbikes/fully/), 10 [Hardtails](/e-bikes/e-mountainbikes/hardtail/), 2 [Citybikes](/e-bikes/e-citybikes/) und 1 Lastenrad.',
        'Sie stammen von [Haibike](/marken/haibike/) (17), Ghost (17), [Winora](/marken/winora/) (7) und Zündapp (1). Bei den Cube-Rädern steht in der Beschreibung kein Wert.',
      ] },
      { heading: 'Preise', content: [
        'Die Räder ab 150 kg kosten zwischen 2.999 € und 11.000 €. 12 Modelle liegen bei höchstens 4.000 €.',
        'Mehr zum Budget: [E-Bike bis 4.000 Euro](/ratgeber/e-bike-bis-4000-euro/). Für Lasten lies [E-Lastenrad kaufen](/ratgeber/e-lastenrad-kaufen/).',
      ] },
      { heading: 'Größe und Passform', content: [
        'Gewicht und Rahmengröße sind zwei Fragen. Prüfe die Größe mit dem [Rahmengrößen-Rechner](/groessenberatung/).',
        'Für große Fahrerinnen und Fahrer hilft [XXL E-Bike für große Menschen](/ratgeber/xxl-e-bike-grosse-menschen/).',
      ] },
      { heading: 'Bestellen', content: [
        'Bezahlt wird vor dem Versand per Banküberweisung oder Krypto mit 10 % Rabatt, siehe [Zahlungsarten](/zahlungsarten/). Der [Versand](/versand/) ist ab 99 € kostenlos.',
        'Es gilt das 14-tägige [Widerrufsrecht](/rueckgabe/), für neue E-Bikes die zweijährige [Gewährleistung](/garantie/).',
      ] },
      { heading: 'Angebot anfordern', content: [
        'Nenne uns unten dein Gewicht samt Gepäck, Körpergröße und Einsatz. Du erhältst ein kostenloses, unverbindliches Angebot.',
        'Fragen vorab beantwortet auch die [Kontaktseite](/kontakt/).',
      ] },
    ],
    sectionsEn: [
      { heading: 'How to do the sum', content: [
        'Take the weight of the bike and your luggage off the permitted total weight. What is left is for you.',
        'Example: 150 kg total minus a 28 kg bike minus 7 kg luggage leaves 115 kg for the rider. The bike weight here is an illustration, check the figure for your model.',
      ] },
      { heading: 'Which bikes state 150 kg or more?', content: [
        'Of 114 descriptions that give a figure, 42 state 150 kg or more: 15 [trekking bikes](/en/e-bikes/electric-trekking-bikes/), 14 [full-suspension bikes](/en/e-bikes/electric-mountain-bikes/full-suspension/), 10 [hardtails](/en/e-bikes/electric-mountain-bikes/hardtail/), 2 [city bikes](/en/e-bikes/electric-city-bikes/) and 1 cargo bike.',
        'They come from [Haibike](/en/brands/haibike/) (17), Ghost (17), [Winora](/en/brands/winora/) (7) and Zündapp (1). The Cube descriptions state no figure.',
      ] },
      { heading: 'Prices', content: [
        'Bikes rated 150 kg or more cost between €2,999 and €11,000. 12 models are €4,000 or less.',
        'More on budget: [E-bikes under €4,000](/en/guides/e-bikes-under-4000-euros/). For loads read [Buy an electric cargo bike](/en/guides/buy-electric-cargo-bike/).',
      ] },
      { heading: 'Size and fit', content: [
        'Weight and frame size are two questions. Check the size with the [frame size calculator](/en/size-guide/).',
        'Tall riders can read [XXL e-bikes for tall riders](/en/guides/xxl-e-bikes-tall-riders/).',
      ] },
      { heading: 'Ordering', content: [
        'You pay before dispatch by bank transfer or crypto with 10% off, see [payment methods](/en/payment-methods/). [Shipping](/en/shipping/) is free from €99.',
        'The 14-day [right of withdrawal](/en/returns/) applies, and new e-bikes carry the two-year statutory [warranty](/en/warranty/).',
      ] },
      { heading: 'Request a quote', content: [
        'Tell us your weight including luggage, your height and intended use below. You get a free, non-binding quote.',
        'Questions beforehand can also go through the [contact page](/en/contact/).',
      ] },
    ],
    products: ['haibike-trekking-3-htbu1', 'ghost-e-teru-universal-eq-gtgu1', 'zuendapp-longtail-m400-lastenrad-24-zoll'],
    faqDe: [
      ['Was bedeutet zulässiges Gesamtgewicht?', 'Rad, Fahrer und Gepäck zusammen dürfen diesen Wert nicht überschreiten.'],
      ['Wie viele Räder tragen 150 kg?', '42 Räder im Katalog nennen mindestens 150 kg.'],
      ['Gibt es ein E-Bike für 180 kg Gesamtgewicht?', 'Ja, laut Beschreibung das Zündapp Longtail M400 Lastenrad.'],
      ['Was, wenn kein Wert angegeben ist?', 'Frage vor der Bestellung nach oder schau beim Hersteller.'],
      ['Was kostet das günstigste Rad ab 150 kg?', '2.999 €.'],
      ['Kann ich ein Angebot anfordern?', 'Ja, kostenlos und unverbindlich über das Formular unten.'],
    ],
    faqEn: [
      ['What is permitted total weight?', 'Bike, rider and luggage together must not exceed it.'],
      ['How many bikes are rated 150 kg?', '42 bikes in the catalogue state 150 kg or more.'],
      ['Is there an e-bike rated for 180 kg total?', 'Yes, per its description the Zündapp Longtail M400 cargo bike.'],
      ['What if no figure is given?', 'Ask before ordering or check with the maker.'],
      ['What is the cheapest bike rated 150 kg or more?', '€2,999.'],
      ['Can I request a quote?', 'Yes, free and non-binding through the form below.'],
    ],
    quote: true,
    related: [L.all, L.trekkingCat, L.city, L.fully, L.hardtail, L.haibike, L.haibike2, L.size, L.ship, L.pay, L.returns, L.warranty, L.contact, L.faq, L.xxlGuide, L.u4000Guide, L.cargoGuide, L.sizeGuide, L.quoteGuide, L.trekkingGuide],
  },
  {
    id: 'fully-oder-hardtail',
    slugDe: 'fully-oder-hardtail',
    slugEn: 'full-suspension-vs-hardtail',
    categoryDe: 'Vergleich',
    categoryEn: 'Comparison',
    titleDe: 'E-Bike Fully oder Hardtail? Vergleich',
    titleEn: 'E-MTB: Full Suspension vs Hardtail',
    summaryDe: 'Fully oder Hardtail: 73 gegen 46 E-Mountainbikes, Preise ab 2.599 € und 1.299 €, Marken, Motoren und Akkus im Vergleich, mit Angebot.',
    summaryEn: 'Full suspension vs hardtail: 73 against 46 e-mountain bikes, prices from €2,599 and €1,299, brands, motors and batteries, with a free quote.',
    images: { dir: 'fully-oder-hardtail', heroAltDe: 'Mountainbiker auf einem steinigen Trail', heroAltEn: 'A mountain biker on a rocky trail', inline: [{ after: 2, altDe: 'Mountainbiker auf einem Waldweg', altEn: 'A mountain biker on a forest track' }, { after: 4, altDe: 'Nahaufnahme eines Dämpfers am Hinterbau eines Mountainbikes', altEn: 'Close-up of the rear shock of a mountain bike' }] },
    keyTakeawaysDe: [
      'Ein Fully federt vorne und hinten, ein Hardtail nur vorne.',
      'Im Shop gibt es 73 Fullys und 46 Hardtails.',
      'Bis 3.000 € gibt es 15 Hardtails, aber nur 1 Fully. Bis 4.000 € sind es 32 und 5.',
      'Für Forstwege und Alltag reicht oft ein Hardtail, für ruppige Trails ist ein Fully komfortabler.',
    ],
    keyTakeawaysEn: [
      'A full-suspension bike has front and rear suspension, a hardtail only front.',
      'The shop lists 73 full-suspension bikes and 46 hardtails.',
      'Up to €3,000 there are 15 hardtails but only 1 full-suspension bike. Up to €4,000 it is 32 and 5.',
      'A hardtail is often enough for forest tracks and daily use; on rough trails full suspension is more comfortable.',
    ],
    noteDe: 'Stand: Januar 2027. Zahlen aus dem Katalog dieses Shops. Wir haben keine eigenen Fahrtests durchgeführt.',
    noteEn: 'As of January 2027. Figures from this shop’s catalogue. We have not run our own ride tests.',
    sectionsDe: [
      { heading: 'Der Unterschied', content: [
        'Ein [Fully](/e-bikes/e-mountainbikes/fully/) hat Federgabel und Dämpfer, ein [Hardtail](/e-bikes/e-mountainbikes/hardtail/) nur die Federgabel. Der Dämpfer bringt Komfort und Kontrolle, aber auch mehr Teile, die gewartet werden wollen.',
        'Grundlagen zum Geländerad erklärt [E-Mountainbike kaufen](/ratgeber/e-mountainbike-kaufen/).',
      ] },
      { heading: 'Preise', content: [
        'Hardtails kosten 1.299 € bis 4.999 €, Fullys 2.599 € bis 13.000 €.',
        'Bis 3.000 € stehen 15 Hardtails einem Fully gegenüber, siehe [E-Bikes unter 3.000 €](/e-bikes/unter-3000-euro/).',
      ] },
      { heading: 'Marken und Motoren', content: [
        'Hardtails: [Cube](/marken/cube/) 29, Ghost 9, Zündapp 5, [Haibike](/marken/haibike/) 3; 41 mit [Bosch](/e-bikes/antrieb/bosch/), 5 mit Ananda.',
        'Fullys: Cube 31, Haibike 27, Ghost 13, Canyon 1, Zündapp 1; 56 mit Bosch, 10 mit [Yamaha](/e-bikes/antrieb/yamaha/), 5 mit Fazua. Siehe [Bosch oder Yamaha Motor?](/ratgeber/bosch-oder-yamaha-motor/)',
      ] },
      { heading: 'Akkus', content: [
        '28 der 46 Hardtails und 47 der 73 Fullys haben 800 Wh.',
        'Was das bedeutet, zeigt [E-Bike mit 800-Wh-Akku](/ratgeber/e-bike-800-wh-akku/).',
      ] },
      { heading: 'Welches passt zu dir?', content: [
        'Fährst du vor allem Forstwege und zur Arbeit, ist ein Hardtail oft die günstigere Wahl. Bist du auf wurzeligen, steinigen Trails unterwegs, spricht mehr für ein Fully.',
        'Prüfe vorab deine Größe mit dem [Rahmengrößen-Rechner](/groessenberatung/).',
      ] },
      { heading: 'Bestellen und Angebot', content: [
        'Die [Lieferung](/versand/) ist ab 99 € kostenlos, es gilt das 14-tägige [Widerrufsrecht](/rueckgabe/). Bei Krypto gibt es 10 % Rabatt, siehe [Zahlungsarten](/zahlungsarten/).',
        'Nenne uns unten Gelände, Körpergröße und Budget für ein kostenloses, unverbindliches Angebot.',
      ] },
    ],
    sectionsEn: [
      { heading: 'The difference', content: [
        'A [full-suspension bike](/en/e-bikes/electric-mountain-bikes/full-suspension/) has a fork and a rear shock, a [hardtail](/en/e-bikes/electric-mountain-bikes/hardtail/) only the fork. The shock adds comfort and control, but also more parts to maintain.',
        'The basics are covered in [Buy an electric mountain bike](/en/guides/buy-electric-mountain-bike/).',
      ] },
      { heading: 'Prices', content: [
        'Hardtails cost €1,299 to €4,999, full-suspension bikes €2,599 to €13,000.',
        'Up to €3,000 there are 15 hardtails against one full-suspension bike, see [e-bikes under €3,000](/en/e-bikes/under-3000-euro/).',
      ] },
      { heading: 'Brands and motors', content: [
        'Hardtails: [Cube](/en/brands/cube/) 29, Ghost 9, Zündapp 5, [Haibike](/en/brands/haibike/) 3; 41 with [Bosch](/en/e-bikes/motor/bosch/), 5 with Ananda.',
        'Full suspension: Cube 31, Haibike 27, Ghost 13, Canyon 1, Zündapp 1; 56 with Bosch, 10 with [Yamaha](/en/e-bikes/motor/yamaha/), 5 with Fazua. See [Bosch vs Yamaha motor](/en/guides/bosch-vs-yamaha-motor/).',
      ] },
      { heading: 'Batteries', content: [
        '28 of the 46 hardtails and 47 of the 73 full-suspension bikes have 800 Wh.',
        'What that means is shown in [800 Wh battery e-bikes](/en/guides/800-wh-battery-e-bikes/).',
      ] },
      { heading: 'Which suits you?', content: [
        'If you mostly ride forest tracks and commute, a hardtail is often the cheaper choice. On rooty, rocky trails full suspension makes more sense.',
        'Check your size first with the [frame size calculator](/en/size-guide/).',
      ] },
      { heading: 'Order and quote', content: [
        '[Delivery](/en/shipping/) is free from €99 and the 14-day [right of withdrawal](/en/returns/) applies. Crypto takes 10% off, see [payment methods](/en/payment-methods/).',
        'Tell us terrain, height and budget below for a free, non-binding quote.',
      ] },
    ],
    products: ['cube-reaction-hybrid-performance-720', 'cube-stereo-hybrid-one22-pro-800', 'cube-stereo-hybrid-one44-pro-800'],
    faqDe: [
      ['Was ist der Unterschied zwischen Fully und Hardtail?', 'Ein Fully ist vorne und hinten gefedert, ein Hardtail nur vorne.'],
      ['Was ist günstiger?', 'Im Shop beginnen Hardtails bei 1.299 €, Fullys bei 2.599 €.'],
      ['Gibt es Fullys bis 3.000 €?', 'Ja, eines.'],
      ['Reicht ein Hardtail für den Alltag?', 'Für Forstwege und Pendeln meist ja. Auf ruppigen Trails ist ein Fully komfortabler.'],
      ['Wie viele Modelle gibt es?', '73 Fullys und 46 Hardtails.'],
      ['Kann ich ein Angebot anfordern?', 'Ja, kostenlos und unverbindlich über das Formular unten.'],
    ],
    faqEn: [
      ['What is the difference between full suspension and hardtail?', 'Full suspension has front and rear suspension, a hardtail only front.'],
      ['Which is cheaper?', 'In the shop hardtails start at €1,299, full-suspension bikes at €2,599.'],
      ['Are there full-suspension bikes up to €3,000?', 'Yes, one.'],
      ['Is a hardtail enough for daily use?', 'For forest tracks and commuting usually yes. On rough trails full suspension is more comfortable.'],
      ['How many models are there?', '73 full-suspension bikes and 46 hardtails.'],
      ['Can I request a quote?', 'Yes, free and non-binding through the form below.'],
    ],
    quote: true,
    related: [L.all, L.u3000, L.fully, L.hardtail, L.cube, L.haibike, L.bosch, L.yamaha, L.size, L.ship, L.pay, L.returns, L.contact, L.mtbGuide, L.motorsGuide, L.whGuide, L.u4000Guide, L.cubeGuide, L.prevGuide, L.sizeGuide],
  },
];
