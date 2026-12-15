import type { GuideArticle, GuideLink } from './guides';

// Eighth guide batch: one transactional post (delivery and ordering, for readers who are ready to buy) and one commercial-investigation post (e-bikes for seniors).
// Same rules as guides-commercial.ts: facts come from the service pages and the catalogue, paragraphs may contain [label](path) links.
// Delivery facts: shipping page (freight carrier to the door, free from 99 EUR, else 49 EUR, carrier phones 24 h ahead with a two-hour window, assembled and pre-charged),
// returns page (14 days, flat 79 EUR return cost), warranty page (two years statutory). Delivery time is shown per product, so no day counts are promised here.
// Catalogue figures (checked 15 Dec 2026): 57 step-through models (gender "tiefeinsteiger") from 999 to 6,299 EUR, 4 up to 2,000 EUR and 20 up to 3,000 EUR;
// brands Cube 41, Winora 10, Zuendapp 5, Ghost 1; motors Bosch 53, Ananda 2, Bafang 1, hub motor 1.

const L: Record<string, GuideLink> = {
  all: { de: '/e-bikes/', en: '/en/e-bikes/', labelDe: 'Alle E-Bikes', labelEn: 'All e-bikes' },
  step: { de: '/e-bikes/tiefeinsteiger/', en: '/en/e-bikes/step-through/', labelDe: 'E-Bikes mit Tiefeinstieg', labelEn: 'Step-through e-bikes' },
  u2000: { de: '/e-bikes/unter-2000-euro/', en: '/en/e-bikes/under-2000-euro/', labelDe: 'E-Bikes unter 2.000 €', labelEn: 'E-bikes under €2,000' },
  u3000: { de: '/e-bikes/unter-3000-euro/', en: '/en/e-bikes/under-3000-euro/', labelDe: 'E-Bikes unter 3.000 €', labelEn: 'E-bikes under €3,000' },
  city: { de: '/e-bikes/e-citybikes/', en: '/en/e-bikes/electric-city-bikes/', labelDe: 'E-Citybikes', labelEn: 'Electric city bikes' },
  trekkingCat: { de: '/e-bikes/e-trekkingbikes/', en: '/en/e-bikes/electric-trekking-bikes/', labelDe: 'E-Trekkingbikes', labelEn: 'Electric trekking bikes' },
  folding: { de: '/e-bikes/e-faltraeder/', en: '/en/e-bikes/electric-folding-bikes/', labelDe: 'E-Falträder', labelEn: 'Electric folding bikes' },
  bosch: { de: '/e-bikes/antrieb/bosch/', en: '/en/e-bikes/motor/bosch/', labelDe: 'E-Bikes mit Bosch-Motor', labelEn: 'E-bikes with Bosch motor' },
  size: { de: '/groessenberatung/', en: '/en/size-guide/', labelDe: 'Größenberatung', labelEn: 'Size guide' },
  ship: { de: '/versand/', en: '/en/shipping/', labelDe: 'Versand & Lieferung', labelEn: 'Shipping & delivery' },
  pay: { de: '/zahlungsarten/', en: '/en/payment-methods/', labelDe: 'Zahlungsarten & 10 % Krypto-Rabatt', labelEn: 'Payment methods & 10% crypto discount' },
  returns: { de: '/rueckgabe/', en: '/en/returns/', labelDe: 'Rückgabe & Widerruf', labelEn: 'Returns & withdrawal' },
  warranty: { de: '/garantie/', en: '/en/warranty/', labelDe: 'Garantie & Gewährleistung', labelEn: 'Warranty' },
  contact: { de: '/kontakt/', en: '/en/contact/', labelDe: 'Kontakt', labelEn: 'Contact' },
  faq: { de: '/faq/', en: '/en/faq/', labelDe: 'Häufige Fragen', labelEn: 'FAQ' },
  cube: { de: '/marken/cube/', en: '/en/brands/cube/', labelDe: 'Cube E-Bikes', labelEn: 'Cube e-bikes' },
  winora: { de: '/marken/winora/', en: '/en/brands/winora/', labelDe: 'Winora E-Bikes', labelEn: 'Winora e-bikes' },
  zuendapp: { de: '/marken/zuendapp/', en: '/en/brands/zuendapp/', labelDe: 'Zündapp E-Bikes', labelEn: 'Zündapp e-bikes' },
  buying: { de: '/ratgeber/e-bike-kaufberatung/', en: '/en/guides/e-bike-buying-guide/', labelDe: 'E-Bike Kaufberatung', labelEn: 'E-bike buying guide' },
  online: { de: '/ratgeber/e-bike-online-kaufen/', en: '/en/guides/buy-e-bike-online/', labelDe: 'E-Bike online kaufen', labelEn: 'Buy an e-bike online' },
  quoteGuide: { de: '/ratgeber/e-bike-angebot-anfordern/', en: '/en/guides/request-e-bike-quote/', labelDe: 'E-Bike Angebot anfordern', labelEn: 'Request an e-bike quote' },
  payGuide: { de: '/ratgeber/e-bike-zahlung/', en: '/en/guides/payment-and-crypto-discount/', labelDe: 'Zahlung & Krypto-Rabatt', labelEn: 'Payment & crypto discount' },
  cheapGuide: { de: '/ratgeber/e-bike-guenstig-kaufen/', en: '/en/guides/buy-cheap-e-bike/', labelDe: 'E-Bike günstig kaufen', labelEn: 'Buy a cheap e-bike' },
  brandGuide: { de: '/ratgeber/beste-e-bike-marken/', en: '/en/guides/best-e-bike-brands/', labelDe: 'Beste E-Bike Marken im Vergleich', labelEn: 'Best e-bike brands compared' },
  womenGuide: { de: '/ratgeber/e-bike-damen-kaufen/', en: '/en/guides/buy-womens-e-bike/', labelDe: 'E-Bike für Damen kaufen', labelEn: 'Buy a women’s e-bike' },
  cityGuide: { de: '/ratgeber/e-citybike-kaufen/', en: '/en/guides/buy-electric-city-bike/', labelDe: 'E-Citybike kaufen', labelEn: 'Buy an electric city bike' },
  batteryGuide: { de: '/ratgeber/e-bike-akku-reichweite/', en: '/en/guides/battery-and-range/', labelDe: 'Akku & Reichweite', labelEn: 'Battery & range' },
  insuranceGuide: { de: '/ratgeber/e-bike-versicherung/', en: '/en/guides/insurance/', labelDe: 'E-Bike Versicherung', labelEn: 'E-bike insurance' },
  careGuide: { de: '/ratgeber/e-bike-pflege-wartung/', en: '/en/guides/care-and-maintenance/', labelDe: 'Pflege & Wartung', labelEn: 'Care & maintenance' },
  motorGuide: { de: '/ratgeber/e-bike-motor-mittelmotor-nabenmotor/', en: '/en/guides/e-bike-motor-mid-drive-vs-hub/', labelDe: 'E-Bike Motor: Mittelmotor oder Nabenmotor', labelEn: 'E-bike motor: mid-drive or hub' },
  deliveryGuide: { de: '/ratgeber/e-bike-lieferung-versand/', en: '/en/guides/e-bike-delivery/', labelDe: 'E-Bike Lieferung & Versand', labelEn: 'E-bike delivery & shipping' },
  seniorGuide: { de: '/ratgeber/e-bike-senioren/', en: '/en/guides/e-bike-for-seniors/', labelDe: 'E-Bike für Senioren', labelEn: 'E-bike for seniors' },
};

