import type { GuideArticle, GuideLink } from './guides';

// Sixteenth guide batch: one transactional post (ordering a previous model year) and one commercial-investigation post (Bosch vs Yamaha).
// Same rules as guides-commercial.ts: facts come from the service pages and the catalogue, paragraphs may contain [label](path) links.
// Catalogue, checked 30 Dec 2026: 58 models labelled model year 2023-2025 (18 up to 4,000 EUR, 2 up to 3,000 EUR), 30 labelled 2026.
// Ten models exist both as 2025/2024 and 2026: same price 4, 2026 dearer 5, 2026 cheaper 1. No discount is claimed.
// Bosch 232 models (1,849 to 11,000 EUR), Yamaha 18 (3,199 to 7,999 EUR, all 720 Wh, 8 trekking and 10 full suspension).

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

export const COMMERCIAL_GUIDES_16: GuideArticle[] = [
  {
    id: 'e-bike-vorjahresmodell-bestellen',
    slugDe: 'e-bike-vorjahresmodell-bestellen',
    slugEn: 'order-previous-year-e-bike',
    categoryDe: 'Kaufen',
    categoryEn: 'Buying',
    titleDe: 'E-Bike Vorjahresmodell bestellen',
    titleEn: 'Order a Previous-Year E-Bike',
    summaryDe: 'E-Bike Vorjahresmodell bestellen: 58 Räder mit Modelljahr 2023 bis 2025, Preisvergleich mit 2026, Prüfliste, Zahlung und kostenloses Angebot.',
    summaryEn: 'Order a previous-year e-bike: 58 bikes from model years 2023 to 2025, price comparison with 2026, checklist, payment and a free quote.',
    images: { dir: 'e-bike-vorjahresmodell-bestellen', heroAltDe: 'Geparkte Fahrräder in einem Fahrradständer', heroAltEn: 'Bicycles parked in a bike rack', inline: [{ after: 2, altDe: 'Radfahrer mit Helm auf einem Rennrad unterwegs', altEn: 'A cyclist with a helmet on a road bike' }, { after: 4, altDe: 'Fahrrad an einer Wand im Sonnenlicht', altEn: 'A bicycle leaning against a wall in sunlight' }] },
    keyTakeawaysDe: [
      '58 Räder im Shop tragen ein Modelljahr von 2023 bis 2025, 18 davon kosten höchstens 4.000 €.',
      'Ein älteres Modelljahr ist nicht automatisch günstiger: Von 10 direkten Paaren kosten 4 gleich viel wie 2026.',
      'Vergleiche Akku, Motor und Ausstattung, denn zwischen den Jahren ändern sie sich teilweise.',
      'Fordere unten ein kostenloses Angebot an und nenne das Wunschmodell.',
    ],
    keyTakeawaysEn: [
      '58 bikes in the shop carry a model year from 2023 to 2025, 18 of them at €4,000 or less.',
      'An older model year is not automatically cheaper: of 10 direct pairs, 4 cost the same as 2026.',
      'Compare battery, motor and equipment, because some change between years.',
      'Request a free quote below and name the model you want.',
    ],
    noteDe: 'Stand: 30. Dezember 2026. Preise und Modelljahre laut Katalog. Viele Modelle nennen kein Modelljahr. Verfügbarkeit bitte vor der Bestellung bestätigen lassen.',
    noteEn: 'As of 30 December 2026. Prices and model years from the catalogue. Many models state no model year. Please confirm availability before ordering.',
    sectionsDe: [
      { heading: 'Welche Modelljahre gibt es?', content: [
        'Im Katalog stehen 50 Räder mit Modelljahr 2025, 5 mit 2024 und 3 mit 2023. 30 Modelle sind als 2026 gekennzeichnet.',
        'Die älteren Jahrgänge stammen von [Haibike](/marken/haibike/), [Winora](/marken/winora/) und Ghost. Alle Räder findest du unter [Alle E-Bikes](/e-bikes/).',
      ] },
      { heading: 'Ist das Vorjahresmodell günstiger?', content: [
        'Nicht zwingend. Bei 10 Modellen gibt es beide Jahrgänge: 4 kosten gleich viel, 5 sind als 2026er teurer und 1 ist als 2026er günstiger.',
        'Beispiele: Haibike Trekking 3 kostet 2025 und 2026 jeweils 2.999 €. Haibike AllMtn 6 kostet als 2025er 5.999 €, als 2026er 5.499 €.',
      ] },
      { heading: 'Was sich zwischen den Jahren ändert', content: [
        'Beim Haibike Trekking 3 wächst der Akku von 500 auf 540 Wh, beim AllTrail 8 von 600 auf 800 Wh.',
        'Beim Haibike Trekking 4 hat der 2025er einen [Yamaha-Antrieb](/e-bikes/antrieb/yamaha/) mit 720 Wh, der 2026er einen [Bosch-Motor](/e-bikes/antrieb/bosch/) mit 600 Wh. Lies deshalb die Produktseite genau.',
      ] },
      { heading: 'Prüfliste vor der Bestellung', content: [
        'Prüfe Rahmengröße mit dem [Rahmengrößen-Rechner](/groessenberatung/), Akku, Motor und Ausstattung. Frage die Verfügbarkeit über die [Kontaktseite](/kontakt/) an.',
        'Für neue E-Bikes gilt die zweijährige gesetzliche Gewährleistung, siehe [Garantie](/garantie/).',
      ] },
      { heading: 'Zahlung, Lieferung, Widerruf', content: [
        'Bezahlt wird vor dem Versand per Banküberweisung oder Krypto, mit 10 % Rabatt bei Krypto, siehe [Zahlungsarten](/zahlungsarten/). Der [Versand](/versand/) ist ab 99 € kostenlos.',
        'Es gilt das 14-tägige [Widerrufsrecht](/rueckgabe/). Die Rücksendung eines sperrigen Fahrrads kostet pauschal 79 € innerhalb Deutschlands.',
      ] },
      { heading: 'Angebot anfordern', content: [
        'Nenne uns unten das Wunschmodell, deine Körpergröße und dein Budget. Du erhältst ein kostenloses, unverbindliches Angebot.',
        'So läuft die Anfrage ab: [E-Bike Angebot anfordern](/ratgeber/e-bike-angebot-anfordern/).',
      ] },
    ],
    sectionsEn: [
      { heading: 'Which model years are there?', content: [
        'The catalogue lists 50 bikes of model year 2025, 5 of 2024 and 3 of 2023. 30 models are marked 2026.',
        'The older years come from [Haibike](/en/brands/haibike/), [Winora](/en/brands/winora/) and Ghost. See every bike under [All e-bikes](/en/e-bikes/).',
      ] },
      { heading: 'Is the older model cheaper?', content: [
        'Not necessarily. Ten models exist in both years: 4 cost the same, 5 are dearer as 2026 and 1 is cheaper as 2026.',
        'Examples: the Haibike Trekking 3 costs €2,999 for both 2025 and 2026. The Haibike AllMtn 6 costs €5,999 as a 2025 and €5,499 as a 2026.',
      ] },
      { heading: 'What changes between years', content: [
        'On the Haibike Trekking 3 the battery grows from 500 to 540 Wh, on the AllTrail 8 from 600 to 800 Wh.',
        'The 2025 Haibike Trekking 4 has a [Yamaha drive](/en/e-bikes/motor/yamaha/) with 720 Wh, the 2026 a [Bosch motor](/en/e-bikes/motor/bosch/) with 600 Wh. So read the product page closely.',
      ] },
      { heading: 'Checklist before ordering', content: [
        'Check frame size with the [frame size calculator](/en/size-guide/), then battery, motor and equipment. Ask about availability via the [contact page](/en/contact/).',
        'New e-bikes come with two years of statutory warranty, see [warranty](/en/warranty/).',
      ] },
      { heading: 'Payment, delivery, withdrawal', content: [
        'You pay before dispatch by bank transfer or crypto, with 10% off for crypto, see [payment methods](/en/payment-methods/). [Shipping](/en/shipping/) is free from €99.',
        'The 14-day [right of withdrawal](/en/returns/) applies. Returning a bulky bicycle costs a flat €79 within Germany.',
      ] },
      { heading: 'Request a quote', content: [
        'Tell us the model, your height and your budget below. You get a free, non-binding quote.',
        'Here is how the request works: [Request an e-bike quote](/en/guides/request-e-bike-quote/).',
      ] },
    ],
    products: ['haibike-trekking-3-htbp1', 'haibike-trekking-4-htct1', 'haibike-trekking-65-htpt1'],
    faqDe: [
      ['Was ist ein Vorjahresmodell?', 'Ein Rad mit einem früheren Modelljahr als dem aktuellen, hier 2023 bis 2025.'],
      ['Ist es neu?', 'Ja, der Shop verkauft neue E-Bikes.'],
      ['Ist es immer günstiger?', 'Nein. Vergleiche die Preise je Modell.'],
      ['Wie viele gibt es?', '58 Modelle mit Modelljahr 2023 bis 2025, Stand 30. Dezember 2026.'],
      ['Gilt die Gewährleistung?', 'Ja, zwei Jahre gesetzliche Gewährleistung für neue E-Bikes.'],
      ['Kann ich ein Angebot anfordern?', 'Ja, kostenlos und unverbindlich über das Formular unten.'],
    ],
    faqEn: [
      ['What is a previous-year model?', 'A bike with an earlier model year than the current one, here 2023 to 2025.'],
      ['Is it new?', 'Yes, the shop sells new e-bikes.'],
      ['Is it always cheaper?', 'No. Compare the prices model by model.'],
      ['How many are there?', '58 models of model years 2023 to 2025, as of 30 December 2026.'],
      ['Does the warranty apply?', 'Yes, two years of statutory warranty for new e-bikes.'],
      ['Can I request a quote?', 'Yes, free and non-binding through the form below.'],
    ],
    quote: true,
    related: [L.all, L.u3000, L.trekkingCat, L.fully, L.haibike, L.haibike2, L.bosch, L.yamaha, L.size, L.ship, L.pay, L.returns, L.warranty, L.contact, L.faq, L.u4000Guide, L.quoteGuide, L.sizeGuide, L.trekkingGuide, L.buying],
  },
  {
    id: 'bosch-oder-yamaha-motor',
    slugDe: 'bosch-oder-yamaha-motor',
    slugEn: 'bosch-vs-yamaha-motor',
    categoryDe: 'Vergleich',
    categoryEn: 'Comparison',
    titleDe: 'Bosch oder Yamaha Motor? E-Bike Vergleich',
    titleEn: 'Bosch vs Yamaha E-Bike Motor',
    summaryDe: 'Bosch oder Yamaha: 232 gegen 18 E-Bikes, Preise ab 1.849 € bzw. 3.199 €, Drehmoment, Akkus und Kategorien im Vergleich, mit Angebot.',
    summaryEn: 'Bosch vs Yamaha: 232 against 18 e-bikes, prices from €1,849 and €3,199, torque, batteries and categories compared, with a free quote.',
    images: { dir: 'bosch-oder-yamaha-motor', heroAltDe: 'Mountainbiker auf einem Pfad im Wald', heroAltEn: 'A mountain biker on a forest path', inline: [{ after: 2, altDe: 'Radfahrer auf einer Landstraße', altEn: 'A cyclist on a country road' }, { after: 4, altDe: 'Fahrer auf einem Mountainbike in den Bergen', altEn: 'A rider on a mountain bike in the mountains' }] },
    keyTakeawaysDe: [
      'Im Shop haben 232 Räder einen Bosch-Motor und 18 einen Yamaha-Motor.',
      'Bosch beginnt bei 1.849 €, Yamaha bei 3.199 €. Yamaha gibt es als Trekkingrad (8) und Fully (10).',
      'Bosch reicht laut Produktbeschreibungen bis 120 Nm, Yamaha bis 85 Nm.',
      'Alle 18 Yamaha-Räder haben 720 Wh, bei Bosch gibt es 134 mit 800 Wh.',
    ],
    keyTakeawaysEn: [
      '232 bikes in the shop have a Bosch motor and 18 a Yamaha motor.',
      'Bosch starts at €1,849, Yamaha at €3,199. Yamaha comes as trekking bike (8) and full suspension (10).',
      'According to the product descriptions, Bosch goes up to 120 Nm, Yamaha up to 85 Nm.',
      'All 18 Yamaha bikes have 720 Wh; among Bosch bikes 134 have 800 Wh.',
    ],
    noteDe: 'Stand: Dezember 2026. Zahlen aus dem Katalog dieses Shops. Nicht jede Beschreibung nennt ein Drehmoment. Wir bewerten weder Qualität noch Haltbarkeit der Motoren und haben keine eigenen Fahrtests durchgeführt.',
    noteEn: 'As of December 2026. Figures from this shop’s catalogue. Not every description states a torque. We do not rank quality or durability and have not run our own ride tests.',
    sectionsDe: [
      { heading: 'Auswahl', content: [
        '232 E-Bikes mit [Bosch-Motor](/e-bikes/antrieb/bosch/) stehen 18 mit [Yamaha-Motor](/e-bikes/antrieb/yamaha/) gegenüber.',
        'Bosch steckt in Rädern von [Cube](/marken/cube/) (152), [Haibike](/marken/haibike/) (31), Winora (24), Ghost (20) und Zündapp (5). Yamaha gibt es bei Haibike (14) und [Winora](/marken/winora/) (4).',
      ] },
      { heading: 'Preise', content: [
        'Bosch reicht von 1.849 € bis 11.000 €, Yamaha von 3.199 € bis 7.999 €. Bis 4.000 € gibt es 117 Bosch- und 5 Yamaha-Räder.',
        'Mehr zum Budget im Ratgeber [E-Bike bis 4.000 Euro](/ratgeber/e-bike-bis-4000-euro/).',
      ] },
      { heading: 'Drehmoment', content: [
        'Die Bosch-Beschreibungen nennen Werte bis 120 Nm (83 Räder), die Yamaha-Beschreibungen 75 oder 85 Nm.',
        'Das Drehmoment ist nur ein Kriterium. Wo der Motor sitzt, erklärt [Mittelmotor oder Nabenmotor](/ratgeber/e-bike-motor-mittelmotor-nabenmotor/).',
      ] },
      { heading: 'Akku und Reichweite', content: [
        'Alle Yamaha-Räder im Shop haben 720 Wh. Bei Bosch reicht die Spanne von 360 bis 1.500 Wh, 134 Räder haben 800 Wh.',
        'Was die Reichweite beeinflusst, steht in [E-Bike Akku & Reichweite](/ratgeber/e-bike-akku-reichweite/).',
      ] },
      { heading: 'Welcher passt zu dir?', content: [
        'Für City-, Lasten-, Falt- oder Gravelräder bleibt in diesem Shop nur Bosch. Bei Trekking und Fully hast du die Wahl. Mehr Modelle zeigt [E-Bike mit Yamaha-Motor](/ratgeber/e-bike-yamaha-motor/).',
        'Ein Preisbeispiel: Cube Kathmandu Hybrid ONE 800 (Bosch) und Winora Yucatan X8 (Yamaha) kosten jeweils 3.199 €.',
      ] },
      { heading: 'Bestellen und Angebot', content: [
        'Die [Lieferung](/versand/) ist ab 99 € kostenlos, es gilt das 14-tägige [Widerrufsrecht](/rueckgabe/). Bei Krypto gibt es 10 % Rabatt, siehe [Zahlungsarten](/zahlungsarten/).',
        'Nenne uns unten Einsatz, Körpergröße und Budget für ein kostenloses, unverbindliches Angebot.',
      ] },
    ],
    sectionsEn: [
      { heading: 'Choice', content: [
        '232 e-bikes with a [Bosch motor](/en/e-bikes/motor/bosch/) face 18 with a [Yamaha motor](/en/e-bikes/motor/yamaha/).',
        'Bosch is fitted by [Cube](/en/brands/cube/) (152), [Haibike](/en/brands/haibike/) (31), Winora (24), Ghost (20) and Zündapp (5). Yamaha comes from Haibike (14) and [Winora](/en/brands/winora/) (4).',
      ] },
      { heading: 'Prices', content: [
        'Bosch runs from €1,849 to €11,000, Yamaha from €3,199 to €7,999. Up to €4,000 there are 117 Bosch and 5 Yamaha bikes.',
        'More on budget in [E-bikes under €4,000](/en/guides/e-bikes-under-4000-euros/).',
      ] },
      { heading: 'Torque', content: [
        'Bosch descriptions state up to 120 Nm (83 bikes), Yamaha descriptions 75 or 85 Nm.',
        'Torque is only one criterion. Motor position is explained in [Mid-drive or hub motor](/en/guides/e-bike-motor-mid-drive-vs-hub/).',
      ] },
      { heading: 'Battery and range', content: [
        'All Yamaha bikes in the shop have 720 Wh. Bosch ranges from 360 to 1,500 Wh, and 134 bikes have 800 Wh.',
        'What affects range is covered in [E-bike battery and range](/en/guides/battery-and-range/).',
      ] },
      { heading: 'Which one suits you?', content: [
        'For city, cargo, folding or gravel bikes only Bosch is offered in this shop. For trekking and full suspension you have the choice. More models in [Yamaha motor e-bikes](/en/guides/yamaha-motor-e-bike/).',
        'A price example: the Cube Kathmandu Hybrid ONE 800 (Bosch) and the Winora Yucatan X8 (Yamaha) both cost €3,199.',
      ] },
      { heading: 'Order and quote', content: [
        '[Delivery](/en/shipping/) is free from €99 and the 14-day [right of withdrawal](/en/returns/) applies. Crypto takes 10% off, see [payment methods](/en/payment-methods/).',
        'Tell us intended use, height and budget below for a free, non-binding quote.',
      ] },
    ],
    products: ['cube-kathmandu-hybrid-one-800', 'winora-yucatan-x8-wycr2', 'haibike-trekking-5-htmt1'],
    faqDe: [
      ['Ist Bosch oder Yamaha besser?', 'Das lässt sich aus unseren Katalogdaten nicht sagen. Entscheidend sind Einsatz, Budget und Modell.'],
      ['Welcher Motor hat mehr Drehmoment?', 'Laut Beschreibungen reicht Bosch bis 120 Nm, Yamaha bis 85 Nm.'],
      ['Was ist günstiger?', 'Im Shop beginnt Bosch bei 1.849 €, Yamaha bei 3.199 €.'],
      ['Welche Akkus gibt es mit Yamaha?', 'Alle 18 Yamaha-Räder haben 720 Wh.'],
      ['Gibt es Yamaha-Citybikes?', 'In diesem Shop nicht. Yamaha gibt es als Trekkingrad und Fully.'],
      ['Kann ich ein Angebot anfordern?', 'Ja, kostenlos und unverbindlich über das Formular unten.'],
    ],
    faqEn: [
      ['Is Bosch or Yamaha better?', 'Our catalogue data cannot say. Use, budget and model decide.'],
      ['Which motor has more torque?', 'Per the descriptions, Bosch goes up to 120 Nm, Yamaha up to 85 Nm.'],
      ['Which is cheaper?', 'In the shop, Bosch starts at €1,849 and Yamaha at €3,199.'],
      ['Which batteries come with Yamaha?', 'All 18 Yamaha bikes have 720 Wh.'],
      ['Are there Yamaha city bikes?', 'Not in this shop. Yamaha comes as trekking and full-suspension bikes.'],
      ['Can I request a quote?', 'Yes, free and non-binding through the form below.'],
    ],
    quote: true,
    related: [L.all, L.u3000, L.trekkingCat, L.fully, L.city, L.cube, L.haibike, L.haibike2, L.bosch, L.yamaha, L.size, L.ship, L.pay, L.contact, L.yamahaGuide, L.motorGuide, L.rangeGuide, L.u4000Guide, L.cubeGuide, L.mtbGuide],
  },
];
