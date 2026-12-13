import type { GuideArticle, GuideLink } from './guides';

// Seventh guide batch: one transactional post (request a free quote) and one commercial-investigation post (brand comparison).
// Same rules as guides-commercial.ts: facts come from the service pages and the catalogue, paragraphs may contain [label](path) links.
// Catalogue figures used below (checked 13 Dec 2026): 290 models from 7 brands, 649 to 13,000 EUR, 25 models up to 2,000 EUR and 65 up to 3,000 EUR.
// Per brand (models / price range / motors): Cube 152 / 1,849-9,999 / Bosch; Haibike 48 / 2,999-13,000 / Bosch 31, Yamaha 14, Fazua 3;
// Winora 28 / 2,499-6,299 / Bosch 24, Yamaha 4; Ghost 22 / 2,999-11,000 / Bosch 20, Fazua 2; Zuendapp 30 / 649-3,399 / Ananda 21, Bosch 5, Bafang 2, hub motor 2;
// Stromer 5 / 5,565-11,490 / own Stromer motor (all S-Pedelecs); Canyon 5 / 3,999-9,999 / TQ 4, Shimano STEPS 1 (4 road bikes, 1 mountain bike).

const L: Record<string, GuideLink> = {
  all: { de: '/e-bikes/', en: '/en/e-bikes/', labelDe: 'Alle E-Bikes', labelEn: 'All e-bikes' },
  u2000: { de: '/e-bikes/unter-2000-euro/', en: '/en/e-bikes/under-2000-euro/', labelDe: 'E-Bikes unter 2.000 €', labelEn: 'E-bikes under €2,000' },
  u3000: { de: '/e-bikes/unter-3000-euro/', en: '/en/e-bikes/under-3000-euro/', labelDe: 'E-Bikes unter 3.000 €', labelEn: 'E-bikes under €3,000' },
  city: { de: '/e-bikes/e-citybikes/', en: '/en/e-bikes/electric-city-bikes/', labelDe: 'E-Citybikes', labelEn: 'Electric city bikes' },
  trekkingCat: { de: '/e-bikes/e-trekkingbikes/', en: '/en/e-bikes/electric-trekking-bikes/', labelDe: 'E-Trekkingbikes', labelEn: 'Electric trekking bikes' },
  mtb: { de: '/e-bikes/e-mountainbikes/', en: '/en/e-bikes/electric-mountain-bikes/', labelDe: 'E-Mountainbikes', labelEn: 'Electric mountain bikes' },
  road: { de: '/e-bikes/e-rennraeder/', en: '/en/e-bikes/electric-road-bikes/', labelDe: 'E-Rennräder', labelEn: 'Electric road bikes' },
  spedelec: { de: '/e-bikes/s-pedelecs/', en: '/en/e-bikes/speed-pedelecs/', labelDe: 'S-Pedelecs', labelEn: 'Speed pedelecs' },
  bosch: { de: '/e-bikes/antrieb/bosch/', en: '/en/e-bikes/motor/bosch/', labelDe: 'E-Bikes mit Bosch-Motor', labelEn: 'E-bikes with Bosch motor' },
  size: { de: '/groessenberatung/', en: '/en/size-guide/', labelDe: 'Größenberatung', labelEn: 'Size guide' },
  ship: { de: '/versand/', en: '/en/shipping/', labelDe: 'Versand & Lieferung', labelEn: 'Shipping & delivery' },
  pay: { de: '/zahlungsarten/', en: '/en/payment-methods/', labelDe: 'Zahlungsarten & 10 % Krypto-Rabatt', labelEn: 'Payment methods & 10% crypto discount' },
  returns: { de: '/rueckgabe/', en: '/en/returns/', labelDe: 'Rückgabe & Widerruf', labelEn: 'Returns & withdrawal' },
  warranty: { de: '/garantie/', en: '/en/warranty/', labelDe: 'Garantie & Gewährleistung', labelEn: 'Warranty' },
  about: { de: '/ueber-uns/', en: '/en/about-us/', labelDe: 'Über EBike Zu Verkaufen', labelEn: 'About EBike Zu Verkaufen' },
  contact: { de: '/kontakt/', en: '/en/contact/', labelDe: 'Kontakt', labelEn: 'Contact' },
  brands: { de: '/marken/', en: '/en/brands/', labelDe: 'Alle Marken', labelEn: 'All brands' },
  cube: { de: '/marken/cube/', en: '/en/brands/cube/', labelDe: 'Cube E-Bikes', labelEn: 'Cube e-bikes' },
  haibike: { de: '/marken/haibike/', en: '/en/brands/haibike/', labelDe: 'Haibike E-Bikes', labelEn: 'Haibike e-bikes' },
  winora: { de: '/marken/winora/', en: '/en/brands/winora/', labelDe: 'Winora E-Bikes', labelEn: 'Winora e-bikes' },
  ghost: { de: '/marken/ghost/', en: '/en/brands/ghost/', labelDe: 'Ghost E-Bikes', labelEn: 'Ghost e-bikes' },
  zuendapp: { de: '/marken/zuendapp/', en: '/en/brands/zuendapp/', labelDe: 'Zündapp E-Bikes', labelEn: 'Zündapp e-bikes' },
  stromer: { de: '/marken/stromer/', en: '/en/brands/stromer/', labelDe: 'Stromer E-Bikes', labelEn: 'Stromer e-bikes' },
  canyon: { de: '/marken/canyon/', en: '/en/brands/canyon/', labelDe: 'Canyon E-Bikes', labelEn: 'Canyon e-bikes' },
  buying: { de: '/ratgeber/e-bike-kaufberatung/', en: '/en/guides/e-bike-buying-guide/', labelDe: 'E-Bike Kaufberatung', labelEn: 'E-bike buying guide' },
  online: { de: '/ratgeber/e-bike-online-kaufen/', en: '/en/guides/buy-e-bike-online/', labelDe: 'E-Bike online kaufen', labelEn: 'Buy an e-bike online' },
  payGuide: { de: '/ratgeber/e-bike-zahlung/', en: '/en/guides/payment-and-crypto-discount/', labelDe: 'Zahlung & Krypto-Rabatt', labelEn: 'Payment & crypto discount' },
  crypto: { de: '/ratgeber/e-bike-mit-krypto-kaufen/', en: '/en/guides/buy-e-bike-with-crypto/', labelDe: 'E-Bike mit Krypto kaufen', labelEn: 'Buy an e-bike with crypto' },
  cheapGuide: { de: '/ratgeber/e-bike-guenstig-kaufen/', en: '/en/guides/buy-cheap-e-bike/', labelDe: 'E-Bike günstig kaufen', labelEn: 'Buy a cheap e-bike' },
  motor: { de: '/ratgeber/e-bike-motor-mittelmotor-nabenmotor/', en: '/en/guides/e-bike-motor-mid-drive-vs-hub/', labelDe: 'E-Bike Motor: Mittelmotor oder Nabenmotor', labelEn: 'E-bike motor: mid-drive or hub' },
  quoteGuide: { de: '/ratgeber/e-bike-angebot-anfordern/', en: '/en/guides/request-e-bike-quote/', labelDe: 'E-Bike Angebot anfordern', labelEn: 'Request an e-bike quote' },
  brandGuide: { de: '/ratgeber/beste-e-bike-marken/', en: '/en/guides/best-e-bike-brands/', labelDe: 'Beste E-Bike Marken im Vergleich', labelEn: 'Best e-bike brands compared' },
};