export const COMMERCIAL_GUIDES_8: GuideArticle[] = [
  {
    id: 'e-bike-lieferung-versand',
    slugDe: 'e-bike-lieferung-versand',
    slugEn: 'e-bike-delivery',
    categoryDe: 'Kaufen',
    categoryEn: 'Buying',
    titleDe: 'E-Bike Lieferung & Versand: So läuft es ab',
    titleEn: 'E-Bike Delivery & Shipping: How It Works',
    summaryDe: 'Wie ein E-Bike zu dir kommt: Speditionslieferung bis zur Haustür, Kosten, Zeitfenster, was du bei der Annahme prüfst und wie du Fragen vorab klärst.',
    summaryEn: 'How an e-bike reaches you: freight delivery to your door, costs, time window, what to check on receipt and how to settle questions before you order.',
    images: {
      dir: 'e-bike-lieferung-versand',
      heroAltDe: 'Fahrrad mit orangem Korb steht vor einem Hauseingang mit goldenem Gittertor',
      heroAltEn: 'A bike with an orange basket parked in front of a house entrance with a golden gate',
      inline: [
        {
          after: 2,
          altDe: 'Person öffnet einen Karton, daneben liegt Verpackungsmaterial und ein Fahrrad lehnt an der Wand',
          altEn: 'Person opening a cardboard box with packing material on the floor and a bike leaning against the wall',
        },
        {
          after: 4,
          altDe: 'Fahrrad mit blauer Kiste vor einer gelben Hauswand mit Fenster',
          altEn: 'A bike with a blue crate in front of a yellow house wall with a window',
        },
      ],
    },
    keyTakeawaysDe: [
      'Alle E-Bikes sind neu und werden fahrfertig montiert per Spedition bis an die Haustür geliefert.',
      'Der Versand innerhalb Deutschlands ist ab 99 € Bestellwert kostenlos, darunter berechnen wir 49 €. Jedes E-Bike liegt weit über dieser Grenze.',
      'Die Spedition ruft 24 Stunden vorher an und vereinbart ein Zeitfenster von zwei Stunden. Die Zahlung muss vor dem Versand bei uns eingegangen sein.',
      'Prüfe das Paket bei der Übergabe auf Transportschäden und vermerke sie auf dem Lieferschein. Das spart dir später Ärger.',
    ],
    keyTakeawaysEn: [
      'All e-bikes are new and are delivered by freight carrier to your door, assembled and ready to ride.',
      'Delivery within Germany is free from €99, and we charge €49 below that. Every e-bike is far above that threshold.',
      'The carrier phones 24 hours ahead and agrees a two-hour window. Your payment must have reached us before dispatch.',
      'Check the package for transport damage on receipt and note it on the delivery slip. That saves trouble later.',
    ],
    noteDe: 'Stand: Dezember 2026. Die Angaben stammen von den Seiten Versand, Rückgabe und Garantie. Die konkrete Lieferzeit steht auf der jeweiligen Produktseite, rechtlich verbindlich sind AGB und Widerrufsbelehrung.',
    noteEn: 'As of December 2026. The details come from the shipping, returns and warranty pages. The delivery time for a model is shown on its product page, and the terms and the withdrawal policy are legally binding.',
    sectionsDe: [
      {
        heading: 'Vom Klick bis zur Haustür: der Ablauf',
        content: [
          'Du legst das Rad in den Warenkorb, gibst deine Daten ein und schickst die Bestellung ab. Direkt danach siehst du die Zahlungsdaten, und wir senden sie dir zusätzlich per E-Mail. Die Zahlung erfolgt vor dem Versand per Banküberweisung oder Kryptowährung, mehr dazu unter [Zahlungsarten](/zahlungsarten/).',
          'Sobald deine Zahlung bei uns eingegangen ist, wird das Rad montiert, geprüft und für den Versand vorbereitet. Dann übernimmt die Spedition. Wie das Bestellen Schritt für Schritt funktioniert, steht im Ratgeber [E-Bike online kaufen](/ratgeber/e-bike-online-kaufen/).',
        ],
      },
      {
        heading: 'Was die Lieferung kostet',
        content: [
          'Die Speditionslieferung innerhalb Deutschlands ist ab 99 € Bestellwert kostenlos, darunter berechnen wir 49 €. Weil das günstigste E-Bike im Shop 649 € kostet, liefern wir in der Praxis jedes Rad ohne Versandkosten. Die Kosten siehst du vor dem Absenden im Warenkorb, versteckte Gebühren gibt es nicht. Alle Preise sind Endpreise mit deutscher Mehrwertsteuer.',
          'Zahlst du mit Kryptowährung, zieht der Shop 10 % vom gesamten Warenkorb ab. Das gilt auch für die Lieferung, sie bleibt kostenlos. Die Rechnung dazu liest du im Ratgeber [E-Bike mit Krypto kaufen](/ratgeber/e-bike-mit-krypto-kaufen/).',
        ],
      },
      {
        heading: 'Das Zeitfenster: so planst du die Annahme',
        content: [
          'Die Spedition meldet sich 24 Stunden vor der Lieferung telefonisch bei dir und vereinbart ein Zeitfenster von zwei Stunden. Das Rad kommt bis an die Haustür, du musst nur in diesem Fenster zu Hause sein. Gib bei der Bestellung deshalb eine Telefonnummer an, unter der du tagsüber erreichbar bist.',
          'Die Lieferzeit hängt vom Modell und von der Verfügbarkeit ab. Die konkrete Angabe findest du auf der jeweiligen Produktseite. Brauchst du einen bestimmten Termin, schreibe uns vor der Bestellung über die Seite [Kontakt](/kontakt/) oder das Angebotsformular unten.',
        ],
      },
      {
        heading: 'Fahrfertig montiert: was du nach dem Auspacken tust',
        content: [
          'Die Räder werden vor dem Versand montiert, Schaltung und Bremsen werden eingestellt und der Akku wird vorgeladen. Nach dem Auspacken musst du in der Regel nur noch den Lenker geradestellen und die Pedale anschrauben. Stelle danach den Sattel auf deine Körpergröße ein. Welche Rahmengröße passt, klärst du vorab mit der [Größenberatung](/groessenberatung/).',
          'Lade den Akku vor der ersten längeren Fahrt vollständig auf und lies die Hinweise des Herstellers. Tipps zu Reichweite und Ladung gibt der Ratgeber [Akku & Reichweite](/ratgeber/e-bike-akku-reichweite/), die ersten Wartungsschritte der Ratgeber [Pflege & Wartung](/ratgeber/e-bike-pflege-wartung/).',
        ],
      },
      {
        heading: 'Bei der Annahme: Transportschäden prüfen',
        content: [
          'Prüfe das Paket bei der Übergabe auf sichtbare Transportschäden und vermerke sie auf dem Lieferschein der Spedition. So können wir einen Schaden schnell klären. Fotografiere beschädigte Stellen und schreibe uns direkt per E-Mail.',
          'Fällt dir erst später etwas auf, melde dich trotzdem sofort. Auf Neuware gelten zwei Jahre gesetzliche Gewährleistung, die Details stehen unter [Garantie & Gewährleistung](/garantie/).',
        ],
      },
      {
        heading: 'Und wenn das Rad nicht passt?',
        content: [
          'Du hast 14 Tage Widerrufsrecht. Die direkten Kosten der Rücksendung betragen pauschal 79 € innerhalb Deutschlands. Was du dabei beachten musst, steht unter [Rückgabe & Widerruf](/rueckgabe/). Hebe die Verpackung in den ersten Tagen am besten auf.',
          'Du willst vor der Bestellung sicher sein? Wähle unten ein Modell und lege es in den Warenkorb, oder fordere ein kostenloses, unverbindliches Angebot an. Wie das geht, erklärt der Ratgeber [E-Bike Angebot anfordern](/ratgeber/e-bike-angebot-anfordern/).',
        ],
      },
    ],
    sectionsEn: [
      {
        heading: 'From click to front door: the process',
        content: [
          'You put the bike in the cart, enter your details and send the order. Right after that you see the payment details, and we also email them to you. You pay before dispatch by bank transfer or cryptocurrency, more under [payment methods](/en/payment-methods/).',
          'Once your payment has reached us, the bike is assembled, checked and prepared for dispatch. Then the freight carrier takes over. How ordering works step by step is explained in the guide [buy an e-bike online](/en/guides/buy-e-bike-online/).',
        ],
      },
      {
        heading: 'What delivery costs',
        content: [
          'Freight delivery within Germany is free for orders from €99, and below that we charge €49. Because the cheapest e-bike in the shop costs €649, in practice every bike ships free. You see the cost in the cart before you submit, and there are no hidden fees. All prices are final prices including German VAT.',
          'If you pay with cryptocurrency, the shop deducts 10% from the whole cart. Delivery stays free as well. The calculation is in the guide [buy an e-bike with crypto](/en/guides/buy-e-bike-with-crypto/).',
        ],
      },
      {
        heading: 'The time window: planning the handover',
        content: [
          'The carrier phones you 24 hours before delivery and agrees a two-hour window. The bike comes to your front door, and you only need to be home during that window. So give a phone number at checkout on which you can be reached during the day.',
          'The delivery time depends on the model and its availability. You find the exact figure on the product page. If you need a particular date, write to us before ordering via the [contact](/en/contact/) page or the quote form below.',
        ],
      },
      {
        heading: 'Assembled and ready to ride: what you do after unpacking',
        content: [
          'The bikes are assembled before dispatch, the gears and brakes are adjusted and the battery is pre-charged. After unpacking you usually only need to straighten the handlebar and screw on the pedals. Then set the saddle to your height. You settle which frame size fits beforehand with the [size guide](/en/size-guide/).',
          'Charge the battery fully before the first longer ride and read the manufacturer’s notes. For range and charging see the guide [battery & range](/en/guides/battery-and-range/), and for the first maintenance steps the guide [care & maintenance](/en/guides/care-and-maintenance/).',
        ],
      },
      {
        heading: 'On receipt: check for transport damage',
        content: [
          'Check the package for visible transport damage at handover and note it on the carrier’s delivery slip. That lets us settle a damage claim quickly. Photograph damaged areas and email us right away.',
          'If you only notice something later, still get in touch immediately. New goods come with two years of statutory warranty, and the details are under [warranty](/en/warranty/).',
        ],
      },
      {
        heading: 'And if the bike does not fit?',
        content: [
          'You have a 14-day right of withdrawal. The direct cost of returning the bike is a flat €79 within Germany. What to keep in mind is explained under [returns & withdrawal](/en/returns/). It is best to keep the packaging for the first few days.',
          'Want to be sure before ordering? Pick a model below and add it to the cart, or request a free, non-binding quote. The guide [request an e-bike quote](/en/guides/request-e-bike-quote/) explains how.',
        ],
      },
    ],
    products: ['zuendapp-z510-damen-hollandrad-28-zoll', 'cube-supreme-hybrid-comfort-one-600', 'haibike-trekking-3-htbu1'],
    faqDe: [
      ['Wie wird ein E-Bike geliefert?', 'Per Spedition bis an die Haustür, fahrfertig montiert. Die Spedition ruft 24 Stunden vorher an und vereinbart ein Zeitfenster von zwei Stunden.'],
      ['Was kostet der Versand?', 'Innerhalb Deutschlands ist er ab 99 € Bestellwert kostenlos, darunter berechnen wir 49 €. Das günstigste E-Bike kostet 649 €, daher liefern wir praktisch immer kostenlos.'],
      ['Wie lange dauert die Lieferung?', 'Das hängt vom Modell und von der Verfügbarkeit ab. Die konkrete Angabe steht auf der Produktseite, und bei einem Wunschtermin schreibst du uns vor der Bestellung.'],
      ['Muss ich das Rad selbst zusammenbauen?', 'Nein. Es wird montiert, geprüft und mit vorgeladenem Akku geliefert. Meist musst du nur den Lenker geradestellen und die Pedale anschrauben.'],
      ['Wann zahle ich?', 'Vor dem Versand, per Banküberweisung oder Kryptowährung. Sobald die Zahlung eingegangen ist, wird das Rad für den Versand vorbereitet.'],
      ['Was tun bei einem Transportschaden?', 'Vermerke ihn bei der Übergabe auf dem Lieferschein der Spedition, mache Fotos und schreibe uns per E-Mail. So lässt sich der Schaden schnell klären.'],
    ],
    faqEn: [
      ['How is an e-bike delivered?', 'By freight carrier to your front door, assembled and ready to ride. The carrier phones 24 hours ahead and agrees a two-hour time window.'],
      ['How much is shipping?', 'Within Germany it is free for orders from €99, and below that we charge €49. The cheapest e-bike costs €649, so delivery is practically always free.'],
      ['How long does delivery take?', 'That depends on the model and its availability. The exact figure is on the product page, and if you need a particular date you write to us before ordering.'],
      ['Do I have to assemble the bike myself?', 'No. It is assembled, checked and delivered with a pre-charged battery. Usually you only straighten the handlebar and screw on the pedals.'],
      ['When do I pay?', 'Before dispatch, by bank transfer or cryptocurrency. Once the payment has arrived, the bike is prepared for shipping.'],
      ['What if the bike is damaged in transit?', 'Note it on the carrier’s delivery slip at handover, take photos and email us. That lets us settle the damage quickly.'],
    ],
    quote: true,
    related: [L.all, L.u2000, L.u3000, L.city, L.trekkingCat, L.size, L.ship, L.pay, L.returns, L.warranty, L.contact, L.faq, L.buying, L.online, L.quoteGuide, L.payGuide, L.batteryGuide, L.careGuide, L.insuranceGuide, L.brandGuide],
  },
  {
    id: 'e-bike-senioren',
    slugDe: 'e-bike-senioren',
    slugEn: 'e-bike-for-seniors',
    categoryDe: 'Vergleich',
    categoryEn: 'Comparison',
    titleDe: 'E-Bike für Senioren: Die besten Modelle 2026',
    titleEn: 'E-Bikes for Seniors: Best Models (2026)',
    summaryDe: 'Welches E-Bike passt im Alter? Tiefeinstieg, Gewicht, Akku und Bremsen im Vergleich, mit konkreten Modellen von 1.049 € bis 2.699 € und kostenlosem Angebot.',
    summaryEn: 'Which e-bike suits later life? Step-through frame, weight, battery and brakes compared, with specific models from €1,049 to €2,699 and a free quote.',
    images: {
      dir: 'e-bike-senioren',
      heroAltDe: 'Älteres Paar fährt auf hellblauen Rädern nebeneinander auf einem Weg',
      heroAltEn: 'An older couple riding side by side on light blue bikes along a path',
      inline: [
        {
          after: 2,
          altDe: 'Zwei Personen fahren mit E-Bikes auf einem schattigen Waldweg',
          altEn: 'Two people riding e-bikes along a shaded forest path',
        },
        {
          after: 4,
          altDe: 'Person fährt mit einem gelben Rad auf einem Uferweg an einer Bucht entlang',
          altEn: 'Person riding a yellow bike along a waterfront path by a bay',
        },
      ],
    },
    keyTakeawaysDe: [
      'Wichtiger als die Motorstärke ist der tiefe Einstieg: Im Shop gibt es 57 Modelle mit Tiefeinstieg, 4 davon kosten bis 2.000 € und 20 bis 3.000 €.',
      'Ein Mittelmotor von Bosch (53 der 57 Modelle) fährt sich natürlich und unterstützt gleichmäßig. Preiswerter sind die Zündapp-Modelle ab 1.049 €.',
      'Achte auf Gewicht, Zuladung und Bremsen: Das Zündapp Z510 wiegt laut Hersteller 22,8 kg, das Cube Supreme mit großem Akku 29,5 kg.',
      'Lass dich vorab beraten: Das Angebot ist kostenlos, und wir antworten per E-Mail.',
    ],
    keyTakeawaysEn: [
      'More important than motor strength is the low step-through: the shop has 57 step-through models, 4 of them up to €2,000 and 20 up to €3,000.',
      'A Bosch mid-drive (53 of the 57 models) rides naturally and assists evenly. The Zündapp models from €1,049 are cheaper.',
      'Look at weight, load capacity and brakes: the Zündapp Z510 weighs 22.8 kg according to the manufacturer, the Cube Supreme with its big battery 29.5 kg.',
      'Get advice before you buy: the quote is free, and we reply by email.',
    ],
    noteDe: 'Stand: Dezember 2026. Die Modellangaben stammen aus dem Katalog des Shops und den Herstellerdaten. Das ist keine medizinische Beratung: Bei gesundheitlichen Einschränkungen sprich vor dem Kauf mit deiner Ärztin oder deinem Arzt.',
    noteEn: 'As of December 2026. Model details come from the shop catalogue and manufacturer data. This is not medical advice: if you have health limitations, talk to your doctor before buying.',
    sectionsDe: [
      {
        heading: 'Was ein E-Bike für Senioren leisten muss',
        content: [
          'Ein gutes E-Bike im Alter ist vor allem sicher und bequem: ein tiefer Einstieg ohne Schwung über die Stange, eine aufrechte Sitzposition, verlässliche Bremsen und ein Gewicht, das sich im Keller oder beim Anheben noch gut handhaben lässt. Viel Leistung brauchst du dafür selten, entscheidend ist eine gleichmäßige Unterstützung.',
          'Der Shop führt 290 Modelle, davon haben 57 einen Tiefeinstieg (Wave-Rahmen). Die Preise reichen von 999 € bis 6.299 €. Alle Modelle findest du unter [E-Bikes mit Tiefeinstieg](/e-bikes/tiefeinsteiger/), eine breitere Orientierung gibt die [E-Bike Kaufberatung](/ratgeber/e-bike-kaufberatung/).',
        ],
      },
      {
        heading: 'Tiefeinstieg, Rahmengröße und Sitzposition',
        content: [
          'Beim Tiefeinsteiger ist das Oberrohr abgesenkt oder fehlt ganz, du steigst aufrecht auf und ab. Das ist auch mit Gepäck am Rad oder bei unsicherem Stand ein Vorteil. Die Rahmengröße richtet sich nach deiner Körpergröße: Beim Zündapp Z901 gibt es einen 46-cm-Rahmen, das Cube Supreme Hybrid Comfort ONE 600 ist in 42 cm (26 Zoll) sowie 46 bis 58 cm (28 Zoll) erhältlich, das Winora TRIA X7 in XS bis XL.',
          'Prüfe deine Größe vorab mit der [Größenberatung](/groessenberatung/). Beim Cube Supreme gehört ein Zubehörpaket dazu: Gepäckträger, Schutzbleche, Licht und Ständer sind schon montiert.',
        ],
      },
      {
        heading: 'Motor, Akku und Gewicht',
        content: [
          'Ein Mittelmotor sitzt tief und mittig im Rad, das Rad fährt sich ausgewogen. 53 der 57 Tiefeinsteiger haben einen Bosch-Motor, mehr dazu im Ratgeber [E-Bike Motor: Mittelmotor oder Nabenmotor](/ratgeber/e-bike-motor-mittelmotor-nabenmotor/) und unter [E-Bikes mit Bosch-Motor](/e-bikes/antrieb/bosch/). Der Zündapp Z901 hat einen Ananda-Mittelmotor mit bis zu 80 Nm und einen 418-Wh-Akku, das Cube Supreme einen Bosch Performance Line mit bis zu 75 Nm und 600 Wh.',
          'Das Gewicht spielt bei Treppen, Kellern und Autoträgern eine Rolle. Laut Hersteller wiegt das Zündapp Z510 22,8 kg und das Zündapp Z901 23 kg, das Cube Supreme 29,5 kg. Dafür fährst du mit 600 Wh weiter. Wie weit ein Akku trägt, erklärt der Ratgeber [Akku & Reichweite](/ratgeber/e-bike-akku-reichweite/).',
        ],
      },
      {
        heading: 'Bremsen, Schaltung und Zuladung',
        content: [
          'Hydraulische Scheibenbremsen packen auch mit wenig Handkraft zuverlässig zu, das Cube Supreme, das Cube Aruba und das Winora TRIA X7 haben sie. Das Zündapp Z510 kombiniert V-Brakes mit einer Rücktrittbremse, die viele aus dem Alltag kennen.',
          'Eine Nabenschaltung wie die Shimano Nexus mit 5 Gängen am Cube Supreme ist wartungsarm und lässt sich auch im Stand schalten. Prüfe außerdem das zulässige Gesamtgewicht: Es beträgt beim Zündapp Z901 130 kg, beim Zündapp Z510 120 kg und beim Winora TRIA X7 130 kg und umfasst Fahrer, Gepäck und Rad.',
        ],
      },
      {
        heading: 'Vier Modelle im Vergleich',
        content: [
          'Das Zündapp Z510 Damen Hollandrad für 1.049 € ist der günstigste Einstieg: Nabenmotor vorn mit 40 Nm, 531-Wh-Akku, 3 Gänge und Rücktritt. Das Zündapp Z901 für 1.699 € bietet einen Ananda-Mittelmotor und 7 Gänge. Beide kommen von der Marke [Zündapp](/marken/zuendapp/), die Preisgrenze von 2.000 € erklärt der Ratgeber [E-Bike günstig kaufen](/ratgeber/e-bike-guenstig-kaufen/).',
          'Das Winora TRIA X7 für 2.499 € hat einen Bosch-Active-Line-Motor, einen 500-Wh-Akku und hydraulische Scheibenbremsen. Das Cube Supreme Hybrid Comfort ONE 600 Easy Entry für 2.599 € bringt Bosch Performance Line, 600 Wh und das komplette Zubehörpaket mit. Sieh dir die Marken im Vergleich an: [Beste E-Bike Marken](/ratgeber/beste-e-bike-marken/), [Cube](/marken/cube/) und [Winora](/marken/winora/).',
        ],
      },
      {
        heading: 'Gut zu wissen vor dem Kauf',
        content: [
          'Alle Räder werden fahrfertig montiert geliefert, die Details stehen im Ratgeber [E-Bike Lieferung & Versand](/ratgeber/e-bike-lieferung-versand/). Die Lieferung ist ab 99 € kostenlos, du hast 14 Tage Widerrufsrecht und zwei Jahre gesetzliche Gewährleistung, siehe [Rückgabe & Widerruf](/rueckgabe/). Gezahlt wird vor dem Versand per Überweisung oder Krypto mit 10 % Rabatt, die Infos stehen unter [Zahlungsarten](/zahlungsarten/).',
          'Du bist unsicher bei Größe oder Modell? Fordere unten ein kostenloses, unverbindliches Angebot an, oder lege eins der Modelle direkt in den Warenkorb. Wie die Anfrage funktioniert, erklärt der Ratgeber [E-Bike Angebot anfordern](/ratgeber/e-bike-angebot-anfordern/). Gegen Diebstahl lohnt ein Blick auf die [E-Bike Versicherung](/ratgeber/e-bike-versicherung/).',
        ],
      },
    ],
    sectionsEn: [
      {
        heading: 'What an e-bike for seniors has to do',
        content: [
          'A good e-bike in later life is above all safe and comfortable: a low step-through without swinging a leg over the bar, an upright seating position, reliable brakes and a weight that is still easy to handle in the cellar or when lifting. You rarely need a lot of power, and what matters is even assistance.',
          'The shop lists 290 models, 57 of which have a step-through (wave) frame. Prices run from €999 to €6,299. You find all of them under [step-through e-bikes](/en/e-bikes/step-through/), and for broader orientation there is the [e-bike buying guide](/en/guides/e-bike-buying-guide/).',
        ],
      },
      {
        heading: 'Step-through frame, frame size and seating position',
        content: [
          'On a step-through bike the top tube is lowered or missing altogether, so you get on and off upright. That helps with luggage on the bike or when you are unsteady. The frame size depends on your height: the Zündapp Z901 comes with a 46 cm frame, the Cube Supreme Hybrid Comfort ONE 600 in 42 cm (26 inch) and 46 to 58 cm (28 inch), and the Winora TRIA X7 in XS to XL.',
          'Check your size beforehand with the [size guide](/en/size-guide/). The Cube Supreme also comes with an accessory pack: rack, mudguards, lights and kickstand are already fitted.',
        ],
      },
      {
        heading: 'Motor, battery and weight',
        content: [
          'A mid-drive sits low and in the middle of the bike, so the bike feels balanced. 53 of the 57 step-through models have a Bosch motor, more in the guide [e-bike motor: mid-drive or hub](/en/guides/e-bike-motor-mid-drive-vs-hub/) and under [e-bikes with Bosch motor](/en/e-bikes/motor/bosch/). The Zündapp Z901 has an Ananda mid-drive with up to 80 Nm and a 418 Wh battery, the Cube Supreme a Bosch Performance Line with up to 75 Nm and 600 Wh.',
          'Weight matters on stairs, in cellars and on car racks. According to the manufacturer the Zündapp Z510 weighs 22.8 kg and the Zündapp Z901 23 kg, the Cube Supreme 29.5 kg. In return you ride further with 600 Wh. How far a battery takes you is explained in the guide [battery & range](/en/guides/battery-and-range/).',
        ],
      },
      {
        heading: 'Brakes, gears and load capacity',
        content: [
          'Hydraulic disc brakes bite reliably even with little hand force, and the Cube Supreme, the Cube Aruba and the Winora TRIA X7 have them. The Zündapp Z510 combines V-brakes with a coaster brake, which many riders know from everyday life.',
          'A hub gear such as the 5-speed Shimano Nexus on the Cube Supreme is low-maintenance and can be shifted while standing. Also check the permitted total weight: it is 130 kg on the Zündapp Z901, 120 kg on the Zündapp Z510 and 130 kg on the Winora TRIA X7, and covers rider, luggage and bike.',
        ],
      },
      {
        heading: 'Four models compared',
        content: [
          'The Zündapp Z510 women’s Dutch bike at €1,049 is the cheapest way in: front hub motor with 40 Nm, 531 Wh battery, 3 gears and coaster brake. The Zündapp Z901 at €1,699 offers an Ananda mid-drive and 7 gears. Both come from the brand [Zündapp](/en/brands/zuendapp/), and the €2,000 threshold is explained in the guide [buy a cheap e-bike](/en/guides/buy-cheap-e-bike/).',
          'The Winora TRIA X7 at €2,499 has a Bosch Active Line motor, a 500 Wh battery and hydraulic disc brakes. The Cube Supreme Hybrid Comfort ONE 600 Easy Entry at €2,599 brings Bosch Performance Line, 600 Wh and the full accessory pack. Compare the brands: [best e-bike brands](/en/guides/best-e-bike-brands/), [Cube](/en/brands/cube/) and [Winora](/en/brands/winora/).',
        ],
      },
      {
        heading: 'Good to know before you buy',
        content: [
          'All bikes are delivered assembled and ready to ride, and the details are in the guide [e-bike delivery & shipping](/en/guides/e-bike-delivery/). Delivery is free from €99, you have a 14-day right of withdrawal and two years of statutory warranty, see [returns & withdrawal](/en/returns/). You pay before dispatch by bank transfer or crypto with 10% off, and the details are under [payment methods](/en/payment-methods/).',
          'Unsure about size or model? Request a free, non-binding quote below, or add one of the models straight to the cart. The guide [request an e-bike quote](/en/guides/request-e-bike-quote/) explains the request. For theft cover, take a look at [e-bike insurance](/en/guides/insurance/).',
        ],
      },
    ],
    products: ['zuendapp-z510-damen-hollandrad-28-zoll', 'zuendapp-z901-hollandrad-damen', 'winora-tria-x7-wtbr1', 'cube-supreme-hybrid-comfort-one-600'],
    faqDe: [
      ['Welches E-Bike eignet sich für Senioren?', 'Ein Modell mit tiefem Einstieg, aufrechter Sitzposition, zuverlässigen Bremsen und moderatem Gewicht. Im Shop gibt es 57 Tiefeinsteiger, 4 davon bis 2.000 €.'],
      ['Wie viel kostet ein E-Bike mit Tiefeinstieg?', 'Die 57 Modelle kosten zwischen 999 € und 6.299 €. 20 davon liegen bei 3.000 € oder darunter.'],
      ['Ist ein Mittelmotor oder ein Nabenmotor besser?', 'Der Mittelmotor fährt sich ausgewogener, 53 der 57 Tiefeinsteiger haben einen Bosch-Mittelmotor. Ein Nabenmotor wie am Zündapp Z510 ist die günstigere Lösung.'],
      ['Wie schwer sind die Modelle?', 'Laut Hersteller wiegt das Zündapp Z510 22,8 kg, das Zündapp Z901 23 kg und das Cube Supreme Hybrid Comfort ONE 600 29,5 kg.'],
      ['Kann ich ohne Probefahrt kaufen?', 'Ja. Die Rahmengröße prüfst du mit der Größenberatung, und du hast 14 Tage Widerrufsrecht. Die Rücksendekosten betragen pauschal 79 € innerhalb Deutschlands.'],
      ['Gibt es Beratung vor dem Kauf?', 'Ja. Fordere unten ein kostenloses, unverbindliches Angebot an, wir antworten per E-Mail.'],
    ],
    faqEn: [
      ['Which e-bike suits seniors?', 'A model with a low step-through, an upright seating position, reliable brakes and moderate weight. The shop has 57 step-through models, 4 of them up to €2,000.'],
      ['How much does a step-through e-bike cost?', 'The 57 models cost between €999 and €6,299, and 20 of them are €3,000 or less.'],
      ['Is a mid-drive or a hub motor better?', 'A mid-drive rides more evenly, and 53 of the 57 step-through models have a Bosch mid-drive. A hub motor as on the Zündapp Z510 is the cheaper solution.'],
      ['How heavy are the models?', 'According to the manufacturer the Zündapp Z510 weighs 22.8 kg, the Zündapp Z901 23 kg and the Cube Supreme Hybrid Comfort ONE 600 29.5 kg.'],
      ['Can I buy without a test ride?', 'Yes. You check the frame size with the size guide, and you have a 14-day right of withdrawal. The return cost is a flat €79 within Germany.'],
      ['Is advice available before buying?', 'Yes. Request a free, non-binding quote below, and we reply by email.'],
    ],
    quote: true,
    related: [L.step, L.all, L.u2000, L.u3000, L.city, L.trekkingCat, L.folding, L.bosch, L.size, L.ship, L.pay, L.returns, L.warranty, L.buying, L.womenGuide, L.cityGuide, L.batteryGuide, L.motorGuide, L.deliveryGuide, L.quoteGuide],
  },
];
