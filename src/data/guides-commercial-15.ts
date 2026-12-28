import type { GuideArticle, GuideLink } from './guides';

// Fifteenth guide batch: one transactional post (ordering two e-bikes as a couple) and one commercial-investigation post (e-bikes up to 4,000 EUR).
// Same rules as guides-commercial.ts: facts come from the service pages and the catalogue, paragraphs may contain [label](path) links.
// Couple facts: no pair or quantity discount is offered. Pair totals are twice the catalogue price; crypto takes 10% off the cart.
// Price band (catalogue, checked 28 Dec 2026): 149 of 290 models cost up to 4,000 EUR, 65 of them up to 3,000 EUR.
// 60 trekking, 43 city, 32 hardtail, 5 full suspension, 5 folding, 2 cargo, 1 gravel, 1 road. Cube 81, Zuendapp 30, Winora 21, Haibike 9, Ghost 6, Canyon 2.
// Bosch 117, Ananda 21, Yamaha 5, other 6. 45 with 800 Wh.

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

export const COMMERCIAL_GUIDES_15: GuideArticle[] = [
  {
    id: 'zwei-e-bikes-bestellen',
    slugDe: 'zwei-e-bikes-bestellen',
    slugEn: 'order-two-e-bikes',
    categoryDe: 'Kaufen',
    categoryEn: 'Buying',
    titleDe: 'Zwei E-Bikes für Paare bestellen',
    titleEn: 'Order Two E-Bikes as a Couple',
    summaryDe: 'Zwei E-Bikes für Paare bestellen: Größen, Rahmenformen, Preisbeispiele ab 3.998 € zu zweit, Lieferung, Zahlung und kostenloses Angebot für beide.',
    summaryEn: 'Ordering two e-bikes as a couple: sizes, frame shapes, price examples from €3,998 for two, delivery, payment and one free quote for both bikes.',
    images: {
      dir: 'zwei-e-bikes-bestellen',
      heroAltDe: 'Zwei Radfahrer mit Helm fahren nebeneinander auf E-Bikes',
      heroAltEn: 'Two riders with helmets side by side on e-bikes',
      inline: [
        { after: 2, altDe: 'Zwei Fahrräder an einer Mauer am Meer', altEn: 'Two bicycles against a wall by the sea' },
        { after: 4, altDe: 'Gruppe von Radfahrern auf einem Schotterweg', altEn: 'A group of cyclists on a gravel road' },
      ],
    },
    keyTakeawaysDe: [
      'Jede Person braucht die eigene Rahmengröße: Körpergröße und Schrittlänge für beide messen.',
      'Viele Cube-Modelle gibt es zum gleichen Preis mit Diamant-, Trapez- oder Tiefeinstiegsrahmen.',
      'Zu zweit ab 3.998 € mit dem Cube Editor Hybrid Pro 360 FE. Einen Paar- oder Mengenrabatt gibt es nicht.',
      'Bei Zahlung mit Krypto sinkt der Warenkorb um 10 %. Die Lieferung ist ab 99 € kostenlos.',
    ],
    keyTakeawaysEn: [
      'Each rider needs their own frame size: measure height and inseam for both.',
      'Many Cube models come at the same price with a diamond, trapeze or low-step frame.',
      'Two bikes from €3,998 with the Cube Editor Hybrid Pro 360 FE. There is no pair or quantity discount.',
      'Paying in crypto takes 10% off the cart. Delivery is free from €99.',
    ],
    noteDe: 'Stand: Dezember 2026. Preise laut Katalog, Änderungen möglich. Wir sagen keine festen Liefertermine zu.',
    noteEn: 'As of December 2026. Catalogue prices, subject to change. We do not promise fixed delivery dates.',
    sectionsDe: [
      { heading: 'Gleiches Modell, passender Rahmen', content: [
        'Wer gemeinsam fahren will, hat es mit zwei ähnlichen Rädern leichter: ähnlicher Antrieb, gleiche Ladegewohnheiten. Viele Cube-Modelle gibt es als Diamant, Trapez oder Tiefeinstieg zum selben Preis.',
        'Alle Marken und Typen zeigt die Übersicht [Alle E-Bikes](/e-bikes/). Zwei verschiedene Räder sind genauso möglich.',
      ] },
      { heading: 'Zwei Größen ermitteln', content: [
        'Messt Körpergröße und Schrittlänge für beide und prüft die Werte mit dem [Rahmengrößen-Rechner](/groessenberatung/).',
        'Die Größenangaben erklärt der Ratgeber [E-Bike Rahmengröße richtig bestellen](/ratgeber/e-bike-rahmengroesse-bestellen/). Achtet darauf, dass jede Rahmenform eigene Größen hat.',
      ] },
      { heading: 'Preisbeispiele für zwei Räder', content: [
        'Cube Editor Hybrid Pro 360 FE: 2 × 1.999 € = 3.998 €, mit Krypto 3.598,20 €. Cube Touring Hybrid ONE 600: 2 × 2.599 € = 5.198 €, mit Krypto 4.678,20 €.',
        'Cube Kathmandu Hybrid ONE 800: 2 × 3.199 € = 6.398 €, mit Krypto 5.758,20 €. Günstigere Einzelräder findet ihr unter [E-Bikes unter 3.000 €](/e-bikes/unter-3000-euro/).',
      ] },
      { heading: 'Zubehör gleich doppelt', content: [
        'Denkt an zwei [Helme](/zubehoer/helme/) und [Schlösser](/zubehoer/schloesser/). Was noch sinnvoll ist, steht in [E-Bike Zubehör bestellen](/ratgeber/e-bike-zubehoer-bestellen/).',
        'Auch als Geschenk geht das: [E-Bike als Geschenk bestellen](/ratgeber/e-bike-als-geschenk-bestellen/).',
      ] },
      { heading: 'Lieferung, Zahlung, Widerruf', content: [
        'Die [Spedition](/versand/) liefert die Räder fahrfertig montiert, ab 99 € Bestellwert kostenlos. Bezahlt wird vor dem Versand per Banküberweisung oder Krypto, siehe [Zahlungsarten](/zahlungsarten/).',
        'Es gilt das 14-tägige [Widerrufsrecht](/rueckgabe/). Die Rücksendung eines sperrigen Fahrrads kostet pauschal 79 € innerhalb Deutschlands. Fragt bei zwei Rädern vorher nach den Gesamtkosten.',
      ] },
      { heading: 'Ein Angebot für beide', content: [
        'Schreibt uns unten beide Körpergrößen, Einsatzzweck und Gesamtbudget. Ihr erhaltet ein kostenloses, unverbindliches Angebot.',
        'So läuft die Anfrage ab: [E-Bike Angebot anfordern](/ratgeber/e-bike-angebot-anfordern/).',
      ] },
    ],
    sectionsEn: [
      { heading: 'Same model, the right frame', content: [
        'Riding together is easier on two similar bikes: similar drive, same charging habits. Many Cube models come with a diamond, trapeze or low-step frame at the same price.',
        'See every brand and type under [All e-bikes](/en/e-bikes/). Two different bikes work just as well.',
      ] },
      { heading: 'Find two sizes', content: [
        'Measure height and inseam for both of you and check them with the [frame size calculator](/en/size-guide/).',
        'The guide [E-bike frame size: order the right one](/en/guides/e-bike-frame-size-order/) explains the labels. Note that each frame shape has its own sizes.',
      ] },
      { heading: 'Price examples for two', content: [
        'Cube Editor Hybrid Pro 360 FE: 2 × €1,999 = €3,998, or €3,598.20 in crypto. Cube Touring Hybrid ONE 600: 2 × €2,599 = €5,198, or €4,678.20 in crypto.',
        'Cube Kathmandu Hybrid ONE 800: 2 × €3,199 = €6,398, or €5,758.20 in crypto. For cheaper single bikes see [e-bikes under €3,000](/en/e-bikes/under-3000-euro/).',
      ] },
      { heading: 'Accessories times two', content: [
        'Remember two [helmets](/en/accessories/helmets/) and [locks](/en/accessories/locks/). What else makes sense is in [Order e-bike accessories](/en/guides/order-e-bike-accessories/).',
        'It can be a present too: [Order an e-bike as a gift](/en/guides/order-e-bike-as-a-gift/).',
      ] },
      { heading: 'Delivery, payment, withdrawal', content: [
        'The [freight carrier](/en/shipping/) brings the bikes assembled, free for orders from €99. You pay before dispatch by bank transfer or crypto, see [payment methods](/en/payment-methods/).',
        'The 14-day [right of withdrawal](/en/returns/) applies. Returning a bulky bicycle costs a flat €79 within Germany. With two bikes, ask about the total cost beforehand.',
      ] },
      { heading: 'One quote for both', content: [
        'Send us both heights, the intended use and your total budget below. You get a free, non-binding quote.',
        'Here is how the request works: [Request an e-bike quote](/en/guides/request-e-bike-quote/).',
      ] },
    ],
    products: ['cube-touring-hybrid-one-600', 'cube-touring-hybrid-one-600-trapez', 'cube-kathmandu-hybrid-one-800-easy-entry'],
    faqDe: [
      ['Kann ich zwei E-Bikes in einer Bestellung kaufen?', 'Ja. Legt beide Räder in der jeweils passenden Größe in den Warenkorb.'],
      ['Gibt es einen Rabatt für zwei Räder?', 'Nein, einen Paar- oder Mengenrabatt gibt es nicht. Bei Zahlung mit Krypto gilt der übliche Rabatt von 10 %.'],
      ['Müssen beide Räder gleich sein?', 'Nein. Ihr könnt Modell, Rahmenform und Größe für jede Person getrennt wählen.'],
      ['Was kostet der Versand?', 'Ab 99 € Bestellwert ist die Lieferung kostenlos.'],
      ['Was passiert, wenn ein Rad nicht passt?', 'Es gilt das 14-tägige Widerrufsrecht. Die Rücksendung eines sperrigen Fahrrads kostet pauschal 79 € innerhalb Deutschlands.'],
      ['Kann ich ein gemeinsames Angebot bekommen?', 'Ja, kostenlos und unverbindlich über das Formular unten.'],
    ],
    faqEn: [
      ['Can I buy two e-bikes in one order?', 'Yes. Add both bikes to the cart, each in the right size.'],
      ['Is there a discount for two bikes?', 'No, there is no pair or quantity discount. The usual 10% applies when paying in crypto.'],
      ['Do both bikes have to match?', 'No. Choose model, frame shape and size separately for each rider.'],
      ['What does shipping cost?', 'Delivery is free for orders from €99.'],
      ['What if one bike does not fit?', 'The 14-day right of withdrawal applies. Returning a bulky bicycle costs a flat €79 within Germany.'],
      ['Can I get one quote for both?', 'Yes, free and non-binding through the form below.'],
    ],
    quote: true,
    related: [L.all, L.u2000, L.u3000, L.trekkingCat, L.city, L.accHelmet, L.accLock, L.size, L.ship, L.pay, L.returns, L.warranty, L.contact, L.faq, L.sizeGuide, L.accGuide, L.giftGuide, L.deliveryGuide, L.trekkingGuide, L.quoteGuide],
  },
  {
    id: 'e-bike-bis-4000-euro',
    slugDe: 'e-bike-bis-4000-euro',
    slugEn: 'e-bikes-under-4000-euros',
    categoryDe: 'Vergleich',
    categoryEn: 'Comparison',
    titleDe: 'E-Bike bis 4.000 Euro: 149 Modelle',
    titleEn: 'E-Bikes Under €4,000: 149 Models',
    summaryDe: 'E-Bike bis 4.000 Euro: 149 Modelle im Vergleich nach Typ, Marke, Motor und Akku, was 3.000 bis 4.000 € bringen, plus Bestellung und Angebot.',
    summaryEn: 'E-bikes under €4,000: 149 models compared by type, brand, motor and battery, what €3,000 to €4,000 buys, plus ordering and a free quote.',
    images: {
      dir: 'e-bike-bis-4000-euro',
      heroAltDe: 'Radfahrerin mit Gepäcktaschen auf einer Tour',
      heroAltEn: 'A cyclist with panniers on a tour',
      inline: [
        { after: 2, altDe: 'Radfahrerin mit Helm und Rucksack in der Stadt', altEn: 'A cyclist with helmet and backpack in the city' },
        { after: 4, altDe: 'Mountainbiker vor einer Berglandschaft', altEn: 'A mountain biker in front of a mountain landscape' },
      ],
    },
    keyTakeawaysDe: [
      '149 der 290 E-Bikes im Shop kosten höchstens 4.000 €, davon 84 zwischen 3.001 und 4.000 €.',
      'Die größten Gruppen sind 60 Trekkingräder, 43 Citybikes und 32 Hardtails. Fullys gibt es nur 5.',
      '117 Modelle haben einen Bosch-Motor, 45 einen 800-Wh-Akku.',
      'Unsicher? Fordere unten ein kostenloses Angebot mit deinem Budget an.',
    ],
    keyTakeawaysEn: [
      '149 of the 290 e-bikes in the shop cost €4,000 or less, 84 of them between €3,001 and €4,000.',
      'The largest groups are 60 trekking bikes, 43 city bikes and 32 hardtails. There are only 5 full-suspension bikes.',
      '117 models have a Bosch motor, 45 an 800 Wh battery.',
      'Unsure? Request a free quote with your budget below.',
    ],
    noteDe: 'Stand: Dezember 2026. Zahlen aus dem Katalog dieses Shops. Preise und Verfügbarkeit können sich ändern.',
    noteEn: 'As of December 2026. Figures from this shop’s catalogue. Prices and availability can change.',
    sectionsDe: [
      { heading: 'Was es bis 4.000 € gibt', content: [
        'Von 290 E-Bikes liegen 149 bei höchstens 4.000 €: 60 [Trekkingräder](/e-bikes/e-trekkingbikes/), 43 [Citybikes](/e-bikes/e-citybikes/), 32 [Hardtails](/e-bikes/e-mountainbikes/hardtail/), 5 [Fullys](/e-bikes/e-mountainbikes/fully/), 5 Falträder, 2 Lastenräder, 1 Gravelbike und 1 Rennrad.',
        'Einen Überblick über alle Preise gibt die Seite [Alle E-Bikes](/e-bikes/).',
      ] },
      { heading: 'Marken', content: [
        '81 Modelle stammen von [Cube](/marken/cube/), 30 von Zündapp, 21 von Winora, 9 von [Haibike](/marken/haibike/), 6 von Ghost und 2 von Canyon.',
        'Die zwei größten Sportmarken vergleicht [Cube oder Haibike?](/ratgeber/cube-oder-haibike/).',
      ] },
      { heading: 'Motor und Akku', content: [
        '117 Modelle haben einen [Bosch-Motor](/e-bikes/antrieb/bosch/), 21 Ananda, 5 [Yamaha](/e-bikes/antrieb/yamaha/), die übrigen 6 andere Antriebe.',
        '45 Räder haben 800 Wh, 16 haben 720 Wh. Mehr zu großen Akkus im Ratgeber [E-Bike mit 800-Wh-Akku](/ratgeber/e-bike-800-wh-akku/).',
      ] },
      { heading: 'Was bringen 1.000 € mehr?', content: [
        'Bis 3.000 € gibt es 65 Modelle, siehe [Beste E-Bikes unter 3.000 €](/ratgeber/beste-e-bikes-unter-3000-euro/). Zwischen 3.001 und 4.000 € kommen 84 dazu.',
        'Ein Beispiel: Das Cube Kathmandu Hybrid EXC 800 für 3.999 € hat eine Fox-Federgabel, Shimano XT mit 12 Gängen, ABS, Gepäckträger und Beleuchtung. Die Ausstattung unterscheidet sich je Modell, vergleiche also die Produktseiten.',
      ] },
      { heading: 'Welcher Typ passt?', content: [
        'Für Alltag und Touren lies [Trekking E-Bike kaufen](/ratgeber/trekking-e-bike-kaufen/), für die Stadt [E-Citybike kaufen](/ratgeber/e-citybike-kaufen/), fürs Gelände [E-Mountainbike kaufen](/ratgeber/e-mountainbike-kaufen/).',
        'Die Größe prüfst du mit dem [Rahmengrößen-Rechner](/groessenberatung/).',
      ] },
      { heading: 'Bestellen und Angebot', content: [
        'Die [Lieferung](/versand/) ist ab 99 € kostenlos. Bezahlt wird per Banküberweisung oder Krypto mit 10 % Rabatt, siehe [Zahlungsarten](/zahlungsarten/). Es gilt das 14-tägige [Widerrufsrecht](/rueckgabe/).',
        'Nenne uns unten Budget, Körpergröße und Einsatz für ein kostenloses, unverbindliches Angebot.',
      ] },
    ],
    sectionsEn: [
      { heading: 'What you get up to €4,000', content: [
        'Of 290 e-bikes, 149 cost €4,000 or less: 60 [trekking bikes](/en/e-bikes/electric-trekking-bikes/), 43 [city bikes](/en/e-bikes/electric-city-bikes/), 32 [hardtails](/en/e-bikes/electric-mountain-bikes/hardtail/), 5 [full-suspension bikes](/en/e-bikes/electric-mountain-bikes/full-suspension/), 5 folding bikes, 2 cargo bikes, 1 gravel bike and 1 road bike.',
        'For every price level see [All e-bikes](/en/e-bikes/).',
      ] },
      { heading: 'Brands', content: [
        '81 models are from [Cube](/en/brands/cube/), 30 from Zündapp, 21 from Winora, 9 from [Haibike](/en/brands/haibike/), 6 from Ghost and 2 from Canyon.',
        'The two biggest sports brands are compared in [Cube vs Haibike](/en/guides/cube-vs-haibike/).',
      ] },
      { heading: 'Motor and battery', content: [
        '117 models have a [Bosch motor](/en/e-bikes/motor/bosch/), 21 Ananda, 5 [Yamaha](/en/e-bikes/motor/yamaha/) and the other 6 use other drives.',
        '45 bikes have 800 Wh and 16 have 720 Wh. More on large batteries in [800 Wh battery e-bikes](/en/guides/800-wh-battery-e-bikes/).',
      ] },
      { heading: 'What does €1,000 more buy?', content: [
        'Up to €3,000 there are 65 models, see [Best e-bikes under €3,000](/en/guides/best-e-bikes-under-3000-euro/). From €3,001 to €4,000 another 84 join them.',
        'One example: the Cube Kathmandu Hybrid EXC 800 at €3,999 has a Fox suspension fork, 12-speed Shimano XT, ABS, a rear rack and lights. Equipment differs by model, so compare the product pages.',
      ] },
      { heading: 'Which type fits?', content: [
        'For daily use and tours read [Buy a trekking e-bike](/en/guides/buy-trekking-e-bike/), for town [Buy an electric city bike](/en/guides/buy-electric-city-bike/), for off road [Buy an electric mountain bike](/en/guides/buy-electric-mountain-bike/).',
        'Check your size with the [frame size calculator](/en/size-guide/).',
      ] },
      { heading: 'Order and quote', content: [
        '[Delivery](/en/shipping/) is free from €99. You pay by bank transfer or crypto with 10% off, see [payment methods](/en/payment-methods/). The 14-day [right of withdrawal](/en/returns/) applies.',
        'Tell us budget, height and intended use below for a free, non-binding quote.',
      ] },
    ],
    products: ['cube-kathmandu-hybrid-exc-800', 'haibike-trekking-75-htou1', 'winora-sinus-r5-wsgp1'],
    faqDe: [
      ['Wie viele E-Bikes bis 4.000 € gibt es?', '149 Modelle im Katalog dieses Shops.'],
      ['Bekomme ich bis 4.000 € ein E-Bike mit 800-Wh-Akku?', 'Ja, 45 Modelle in diesem Preisbereich haben 800 Wh.'],
      ['Welche Motoren gibt es in diesem Preisbereich?', 'Überwiegend Bosch (117), außerdem Ananda, Yamaha und einige andere.'],
      ['Gibt es Fullys bis 4.000 €?', 'Ja, 5 Modelle.'],
      ['Wie kann ich bezahlen?', 'Per Banküberweisung oder Kryptowährung, bei Krypto mit 10 % Rabatt.'],
      ['Kann ich ein Angebot anfordern?', 'Ja, kostenlos und unverbindlich über das Formular unten.'],
    ],
    faqEn: [
      ['How many e-bikes cost up to €4,000?', '149 models in this shop’s catalogue.'],
      ['Can I get an 800 Wh e-bike for under €4,000?', 'Yes, 45 models in this range have 800 Wh.'],
      ['Which motors are available in this range?', 'Mostly Bosch (117), plus Ananda, Yamaha and a few others.'],
      ['Are there full-suspension bikes up to €4,000?', 'Yes, 5 models.'],
      ['How can I pay?', 'By bank transfer or cryptocurrency, with 10% off for crypto.'],
      ['Can I request a quote?', 'Yes, free and non-binding through the form below.'],
    ],
    quote: true,
    related: [L.all, L.u3000, L.trekkingCat, L.city, L.hardtail, L.fully, L.cube, L.haibike, L.bosch, L.size, L.ship, L.pay, L.returns, L.contact, L.u3000Guide, L.cubeGuide, L.whGuide, L.trekkingGuide, L.cityGuide, L.mtbGuide],
  },
];