export const COMMERCIAL_GUIDES_7: GuideArticle[] = [
  {
    id: 'e-bike-angebot-anfordern',
    slugDe: 'e-bike-angebot-anfordern',
    slugEn: 'request-e-bike-quote',
    categoryDe: 'Kaufen',
    categoryEn: 'Buying',
    titleDe: 'E-Bike Angebot anfordern in 3 Schritten',
    titleEn: 'Request an E-Bike Quote in 3 Steps',
    summaryDe: 'Kostenloses, unverbindliches E-Bike-Angebot anfordern: Formular ausfüllen, Antwort per E-Mail, dann bestellen. Mit Tipps, was in die Anfrage gehört.',
    summaryEn: 'Request a free, no-obligation e-bike quote: fill in the form, get a reply by email, then order. With tips on what to put in your request.',
    images: {
      dir: 'e-bike-angebot-anfordern',
      heroAltDe: 'Zwei Personen fahren mit E-Bikes eine Straße in der Stadt entlang',
      heroAltEn: 'Two people riding electric bikes down a city street',
      inline: [
        {
          after: 1,
          altDe: 'Person sitzt am Tisch und schreibt am Laptop eine Anfrage',
          altEn: 'Person sitting at a table typing a request on a laptop',
        },
        {
          after: 3,
          altDe: 'Mann und Frau stehen gemeinsam neben einem Fahrrad',
          altEn: 'A man and a woman standing next to a bike together',
        },
      ],
    },
    keyTakeawaysDe: [
      'Das Angebot ist kostenlos und unverbindlich. Du füllst unten ein kurzes Formular aus, wir antworten per E-Mail.',
      'Je genauer die Anfrage, desto besser die Antwort: Wunschmodell, Budget, Körpergröße und Einsatz reichen meist aus.',
      'Alle Preise im Shop sind Endpreise mit Mehrwertsteuer. Ab 99 € ist der Versand kostenlos, bei Krypto-Zahlung zieht der Shop 10 % vom Warenkorb ab.',
      'Du kannst auch ohne Angebot sofort bestellen: Die Modelle unten lassen sich direkt in den Warenkorb legen.',
    ],
    keyTakeawaysEn: [
      'The quote is free and non-binding. You fill in a short form below and we reply by email.',
      'The more precise the request, the better the answer: model, budget, body height and use are usually enough.',
      'All shop prices are final prices including VAT. Shipping is free from €99, and with crypto the shop deducts 10% from the cart.',
      'You can also order straight away without a quote: the models below can be added directly to the cart.',
    ],
    noteDe: 'Stand: Dezember 2026. Preise, Versandkosten und Fristen stammen aus dem aktuellen Shop und den Service-Seiten. Rechtlich verbindlich sind AGB und Widerrufsbelehrung.',
    noteEn: 'As of December 2026. Prices, shipping costs and deadlines come from the current shop and its service pages. The terms and the withdrawal policy are legally binding.',
    sectionsDe: [
      {
        heading: 'Wann lohnt sich eine Angebotsanfrage?',
        content: [
          'Eine Anfrage hilft vor allem, wenn du dir bei Größe, Motor oder Budget nicht sicher bist oder zwei Modelle vergleichen willst. Du kannst ein Rad nicht probefahren, deshalb ist es sinnvoll, offene Fragen vor der Bestellung zu klären. Der Shop führt 290 Modelle von sieben Marken, die Preise reichen von 649 € bis 13.000 €.',
          'Du brauchst für eine Anfrage keinen Account und gehst keine Verpflichtung ein. Weißt du schon genau, was du willst, ist der direkte Weg über den Warenkorb schneller. Wie das funktioniert, steht im Ratgeber [E-Bike online kaufen](/ratgeber/e-bike-online-kaufen/).',
        ],
      },
      {
        heading: 'Das gehört in deine Anfrage',
        content: [
          'Nenne zuerst das Wunschmodell. Im Formular kannst du es aus einer Liste wählen, sonst beschreibst du den Einsatz: Pendeln, Touren, Gelände oder Alltag mit Gepäck. Passende Kategorien sind [E-Citybikes](/e-bikes/e-citybikes/), [E-Trekkingbikes](/e-bikes/e-trekkingbikes/) und [E-Mountainbikes](/e-bikes/e-mountainbikes/).',
          'Schreibe außerdem dein Budget auf. Zur Orientierung: 25 Modelle kosten bis 2.000 € und 65 Modelle bis 3.000 €, die Auswahllisten findest du unter [E-Bikes unter 2.000 €](/e-bikes/unter-2000-euro/) und [E-Bikes unter 3.000 €](/e-bikes/unter-3000-euro/). Gib dazu deine Körpergröße an, die Rahmengröße prüfst du vorab mit der [Größenberatung](/groessenberatung/). Eine Telefonnummer ist optional.',
        ],
      },
      {
        heading: 'In drei Schritten zum Angebot',
        content: [
          'Erstens: Fülle das Formular am Ende dieser Seite aus. Pflichtfelder sind Name und E-Mail-Adresse, Wunschmodell, Telefon und Nachricht sind freiwillig. Zweitens: Wir lesen deine Anfrage und antworten per E-Mail. Drittens: Passt das Angebot, bestellst du das Modell wie gewohnt im Shop. Bis dahin ist nichts verbindlich.',
          'Hast du lieber den direkten Draht, nutze die Seite [Kontakt](/kontakt/). Das Formular sendet deine Anfrage an unser Postfach und ist durch ein verstecktes Spam-Feld geschützt, du musst also kein Captcha lösen.',
        ],
      },
      {
        heading: 'Was ein Angebot kostet und was darin steckt',
        content: [
          'Das Angebot selbst kostet nichts. Alle Preise im Shop sind Endpreise mit deutscher Mehrwertsteuer, die Versandkosten siehst du vor dem Absenden der Bestellung im Warenkorb. Die Lieferung innerhalb Deutschlands ist ab 99 € Bestellwert kostenlos, darunter berechnen wir 49 €. Alles Weitere steht unter [Versand & Lieferung](/versand/).',
          'Du zahlst vor dem Versand per Banküberweisung oder Kryptowährung (USDT auf Tron, Bitcoin, Ethereum). Bei Krypto zieht der Shop 10 % vom gesamten Warenkorb ab: Beim Zündapp Z802 für 649 € sind das 64,90 €, beim Cube Touring Hybrid ONE 600 für 2.599 € sind es 259,90 €. Mehr dazu unter [Zahlungsarten](/zahlungsarten/) und im Ratgeber [E-Bike mit Krypto kaufen](/ratgeber/e-bike-mit-krypto-kaufen/).',
        ],
      },
      {
        heading: 'Lieber gleich bestellen? Beliebte Modelle',
        content: [
          'Wenn dein Wunschmodell feststeht, musst du nicht auf ein Angebot warten. Die Karten unten führen direkt zur Produktseite, dort wählst du Größe und Farbe und legst das Rad in den Warenkorb. Als Orientierung für die Preisklassen: der Zündapp Z802 kostet 649 €, der Cube Touring Hybrid ONE 600 kostet 2.599 € und der Ghost E-TERU 2.999 €.',
          'Geht es dir vor allem um den Preis, hilft der Ratgeber [E-Bike günstig kaufen](/ratgeber/e-bike-guenstig-kaufen/). Für die Marken-Entscheidung gibt es den Vergleich [Beste E-Bike Marken](/ratgeber/beste-e-bike-marken/).',
        ],
      },
      {
        heading: 'Sicher bestellen: Widerruf, Gewährleistung, Betreiber',
        content: [
          'Betreiber des Shops ist die LENZ E-Bikes GmbH in Stuttgart, die Angaben stehen im [Impressum](/impressum/). Du hast 14 Tage Widerrufsrecht, die direkten Kosten der Rücksendung betragen pauschal 79 € innerhalb Deutschlands. Auf Neuware gelten zwei Jahre gesetzliche Gewährleistung. Die Details stehen unter [Rückgabe & Widerruf](/rueckgabe/) und [Garantie & Gewährleistung](/garantie/).',
          'Fordere unten dein kostenloses Angebot an oder lege ein Modell direkt in den Warenkorb. Mehr über uns erfährst du auf der Seite [Über EBike Zu Verkaufen](/ueber-uns/).',
        ],
      },
    ],
    sectionsEn: [
      {
        heading: 'When is it worth requesting a quote?',
        content: [
          'A request helps most when you are unsure about size, motor or budget, or want to compare two models. You cannot test ride a bike, so it makes sense to settle open questions before ordering. The shop lists 290 models from seven brands, with prices from €649 to €13,000.',
          'You do not need an account to send a request, and it commits you to nothing. If you already know exactly what you want, the direct route through the cart is faster. How that works is explained in the guide [buy an e-bike online](/en/guides/buy-e-bike-online/).',
        ],
      },
      {
        heading: 'What to put in your request',
        content: [
          'Start with the model you have in mind. In the form you can pick it from a list, otherwise describe how you will use the bike: commuting, tours, off-road or everyday errands with luggage. Matching categories are [electric city bikes](/en/e-bikes/electric-city-bikes/), [electric trekking bikes](/en/e-bikes/electric-trekking-bikes/) and [electric mountain bikes](/en/e-bikes/electric-mountain-bikes/).',
          'Also write down your budget. For orientation: 25 models cost up to €2,000 and 65 models up to €3,000, and the shortlists are [e-bikes under €2,000](/en/e-bikes/under-2000-euro/) and [e-bikes under €3,000](/en/e-bikes/under-3000-euro/). Add your body height, and check the frame size beforehand with the [size guide](/en/size-guide/). A phone number is optional.',
        ],
      },
      {
        heading: 'Three steps to your quote',
        content: [
          'First: fill in the form at the end of this page. Name and email address are required, while model, phone and message are optional. Second: we read your request and reply by email. Third: if the quote suits you, you order the model in the shop as usual. Nothing is binding until then.',
          'If you would rather get in touch directly, use the [contact](/en/contact/) page. The form sends your request to our inbox and is protected by a hidden spam field, so you do not have to solve a captcha.',
        ],
      },
      {
        heading: 'What a quote costs and what is included',
        content: [
          'The quote itself is free. All shop prices are final prices including German VAT, and you see the shipping cost in the cart before you submit the order. Delivery within Germany is free for orders from €99, below that we charge €49. Everything else is under [shipping & delivery](/en/shipping/).',
          'You pay before dispatch by bank transfer or cryptocurrency (USDT on Tron, Bitcoin, Ethereum). With crypto the shop deducts 10% from the whole cart: on the Zündapp Z802 at €649 that is €64.90, and on the Cube Touring Hybrid ONE 600 at €2,599 it is €259.90. More under [payment methods](/en/payment-methods/) and in the guide [buy an e-bike with crypto](/en/guides/buy-e-bike-with-crypto/).',
        ],
      },
      {
        heading: 'Rather order right away? Popular models',
        content: [
          'If your model is settled, you do not have to wait for a quote. The cards below lead straight to the product page, where you choose size and colour and add the bike to the cart. As a guide to the price brackets: the Zündapp Z802 costs €649, the Cube Touring Hybrid ONE 600 costs €2,599 and the Ghost E-TERU €2,999.',
          'If price is your main concern, the guide [buy a cheap e-bike](/en/guides/buy-cheap-e-bike/) helps. For choosing a brand there is the comparison [best e-bike brands](/en/guides/best-e-bike-brands/).',
        ],
      },
      {
        heading: 'Ordering safely: withdrawal, warranty, operator',
        content: [
          'The shop is operated by LENZ E-Bikes GmbH in Stuttgart, and the details are in the [legal notice](/en/legal-notice/). You have a 14-day right of withdrawal, and the direct cost of returning the bike is a flat €79 within Germany. New goods come with two years of statutory warranty. The details are under [returns & withdrawal](/en/returns/) and [warranty](/en/warranty/).',
          'Request your free quote below or add a model straight to the cart. You can learn more about us on the page [About EBike Zu Verkaufen](/en/about-us/).',
        ],
      },
    ],
    products: ['zuendapp-z802-herren-trekkingrad-28-zoll', 'cube-touring-hybrid-one-600', 'ghost-e-teru-gtau1'],
    faqDe: [
      ['Wie fordere ich ein E-Bike-Angebot an?', 'Fülle das Formular am Ende dieser Seite aus: Name und E-Mail sind Pflicht, Wunschmodell, Telefon und Nachricht sind freiwillig. Wir antworten per E-Mail.'],
      ['Kostet das Angebot etwas?', 'Nein. Das Angebot ist kostenlos und unverbindlich. Erst wenn du im Shop bestellst, entsteht ein Kaufvertrag.'],
      ['Was soll ich in die Anfrage schreiben?', 'Wunschmodell oder Einsatzzweck, Budget, Körpergröße und Fragen zu Motor oder Akku. Je genauer die Angaben, desto passender die Antwort.'],
      ['Kann ich auch ohne Angebot bestellen?', 'Ja. Du legst das Rad auf der Produktseite in den Warenkorb, gibst deine Daten ein und zahlst vor dem Versand per Überweisung oder Krypto.'],
      ['Gibt es einen Rabatt bei Krypto-Zahlung?', 'Ja. Bei Zahlung mit USDT, Bitcoin oder Ethereum zieht der Shop 10 % vom gesamten Warenkorb ab.'],
      ['Was kostet der Versand?', 'Die Lieferung per Spedition innerhalb Deutschlands ist ab 99 € Bestellwert kostenlos, darunter berechnen wir 49 €.'],
    ],
    faqEn: [
      ['How do I request an e-bike quote?', 'Fill in the form at the end of this page: name and email are required, while model, phone and message are optional. We reply by email.'],
      ['Does the quote cost anything?', 'No. The quote is free and non-binding. A purchase contract only comes into being when you order in the shop.'],
      ['What should I write in the request?', 'The model or the use you have in mind, your budget, your body height and any questions about motor or battery. The more precise the details, the better the answer.'],
      ['Can I order without a quote?', 'Yes. You add the bike to the cart on its product page, enter your details and pay before dispatch by bank transfer or crypto.'],
      ['Is there a discount when paying with crypto?', 'Yes. When you pay with USDT, Bitcoin or Ethereum, the shop deducts 10% from the whole cart.'],
      ['How much is shipping?', 'Freight delivery within Germany is free for orders from €99. Below that we charge €49.'],
    ],
    quote: true,
    related: [L.all, L.u2000, L.u3000, L.city, L.trekkingCat, L.mtb, L.size, L.ship, L.pay, L.returns, L.warranty, L.about, L.contact, L.buying, L.online, L.payGuide, L.crypto, L.cheapGuide, L.brandGuide, L.brands],
  },
  {
    id: 'beste-e-bike-marken',
    slugDe: 'beste-e-bike-marken',
    slugEn: 'best-e-bike-brands',
    categoryDe: 'Vergleich',
    categoryEn: 'Comparison',
    titleDe: 'Beste E-Bike Marken im Vergleich 2026',
    titleEn: 'Best E-Bike Brands Compared (2026)',
    summaryDe: 'Cube, Haibike, Winora, Ghost, Zündapp, Stromer und Canyon im Vergleich: Preise, Motoren und Einsatzzwecke aus 290 Modellen. Mit Empfehlung nach Budget.',
    summaryEn: 'Cube, Haibike, Winora, Ghost, Zündapp, Stromer and Canyon compared: prices, motors and uses across 290 models, with a recommendation by budget.',
    images: {
      dir: 'beste-e-bike-marken',
      heroAltDe: 'Mehrere Erwachsene fahren mit E-Bikes über einen Platz in der Stadt',
      heroAltEn: 'Several adults riding electric bikes across a city square',
      inline: [
        {
          after: 2,
          altDe: 'Mountainbiker in schwarzer Jacke fährt auf einem Waldweg',
          altEn: 'Mountain biker in a black jacket riding on a forest track',
        },
        {
          after: 4,
          altDe: 'Frau fährt mit einem E-Bike eine Straße in der Stadt entlang',
          altEn: 'Woman riding an electric bike down a city street',
        },
      ],
    },
    keyTakeawaysDe: [
      'Der Shop führt 290 Modelle von sieben Marken. Cube stellt mit 152 Modellen mehr als die Hälfte, danach folgen Haibike (48), Zündapp (30), Winora (28) und Ghost (22).',
      'Die Preise starten bei 649 € (Zündapp) und reichen bis 13.000 € (Haibike). Unter 2.000 € findest du 25 Modelle, unter 3.000 € sind es 65.',
      'Die beste Marke hängt vom Einsatz ab: Cube und Winora für Alltag und Touren, Haibike und Ghost fürs Gelände, Stromer für S-Pedelecs, Canyon für E-Rennräder, Zündapp für kleines Budget.',
      'Bei Krypto-Zahlung zieht der Shop 10 % vom gesamten Warenkorb ab. Unten kannst du ein Modell direkt bestellen oder ein kostenloses Angebot anfordern.',
    ],
    keyTakeawaysEn: [
      'The shop lists 290 models from seven brands. Cube accounts for more than half with 152 models, followed by Haibike (48), Zündapp (30), Winora (28) and Ghost (22).',
      'Prices start at €649 (Zündapp) and go up to €13,000 (Haibike). There are 25 models under €2,000 and 65 under €3,000.',
      'The best brand depends on use: Cube and Winora for daily riding and tours, Haibike and Ghost for off-road, Stromer for speed pedelecs, Canyon for e-road bikes, Zündapp for a small budget.',
      'When you pay in crypto the shop deducts 10% from the whole cart. Below you can order a model directly or request a free quote.',
    ],
    noteDe: 'Stand: Dezember 2026. Alle Zahlen stammen aus dem aktuellen Shop-Sortiment. Die Einschätzungen zum Einsatz sind unsere Redaktionsmeinung und keine Herstellerangabe.',
    noteEn: 'As of December 2026. All figures come from the current shop range. The notes on use are our editorial opinion, not manufacturer claims.',
    sectionsDe: [
      {
        heading: 'Welche E-Bike Marke ist die beste?',
        content: [
          'Eine allgemein beste Marke gibt es nicht, denn die Marken setzen unterschiedliche Schwerpunkte. Wir vergleichen hier die sieben Marken, die der Shop führt, anhand von Anzahl der Modelle, Preisspanne, Motoren und Einsatzbereich. Die Zahlen stammen aus dem Sortiment mit 290 Modellen, die Einschätzungen sind unsere Meinung.',
          'Auf der Seite [Alle Marken](/marken/) findest du jede Marke mit ihren Modellen. Für die Wahl von Rahmenart, Motor und Akku hilft die [E-Bike Kaufberatung](/ratgeber/e-bike-kaufberatung/).',
        ],
      },
      {
        heading: 'Die sieben Marken im Überblick',
        content: [
          'Cube: 152 Modelle von 1.849 € bis 9.999 €, alle mit Bosch-Motor. Das Angebot reicht von Trekking (53) und City (23) über Mountainbikes (60 Hardtails und Fullys) bis zu Lastenrädern (7) und Gravelbikes (7). Siehe [Cube E-Bikes](/marken/cube/).',
          'Haibike: 48 Modelle von 2.999 € bis 13.000 €, vor allem Fully-Mountainbikes (27) und Trekkingbikes (18). Die Motoren kommen von Bosch (31), Yamaha (14) und Fazua (3). Siehe [Haibike E-Bikes](/marken/haibike/).',
          'Zündapp: 30 Modelle von 649 € bis 3.399 €, mit Trekking (13), City (6), Hardtail (5) und Falträdern (4). Verbaut sind meist Ananda-Motoren (21), dazu Bosch (5), Bafang (2) und Nabenmotoren (2). Siehe [Zündapp E-Bikes](/marken/zuendapp/).',
          'Winora: 28 Modelle von 2.499 € bis 6.299 €, nur City (18) und Trekking (10), mit Bosch (24) und Yamaha (4). Siehe [Winora E-Bikes](/marken/winora/). Ghost: 22 Modelle von 2.999 € bis 11.000 €, nur Mountainbikes (13 Fullys, 9 Hardtails), mit Bosch (20) und Fazua (2). Siehe [Ghost E-Bikes](/marken/ghost/).',
          'Stromer: 5 Modelle von 5.565 € bis 11.490 €, ausschließlich [S-Pedelecs](/e-bikes/s-pedelecs/) mit eigenem Motor. Siehe [Stromer E-Bikes](/marken/stromer/). Canyon: 5 Modelle von 3.999 € bis 9.999 €, vier [E-Rennräder](/e-bikes/e-rennraeder/) und ein Mountainbike, mit TQ-Motor (4) und Shimano STEPS (1). Siehe [Canyon E-Bikes](/marken/canyon/).',
        ],
      },
      {
        heading: 'Für Alltag und Touren: Cube, Winora und Zündapp',
        content: [
          'Wer ein E-Bike für Arbeitsweg, Einkauf und Wochenendtour sucht, wird bei Cube, Winora und Zündapp fündig. Cube hat mit 76 City- und Trekkingmodellen die größte Auswahl, die Preise beginnen beim Editor Hybrid ONE 360 FE für 1.849 €. Winora konzentriert sich ganz auf City und Trekking, das günstigste Modell ist das TRIA X7 für 2.499 €.',
          'Zündapp ist die Marke für kleine Budgets: Das Z802 kostet 649 €, das Z810 1.449 €. Beide haben keinen Bosch-Motor, mehr zu den Unterschieden steht im Ratgeber [E-Bike Motor: Mittelmotor oder Nabenmotor](/ratgeber/e-bike-motor-mittelmotor-nabenmotor/). Passende Kategorien sind [E-Citybikes](/e-bikes/e-citybikes/) und [E-Trekkingbikes](/e-bikes/e-trekkingbikes/).',
        ],
      },
      {
        heading: 'Fürs Gelände: Haibike, Ghost und Cube',
        content: [
          'Im Gelände sind Haibike und Ghost die Spezialisten. Haibike bietet 27 Fullys und 3 Hardtails, Ghost 13 Fullys und 9 Hardtails. Beide setzen überwiegend auf Bosch und teilweise auf Fazua. Die Preise beginnen bei 2.999 € und reichen bei Haibike bis 13.000 €, bei Ghost bis 11.000 €.',
          'Cube ergänzt das mit 31 Fullys und 29 Hardtails und ist bei den Einstiegspreisen oft die günstigere Wahl. Alle Modelle findest du unter [E-Mountainbikes](/e-bikes/e-mountainbikes/). Ein Beispiel für den Einstieg ist der Ghost E-TERU, ein Hardtail für 2.999 €.',
        ],
      },
      {
        heading: 'Für Spezialisten: Stromer und Canyon',
        content: [
          'Stromer baut nur S-Pedelecs, also schnelle E-Bikes mit Unterstützung bis 45 km/h. Wer sie nutzen will, sollte vorher die Regeln kennen, die im Ratgeber [E-Bike Gesetze in Deutschland](/ratgeber/e-bike-recht/) stehen. Die Preise beginnen beim ST1 für 5.565 €.',
          'Canyon ist mit vier E-Rennrädern die Marke für sportliche Straßenfahrer. Das Endurace:ONfly CF 6 kostet 3.999 €, das teuerste Modell 9.999 €. Das CF 6 wiegt laut Datenblatt 12,1 kg und ist damit deutlich leichter als ein Trekkingbike mit großem Akku. Beide Marken haben nur fünf Modelle, du wählst also nach Einsatzzweck, nicht nach großer Auswahl.',
        ],
      },
      {
        heading: 'Empfehlung nach Budget',
        content: [
          'Bis 2.000 €: Hier gibt es 25 Modelle, vor allem von Zündapp und die günstigsten Cube-Modelle. Mehr dazu unter [E-Bikes unter 2.000 €](/e-bikes/unter-2000-euro/) und im Ratgeber [E-Bike günstig kaufen](/ratgeber/e-bike-guenstig-kaufen/).',
          'Bis 3.000 €: 65 Modelle, darunter Cube, Winora (ab 2.499 €), Haibike und Ghost (ab 2.999 €). Die Liste steht unter [E-Bikes unter 3.000 €](/e-bikes/unter-3000-euro/). Über 3.000 € kommen Stromer, Canyon und die Spitzenmodelle von Haibike, Ghost und Cube dazu.',
        ],
      },
      {
        heading: 'So bestellst du: direkt oder mit Angebot',
        content: [
          'Alle sieben Marken bestellst du auf dieselbe Weise: Du legst das Rad in den Warenkorb, zahlst vor dem Versand per Banküberweisung oder Krypto und bekommst es fahrfertig montiert per Spedition. Bei Krypto zieht der Shop 10 % vom gesamten Warenkorb ab, beim Cube Editor Hybrid ONE 360 FE für 1.849 € sind das 184,90 €. Die Lieferung ist ab 99 € kostenlos. Details stehen im Ratgeber [E-Bike online kaufen](/ratgeber/e-bike-online-kaufen/).',
          'Du hast 14 Tage Widerrufsrecht und zwei Jahre gesetzliche Gewährleistung, siehe [Rückgabe & Widerruf](/rueckgabe/) und [Garantie & Gewährleistung](/garantie/). Wähle unten ein Modell oder fordere ein kostenloses Angebot an, wie im Ratgeber [E-Bike Angebot anfordern](/ratgeber/e-bike-angebot-anfordern/) beschrieben.',
        ],
      },
    ],
    sectionsEn: [
      {
        heading: 'Which e-bike brand is the best?',
        content: [
          'There is no single best brand, because the brands focus on different things. Here we compare the seven brands the shop carries by number of models, price range, motors and area of use. The figures come from the range of 290 models, and the assessments are our opinion.',
          'On the page [all brands](/en/brands/) you can see every brand with its models. For choosing frame type, motor and battery, the [e-bike buying guide](/en/guides/e-bike-buying-guide/) helps.',
        ],
      },
      {
        heading: 'The seven brands at a glance',
        content: [
          'Cube: 152 models from €1,849 to €9,999, all with a Bosch motor. The range runs from trekking (53) and city (23) through mountain bikes (60 hardtails and full-suspension) to cargo bikes (7) and gravel bikes (7). See [Cube e-bikes](/en/brands/cube/).',
          'Haibike: 48 models from €2,999 to €13,000, mainly full-suspension mountain bikes (27) and trekking bikes (18). The motors come from Bosch (31), Yamaha (14) and Fazua (3). See [Haibike e-bikes](/en/brands/haibike/).',
          'Zündapp: 30 models from €649 to €3,399, with trekking (13), city (6), hardtail (5) and folding bikes (4). Mostly Ananda motors (21) are fitted, plus Bosch (5), Bafang (2) and hub motors (2). See [Zündapp e-bikes](/en/brands/zuendapp/).',
          'Winora: 28 models from €2,499 to €6,299, city (18) and trekking (10) only, with Bosch (24) and Yamaha (4). See [Winora e-bikes](/en/brands/winora/). Ghost: 22 models from €2,999 to €11,000, mountain bikes only (13 full-suspension, 9 hardtails), with Bosch (20) and Fazua (2). See [Ghost e-bikes](/en/brands/ghost/).',
          'Stromer: 5 models from €5,565 to €11,490, exclusively [speed pedelecs](/en/e-bikes/speed-pedelecs/) with its own motor. See [Stromer e-bikes](/en/brands/stromer/). Canyon: 5 models from €3,999 to €9,999, four [electric road bikes](/en/e-bikes/electric-road-bikes/) and one mountain bike, with a TQ motor (4) and Shimano STEPS (1). See [Canyon e-bikes](/en/brands/canyon/).',
        ],
      },
      {
        heading: 'For daily riding and tours: Cube, Winora and Zündapp',
        content: [
          'If you want an e-bike for the commute, shopping and weekend tours, you will find it at Cube, Winora and Zündapp. Cube has the largest choice with 76 city and trekking models, and prices begin with the Editor Hybrid ONE 360 FE at €1,849. Winora concentrates entirely on city and trekking, and its cheapest model is the TRIA X7 at €2,499.',
          'Zündapp is the brand for small budgets: the Z802 costs €649 and the Z810 €1,449. Neither has a Bosch motor, and the guide [e-bike motor: mid-drive or hub](/en/guides/e-bike-motor-mid-drive-vs-hub/) explains the differences. Matching categories are [electric city bikes](/en/e-bikes/electric-city-bikes/) and [electric trekking bikes](/en/e-bikes/electric-trekking-bikes/).',
        ],
      },
      {
        heading: 'Off-road: Haibike, Ghost and Cube',
        content: [
          'Off-road, Haibike and Ghost are the specialists. Haibike offers 27 full-suspension bikes and 3 hardtails, Ghost 13 full-suspension bikes and 9 hardtails. Both mostly use Bosch and in part Fazua. Prices begin at €2,999 and reach €13,000 at Haibike and €11,000 at Ghost.',
          'Cube adds 31 full-suspension bikes and 29 hardtails and is often the cheaper choice on entry prices. You can find all models under [electric mountain bikes](/en/e-bikes/electric-mountain-bikes/). One starting point is the Ghost E-TERU, a hardtail at €2,999.',
        ],
      },
      {
        heading: 'For specialists: Stromer and Canyon',
        content: [
          'Stromer builds only speed pedelecs, fast e-bikes with assistance up to 45 km/h. If you want to use one, learn the rules first, which are covered in the guide [e-bike laws in Germany](/en/guides/e-bike-laws-germany/). Prices begin with the ST1 at €5,565.',
          'With four electric road bikes, Canyon is the brand for sporty road riders. The Endurace:ONfly CF 6 costs €3,999, and the most expensive model €9,999. The CF 6 weighs 12.1 kg according to its spec sheet, much lighter than a trekking bike with a large battery. Both brands have only five models, so you choose by use rather than by a wide selection.',
        ],
      },
      {
        heading: 'Recommendation by budget',
        content: [
          'Up to €2,000: there are 25 models here, mostly from Zündapp plus the cheapest Cube models. More under [e-bikes under €2,000](/en/e-bikes/under-2000-euro/) and in the guide [buy a cheap e-bike](/en/guides/buy-cheap-e-bike/).',
          'Up to €3,000: 65 models, including Cube, Winora (from €2,499), Haibike and Ghost (from €2,999). The list is under [e-bikes under €3,000](/en/e-bikes/under-3000-euro/). Above €3,000, Stromer, Canyon and the top models from Haibike, Ghost and Cube join in.',
        ],
      },
      {
        heading: 'How to order: directly or with a quote',
        content: [
          'You order all seven brands the same way: add the bike to the cart, pay before dispatch by bank transfer or crypto, and get it delivered assembled by freight carrier. With crypto the shop deducts 10% from the whole cart, which is €184.90 on the Cube Editor Hybrid ONE 360 FE at €1,849. Delivery is free from €99. Details are in the guide [buy an e-bike online](/en/guides/buy-e-bike-online/).',
          'You have a 14-day right of withdrawal and two years of statutory warranty, see [returns & withdrawal](/en/returns/) and [warranty](/en/warranty/). Pick a model below or request a free quote, as described in the guide [request an e-bike quote](/en/guides/request-e-bike-quote/).',
        ],
      },
    ],
    products: ['zuendapp-z810-trekkingrad-damen', 'cube-editor-hybrid-one-360-fe-trapez', 'winora-tria-x7-wtbr1', 'haibike-trekking-3-htbu1'],
    faqDe: [
      ['Welche E-Bike Marke ist die beste?', 'Das hängt vom Einsatz ab. Cube und Winora passen für Alltag und Touren, Haibike und Ghost fürs Gelände, Stromer für S-Pedelecs, Canyon für E-Rennräder und Zündapp für ein kleines Budget.'],
      ['Welche Marken führt der Shop?', 'Cube, Haibike, Winora, Ghost, Zündapp, Stromer und Canyon, zusammen 290 Modelle von 649 € bis 13.000 €.'],
      ['Welche Marke ist am günstigsten?', 'Zündapp mit Modellen ab 649 €. Bei den Mittelmotor-Marken ist Cube mit 1.849 € der Einstieg, danach folgen Winora ab 2.499 € sowie Haibike und Ghost ab 2.999 €.'],
      ['Welche Marken haben einen Bosch-Motor?', 'Alle Cube-Modelle haben Bosch. Auch bei Winora (24 von 28), Ghost (20 von 22), Haibike (31 von 48) und einigen Zündapp-Modellen ist Bosch verbaut.'],
      ['Kann ich ein Modell vorab anfragen?', 'Ja. Fordere ein kostenloses, unverbindliches Angebot an. Wir antworten per E-Mail, bestellen kannst du danach wie gewohnt im Shop.'],
      ['Gibt es einen Rabatt bei Krypto-Zahlung?', 'Ja. Bei Zahlung mit USDT, Bitcoin oder Ethereum zieht der Shop 10 % vom gesamten Warenkorb ab.'],
    ],
    faqEn: [
      ['Which e-bike brand is the best?', 'It depends on use. Cube and Winora suit daily riding and tours, Haibike and Ghost off-road, Stromer speed pedelecs, Canyon e-road bikes and Zündapp a small budget.'],
      ['Which brands does the shop carry?', 'Cube, Haibike, Winora, Ghost, Zündapp, Stromer and Canyon, together 290 models from €649 to €13,000.'],
      ['Which brand is the cheapest?', 'Zündapp, with models from €649. Among the mid-drive brands, Cube starts at €1,849, followed by Winora from €2,499 and Haibike and Ghost from €2,999.'],
      ['Which brands have a Bosch motor?', 'All Cube models have Bosch. Bosch is also fitted on Winora (24 of 28), Ghost (20 of 22), Haibike (31 of 48) and some Zündapp models.'],
      ['Can I ask about a model first?', 'Yes. Request a free, no-obligation quote. We reply by email, and you can then order as usual in the shop.'],
      ['Is there a discount when paying with crypto?', 'Yes. When you pay with USDT, Bitcoin or Ethereum, the shop deducts 10% from the whole cart.'],
    ],
    quote: true,
    related: [L.brands, L.cube, L.haibike, L.winora, L.ghost, L.zuendapp, L.stromer, L.canyon, L.all, L.u2000, L.u3000, L.city, L.trekkingCat, L.mtb, L.bosch, L.buying, L.motor, L.quoteGuide, L.online, L.cheapGuide],
  },
];
