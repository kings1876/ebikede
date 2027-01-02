import type { GuideArticle, GuideLink } from './guides';

// Eleventh guide batch: one transactional post (ordering the right frame size online) and one commercial-investigation post (XXL e-bikes for tall riders).
// Same rules as guides-commercial.ts: facts come from the service pages and the catalogue, paragraphs may contain [label](path) links.
// Size facts: the shop has a frame size calculator (/groessenberatung/); sizes are labelled in letters (XS to XXL, 2XS to 2XL) or in cm (42 to 64 cm), some models have high-frame and step-through variants;
// advice by email for frame size questions; 14-day withdrawal, flat 79 EUR return within Germany, free freight delivery from 99 EUR otherwise 49 EUR, payment before dispatch (transfer or crypto, 10% off for crypto).
// XXL figures (catalogue, checked 18 Dec 2026): 28 models offer an XXL, 2XL or 64 cm frame, 2,499 to 9,999 EUR: 13 Cube Reaction Hybrid hardtail MTBs (Bosch, 720 or 800 Wh, 2,499 to 4,799 EUR),
// 11 trekking bikes (Winora Yucatan, Haibike Trekking and Cube Kathmandu, Yamaha 720 Wh or Bosch 800 Wh, 3,199 to 4,999 EUR) and 4 Canyon Endurace:ONfly road bikes (2XL, 3,999 to 9,999 EUR).
// Not every product description states a permitted total weight, so the post tells readers to check the manufacturer's limit and ask before ordering.

