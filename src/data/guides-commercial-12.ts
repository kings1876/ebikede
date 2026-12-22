import type { GuideArticle, GuideLink } from './guides';

// Twelfth guide batch: one transactional post (ordering accessories together with an e-bike) and one commercial-investigation post (e-bikes with a Yamaha motor).
// Same rules as guides-commercial.ts: facts come from the service pages and the catalogue, paragraphs may contain [label](path) links.
// Accessory facts (accessories.ts, checked 22 Dec 2026): 9 items: Bosch PowerTube 750 battery 849 EUR, Bosch 4A fast charger 119 EUR, Abus Pedelec 2.0 ACE MIPS helmet 189 EUR (NTA-8776 for speed pedelecs),
// Abus Bordo Granit 6500K XPlus folding lock 149 EUR (level 15), Ortlieb Back-Roller Pro Classic panniers 219 EUR (70 l pair, waterproof), Supernova M99 Mini Pro-25 headlight 299 EUR (StVZO-compliant),
// Thule Yepp 2 Maxi child seat 159 EUR (9 months to 6 years, up to 22 kg), Gore Wear C5 Gore-Tex Paclite jacket 199 EUR, Schwalbe Marathon E-Plus 28" tyre 49 EUR (ECE-R75).
// Yamaha figures (catalogue, checked 22 Dec 2026): 18 models with a Yamaha motor, 3,199 to 7,999 EUR, all with a 720 Wh battery: 14 Haibike and 4 Winora; 8 trekking bikes and 10 full-suspension MTBs;
// motors named in the descriptions: PW-S2 (up to 75 Nm), PW-X3 and PW-XM (up to 85 Nm).

