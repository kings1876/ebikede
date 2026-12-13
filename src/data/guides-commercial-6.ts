import type { GuideArticle, GuideLink } from './guides';

// Sixth guide batch: a transactional how-to-order post (buying a bike online). Same rules as guides-commercial.ts:
// facts come from the service pages (shipping, payment, returns, warranty, imprint) and the catalogue, paragraphs may contain [label](path) links.
// Catalogue figures used below (checked 10 Dec 2026): 290 models from 7 brands, 649 to 13,000 EUR, 25 models up to 2,000 EUR and 65 up to 3,000 EUR.

const L: Record<string, GuideLink> = {
  all: { de: '/e-bikes/', en: '/en/e-bikes/', labelDe: 'Alle E-Bikes', labelEn: 'All e-bikes' },
  u2000: { de: '/e-bikes/unter-2000-euro/', en: '/en/e-bikes/under-2000-euro/', labelDe: 'E-Bikes unter 2.000 €', labelEn: 'E-bikes under €2,000' },
  u3000: { de: '/e-bikes/unter-3000-euro/', en: '/en/e-bikes/under-3000-euro/', labelDe: 'E-Bikes unter 3.000 €', labelEn: 'E-bikes under €3,000' },
  city: { de: '/e-bikes/e-citybikes/', en: '/en/e-bikes/electric-city-bikes/', labelDe: 'E-Citybikes', labelEn: 'Electric city bikes' },
  trekkingCat: { de: '/e-bikes/e-trekkingbikes/', en: '/en/e-bikes/electric-trekking-bikes/', labelDe: 'E-Trekkingbikes', labelEn: 'Electric trekking bikes' },
  mtb: { de: '/e-bikes/e-mountainbikes/', en: '/en/e-bikes/electric-mountain-bikes/', labelDe: 'E-Mountainbikes', labelEn: 'Electric mountain bikes' },
  size: { de: '/groessenberatung/', en: '/en/size-guide/', labelDe: 'Größenberatung', labelEn: 'Size guide' },
  ship: { de: '/versand/', en: '/en/shipping/', labelDe: 'Versand & Lieferung', labelEn: 'Shipping & delivery' },
  pay: { de: '/zahlungsarten/', en: '/en/payment-methods/', labelDe: 'Zahlungsarten & 10 % Krypto-Rabatt', labelEn: 'Payment methods & 10% crypto discount' },
  returns: { de: '/rueckgabe/', en: '/en/returns/', labelDe: 'Rückgabe & Widerruf', labelEn: 'Returns & withdrawal' },
  warranty: { de: '/garantie/', en: '/en/warranty/', labelDe: 'Garantie & Gewährleistung', labelEn: 'Warranty' },
  about: { de: '/ueber-uns/', en: '/en/about-us/', labelDe: 'Über EBike Zu Verkaufen', labelEn: 'About EBike Zu Verkaufen' },
  contact: { de: '/kontakt/', en: '/en/contact/', labelDe: 'Kontakt', labelEn: 'Contact' },
  buying: { de: '/ratgeber/e-bike-kaufberatung/', en: '/en/guides/e-bike-buying-guide/', labelDe: 'E-Bike Kaufberatung', labelEn: 'E-bike buying guide' },
  payGuide: { de: '/ratgeber/e-bike-zahlung/', en: '/en/guides/payment-and-crypto-discount/', labelDe: 'Zahlung & Krypto-Rabatt', labelEn: 'Payment & crypto discount' },
  crypto: { de: '/ratgeber/e-bike-mit-krypto-kaufen/', en: '/en/guides/buy-e-bike-with-crypto/', labelDe: 'E-Bike mit Krypto kaufen', labelEn: 'Buy an e-bike with crypto' },
  cheapGuide: { de: '/ratgeber/e-bike-guenstig-kaufen/', en: '/en/guides/buy-cheap-e-bike/', labelDe: 'E-Bike günstig kaufen', labelEn: 'Buy a cheap e-bike' },
  leasing: { de: '/ratgeber/e-bike-leasing-jobrad/', en: '/en/guides/bike-leasing-germany/', labelDe: 'E-Bike Leasing & JobRad', labelEn: 'Bike leasing in Germany' },
  law: { de: '/ratgeber/e-bike-recht/', en: '/en/guides/e-bike-laws-germany/', labelDe: 'E-Bike Gesetze in Deutschland', labelEn: 'E-bike laws in Germany' },
  care: { de: '/ratgeber/e-bike-pflege-wartung/', en: '/en/guides/care-and-maintenance/', labelDe: 'Pflege & Wartung', labelEn: 'Care & maintenance' },
  motor: { de: '/ratgeber/e-bike-motor-mittelmotor-nabenmotor/', en: '/en/guides/e-bike-motor-mid-drive-vs-hub/', labelDe: 'E-Bike Motor: Mittelmotor oder Nabenmotor', labelEn: 'E-bike motor: mid-drive or hub' },
};