const L: Record<string, GuideLink> = {
  all: { de: '/e-bikes/', en: '/en/e-bikes/', labelDe: 'Alle E-Bikes', labelEn: 'All e-bikes' },
  u3000: { de: '/e-bikes/unter-3000-euro/', en: '/en/e-bikes/under-3000-euro/', labelDe: 'E-Bikes unter 3.000 €', labelEn: 'E-bikes under €3,000' },
  trekkingCat: { de: '/e-bikes/e-trekkingbikes/', en: '/en/e-bikes/electric-trekking-bikes/', labelDe: 'E-Trekkingbikes', labelEn: 'Electric trekking bikes' },
  city: { de: '/e-bikes/e-citybikes/', en: '/en/e-bikes/electric-city-bikes/', labelDe: 'E-Citybikes', labelEn: 'Electric city bikes' },
  hardtail: { de: '/e-bikes/e-mountainbikes/hardtail/', en: '/en/e-bikes/electric-mountain-bikes/hardtail/', labelDe: 'E-Mountainbikes Hardtail', labelEn: 'Hardtail e-mountain bikes' },
  road: { de: '/e-bikes/e-rennraeder/', en: '/en/e-bikes/electric-road-bikes/', labelDe: 'E-Rennräder', labelEn: 'Electric road bikes' },
  bosch: { de: '/e-bikes/antrieb/bosch/', en: '/en/e-bikes/motor/bosch/', labelDe: 'E-Bikes mit Bosch-Motor', labelEn: 'E-bikes with Bosch motor' },
  size: { de: '/groessenberatung/', en: '/en/size-guide/', labelDe: 'Rahmengrößen-Rechner', labelEn: 'Frame size calculator' },
  ship: { de: '/versand/', en: '/en/shipping/', labelDe: 'Versand & Lieferung', labelEn: 'Shipping & delivery' },
  pay: { de: '/zahlungsarten/', en: '/en/payment-methods/', labelDe: 'Zahlungsarten & 10 % Krypto-Rabatt', labelEn: 'Payment methods & 10% crypto discount' },
  returns: { de: '/rueckgabe/', en: '/en/returns/', labelDe: 'Rückgabe & Widerruf', labelEn: 'Returns & withdrawal' },
  withdraw: { de: '/widerruf/', en: '/en/withdrawal/', labelDe: 'Widerrufsrecht', labelEn: 'Right of withdrawal' },
  warranty: { de: '/garantie/', en: '/en/warranty/', labelDe: 'Garantie & Gewährleistung', labelEn: 'Warranty' },
  contact: { de: '/kontakt/', en: '/en/contact/', labelDe: 'Kontakt', labelEn: 'Contact' },
  faq: { de: '/faq/', en: '/en/faq/', labelDe: 'Häufige Fragen', labelEn: 'FAQ' },
  cube: { de: '/marken/cube/', en: '/en/brands/cube/', labelDe: 'Cube E-Bikes', labelEn: 'Cube e-bikes' },
  winora: { de: '/marken/winora/', en: '/en/brands/winora/', labelDe: 'Winora E-Bikes', labelEn: 'Winora e-bikes' },
  buying: { de: '/ratgeber/e-bike-kaufberatung/', en: '/en/guides/e-bike-buying-guide/', labelDe: 'E-Bike Kaufberatung', labelEn: 'E-bike buying guide' },
  online: { de: '/ratgeber/e-bike-online-kaufen/', en: '/en/guides/buy-e-bike-online/', labelDe: 'E-Bike online kaufen', labelEn: 'Buy an e-bike online' },
  quoteGuide: { de: '/ratgeber/e-bike-angebot-anfordern/', en: '/en/guides/request-e-bike-quote/', labelDe: 'E-Bike Angebot anfordern', labelEn: 'Request an e-bike quote' },
  deliveryGuide: { de: '/ratgeber/e-bike-lieferung-versand/', en: '/en/guides/e-bike-delivery/', labelDe: 'E-Bike Lieferung & Versand', labelEn: 'E-bike delivery & shipping' },
  returnGuide: { de: '/ratgeber/e-bike-rueckgabe-widerruf/', en: '/en/guides/return-e-bike/', labelDe: 'E-Bike zurückgeben: Widerruf & Rückgabe', labelEn: 'Returning an e-bike: withdrawal steps' },
  warrantyGuide: { de: '/ratgeber/e-bike-garantie-mangel/', en: '/en/guides/e-bike-warranty-claim/', labelDe: 'E-Bike Garantie & Mangel melden', labelEn: 'E-bike warranty: report a defect' },
  brandGuide: { de: '/ratgeber/beste-e-bike-marken/', en: '/en/guides/best-e-bike-brands/', labelDe: 'Beste E-Bike Marken im Vergleich', labelEn: 'Best e-bike brands compared' },
  batteryGuide: { de: '/ratgeber/e-bike-akku-reichweite/', en: '/en/guides/battery-and-range/', labelDe: 'Akku & Reichweite', labelEn: 'Battery & range' },
  motorGuide: { de: '/ratgeber/e-bike-motor-mittelmotor-nabenmotor/', en: '/en/guides/e-bike-motor-mid-drive-vs-hub/', labelDe: 'E-Bike Motor: Mittelmotor oder Nabenmotor', labelEn: 'E-bike motor: mid-drive or hub' },
  mtbGuide: { de: '/ratgeber/e-mountainbike-kaufen/', en: '/en/guides/buy-electric-mountain-bike/', labelDe: 'E-Mountainbike kaufen', labelEn: 'Buy an electric mountain bike' },
  trekkingGuide: { de: '/ratgeber/trekking-e-bike-kaufen/', en: '/en/guides/buy-trekking-e-bike/', labelDe: 'Trekking E-Bike kaufen', labelEn: 'Buy a trekking e-bike' },
  gravelGuide: { de: '/ratgeber/e-gravelbike-e-rennrad/', en: '/en/guides/electric-gravel-road-bikes/', labelDe: 'E-Gravelbike & E-Rennrad im Vergleich', labelEn: 'Electric gravel & road bikes compared' },
  seniorGuide: { de: '/ratgeber/e-bike-senioren/', en: '/en/guides/e-bike-for-seniors/', labelDe: 'E-Bike für Senioren', labelEn: 'E-bike for seniors' },
};