const L: Record<string, GuideLink> = {
  all: { de: '/e-bikes/', en: '/en/e-bikes/', labelDe: 'Alle E-Bikes', labelEn: 'All e-bikes' },
  u3000: { de: '/e-bikes/unter-3000-euro/', en: '/en/e-bikes/under-3000-euro/', labelDe: 'E-Bikes unter 3.000 €', labelEn: 'E-bikes under €3,000' },
  trekkingCat: { de: '/e-bikes/e-trekkingbikes/', en: '/en/e-bikes/electric-trekking-bikes/', labelDe: 'E-Trekkingbikes', labelEn: 'Electric trekking bikes' },
  fully: { de: '/e-bikes/e-mountainbikes/fully/', en: '/en/e-bikes/electric-mountain-bikes/full-suspension/', labelDe: 'E-Mountainbikes Fully', labelEn: 'Full-suspension e-mountain bikes' },
  yamaha: { de: '/e-bikes/antrieb/yamaha/', en: '/en/e-bikes/motor/yamaha/', labelDe: 'E-Bikes mit Yamaha-Motor', labelEn: 'E-bikes with Yamaha motor' },
  bosch: { de: '/e-bikes/antrieb/bosch/', en: '/en/e-bikes/motor/bosch/', labelDe: 'E-Bikes mit Bosch-Motor', labelEn: 'E-bikes with Bosch motor' },
  acc: { de: '/zubehoer/', en: '/en/accessories/', labelDe: 'E-Bike Zubehör', labelEn: 'E-bike accessories' },
  accBattery: { de: '/zubehoer/e-bike-akkus/', en: '/en/accessories/batteries/', labelDe: 'E-Bike Akkus', labelEn: 'E-bike batteries' },
  accCharger: { de: '/zubehoer/ladegeraete/', en: '/en/accessories/chargers/', labelDe: 'Ladegeräte', labelEn: 'Chargers' },
  accHelmet: { de: '/zubehoer/helme/', en: '/en/accessories/helmets/', labelDe: 'E-Bike Helme', labelEn: 'E-bike helmets' },
  accLock: { de: '/zubehoer/schloesser/', en: '/en/accessories/locks/', labelDe: 'Fahrradschlösser', labelEn: 'Bike locks' },
  accBags: { de: '/zubehoer/gepaecktraeger-taschen/', en: '/en/accessories/racks-bags/', labelDe: 'Gepäckträger & Taschen', labelEn: 'Racks & bags' },
  accLight: { de: '/zubehoer/beleuchtung/', en: '/en/accessories/lights/', labelDe: 'Beleuchtung', labelEn: 'Lights' },
  accKids: { de: '/zubehoer/kindersitze/', en: '/en/accessories/child-seats/', labelDe: 'Kindersitze', labelEn: 'Child seats' },
  size: { de: '/groessenberatung/', en: '/en/size-guide/', labelDe: 'Rahmengrößen-Rechner', labelEn: 'Frame size calculator' },
  ship: { de: '/versand/', en: '/en/shipping/', labelDe: 'Versand & Lieferung', labelEn: 'Shipping & delivery' },
  pay: { de: '/zahlungsarten/', en: '/en/payment-methods/', labelDe: 'Zahlungsarten & 10 % Krypto-Rabatt', labelEn: 'Payment methods & 10% crypto discount' },
  returns: { de: '/rueckgabe/', en: '/en/returns/', labelDe: 'Rückgabe & Widerruf', labelEn: 'Returns & withdrawal' },
  warranty: { de: '/garantie/', en: '/en/warranty/', labelDe: 'Garantie & Gewährleistung', labelEn: 'Warranty' },
  contact: { de: '/kontakt/', en: '/en/contact/', labelDe: 'Kontakt', labelEn: 'Contact' },
  faq: { de: '/faq/', en: '/en/faq/', labelDe: 'Häufige Fragen', labelEn: 'FAQ' },
  haibike: { de: '/marken/haibike/', en: '/en/brands/haibike/', labelDe: 'Haibike E-Bikes', labelEn: 'Haibike e-bikes' },
  winora: { de: '/marken/winora/', en: '/en/brands/winora/', labelDe: 'Winora E-Bikes', labelEn: 'Winora e-bikes' },
  buying: { de: '/ratgeber/e-bike-kaufberatung/', en: '/en/guides/e-bike-buying-guide/', labelDe: 'E-Bike Kaufberatung', labelEn: 'E-bike buying guide' },
  online: { de: '/ratgeber/e-bike-online-kaufen/', en: '/en/guides/buy-e-bike-online/', labelDe: 'E-Bike online kaufen', labelEn: 'Buy an e-bike online' },
  quoteGuide: { de: '/ratgeber/e-bike-angebot-anfordern/', en: '/en/guides/request-e-bike-quote/', labelDe: 'E-Bike Angebot anfordern', labelEn: 'Request an e-bike quote' },
  deliveryGuide: { de: '/ratgeber/e-bike-lieferung-versand/', en: '/en/guides/e-bike-delivery/', labelDe: 'E-Bike Lieferung & Versand', labelEn: 'E-bike delivery & shipping' },
  payGuide: { de: '/ratgeber/e-bike-zahlung/', en: '/en/guides/payment-and-crypto-discount/', labelDe: 'Zahlung & Krypto-Rabatt', labelEn: 'Payment & crypto discount' },
  returnGuide: { de: '/ratgeber/e-bike-rueckgabe-widerruf/', en: '/en/guides/return-e-bike/', labelDe: 'E-Bike zurückgeben: Widerruf & Rückgabe', labelEn: 'Returning an e-bike: withdrawal steps' },
  brandGuide: { de: '/ratgeber/beste-e-bike-marken/', en: '/en/guides/best-e-bike-brands/', labelDe: 'Beste E-Bike Marken im Vergleich', labelEn: 'Best e-bike brands compared' },
  batteryGuide: { de: '/ratgeber/e-bike-akku-reichweite/', en: '/en/guides/battery-and-range/', labelDe: 'Akku & Reichweite', labelEn: 'Battery & range' },
  careGuide: { de: '/ratgeber/e-bike-pflege-wartung/', en: '/en/guides/care-and-maintenance/', labelDe: 'Pflege & Wartung', labelEn: 'Care & maintenance' },
  motorGuide: { de: '/ratgeber/e-bike-motor-mittelmotor-nabenmotor/', en: '/en/guides/e-bike-motor-mid-drive-vs-hub/', labelDe: 'E-Bike Motor: Mittelmotor oder Nabenmotor', labelEn: 'E-bike motor: mid-drive or hub' },
  lawGuide: { de: '/ratgeber/e-bike-recht/', en: '/en/guides/e-bike-laws-germany/', labelDe: 'E-Bike Recht in Deutschland', labelEn: 'E-bike laws in Germany' },
  insuranceGuide: { de: '/ratgeber/e-bike-versicherung/', en: '/en/guides/insurance/', labelDe: 'E-Bike Versicherung', labelEn: 'E-bike insurance' },
  mtbGuide: { de: '/ratgeber/e-mountainbike-kaufen/', en: '/en/guides/buy-electric-mountain-bike/', labelDe: 'E-Mountainbike kaufen', labelEn: 'Buy an electric mountain bike' },
  trekkingGuide: { de: '/ratgeber/trekking-e-bike-kaufen/', en: '/en/guides/buy-trekking-e-bike/', labelDe: 'Trekking E-Bike kaufen', labelEn: 'Buy a trekking e-bike' },
  spedelecGuide: { de: '/ratgeber/s-pedelec-kaufen/', en: '/en/guides/buy-speed-pedelec/', labelDe: 'S-Pedelec kaufen', labelEn: 'Buy a speed pedelec' },
  xxlGuide: { de: '/ratgeber/xxl-e-bike-grosse-menschen/', en: '/en/guides/xxl-e-bikes-tall-riders/', labelDe: 'XXL E-Bike für große Menschen', labelEn: 'XXL e-bikes for tall riders' },
};