export const COMMERCIAL_GUIDES_6: GuideArticle[] = [
  {
    id: 'e-bike-online-kaufen',
    slugDe: 'e-bike-online-kaufen',
    slugEn: 'buy-e-bike-online',
    categoryDe: 'Kaufen',
    categoryEn: 'Buying',
    titleDe: 'E-Bike online kaufen: so bestellst du sicher',
    titleEn: 'Buy an E-Bike Online: How to Order Safely',
    summaryDe: 'E-Bike online kaufen in 4 Schritten: Modell wählen, bezahlen, Lieferung fahrfertig montiert. Mit 14 Tagen Widerruf und 2 Jahren Gewährleistung.',
    summaryEn: 'Buy an e-bike online in 4 steps: pick a model, pay, get it delivered assembled. With a 14-day right of withdrawal and a 2-year warranty.',
    images: {
      dir: 'e-bike-online-kaufen',
      heroAltDe: 'Älterer Radfahrer mit Korb am Lenker auf einem roten Radweg in einem Park vor Hochhäusern',
      heroAltEn: 'Older cyclist with a basket on the handlebar on a red cycle path in a park in front of tower blocks',
      inline: [
        {
          after: 1,
          altDe: 'Frau sitzt mit dem Laptop auf einem Sofa und sucht online ein Modell aus',
          altEn: 'Woman sitting on a sofa with a laptop, choosing a model online',
        },
        {
          after: 3,
          altDe: 'Lächelnder Mann öffnet zu Hause einen Karton, der geliefert wurde',
          altEn: 'Smiling man opening a delivered cardboard box at home',
        },
      ],
    },
    keyTakeawaysDe: [
      'Du bestellst in vier Schritten: Modell und Größe wählen, in den Warenkorb legen, Daten eingeben, bezahlen. Neue Räder kommen fahrfertig montiert per Spedition.',
      'Du zahlst vor dem Versand per Banküberweisung oder Krypto. Bei Krypto zieht der Shop 10 % vom gesamten Warenkorb ab, bei 2.599 € sind das 259,90 €.',
      'Die Lieferung nach Deutschland ist ab 99 € kostenlos. Du hast 14 Tage Widerrufsrecht und zwei Jahre gesetzliche Gewährleistung.',
      'Bestelle ein Modell direkt unten oder fordere ein kostenloses, unverbindliches Angebot an, wenn du erst Fragen zu Größe oder Motor klären willst.',
    ],
    keyTakeawaysEn: [
      'You order in four steps: pick a model and size, add it to the cart, enter your details, pay. New bikes arrive assembled by freight carrier.',
      'You pay before dispatch by bank transfer or crypto. With crypto the shop deducts 10% from the whole cart, which is €259.90 on a €2,599 bike.',
      'Delivery within Germany is free from €99. You have a 14-day right of withdrawal and two years of statutory warranty.',
      'Order a model right below, or request a free, no-obligation quote if you first want to clear up questions about size or motor.',
    ],
    noteDe: 'Stand: Dezember 2026. Preise, Versandkosten und Fristen stammen aus dem aktuellen Shop und den Service-Seiten. Rechtlich verbindlich sind AGB und Widerrufsbelehrung.',
    noteEn: 'As of December 2026. Prices, shipping costs and deadlines come from the current shop and its service pages. The terms and the withdrawal policy are legally binding.',
    sectionsDe: [
      {
        heading: 'Ist es sicher, ein E-Bike online zu kaufen?',
        content: [
          'Ja, wenn der Händler klar erkennbar ist und du deine gesetzlichen Rechte kennst. Bei EBike Zu Verkaufen ist der Betreiber die LENZ E-Bikes GmbH in Stuttgart, die Angaben stehen im [Impressum](/impressum/). Im Shop gibt es nur neue Räder, keine Gebrauchtware.',
          'Als Verbraucher hast du bei Online-Bestellungen 14 Tage Widerrufsrecht und bei Neuware zwei Jahre gesetzliche Gewährleistung. Beides ist auf den Seiten [Rückgabe & Widerruf](/rueckgabe/) und [Garantie & Gewährleistung](/garantie/) erklärt. Mehr zum Unternehmen steht auf der Seite [Über EBike Zu Verkaufen](/ueber-uns/).',
        ],
      },
      {
        heading: 'Vor der Bestellung: Modell, Größe und Budget',
        content: [
          'Im Shop findest du 290 Modelle von sieben Marken, darunter Cube, Haibike, Winora, Ghost, Zündapp, Stromer und Canyon. Die Preise reichen von 649 € bis 13.000 €. 25 Modelle kosten bis 2.000 € und 65 Modelle bis 3.000 €. Passende Auswahllisten sind [E-Bikes unter 2.000 €](/e-bikes/unter-2000-euro/) und [E-Bikes unter 3.000 €](/e-bikes/unter-3000-euro/).',
          'Die Rahmengröße solltest du vor dem Kauf klären, denn du kannst das Rad nicht probefahren. Der Rahmengrößen-Rechner in der [Größenberatung](/groessenberatung/) hilft dabei. Jede Produktseite zeigt außerdem die verfügbaren Größen und Farben, den Preis und die Lieferbedingungen. Bei der Wahl von Motor und Akku hilft die [E-Bike Kaufberatung](/ratgeber/e-bike-kaufberatung/).',
        ],
      },
      {
        heading: 'Bestellen in vier Schritten',
        content: [
          'Erstens: Öffne die Produktseite, wähle Größe und Farbe und lege das Rad in den Warenkorb. Zweitens: Gib an der Kasse deine Lieferadresse und Kontaktdaten ein. Drittens: Wähle die Zahlungsart. Viertens: Sende die Bestellung ab. Danach siehst du sofort die Zahlungsdaten, dieselben Angaben kommen per E-Mail.',
          'Alle angezeigten Preise sind Endpreise mit deutscher Mehrwertsteuer. Die Versandkosten siehst du vor dem Absenden im Warenkorb, versteckte Gebühren gibt es nicht. Wenn du das Rad über den Arbeitgeber finanzieren willst, lies vorher [E-Bike Leasing & JobRad](/ratgeber/e-bike-leasing-jobrad/).',
        ],
      },
      {
        heading: 'Bezahlen: Überweisung oder Krypto mit 10 % Rabatt',
        content: [
          'Du zahlst vor dem Versand. Zur Wahl stehen Banküberweisung sowie Kryptowährung mit USDT (Netzwerk Tron, TRC-20), Bitcoin oder Ethereum. Gib als Verwendungszweck deine Bestellnummer an und lade auf der Zahlungsseite einen Beleg hoch, dann kann die Zahlung schnell zugeordnet werden. Die Bestellung wird verbindlich bestätigt, sobald das Geld eingegangen ist.',
          'Bei Krypto-Zahlung zieht der Shop 10 % vom gesamten Warenkorb ab. Beim Zündapp Z802 für 649 € sparst du 64,90 €, beim Cube Touring Hybrid ONE 600 für 2.599 € sind es 259,90 €. Krypto-Zahlungen lassen sich nicht zurückholen, prüfe deshalb Adresse und Netzwerk genau. Die Details stehen unter [Zahlungsarten](/zahlungsarten/) und im Ratgeber [E-Bike mit Krypto kaufen](/ratgeber/e-bike-mit-krypto-kaufen/).',
        ],
      },
      {
        heading: 'Lieferung: fahrfertig montiert bis an die Haustür',
        content: [
          'Sobald deine Zahlung eingegangen ist, wird das Rad montiert, geprüft und für den Versand vorbereitet. Die Spedition ruft dich 24 Stunden vor der Lieferung an und vereinbart ein Zeitfenster von zwei Stunden. Dann liefert sie bis an die Haustür. Schaltung und Bremsen sind eingestellt und der Akku ist vorgeladen, meist musst du nur noch den Lenker geradestellen und die Pedale anschrauben.',
          'Die Lieferung innerhalb Deutschlands ist ab 99 € Bestellwert kostenlos, darunter berechnen wir 49 €. Die Lieferzeit hängt vom Modell ab und steht auf der Produktseite. Prüfe das Paket bei der Übergabe auf sichtbare Transportschäden und vermerke sie auf dem Lieferschein. Alles Weitere steht unter [Versand & Lieferung](/versand/).',
        ],
      },
      {
        heading: 'Wenn etwas nicht passt: Widerruf, Gewährleistung, Hilfe',
        content: [
          'Du kannst die Bestellung innerhalb von 14 Tagen ohne Angabe von Gründen widerrufen. Schreibe dazu eine E-Mail mit deiner Bestellnummer, eine Spedition holt das Rad ab, und nach der Prüfung erstattet der Shop den Kaufpreis. Die direkten Kosten der Rücksendung betragen pauschal 79 € innerhalb Deutschlands. Zeigt sich innerhalb von zwei Jahren ein Mangel, der schon bei der Übergabe vorlag, hast du Anspruch auf Reparatur oder Ersatz. Normaler Verschleiß an Reifen, Bremsbelägen oder Kette zählt nicht dazu, Tipps dagegen gibt der Ratgeber [Pflege & Wartung](/ratgeber/e-bike-pflege-wartung/).',
          'Wähle unten dein Modell und lege es in den Warenkorb oder öffne die Produktseite. Bist du noch unsicher bei Größe, Motor oder Budget, fordere unten ein kostenloses, unverbindliches Angebot an. Wir antworten per E-Mail, du erreichst uns auch über die Seite [Kontakt](/kontakt/).',
        ],
      },
    ],
    sectionsEn: [
      {
        heading: 'Is it safe to buy an e-bike online?',
        content: [
          'Yes, as long as the seller is clearly identifiable and you know your statutory rights. At EBike Zu Verkaufen the operator is LENZ E-Bikes GmbH in Stuttgart, and the details are in the [legal notice](/en/legal-notice/). The shop sells only new bikes, no used ones.',
          'As a consumer you have a 14-day right of withdrawal on online orders and two years of statutory warranty on new goods. Both are explained on the pages [returns & withdrawal](/en/returns/) and [warranty](/en/warranty/). More about the company is on the page [About EBike Zu Verkaufen](/en/about-us/).',
        ],
      },
      {
        heading: 'Before you order: model, size and budget',
        content: [
          'The shop lists 290 models from seven brands, among them Cube, Haibike, Winora, Ghost, Zündapp, Stromer and Canyon. Prices range from €649 to €13,000. 25 models cost up to €2,000 and 65 models up to €3,000. Handy shortlists are [e-bikes under €2,000](/en/e-bikes/under-2000-euro/) and [e-bikes under €3,000](/en/e-bikes/under-3000-euro/).',
          'Sort out the frame size before you buy, because you cannot test ride the bike. The frame size calculator in the [size guide](/en/size-guide/) helps with that. Each product page also shows the available sizes and colours, the price and the delivery terms. For choosing motor and battery, the [e-bike buying guide](/en/guides/e-bike-buying-guide/) helps.',
        ],
      },
      {
        heading: 'Ordering in four steps',
        content: [
          'First: open the product page, pick size and colour, and add the bike to the cart. Second: enter your delivery address and contact details at checkout. Third: choose the payment method. Fourth: submit the order. You then see the payment details straight away, and the same details arrive by email.',
          'All prices shown are final prices including German VAT. You see the shipping cost in the cart before you submit, and there are no hidden fees. If you want to finance the bike through your employer, read [bike leasing in Germany](/en/guides/bike-leasing-germany/) first.',
        ],
      },
      {
        heading: 'Paying: bank transfer or crypto with 10% off',
        content: [
          'You pay before dispatch. The options are bank transfer and cryptocurrency with USDT (Tron network, TRC-20), Bitcoin or Ethereum. Use your order number as the reference and upload a receipt on the payment page so the payment can be matched quickly. The order is confirmed once the money has arrived.',
          'When you pay in crypto the shop deducts 10% from the whole cart. On the Zündapp Z802 at €649 you save €64.90, and on the Cube Touring Hybrid ONE 600 at €2,599 it is €259.90. Crypto payments cannot be reversed, so check the address and network carefully. The details are under [payment methods](/en/payment-methods/) and in the guide [buy an e-bike with crypto](/en/guides/buy-e-bike-with-crypto/).',
        ],
      },
      {
        heading: 'Delivery: assembled and ready to ride at your door',
        content: [
          'As soon as your payment has arrived, the bike is assembled, checked and prepared for dispatch. The carrier phones you 24 hours before delivery and agrees a two-hour window, then delivers to your front door. The gears and brakes are adjusted and the battery is pre-charged, so you usually only straighten the handlebar and screw on the pedals.',
          'Delivery within Germany is free for orders from €99, below that we charge €49. Delivery time depends on the model and is shown on the product page. Check the package for visible transport damage on handover and note it on the delivery slip. Everything else is under [shipping & delivery](/en/shipping/).',
        ],
      },
      {
        heading: 'If something is not right: withdrawal, warranty, help',
        content: [
          'You can withdraw from the order within 14 days without giving a reason. Email us your order number, a carrier collects the bike, and after the check the shop refunds the purchase price. The direct cost of returning the bike is a flat €79 within Germany. If a defect that already existed at handover shows up within two years, you are entitled to repair or replacement. Normal wear on tyres, brake pads or chain is not covered, and the guide [care & maintenance](/en/guides/care-and-maintenance/) has tips against it.',
          'Pick your model below and add it to the cart, or open the product page. If you are still unsure about size, motor or budget, request a free, no-obligation quote below. We reply by email, and you can also reach us through the [contact](/en/contact/) page.',
        ],
      },
    ],
    products: ['zuendapp-z802-herren-trekkingrad-28-zoll', 'cube-editor-hybrid-pro-360-fe', 'cube-touring-hybrid-one-600', 'cube-reaction-hybrid-performance-720'],
    faqDe: [
      ['Wie kaufe ich ein E-Bike online?', 'Wähle Modell, Größe und Farbe, lege das Rad in den Warenkorb, gib deine Daten ein und sende die Bestellung ab. Danach zahlst du per Banküberweisung oder Krypto, und das fahrfertig montierte Rad kommt per Spedition.'],
      ['Wann bezahle ich das E-Bike?', 'Du zahlst vor dem Versand. Nach der Bestellung siehst du die Zahlungsdaten sofort und bekommst sie per E-Mail. Sobald das Geld eingegangen ist, wird das Rad montiert und versendet.'],
      ['Was kostet der Versand?', 'Die Lieferung per Spedition innerhalb Deutschlands ist ab 99 € Bestellwert kostenlos. Darunter berechnen wir 49 €.'],
      ['Kann ich das E-Bike zurückgeben?', 'Ja. Du hast 14 Tage Widerrufsrecht. Eine Spedition holt das Rad ab, die direkten Kosten der Rücksendung betragen pauschal 79 € innerhalb Deutschlands.'],
      ['Welche Garantie habe ich?', 'Für Neuware gelten zwei Jahre gesetzliche Gewährleistung ab Lieferung. Viele Hersteller geben zusätzlich eine eigene Garantie auf Rahmen, Motor oder Akku.'],
      ['Wie finde ich die richtige Rahmengröße?', 'Nutze den Rahmengrößen-Rechner in der Größenberatung. Die verfügbaren Größen siehst du auf jeder Produktseite. Bei Unsicherheit fordere ein kostenloses, unverbindliches Angebot an.'],
    ],
    faqEn: [
      ['How do I buy an e-bike online?', 'Pick the model, size and colour, add the bike to the cart, enter your details and submit the order. Then you pay by bank transfer or crypto, and the assembled bike arrives by freight carrier.'],
      ['When do I pay for the e-bike?', 'You pay before dispatch. After you order you see the payment details straight away and get them by email. As soon as the money has arrived, the bike is assembled and shipped.'],
      ['How much is shipping?', 'Freight delivery within Germany is free for orders from €99. Below that we charge €49.'],
      ['Can I return the e-bike?', 'Yes. You have a 14-day right of withdrawal. A carrier collects the bike, and the direct cost of the return is a flat €79 within Germany.'],
      ['What warranty do I get?', 'New goods come with two years of statutory warranty from delivery. Many manufacturers add their own guarantee on the frame, motor or battery.'],
      ['How do I find the right frame size?', 'Use the frame size calculator in the size guide. You see the available sizes on every product page. If you are unsure, request a free, no-obligation quote.'],
    ],
    quote: true,
    related: [{ de: '/ratgeber/e-bike-angebot-anfordern/', en: '/en/guides/request-e-bike-quote/', labelDe: 'E-Bike Angebot anfordern', labelEn: 'Request an e-bike quote' }, { de: '/ratgeber/beste-e-bike-marken/', en: '/en/guides/best-e-bike-brands/', labelDe: 'Beste E-Bike Marken im Vergleich', labelEn: 'Best e-bike brands compared' }, L.all, L.u2000, L.u3000, L.city, L.trekkingCat, L.mtb, L.size, L.ship, L.pay, L.returns, L.warranty, L.about, L.contact, L.buying, L.payGuide, L.crypto, L.cheapGuide, L.leasing, L.motor, L.care],
  },
];