export const COMMERCIAL_GUIDES_11: GuideArticle[] = [
  {
    id: 'e-bike-rahmengroesse-bestellen',
    slugDe: 'e-bike-rahmengroesse-bestellen',
    slugEn: 'e-bike-frame-size-order',
    categoryDe: 'Kaufen',
    categoryEn: 'Buying',
    titleDe: 'E-Bike Rahmengröße richtig bestellen',
    titleEn: 'E-Bike Frame Size: Order the Right One',
    summaryDe: 'So findest du die passende Rahmengröße, wenn du ein E-Bike online bestellst: Größenangaben lesen, messen, Rechner nutzen und bei Unsicherheit nachfragen.',
    summaryEn: 'How to find the right frame size when you order an e-bike online: reading size labels, measuring, using the calculator and asking when you are unsure.',
    images: {
      dir: 'e-bike-rahmengroesse-bestellen',
      heroAltDe: 'Person hält ein Maßband in beiden Händen',
      heroAltEn: 'A person holding a measuring tape in both hands',
      inline: [
        {
          after: 2,
          altDe: 'Viele verschiedenfarbige Fahrräder dicht nebeneinander',
          altEn: 'Many differently coloured bicycles parked close together',
        },
        {
          after: 4,
          altDe: 'Frau fährt auf einem E-Bike durch eine Stadtstraße',
          altEn: 'Woman riding an electric bike along a city street',
        },
      ],
    },
    keyTakeawaysDe: [
      'Die Rahmengröße entscheidet über Komfort und Kontrolle. Bei einem Online-Kauf lohnt es sich, sie vor der Bestellung sorgfältig zu klären.',
      'Größen sind je nach Modell in Buchstaben (XS bis XXL) oder in Zentimetern (42 bis 64 cm) angegeben. Manche Modelle gibt es zusätzlich als Hochrahmen oder Tiefeinstieg.',
      'Nutze den Rahmengrößen-Rechner im Shop. Liegst du zwischen zwei Größen, schreibe uns eine E-Mail, wir antworten persönlich.',
      'Zur Sicherheit gilt das 14-tägige Widerrufsrecht. Die Rücksendung kostet pauschal 79 € innerhalb Deutschlands.',
    ],
    keyTakeawaysEn: [
      'Frame size decides comfort and control. When you buy online it pays to settle it carefully before you order.',
      'Depending on the model, sizes are given in letters (XS to XXL) or in centimetres (42 to 64 cm). Some models also come as high frame or step-through.',
      'Use the frame size calculator in the shop. If you are between two sizes, email us and we reply personally.',
      'The 14-day right of withdrawal gives you a safety net. Returning a bike costs a flat €79 within Germany.',
    ],
    noteDe: 'Stand: Dezember 2026. Die Größenangaben stammen aus dem Katalog. Die Herstellerangaben zum Rahmen und zur Körpergröße sind maßgeblich, bei Fragen schreibst du uns vor der Bestellung.',
    noteEn: 'As of December 2026. The size details come from the catalogue. The manufacturer data on frame and rider height takes precedence, and if you have questions you can write to us before ordering.',
    sectionsDe: [
      {
        heading: 'Warum die Rahmengröße so wichtig ist',
        content: [
          'Ein zu großes Rad lässt sich schlecht kontrollieren, ein zu kleines führt zu einer gedrungenen Haltung. Beides kostet Komfort, und bei einem E-Bike mit Motor und Akku fällt es durch das höhere Gewicht noch stärker auf. Die richtige Größe ist deshalb wichtiger als jedes Ausstattungsdetail.',
          'Beim Kauf im Laden setzt du dich einfach drauf. Online brauchst du dafür ein paar Messwerte und einen klaren Blick auf die Größenangaben.',
        ],
      },
      {
        heading: 'Größenangaben richtig lesen',
        content: [
          'Im Shop findest du zwei Schreibweisen. Viele Räder tragen Buchstaben von XS bis XL, manche auch XXL oder 2XL. Andere, vor allem City- und Trekkingräder, sind in Zentimetern angegeben, von 42 cm bis 64 cm. Die Zentimeterangabe meint die Rahmenhöhe, die Buchstaben sind eine Einteilung des Herstellers.',
          'Manche Modelle gibt es außerdem als Hochrahmen (Diamant) oder als Tiefeinstieg, bei denen die Größe gleich benannt ist, aber die Form des Rahmens wechselt. Bei Fragen zu einem bestimmten Modell hilft der Hersteller-Größenhinweis in der Produktbeschreibung.',
        ],
      },
      {
        heading: 'So bestimmst du deine Größe in drei Schritten',
        content: [
          'Erstens misst du deine Körpergröße ohne Schuhe. Zweitens misst du die Schrittlänge, also den Abstand vom Boden bis in den Schritt. Drittens gibst du die Werte in den [Rahmengrößen-Rechner](/groessenberatung/) ein und vergleichst das Ergebnis mit den Größen des Modells, das dir gefällt.',
          'Der Rechner liefert eine Empfehlung, keine Garantie. Die Sitzposition hängt auch von Lenker, Sattel und deinem Fahrstil ab.',
        ],
      },
      {
        heading: 'Zwischen zwei Größen',
        content: [
          'Liegst du genau zwischen zwei Größen, schreibe uns eine E-Mail über die Seite [Kontakt](/kontakt/) mit Körpergröße, Schrittlänge und dem Modell. Wir antworten persönlich und sagen dir, welche Größe wir empfehlen würden.',
          'Als Faustregel für die Entscheidung gilt: Wer ein sportliches Rad mit gebückter Haltung möchte, wählt eher die kleinere Größe. Wer aufrecht und entspannt sitzen will, eher die größere. Für Einsteiger mit niedrigem Einstieg ist der [Ratgeber für Senioren](/ratgeber/e-bike-senioren/) eine gute Ergänzung.',
        ],
      },
      {
        heading: 'Sicher bestellen: Widerruf und Rücksendung',
        content: [
          'Auch bei sorgfältiger Messung kann ein Rad anders sitzen als erwartet. Du hast 14 Tage Widerrufsrecht, die Rücksendung eines sperrigen Fahrrads kostet pauschal 79 € innerhalb Deutschlands. Wie das abläuft, zeigt der Ratgeber [E-Bike zurückgeben](/ratgeber/e-bike-rueckgabe-widerruf/).',
          'Prüfe das Rad deshalb direkt nach der Lieferung in Ruhe. Wie die Spedition liefert, beschreibt der Ratgeber [E-Bike Lieferung & Versand](/ratgeber/e-bike-lieferung-versand/).',
        ],
      },
      {
        heading: 'Jetzt bestellen oder Angebot anfordern',
        content: [
          'Die Lieferung per Spedition ist ab 99 € kostenlos, darunter kostet sie 49 €. Du bezahlst vor dem Versand per Banküberweisung oder Krypto, mit 10 % Rabatt auf den Warenkorb bei Krypto. Die Details stehen unter [Zahlungsarten](/zahlungsarten/).',
          'Sprich uns vor der Bestellung an: Fordere unten ein kostenloses, unverbindliches Angebot an und nenne gleich deine Körpergröße und Schrittlänge. Mehr zum Ablauf steht im Ratgeber [E-Bike Angebot anfordern](/ratgeber/e-bike-angebot-anfordern/).',
        ],
      },
    ],
    sectionsEn: [
      {
        heading: 'Why frame size matters so much',
        content: [
          'A bike that is too big is hard to control, and one that is too small forces a cramped posture. Both cost comfort, and on an e-bike with motor and battery the extra weight makes it even more noticeable. The right size therefore matters more than any equipment detail.',
          'In a shop you simply sit on the bike. Online you need a few measurements and a clear view of the size labels.',
        ],
      },
      {
        heading: 'Reading size labels correctly',
        content: [
          'The shop uses two notations. Many bikes carry letters from XS to XL, some also XXL or 2XL. Others, mainly city and trekking bikes, are given in centimetres, from 42 cm to 64 cm. The centimetre figure refers to the frame height, while the letters are the manufacturer\'s grouping.',
          'Some models also come as a high frame (diamond) or as a step-through, where the size is named the same but the frame shape changes. For questions about a specific model, the manufacturer\'s size note in the product description helps.',
        ],
      },
      {
        heading: 'Find your size in three steps',
        content: [
          'First, measure your height without shoes. Second, measure your inseam, the distance from the floor to your crotch. Third, enter the values into the [frame size calculator](/en/size-guide/) and compare the result with the sizes of the model you like.',
          'The calculator gives a recommendation, not a guarantee. Riding position also depends on handlebar, saddle and your riding style.',
        ],
      },
      {
        heading: 'Between two sizes',
        content: [
          'If you fall right between two sizes, email us through the [contact](/en/contact/) page with your height, inseam and the model. We reply personally and tell you which size we would recommend.',
          'As a rule of thumb: if you want a sporty bike with a leaning posture, go for the smaller size. If you want to sit upright and relaxed, go for the larger one. For beginners who want a low step, the [seniors guide](/en/guides/e-bike-for-seniors/) is a good addition.',
        ],
      },
      {
        heading: 'Ordering safely: withdrawal and return',
        content: [
          'Even with careful measuring, a bike can sit differently than expected. You have a 14-day right of withdrawal, and returning a bulky bicycle costs a flat €79 within Germany. How it works is shown in the guide [Returning an e-bike](/en/guides/return-e-bike/).',
          'So check the bike calmly right after delivery. How the freight carrier delivers is described in the guide [E-bike delivery & shipping](/en/guides/e-bike-delivery/).',
        ],
      },
      {
        heading: 'Order now or request a quote',
        content: [
          'Freight delivery is free from €99, otherwise €49. You pay before dispatch by bank transfer or crypto, with 10% off the cart for crypto. The details are on the [payment methods](/en/payment-methods/) page.',
          'Talk to us before you order: request a free, non-binding quote below and give your height and inseam right away. More on the process is in the guide [Request an e-bike quote](/en/guides/request-e-bike-quote/).',
        ],
      },
    ],
    products: ['winora-tria-x7-wtbr1', 'cube-editor-hybrid-pro-360-fe', 'cube-supreme-hybrid-comfort-one-600'],
    faqDe: [
      ['Wie finde ich die richtige Rahmengröße für ein E-Bike?', 'Miss Körpergröße und Schrittlänge und nutze den Rahmengrößen-Rechner im Shop. Vergleiche das Ergebnis mit den Größen des Modells.'],
      ['Was bedeuten die Größenangaben in Zentimetern und in Buchstaben?', 'Zentimeter meinen die Rahmenhöhe, Buchstaben wie XS bis XXL sind eine Einteilung des Herstellers. Im Shop sind Größen von 42 cm bis 64 cm und von XS bis XXL zu finden.'],
      ['Was mache ich, wenn ich zwischen zwei Größen liege?', 'Schreibe uns eine E-Mail mit Körpergröße, Schrittlänge und Modell. Wir antworten persönlich mit einer Empfehlung.'],
      ['Kann ich ein E-Bike zurückgeben, wenn die Größe nicht passt?', 'Ja, du hast 14 Tage Widerrufsrecht. Die Rücksendung eines sperrigen Fahrrads kostet pauschal 79 € innerhalb Deutschlands.'],
      ['Wer liefert das E-Bike?', 'Eine Spedition liefert das Rad an deine Tür. Die Lieferung ist ab 99 € kostenlos, darunter kostet sie 49 €.'],
      ['Wann bezahle ich?', 'Vor dem Versand, per Banküberweisung oder Krypto. Bei Krypto gibt es 10 % Rabatt auf den Warenkorb.'],
    ],
    faqEn: [
      ['How do I find the right frame size for an e-bike?', 'Measure your height and inseam and use the frame size calculator in the shop. Compare the result with the sizes of the model.'],
      ['What do the sizes in centimetres and in letters mean?', 'Centimetres refer to the frame height, letters such as XS to XXL are the manufacturer\'s grouping. The shop has sizes from 42 cm to 64 cm and from XS to XXL.'],
      ['What if I am between two sizes?', 'Email us with your height, inseam and the model. We reply personally with a recommendation.'],
      ['Can I return an e-bike if the size does not fit?', 'Yes, you have a 14-day right of withdrawal. Returning a bulky bicycle costs a flat €79 within Germany.'],
      ['Who delivers the e-bike?', 'A freight carrier delivers the bike to your door. Delivery is free from €99, below that it costs €49.'],
      ['When do I pay?', 'Before dispatch, by bank transfer or crypto. For crypto there is 10% off the cart.'],
    ],
    quote: true,
    related: [L.all, L.u3000, L.trekkingCat, L.city, L.size, L.ship, L.pay, L.returns, L.withdraw, L.warranty, L.contact, L.faq, L.buying, L.online, L.quoteGuide, L.deliveryGuide, L.returnGuide, L.warrantyGuide, L.seniorGuide, L.brandGuide],
  },
  {
    id: 'xxl-e-bike-grosse-menschen',
    slugDe: 'xxl-e-bike-grosse-menschen',
    slugEn: 'xxl-e-bikes-tall-riders',
    categoryDe: 'Vergleich',
    categoryEn: 'Comparison',
    titleDe: 'XXL E-Bike für große Menschen: 28 Modelle',
    titleEn: 'XXL E-Bikes for Tall Riders: 28 Models',
    summaryDe: '28 E-Bikes mit XXL-, 2XL- oder 64-cm-Rahmen von 2.499 € bis 9.999 € im Vergleich: Hardtail-MTBs, Trekkingräder und E-Rennräder für große Fahrer.',
    summaryEn: '28 e-bikes with an XXL, 2XL or 64 cm frame from €2,499 to €9,999 compared: hardtail MTBs, trekking bikes and road bikes for tall riders.',
    images: {
      dir: 'xxl-e-bike-grosse-menschen',
      heroAltDe: 'Mann fährt bei Tageslicht auf einer Straße Fahrrad',
      heroAltEn: 'A man riding a bicycle along a road in daylight',
      inline: [
        {
          after: 2,
          altDe: 'Mann fährt auf einem Fahrrad an hohen Gebäuden vorbei',
          altEn: 'A man riding a bicycle past tall buildings',
        },
        {
          after: 4,
          altDe: 'Zwei Personen fahren nebeneinander auf E-Bikes eine Straße entlang',
          altEn: 'Two people riding electric bikes side by side down a street',
        },
      ],
    },
    keyTakeawaysDe: [
      '28 Modelle im Shop gibt es mit XXL-, 2XL- oder 64-cm-Rahmen: 13 Cube Reaction Hardtail-MTBs, 11 Trekkingräder und 4 Canyon E-Rennräder.',
      'Die Preise reichen von 2.499 € (Cube Reaction Hybrid Performance 720) bis 9.999 € (Canyon Endurace:ONfly Sub 10).',
      'Die XXL-Trekkingräder von Winora und Haibike haben einen Yamaha-Motor mit 720-Wh-Akku, die Cube Kathmandu und Reaction einen Bosch-Motor mit 800 Wh.',
      'Prüfe die maximale Fahrerlast beim Hersteller. Viele Produktbeschreibungen nennen das zulässige Gesamtgewicht, aber nicht alle. Schreibe uns vor der Bestellung, wenn du dir unsicher bist.',
    ],
    keyTakeawaysEn: [
      '28 models in the shop come with an XXL, 2XL or 64 cm frame: 13 Cube Reaction hardtail MTBs, 11 trekking bikes and 4 Canyon road bikes.',
      'Prices run from €2,499 (Cube Reaction Hybrid Performance 720) to €9,999 (Canyon Endurace:ONfly Sub 10).',
      'The XXL trekking bikes from Winora and Haibike have a Yamaha motor with a 720 Wh battery, the Cube Kathmandu and Reaction a Bosch motor with 800 Wh.',
      'Check the maximum rider load with the manufacturer. Many product descriptions state the permitted total weight, but not all. Write to us before ordering if you are unsure.',
    ],
    noteDe: 'Stand: Dezember 2026. Modelle, Größen, Preise, Motoren und Akkus stammen aus dem Katalog. Die zulässige Gesamtlast legt der Hersteller fest.',
    noteEn: 'As of December 2026. Models, sizes, prices, motors and batteries come from the catalogue. The permitted total load is set by the manufacturer.',
    sectionsDe: [
      {
        heading: 'Große Fahrer brauchen den passenden Rahmen',
        content: [
          'Wer groß ist, findet bei vielen Rädern nur die größte Größe knapp passend. Ein zu kleiner Rahmen führt zu einer gebückten Haltung, schmerzenden Knien und einer unsicheren Lenkung. Deshalb lohnt der Blick auf Modelle mit XXL-, 2XL- oder 64-cm-Rahmen.',
          'Im Shop sind das 28 von 290 Modellen. Wie du deine Größe bestimmst, erklärt der Ratgeber [E-Bike Rahmengröße richtig bestellen](/ratgeber/e-bike-rahmengroesse-bestellen/).',
        ],
      },
      {
        heading: 'Die 13 Cube Reaction Hardtails in XXL',
        content: [
          'Das Cube Reaction Hybrid ist ein [Hardtail-E-Mountainbike](/e-bikes/e-mountainbikes/hardtail/) mit Bosch-Motor in der Größe XXL (29 Zoll). Los geht es mit dem Reaction Hybrid Performance 720 für 2.499 €, dazu kommen Varianten bis zum Reaction Hybrid SLT 800 für 4.799 €. Die Modelle mit 720 Wh kosten zwischen 2.499 € und 2.999 €, die mit 800 Wh zwischen 3.199 € und 4.799 €.',
          'Das Hardtail ist das einfachere und wartungsärmere Konzept. Wer es lieber komfortabler mag, liest den Ratgeber [E-Mountainbike kaufen](/ratgeber/e-mountainbike-kaufen/) zum Unterschied zum Fully. Mehr zur Marke steht unter [Cube E-Bikes](/marken/cube/).',
        ],
      },
      {
        heading: 'Die 11 XXL-Trekkingräder',
        content: [
          'Bei den [Trekkingrädern](/e-bikes/e-trekkingbikes/) gibt es XXL in der Hochrahmen- und teils auch in der Tiefeinstieg-Variante. Das Winora Yucatan X8 (3.199 €), X10 (3.499 €), X12 (3.999 €) und X12 Pro (4.499 €) sowie die Haibike Trekking 4 (3.399 €), 5 (3.699 €), 7.5 (4.299 €) und 7 (4.499 €) haben einen Yamaha-Motor, die meisten mit 720-Wh-Akku, das Haibike Trekking 7 einen Bosch-Motor mit 800 Wh.',
          'Die Cube Kathmandu Hybrid EXC 800 (3.999 €), SLX 800 (4.499 €) und SLT 800 (4.999 €) gibt es in 64 cm, jeweils mit Bosch-Motor und 800-Wh-Akku. Mehr zur Auswahl im Ratgeber [Trekking E-Bike kaufen](/ratgeber/trekking-e-bike-kaufen/).',
        ],
      },
      {
        heading: 'Die 4 Canyon E-Rennräder in 2XL',
        content: [
          'Auch das [E-Rennrad](/e-bikes/e-rennraeder/) Canyon Endurace:ONfly gibt es in 2XL, in allen vier Ausführungen: CF 6 (3.999 €), CF 7 (5.499 €), CF 8 (6.999 €) und Sub 10 (9.999 €). Sie haben einen Carbonrahmen und den TQ-Motor mit 292-Wh-Akku. Details zum Vergleich der Rennräder und Gravelbikes stehen im Ratgeber [E-Gravelbike & E-Rennrad](/ratgeber/e-gravelbike-e-rennrad/).',
        ],
      },
      {
        heading: 'Gewicht und Belastung prüfen',
        content: [
          'Neben der Rahmenhöhe zählt die zulässige Gesamtlast aus Fahrer, Gepäck und Rad. Sie legt der Hersteller fest, viele Produktbeschreibungen im Shop nennen sie, aber nicht alle. Prüfe sie in den Unterlagen des Herstellers, und schreibe uns über [Kontakt](/kontakt/), wenn du vor der Bestellung eine Auskunft brauchst.',
          'Ein größerer Akku hilft bei höherem Gewicht und langen Strecken, mehr dazu im Ratgeber [E-Bike Akku & Reichweite](/ratgeber/e-bike-akku-reichweite/).',
        ],
      },
      {
        heading: 'Bestellen und Passform sichern',
        content: [
          'Die Lieferung per Spedition ist ab 99 € kostenlos, sonst 49 €. Du bezahlst vor dem Versand per Banküberweisung oder Krypto, mit 10 % Rabatt auf den Warenkorb bei Krypto. Dazu gilt das 14-tägige Widerrufsrecht, wie der Ratgeber [E-Bike zurückgeben](/ratgeber/e-bike-rueckgabe-widerruf/) zeigt.',
          'Nutze den [Rahmengrößen-Rechner](/groessenberatung/) und fordere unten ein kostenloses, unverbindliches Angebot an, wenn du zwischen zwei Größen liegst.',
        ],
      },
    ],
    sectionsEn: [
      {
        heading: 'Tall riders need the right frame',
        content: [
          'If you are tall, on many bikes only the largest size just about fits. A frame that is too small means a hunched posture, sore knees and unsteady steering. That is why it pays to look at models with an XXL, 2XL or 64 cm frame.',
          'In the shop that is 28 of 290 models. How to work out your size is explained in the guide [E-bike frame size: order the right one](/en/guides/e-bike-frame-size-order/).',
        ],
      },
      {
        heading: 'The 13 Cube Reaction hardtails in XXL',
        content: [
          'The Cube Reaction Hybrid is a [hardtail e-mountain bike](/en/e-bikes/electric-mountain-bikes/hardtail/) with a Bosch motor in size XXL (29 inch). It starts with the Reaction Hybrid Performance 720 at €2,499, with variants up to the Reaction Hybrid SLT 800 at €4,799. The 720 Wh models cost between €2,499 and €2,999, the 800 Wh ones between €3,199 and €4,799.',
          'The hardtail is the simpler, lower-maintenance concept. If you prefer more comfort, read the guide [Buy an electric mountain bike](/en/guides/buy-electric-mountain-bike/) on the difference to a full-suspension bike. More on the make at [Cube e-bikes](/en/brands/cube/).',
        ],
      },
      {
        heading: 'The 11 XXL trekking bikes',
        content: [
          'Among the [trekking bikes](/en/e-bikes/electric-trekking-bikes/) there is XXL in the high-frame and partly also the step-through version. The Winora Yucatan X8 (€3,199), X10 (€3,499), X12 (€3,999) and X12 Pro (€4,499) and the Haibike Trekking 4 (€3,399), 5 (€3,699), 7.5 (€4,299) and 7 (€4,499) have a Yamaha motor, most with a 720 Wh battery, while the Haibike Trekking 7 has a Bosch motor with 800 Wh.',
          'The Cube Kathmandu Hybrid EXC 800 (€3,999), SLX 800 (€4,499) and SLT 800 (€4,999) come in 64 cm, each with a Bosch motor and an 800 Wh battery. More on the choice in the guide [Buy a trekking e-bike](/en/guides/buy-trekking-e-bike/).',
        ],
      },
      {
        heading: 'The 4 Canyon road bikes in 2XL',
        content: [
          'The [electric road bike](/en/e-bikes/electric-road-bikes/) Canyon Endurace:ONfly also comes in 2XL, in all four versions: CF 6 (€3,999), CF 7 (€5,499), CF 8 (€6,999) and Sub 10 (€9,999). They have a carbon frame and the TQ motor with a 292 Wh battery. Details on comparing road and gravel bikes are in the guide [Electric gravel & road bikes](/en/guides/electric-gravel-road-bikes/).',
        ],
      },
      {
        heading: 'Check weight and load',
        content: [
          'Besides frame height, the permitted total load of rider, luggage and bike counts. The manufacturer sets it, and many product descriptions in the shop state it, but not all. Check it in the manufacturer\'s documents, and write to us via [contact](/en/contact/) if you need information before ordering.',
          'A bigger battery helps with higher weight and long distances, more in the guide [E-bike battery & range](/en/guides/battery-and-range/).',
        ],
      },
      {
        heading: 'Order and get the fit right',
        content: [
          'Freight delivery is free from €99, otherwise €49. You pay before dispatch by bank transfer or crypto, with 10% off the cart for crypto. The 14-day right of withdrawal applies as well, as the guide [Returning an e-bike](/en/guides/return-e-bike/) shows.',
          'Use the [frame size calculator](/en/size-guide/) and request a free, non-binding quote below if you are between two sizes.',
        ],
      },
    ],
    products: ['cube-reaction-hybrid-performance-720', 'winora-yucatan-x8-wycr2', 'cube-kathmandu-hybrid-exc-800'],
    faqDe: [
      ['Wie viele E-Bikes gibt es im Shop in XXL?', 'Es sind 28 Modelle mit XXL-, 2XL- oder 64-cm-Rahmen: 13 Cube Reaction Hardtails, 11 Trekkingräder und 4 Canyon E-Rennräder.'],
      ['Was kostet ein XXL-E-Bike?', 'Die Preise reichen von 2.499 € für das Cube Reaction Hybrid Performance 720 bis 9.999 € für das Canyon Endurace:ONfly Sub 10.'],
      ['Welche Motoren haben die XXL-Trekkingräder?', 'Die Winora Yucatan und Haibike Trekking haben meist einen Yamaha-Motor mit 720 Wh, das Haibike Trekking 7 und die Cube Kathmandu einen Bosch-Motor mit 800 Wh.'],
      ['Gibt es XXL auch mit Tiefeinstieg?', 'Ja, bei den Winora Yucatan X8, X10, X12 und X12 Pro sowie bei den Haibike Trekking 4, 5 und 7 gibt es XXL als Hochrahmen und als Tiefeinstieg.'],
      ['Wo finde ich die maximale Fahrerlast?', 'Beim Hersteller. Viele Produktbeschreibungen nennen das zulässige Gesamtgewicht, aber nicht alle. Schreibe uns vor der Bestellung, wenn du eine Auskunft brauchst.'],
      ['Kann ich zurückgeben, wenn der Rahmen nicht passt?', 'Ja, du hast 14 Tage Widerrufsrecht. Die Rücksendung eines sperrigen Fahrrads kostet pauschal 79 € innerhalb Deutschlands.'],
    ],
    faqEn: [
      ['How many XXL e-bikes does the shop have?', 'There are 28 models with an XXL, 2XL or 64 cm frame: 13 Cube Reaction hardtails, 11 trekking bikes and 4 Canyon road bikes.'],
      ['What does an XXL e-bike cost?', 'Prices run from €2,499 for the Cube Reaction Hybrid Performance 720 to €9,999 for the Canyon Endurace:ONfly Sub 10.'],
      ['Which motors do the XXL trekking bikes have?', 'The Winora Yucatan and Haibike Trekking mostly have a Yamaha motor with 720 Wh, the Haibike Trekking 7 and the Cube Kathmandu a Bosch motor with 800 Wh.'],
      ['Is XXL also available as a step-through?', 'Yes, the Winora Yucatan X8, X10, X12 and X12 Pro and the Haibike Trekking 4, 5 and 7 come in XXL as a high frame and as a step-through.'],
      ['Where do I find the maximum rider load?', 'With the manufacturer. Many product descriptions state the permitted total weight, but not all. Write to us before ordering if you need information.'],
      ['Can I return it if the frame does not fit?', 'Yes, you have a 14-day right of withdrawal. Returning a bulky bicycle costs a flat €79 within Germany.'],
    ],
    quote: true,
    related: [L.all, L.u3000, L.trekkingCat, L.hardtail, L.road, L.bosch, L.cube, L.winora, L.size, L.ship, L.pay, L.returns, L.contact, L.buying, L.motorGuide, L.batteryGuide, L.mtbGuide, L.trekkingGuide, L.gravelGuide, L.quoteGuide],
  },
];