export const COMMERCIAL_GUIDES_12: GuideArticle[] = [
  {
    id: 'e-bike-zubehoer-bestellen',
    slugDe: 'e-bike-zubehoer-bestellen',
    slugEn: 'order-e-bike-accessories',
    categoryDe: 'Kaufen',
    categoryEn: 'Buying',
    titleDe: 'E-Bike Zubehör bestellen: 9 Teile',
    titleEn: 'Order E-Bike Accessories: 9 Items',
    summaryDe: 'Helm, Schloss, Licht, Taschen, Akku und mehr: 9 Zubehörteile von 49 € bis 849 € zum Mitbestellen mit deinem E-Bike, mit Hinweisen zu Lieferung und Zahlung.',
    summaryEn: 'Helmet, lock, light, bags, battery and more: 9 accessories from €49 to €849 to order along with your e-bike, with notes on delivery and payment.',
    images: {
      dir: 'e-bike-zubehoer-bestellen',
      heroAltDe: 'Fahrradhelm liegt auf einer Steinmauer',
      heroAltEn: 'A bicycle helmet resting on a stone wall',
      inline: [
        {
          after: 2,
          altDe: 'Schwarzes Fahrrad ist an einem Metallpfosten angeschlossen',
          altEn: 'A black bicycle locked to a metal post',
        },
        {
          after: 4,
          altDe: 'Silhouette eines Fahrrads mit einer Tasche am Gepäckträger',
          altEn: 'Silhouette of a bicycle with a bag on the rear rack',
        },
      ],
    },
    keyTakeawaysDe: [
      'Im Shop gibt es 9 Zubehörteile von 49 € (Schwalbe Marathon E-Plus Reifen) bis 849 € (Bosch PowerTube 750 Akku).',
      'Schloss, Helm und Licht sind die Basis: Abus Bordo Granit Faltschloss 149 €, Abus Pedelec 2.0 ACE MIPS Helm 189 €, Supernova M99 Mini Pro-25 Scheinwerfer 299 €.',
      'Für Gepäck und Kinder gibt es die Ortlieb Back-Roller Pro Classic (219 €) und den Thule Yepp 2 Maxi Kindersitz (159 €).',
      'Wähle dein E-Bike, ergänze das Zubehör und bestelle alles zusammen. Die Lieferung ist ab 99 € kostenlos, bezahlt wird vor dem Versand.',
    ],
    keyTakeawaysEn: [
      'The shop has 9 accessories from €49 (Schwalbe Marathon E-Plus tyre) to €849 (Bosch PowerTube 750 battery).',
      'Lock, helmet and light are the basics: Abus Bordo Granit folding lock €149, Abus Pedelec 2.0 ACE MIPS helmet €189, Supernova M99 Mini Pro-25 headlight €299.',
      'For luggage and children there are the Ortlieb Back-Roller Pro Classic (€219) and the Thule Yepp 2 Maxi child seat (€159).',
      'Choose your e-bike, add the accessories and order everything together. Delivery is free from €99, and you pay before dispatch.',
    ],
    noteDe: 'Stand: Dezember 2026. Preise und Eigenschaften stammen aus dem Shop-Katalog. Ob ein Teil zu deinem Rad passt, prüfst du am besten vor der Bestellung, bei Fragen schreibst du uns.',
    noteEn: 'As of December 2026. Prices and features come from the shop catalogue. It is best to check whether an item fits your bike before ordering, and if you have questions you can write to us.',
    sectionsDe: [
      {
        heading: 'Warum Zubehör gleich mitbestellen',
        content: [
          'Ein neues E-Bike ist erst mit dem passenden Zubehör fahrfertig: Ein gutes Schloss schützt die Investition, ein Helm den Kopf, und Licht und Taschen machen das Rad im Alltag nutzbar. Wer alles zusammen bestellt, bekommt es in einer Sendung und spart sich einzelne Bestellungen.',
          'Das gesamte Sortiment findest du unter [E-Bike Zubehör](/zubehoer/). Bei einem Warenkorb ab 99 € ist die Lieferung per Spedition kostenlos, wie der Ratgeber [E-Bike Lieferung & Versand](/ratgeber/e-bike-lieferung-versand/) erklärt.',
        ],
      },
      {
        heading: 'Sicherheit: Schloss, Helm und Licht',
        content: [
          'Das Abus Bordo Granit 6500K XPlus Faltschloss (149 €) hat die höchste Abus-Sicherheitsstufe 15, mit 5,5 mm dicken Stäben aus gehärtetem Stahl. Mehr zur Auswahl unter [Fahrradschlösser](/zubehoer/schloesser/). Denke auch an die [E-Bike Versicherung](/ratgeber/e-bike-versicherung/), die ein Schloss oft zur Bedingung macht.',
          'Der Abus Pedelec 2.0 ACE MIPS (189 €) ist nach der niederländischen NTA-8776 Norm für S-Pedelecs bis 45 km/h zertifiziert, mit MIPS, LED-Rücklicht und Regenüberzug, siehe [E-Bike Helme](/zubehoer/helme/). Der Supernova M99 Mini Pro-25 (299 €) ist ein StVZO-konformer Scheinwerfer mit 1.150 Lumen Fernlicht, siehe [Beleuchtung](/zubehoer/beleuchtung/).',
        ],
      },
      {
        heading: 'Gepäck, Kinder und Wetter',
        content: [
          'Die Ortlieb Back-Roller Pro Classic (219 €) sind ein Taschenpaar mit 70 Litern aus wasserdichtem Planenmaterial, siehe [Gepäckträger & Taschen](/zubehoer/gepaecktraeger-taschen/). Der Thule Yepp 2 Maxi (159 €) ist ein Gepäckträger-Kindersitz für Kinder von 9 Monaten bis 6 Jahren und bis 22 kg, siehe [Kindersitze](/zubehoer/kindersitze/).',
          'Die Gore Wear C5 Gore-Tex Paclite Regenjacke (199 €) ist wind- und wasserdicht und lässt sich klein verpacken. Für Pendler lohnt sich außerdem der Ratgeber [E-Bike für Pendler](/ratgeber/e-bike-pendler-kaufen/).',
        ],
      },
      {
        heading: 'Technik: Akku, Ladegerät und Reifen',
        content: [
          'Der Bosch PowerTube 750 (849 €) ist ein Original-Akku mit 750 Wh für E-Bikes mit Bosch Smart System, das Bosch 4A Schnellladegerät (119 €) lädt ihn laut Beschreibung in etwa 6 Stunden voll. Siehe [E-Bike Akkus](/zubehoer/e-bike-akkus/) und [Ladegeräte](/zubehoer/ladegeraete/). Prüfe vor dem Kauf, ob dein Rad das Bosch Smart System hat.',
          'Der Schwalbe Marathon E-Plus 28 Zoll (49 €) ist ein ECE-R75-geprüfter Reifen mit Pannenschutz. Wie du Akku und Reifen schonst, zeigt der Ratgeber [E-Bike Pflege & Wartung](/ratgeber/e-bike-pflege-wartung/), und die Reichweite erklärt der Ratgeber [Akku & Reichweite](/ratgeber/e-bike-akku-reichweite/).',
        ],
      },
      {
        heading: 'So bestellst du Rad und Zubehör zusammen',
        content: [
          'Lege dein E-Bike und das Zubehör in den Warenkorb und schließe die Bestellung ab. Alles wird von Neuware geliefert, die Spedition bringt das Rad fahrfertig montiert an die Tür. Bezahlt wird vor dem Versand per Banküberweisung oder Krypto, mit 10 % Rabatt auf den Warenkorb bei Krypto, mehr unter [Zahlungsarten](/zahlungsarten/).',
          'Du hast 14 Tage Widerrufsrecht, die Details zeigt der Ratgeber [E-Bike zurückgeben](/ratgeber/e-bike-rueckgabe-widerruf/).',
        ],
      },
      {
        heading: 'Noch kein Rad? Angebot anfordern',
        content: [
          'Wenn du Rad und Zubehör zusammen planen möchtest, fordere unten ein kostenloses, unverbindliches Angebot an und nenne deine Wunschteile. Wir antworten persönlich. Mehr zum Ablauf steht im Ratgeber [E-Bike Angebot anfordern](/ratgeber/e-bike-angebot-anfordern/).',
        ],
      },
    ],
    sectionsEn: [
      {
        heading: 'Why order accessories right away',
        content: [
          'A new e-bike is only ready to ride with the right accessories: a good lock protects the investment, a helmet protects your head, and lights and bags make the bike usable day to day. If you order everything together you get it in one shipment and save separate orders.',
          'The whole range is under [e-bike accessories](/en/accessories/). For a cart from €99 freight delivery is free, as the guide [E-bike delivery & shipping](/en/guides/e-bike-delivery/) explains.',
        ],
      },
      {
        heading: 'Safety: lock, helmet and light',
        content: [
          'The Abus Bordo Granit 6500K XPlus folding lock (€149) has the highest Abus security level 15, with 5.5 mm bars of hardened steel. More choice under [bike locks](/en/accessories/locks/). Also think about [e-bike insurance](/en/guides/insurance/), which often makes a lock a condition.',
          'The Abus Pedelec 2.0 ACE MIPS (€189) is certified to the Dutch NTA-8776 standard for speed pedelecs up to 45 km/h, with MIPS, rear LED light and rain cover, see [e-bike helmets](/en/accessories/helmets/). The Supernova M99 Mini Pro-25 (€299) is a StVZO-compliant headlight with 1,150 lumens of high beam, see [lights](/en/accessories/lights/).',
        ],
      },
      {
        heading: 'Luggage, children and weather',
        content: [
          'The Ortlieb Back-Roller Pro Classic (€219) are a pair of panniers with 70 litres in waterproof tarpaulin, see [racks & bags](/en/accessories/racks-bags/). The Thule Yepp 2 Maxi (€159) is a rack-mounted child seat for children from 9 months to 6 years and up to 22 kg, see [child seats](/en/accessories/child-seats/).',
          'The Gore Wear C5 Gore-Tex Paclite rain jacket (€199) is wind- and waterproof and packs small. For commuters the guide [E-bike for commuters](/en/guides/buy-commuter-e-bike/) is also worth a look.',
        ],
      },
      {
        heading: 'Technology: battery, charger and tyre',
        content: [
          'The Bosch PowerTube 750 (€849) is an original 750 Wh battery for e-bikes with the Bosch Smart System, and the Bosch 4A fast charger (€119) charges it fully in about 6 hours according to the description. See [e-bike batteries](/en/accessories/batteries/) and [chargers](/en/accessories/chargers/). Check before buying that your bike has the Bosch Smart System.',
          'The Schwalbe Marathon E-Plus 28 inch (€49) is an ECE-R75-tested tyre with puncture protection. How to look after battery and tyres is covered in the guide [E-bike care & maintenance](/en/guides/care-and-maintenance/), and range in the guide [Battery & range](/en/guides/battery-and-range/).',
        ],
      },
      {
        heading: 'How to order bike and accessories together',
        content: [
          'Put your e-bike and the accessories in the cart and complete the order. Everything is new, and the freight carrier brings the bike assembled and ready to ride to your door. You pay before dispatch by bank transfer or crypto, with 10% off the cart for crypto, more under [payment methods](/en/payment-methods/).',
          'You have a 14-day right of withdrawal, and the details are in the guide [Returning an e-bike](/en/guides/return-e-bike/).',
        ],
      },
      {
        heading: 'No bike yet? Request a quote',
        content: [
          'If you want to plan bike and accessories together, request a free, non-binding quote below and list the parts you want. We reply personally. More on the process is in the guide [Request an e-bike quote](/en/guides/request-e-bike-quote/).',
        ],
      },
    ],
    products: ['cube-editor-hybrid-pro-360-fe', 'winora-tria-x7-wtbr1', 'cube-nuride-hybrid-performance-720'],
    faqDe: [
      ['Welches Zubehör gibt es im Shop?', 'Es sind 9 Teile: Akku, Schnellladegerät, Helm, Faltschloss, Fahrradtaschen, Scheinwerfer, Kindersitz, Regenjacke und Reifen, von 49 € bis 849 €.'],
      ['Kann ich Zubehör zusammen mit einem E-Bike bestellen?', 'Ja, lege Rad und Zubehör in den Warenkorb und bestelle alles zusammen. Bezahlt wird vor dem Versand.'],
      ['Ab wann ist die Lieferung kostenlos?', 'Die Lieferung per Spedition ist ab einem Warenkorb von 99 € kostenlos, darunter kostet sie 49 €.'],
      ['Passt der Bosch PowerTube 750 an jedes E-Bike?', 'Er ist für E-Bikes mit Bosch Smart System gedacht. Prüfe das vor dem Kauf, bei Fragen schreibst du uns.'],
      ['Ist der Scheinwerfer straßenzugelassen?', 'Ja, der Supernova M99 Mini Pro-25 ist laut Beschreibung StVZO-konform.'],
      ['Wie bezahle ich Zubehör?', 'Per Banküberweisung oder Krypto, jeweils vor dem Versand. Bei Krypto gibt es 10 % Rabatt auf den Warenkorb.'],
    ],
    faqEn: [
      ['Which accessories does the shop have?', 'There are 9 items: battery, fast charger, helmet, folding lock, panniers, headlight, child seat, rain jacket and tyre, from €49 to €849.'],
      ['Can I order accessories together with an e-bike?', 'Yes, put the bike and accessories in the cart and order everything together. You pay before dispatch.'],
      ['When is delivery free?', 'Freight delivery is free for a cart of €99 or more, below that it costs €49.'],
      ['Does the Bosch PowerTube 750 fit every e-bike?', 'It is meant for e-bikes with the Bosch Smart System. Check this before buying, and write to us if you have questions.'],
      ['Is the headlight road-legal?', 'Yes, according to the description the Supernova M99 Mini Pro-25 is StVZO-compliant.'],
      ['How do I pay for accessories?', 'By bank transfer or crypto, each before dispatch. For crypto there is 10% off the cart.'],
    ],
    quote: true,
    related: [L.all, L.acc, L.accHelmet, L.accLock, L.accBags, L.accLight, L.accBattery, L.accCharger, L.accKids, L.ship, L.pay, L.returns, L.contact, L.buying, L.online, L.quoteGuide, L.deliveryGuide, L.careGuide, L.batteryGuide, L.insuranceGuide],
  },
  {
    id: 'e-bike-yamaha-motor',
    slugDe: 'e-bike-yamaha-motor',
    slugEn: 'yamaha-motor-e-bike',
    categoryDe: 'Vergleich',
    categoryEn: 'Comparison',
    titleDe: 'E-Bike mit Yamaha-Motor: 18 Modelle',
    titleEn: 'Yamaha Motor E-Bikes: 18 Models',
    summaryDe: 'Alle 18 E-Bikes mit Yamaha-Motor im Shop im Vergleich: Haibike und Winora von 3.199 € bis 7.999 €, mit 720-Wh-Akku, Trekking und Fully.',
    summaryEn: 'All 18 e-bikes with a Yamaha motor in the shop compared: Haibike and Winora from €3,199 to €7,999, with a 720 Wh battery, trekking and full suspension.',
    images: {
      dir: 'e-bike-yamaha-motor',
      heroAltDe: 'Mountainbiker fährt auf einem Schotterweg zwischen Bäumen',
      heroAltEn: 'A mountain biker riding along a dirt road between trees',
      inline: [
        {
          after: 2,
          altDe: 'Zwei Personen fahren Fahrrad auf einem Feldweg',
          altEn: 'Two people riding bicycles down a dirt road',
        },
        {
          after: 4,
          altDe: 'Radfahrer im Wald bei Tageslicht',
          altEn: 'A cyclist riding through a forest in daylight',
        },
      ],
    },
    keyTakeawaysDe: [
      '18 Modelle im Shop haben einen Yamaha-Motor: 14 von Haibike und 4 von Winora, von 3.199 € bis 7.999 €.',
      'Alle 18 haben einen 720-Wh-Akku. 8 sind Trekkingräder, 10 sind Fully-Mountainbikes.',
      'Im Katalog sind die Yamaha-Motoren PW-S2 (bis 75 Nm) sowie PW-X3 und PW-XM (bis 85 Nm) genannt.',
      'Einsteiger starten beim Winora Yucatan X8 (3.199 €), Geländefahrer beim Haibike ALLTRAIL 3 (4.299 €). Fordere unten ein kostenloses Angebot an, wenn du dich nicht entscheiden kannst.',
    ],
    keyTakeawaysEn: [
      '18 models in the shop have a Yamaha motor: 14 from Haibike and 4 from Winora, from €3,199 to €7,999.',
      'All 18 have a 720 Wh battery. 8 are trekking bikes and 10 are full-suspension mountain bikes.',
      'The catalogue names the Yamaha motors PW-S2 (up to 75 Nm) and PW-X3 and PW-XM (up to 85 Nm).',
      'Beginners start at the Winora Yucatan X8 (€3,199), off-road riders at the Haibike ALLTRAIL 3 (€4,299). Request a free quote below if you cannot decide.',
    ],
    noteDe: 'Stand: Dezember 2026. Modelle, Preise, Motoren und Akkus stammen aus dem Katalog. Die Reichweite hängt von Fahrer, Strecke und Unterstützungsstufe ab.',
    noteEn: 'As of December 2026. Models, prices, motors and batteries come from the catalogue. Range depends on rider, route and assist level.',
    sectionsDe: [
      {
        heading: 'Yamaha-Motor im Überblick',
        content: [
          'Yamaha baut Mittelmotoren für E-Bikes. Im Shop findest du sie bei zwei Marken: Haibike (14 Modelle) und Winora (4 Modelle). Alle 18 Räder haben einen 720-Wh-Akku, das macht den Vergleich einfach: Der Unterschied liegt in Motor, Fahrwerk und Ausstattung.',
          'Die komplette Auswahl findest du unter [E-Bikes mit Yamaha-Motor](/e-bikes/antrieb/yamaha/). Wie sich ein Mittelmotor vom Nabenmotor unterscheidet, erklärt der Ratgeber [E-Bike Motor: Mittelmotor oder Nabenmotor](/ratgeber/e-bike-motor-mittelmotor-nabenmotor/).',
        ],
      },
      {
        heading: 'Die 8 Trekkingräder mit Yamaha',
        content: [
          'Bei den [Trekkingrädern](/e-bikes/e-trekkingbikes/) kosten das Winora Yucatan X8 3.199 €, das Haibike Trekking 4 3.399 €, das Winora Yucatan X10 3.499 € und das Haibike Trekking 5 3.699 €. Darüber liegen das Winora Yucatan X12 (3.999 €), das Haibike Trekking 7.5 Yamaha PW-X3 (4.299 €), das Winora Yucatan X12 Pro (4.499 €) und das Haibike ADVENTR SE (6.499 €).',
          'Sie sind für Alltag, Pendeln und Touren gebaut. Mehr zur Auswahl im Ratgeber [Trekking E-Bike kaufen](/ratgeber/trekking-e-bike-kaufen/). Bist du groß gewachsen, schau in den Ratgeber [XXL E-Bike für große Menschen](/ratgeber/xxl-e-bike-grosse-menschen/), denn viele dieser Räder gibt es in XXL.',
        ],
      },
      {
        heading: 'Die 10 Fully-Mountainbikes von Haibike',
        content: [
          'Alle zehn Fullys mit Yamaha sind von Haibike: ALLTRAIL 3 (4.299 €), ADVENTR 8 (4.499 €), ALLTRAIL 5 (4.599 €), ADVENTR 9 und ALLMTN 2 (je 4.999 €), ALLMTN 3 (5.199 €), ALLMTN 7 und NDURO 6 (je 5.999 €), NDURO 7 (6.499 €) und HYBE 10.5 (7.999 €).',
          'Sie sind fürs Gelände gedacht, mit voll gefedertem Rahmen. Den Unterschied zwischen Hardtail und Fully erklärt der Ratgeber [E-Mountainbike kaufen](/ratgeber/e-mountainbike-kaufen/), die Modelle stehen unter [E-Mountainbikes Fully](/e-bikes/e-mountainbikes/fully/).',
        ],
      },
      {
        heading: 'PW-S2, PW-X3 und PW-XM',
        content: [
          'Der Katalog nennt drei Yamaha-Motoren: den PW-S2 mit bis zu 75 Nm sowie den PW-X3 und den PW-XM mit bis zu 85 Nm Drehmoment. Mehr Drehmoment heißt mehr Kraft am Berg und bei Last, aber auch mehr Preis. Die genaue Motorangabe findest du in der Beschreibung jedes Modells.',
          'Den 720-Wh-Akku haben alle 18 Modelle. Wie viel Reichweite das bringt, hängt von Fahrer und Strecke ab, mehr dazu im Ratgeber [E-Bike Akku & Reichweite](/ratgeber/e-bike-akku-reichweite/).',
        ],
      },
      {
        heading: 'Yamaha oder Bosch?',
        content: [
          'Bosch ist im Shop die größere Gruppe, mit vielen Cube-Modellen. Yamaha gibt es dagegen nur bei Haibike und Winora, was die Wahl übersichtlich macht. Wer eine bestimmte Marke möchte, entscheidet oft über den Motor mit: Siehe [Beste E-Bike Marken im Vergleich](/ratgeber/beste-e-bike-marken/) und [E-Bikes mit Bosch-Motor](/e-bikes/antrieb/bosch/).',
          'Mehr zu den Marken auf den Seiten [Haibike E-Bikes](/marken/haibike/) und [Winora E-Bikes](/marken/winora/).',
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
        heading: 'The Yamaha motor at a glance',
        content: [
          'Yamaha builds mid-drive motors for e-bikes. In the shop you find them at two makes: Haibike (14 models) and Winora (4 models). All 18 bikes have a 720 Wh battery, which keeps the comparison simple: the difference lies in motor, suspension and equipment.',
          'The full selection is under [e-bikes with Yamaha motor](/en/e-bikes/motor/yamaha/). How a mid-drive differs from a hub motor is explained in the guide [E-bike motor: mid-drive or hub](/en/guides/e-bike-motor-mid-drive-vs-hub/).',
        ],
      },
      {
        heading: 'The 8 trekking bikes with Yamaha',
        content: [
          'Among the [trekking bikes](/en/e-bikes/electric-trekking-bikes/) the Winora Yucatan X8 costs €3,199, the Haibike Trekking 4 €3,399, the Winora Yucatan X10 €3,499 and the Haibike Trekking 5 €3,699. Above those are the Winora Yucatan X12 (€3,999), the Haibike Trekking 7.5 Yamaha PW-X3 (€4,299), the Winora Yucatan X12 Pro (€4,499) and the Haibike ADVENTR SE (€6,499).',
          'They are built for everyday riding, commuting and tours. More on the choice in the guide [Buy a trekking e-bike](/en/guides/buy-trekking-e-bike/). If you are tall, look at the guide [XXL e-bikes for tall riders](/en/guides/xxl-e-bikes-tall-riders/), because many of these bikes come in XXL.',
        ],
      },
      {
        heading: 'The 10 full-suspension mountain bikes from Haibike',
        content: [
          'All ten full-suspension bikes with Yamaha are from Haibike: ALLTRAIL 3 (€4,299), ADVENTR 8 (€4,499), ALLTRAIL 5 (€4,599), ADVENTR 9 and ALLMTN 2 (€4,999 each), ALLMTN 3 (€5,199), ALLMTN 7 and NDURO 6 (€5,999 each), NDURO 7 (€6,499) and HYBE 10.5 (€7,999).',
          'They are meant for off-road riding, with a fully suspended frame. The difference between hardtail and full suspension is explained in the guide [Buy an electric mountain bike](/en/guides/buy-electric-mountain-bike/), and the models are under [full-suspension e-mountain bikes](/en/e-bikes/electric-mountain-bikes/full-suspension/).',
        ],
      },
      {
        heading: 'PW-S2, PW-X3 and PW-XM',
        content: [
          'The catalogue names three Yamaha motors: the PW-S2 with up to 75 Nm and the PW-X3 and PW-XM with up to 85 Nm of torque. More torque means more power on hills and under load, but also a higher price. You find the exact motor in the description of each model.',
          'All 18 models have the 720 Wh battery. How much range that brings depends on rider and route, more in the guide [E-bike battery & range](/en/guides/battery-and-range/).',
        ],
      },
      {
        heading: 'Yamaha or Bosch?',
        content: [
          'Bosch is the larger group in the shop, with many Cube models. Yamaha, in contrast, is only on Haibike and Winora, which keeps the choice manageable. If you want a particular make, that often decides the motor as well: see [Best e-bike brands compared](/en/guides/best-e-bike-brands/) and [e-bikes with Bosch motor](/en/e-bikes/motor/bosch/).',
          'More on the makes on the pages [Haibike e-bikes](/en/brands/haibike/) and [Winora e-bikes](/en/brands/winora/).',
        ],
      },
      {
        heading: 'Order and request a quote',
        content: [
          'Freight delivery is free from €99. You pay before dispatch by bank transfer or crypto, with 10% off the cart for crypto. The 14-day right of withdrawal applies as well, as the guide [Returning an e-bike](/en/guides/return-e-bike/) shows.',
          'Use the [frame size calculator](/en/size-guide/) and request a free, non-binding quote below.',
        ],
      },
    ],
    products: ['winora-yucatan-x8-wycr2', 'haibike-trekking-5-htmt1', 'haibike-alltrail-3-hlht1'],
    faqDe: [
      ['Wie viele E-Bikes mit Yamaha-Motor gibt es im Shop?', 'Es sind 18 Modelle: 14 von Haibike und 4 von Winora, von 3.199 € bis 7.999 €.'],
      ['Welchen Akku haben die Yamaha-E-Bikes?', 'Alle 18 Modelle haben einen 720-Wh-Akku.'],
      ['Welche Yamaha-Motoren gibt es?', 'Im Katalog sind der PW-S2 (bis 75 Nm) sowie der PW-X3 und der PW-XM (bis 85 Nm) genannt.'],
      ['Welches ist das günstigste E-Bike mit Yamaha-Motor?', 'Das Winora Yucatan X8 für 3.199 €. Das günstigste Fully ist das Haibike ALLTRAIL 3 für 4.299 €.'],
      ['Gibt es Yamaha-E-Bikes in XXL?', 'Ja, mehrere Trekkingräder, etwa die Winora Yucatan und Haibike Trekking, gibt es in XXL, siehe den Ratgeber für große Fahrer.'],
      ['Was kostet die Lieferung?', 'Die Lieferung per Spedition ist ab 99 € kostenlos, darunter kostet sie 49 €. Du bezahlst vor dem Versand per Banküberweisung oder Krypto.'],
    ],
    faqEn: [
      ['How many e-bikes with a Yamaha motor does the shop have?', 'There are 18 models: 14 from Haibike and 4 from Winora, from €3,199 to €7,999.'],
      ['Which battery do the Yamaha e-bikes have?', 'All 18 models have a 720 Wh battery.'],
      ['Which Yamaha motors are there?', 'The catalogue names the PW-S2 (up to 75 Nm) and the PW-X3 and PW-XM (up to 85 Nm).'],
      ['What is the cheapest e-bike with a Yamaha motor?', 'The Winora Yucatan X8 at €3,199. The cheapest full-suspension bike is the Haibike ALLTRAIL 3 at €4,299.'],
      ['Are there Yamaha e-bikes in XXL?', 'Yes, several trekking bikes, such as the Winora Yucatan and Haibike Trekking, come in XXL, see the guide for tall riders.'],
      ['What does delivery cost?', 'Freight delivery is free from €99, below that it costs €49. You pay before dispatch by bank transfer or crypto.'],
    ],
    quote: true,
    related: [L.all, L.u3000, L.yamaha, L.bosch, L.trekkingCat, L.fully, L.haibike, L.winora, L.size, L.ship, L.pay, L.returns, L.contact, L.buying, L.motorGuide, L.batteryGuide, L.mtbGuide, L.trekkingGuide, L.xxlGuide, L.brandGuide],
  },
];
