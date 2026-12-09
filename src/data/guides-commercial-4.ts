import type { GuideArticle, GuideLink } from './guides';

// Fourth batch of buying guides (men's e-bikes, commuter e-bikes). Same rules as guides-commercial.ts:
// facts come from the catalogue and the service pages, paragraphs may contain [label](path) links.

const L: Record<string, GuideLink> = {
  mens: { de: '/e-bikes/herren/', en: '/en/e-bikes/mens/', labelDe: 'E-Bikes für Herren', labelEn: "Men's e-bikes" },
  womens: { de: '/e-bikes/damen/', en: '/en/e-bikes/womens/', labelDe: 'E-Bikes für Damen', labelEn: "Women's e-bikes" },
  step: { de: '/e-bikes/tiefeinsteiger/', en: '/en/e-bikes/step-through/', labelDe: 'E-Bikes mit Tiefeinstieg', labelEn: 'Step-through e-bikes' },
  city: { de: '/e-bikes/e-citybikes/', en: '/en/e-bikes/electric-city-bikes/', labelDe: 'E-Citybikes', labelEn: 'Electric city bikes' },
  trekkingCat: { de: '/e-bikes/e-trekkingbikes/', en: '/en/e-bikes/electric-trekking-bikes/', labelDe: 'E-Trekkingbikes', labelEn: 'Electric trekking bikes' },
  mtb: { de: '/e-bikes/e-mountainbikes/', en: '/en/e-bikes/electric-mountain-bikes/', labelDe: 'E-Mountainbikes', labelEn: 'Electric mountain bikes' },
  spedelec: { de: '/e-bikes/s-pedelecs/', en: '/en/e-bikes/speed-pedelecs/', labelDe: 'S-Pedelecs (45 km/h)', labelEn: 'Speed pedelecs (45 km/h)' },
  commuter: { de: '/e-bikes/pendler/', en: '/en/e-bikes/commuter/', labelDe: 'E-Bikes für Pendler', labelEn: 'E-bikes for commuting' },
  longDist: { de: '/e-bikes/fuer-lange-strecken/', en: '/en/e-bikes/long-distance/', labelDe: 'E-Bikes für lange Strecken', labelEn: 'E-bikes for long distances' },
  u2000: { de: '/e-bikes/unter-2000-euro/', en: '/en/e-bikes/under-2000-euro/', labelDe: 'E-Bikes unter 2.000 €', labelEn: 'E-bikes under €2,000' },
  u3000: { de: '/e-bikes/unter-3000-euro/', en: '/en/e-bikes/under-3000-euro/', labelDe: 'E-Bikes unter 3.000 €', labelEn: 'E-bikes under €3,000' },
  all: { de: '/e-bikes/', en: '/en/e-bikes/', labelDe: 'Alle E-Bikes', labelEn: 'All e-bikes' },
  pay: { de: '/zahlungsarten/', en: '/en/payment-methods/', labelDe: 'Zahlungsarten & 10 % Krypto-Rabatt', labelEn: 'Payment methods & 10% crypto discount' },
  ship: { de: '/versand/', en: '/en/shipping/', labelDe: 'Versand & Lieferung', labelEn: 'Shipping & delivery' },
  access: { de: '/zubehoer/', en: '/en/accessories/', labelDe: 'Zubehör (Schlösser, Helme, Taschen)', labelEn: 'Accessories (locks, helmets, bags)' },
  size: { de: '/groessenberatung/', en: '/en/size-guide/', labelDe: 'Größenberatung', labelEn: 'Size guide' },
  leasing: { de: '/ratgeber/e-bike-leasing-jobrad/', en: '/en/guides/bike-leasing-germany/', labelDe: 'E-Bike Leasing & JobRad', labelEn: 'Bike leasing in Germany' },
  range: { de: '/ratgeber/e-bike-akku-reichweite/', en: '/en/guides/battery-and-range/', labelDe: 'Akku & Reichweite', labelEn: 'Battery & range' },
  buying: { de: '/ratgeber/e-bike-kaufberatung/', en: '/en/guides/e-bike-buying-guide/', labelDe: 'E-Bike Kaufberatung', labelEn: 'E-bike buying guide' },
  trekking: { de: '/ratgeber/trekking-e-bike-kaufen/', en: '/en/guides/buy-trekking-e-bike/', labelDe: 'Trekking E-Bike kaufen', labelEn: 'Buy a trekking e-bike' },
  cityGuide: { de: '/ratgeber/e-citybike-kaufen/', en: '/en/guides/buy-electric-city-bike/', labelDe: 'E-Citybike kaufen', labelEn: 'Buy an e-city bike' },
  womensGuide: { de: '/ratgeber/e-bike-damen-kaufen/', en: '/en/guides/buy-womens-e-bike/', labelDe: 'E-Bike Damen kaufen', labelEn: "Buy a women's e-bike" },
  cheapGuide: { de: '/ratgeber/e-bike-guenstig-kaufen/', en: '/en/guides/buy-cheap-e-bike/', labelDe: 'E-Bike günstig kaufen', labelEn: 'Buy a cheap e-bike' },
  mtbGuide: { de: '/ratgeber/e-mountainbike-kaufen/', en: '/en/guides/buy-electric-mountain-bike/', labelDe: 'E-Mountainbike kaufen', labelEn: 'Buy an e-mountain bike' },
  spedelecGuide: { de: '/ratgeber/s-pedelec-kaufen/', en: '/en/guides/buy-speed-pedelec/', labelDe: 'S-Pedelec kaufen', labelEn: 'Buy a speed pedelec' },
  under3000: { de: '/ratgeber/beste-e-bikes-unter-3000-euro/', en: '/en/guides/best-e-bikes-under-3000-euro/', labelDe: 'E-Bike bis 3.000 €', labelEn: 'E-bike under €3,000' },
  care: { de: '/ratgeber/e-bike-pflege-wartung/', en: '/en/guides/care-and-maintenance/', labelDe: 'Pflege & Wartung', labelEn: 'Care & maintenance' },
  insurance: { de: '/ratgeber/e-bike-versicherung/', en: '/en/guides/insurance/', labelDe: 'E-Bike Versicherung', labelEn: 'E-bike insurance' },
};

export const COMMERCIAL_GUIDES_4: GuideArticle[] = [
  {
    id: 'e-bike-herren-kaufen',
    slugDe: 'e-bike-herren-kaufen',
    slugEn: 'buy-mens-e-bike',
    categoryDe: 'Kaufberatung',
    categoryEn: 'Buying guide',
    titleDe: 'E-Bike Herren kaufen: Modelle ab 649 €',
    titleEn: "Buy a Men's E-Bike: From €649",
    summaryDe: 'E-Bike für Herren kaufen: Rahmen, Motor, Akku und Rahmenhöhe erklärt. Vier neue Modelle ab 649 € direkt bestellen oder kostenloses Angebot anfordern.',
    summaryEn: "Buying a men's e-bike: frame, motor, battery and size explained, with four new models from €649. Order right away or request a free quote.",
    images: {
      dir: 'e-bike-herren-kaufen',
      heroAltDe: 'Radfahrer mit Helm und Rucksack fährt auf einer Pariser Straße am Radstreifen entlang',
      heroAltEn: 'Cyclist with a helmet and backpack rides along the bike lane of a Paris street',
      inline: [
        {
          after: 1,
          altDe: 'Radfahrer mit Rucksack fährt auf einer Brücke mit Radweg in der Abenddämmerung',
          altEn: 'Cyclist with a backpack rides across a bridge bike lane at dusk',
        },
        {
          after: 3,
          altDe: 'Mann mit Helm und Rucksack fährt auf einem Waldweg Rad',
          altEn: 'Man with a helmet and backpack cycles along a forest path',
        },
      ],
    },
    keyTakeawaysDe: [
      'Der Diamantrahmen ist die klassische Herren-Bauform: steif, sportlich und in vier Rahmenhöhen von 50 bis 62 cm erhältlich.',
      'Im Shop beginnen E-Bikes für Herren bei 649 €, die vier Modelle hier reichen bis 3.199 € mit Bosch Performance Line CX und 800-Wh-Akku.',
      'Bei Krypto-Zahlung sparst du 10 % auf den gesamten Warenkorb, die Speditionslieferung ist ab 99 € kostenlos.',
      'Bestelle direkt hier oder fordere ein kostenloses, unverbindliches Angebot an.',
    ],
    keyTakeawaysEn: [
      'The diamond frame is the classic men\'s shape: stiff, sporty and available in four frame heights from 50 to 62 cm.',
      "In our shop men's e-bikes start at €649, and the four models here go up to €3,199 with a Bosch Performance Line CX motor and an 800 Wh battery.",
      'Pay in crypto and you save 10% on the whole cart, and freight delivery is free from €99.',
      'Order right here or request a free, no-obligation quote.',
    ],
    sectionsDe: [
      {
        heading: 'Was ein E-Bike für Herren ausmacht',
        content: [
          'Ein Herren-E-Bike hat in der Regel einen Diamantrahmen mit durchgehendem Oberrohr. Das macht den Rahmen steif und leicht, die Kraft von Motor und Beinen geht direkt in den Vortrieb. Motor, Akku und Schaltung sind dieselben wie bei Damenrädern, nur die Rahmenform unterscheidet sich.',
          'Alle Modelle findest du unter [E-Bikes für Herren](/e-bikes/herren/). Wer lieber bequem einsteigt, schaut bei den [E-Bikes mit Tiefeinstieg](/e-bikes/tiefeinsteiger/) vorbei.',
        ],
      },
      {
        heading: 'Nabenmotor oder Mittelmotor: Was passt zu dir',
        content: [
          'Ein Radnabenmotor wie im Zündapp Z802 treibt das Hinterrad an und genügt für flache Alltagsstrecken, dafür bleibt der Preis niedrig. Ein Bosch-Mittelmotor sitzt am Tretlager, fährt sich natürlicher und hat bei Steigungen mehr Reserven. Bei den Cube-Modellen reicht das Drehmoment von 75 Nm bei der Performance Line bis 120 Nm bei der Performance Line CX.',
          'Wer viel Gelände oder Gepäck fährt, profitiert vom stärkeren Motor. Wer vor allem in der Stadt unterwegs ist, kommt mit weniger aus. Für höhere Tempi gibt es die [S-Pedelecs](/e-bikes/s-pedelecs/), die bis 45 km/h unterstützen.',
        ],
      },
      {
        heading: 'Unsere vier E-Bikes für Herren im Überblick',
        content: [
          'Zündapp Z802 Herren Trekkingrad 28 Zoll für 649 €: Aluminium-Diamantrahmen, Radnabenmotor hinten, 536-Wh-Akku, 21 Gänge, Federgabel mit 63 mm Federweg und V-Brakes, rund 23,4 kg. Der günstigste Einstieg in dieser Auswahl. [Zum Modell](/e-bike/zuendapp-z802-herren-trekkingrad-28-zoll/).',
          'Cube Touring Hybrid ONE 600 Diamant für 2.599 €: Bosch Performance Line mit bis zu 75 Nm, 600-Wh-Akku, SR-Suntour-Federgabel mit 100 mm, Shimano-Cues-Schaltung und hydraulische Scheibenbremsen, in vier Rahmenhöhen. [Zum Modell](/e-bike/cube-touring-hybrid-one-600/).',
          'Cube Nuride Hybrid Performance 720 Diamant für 2.699 €: Bosch Performance Line mit bis zu 75 Nm, 720-Wh-Akku, Shimano Deore mit 12 Gängen und hydraulische Scheibenbremsen. Der große Akku trägt auch lange Strecken. [Zum Modell](/e-bike/cube-nuride-hybrid-performance-720/).',
          'Cube Kathmandu Hybrid ONE 800 Diamant für 3.199 €: Bosch Performance Line CX mit bis zu 120 Nm, 800-Wh-Akku, Shimano XT mit 12 Gängen, Luftfederung mit 100 mm Federweg und hydraulische Scheibenbremsen. [Zum Modell](/e-bike/cube-kathmandu-hybrid-one-800/).',
        ],
      },
      {
        heading: 'Rahmenhöhe, Akku und Gewicht: Worauf du achten solltest',
        content: [
          'Die Rahmenhöhe entscheidet über Sitzposition und Kontrolle. Die Cube-Modelle hier gibt es in 50, 54, 58 und 62 cm. Miss deine Körpergröße und Schrittlänge und nutze die [Größenberatung](/groessenberatung/).',
          'Ein größerer Akku wie 720 oder 800 Wh gibt dir mehr Spielraum für lange Touren und Gegenwind. Wie sich Reichweite berechnen lässt, erklärt der [Ratgeber zu Akku und Reichweite](/ratgeber/e-bike-akku-reichweite/). Mehr Auswahl nach Einsatz findest du bei den [E-Trekkingbikes](/e-bikes/e-trekkingbikes/) und [E-Mountainbikes](/e-bikes/e-mountainbikes/).',
        ],
      },
      {
        heading: 'So bestellst du und sparst dabei',
        content: [
          'Wähle unten dein Modell und lege es in den Warenkorb oder öffne die Produktseite, um die Details zu prüfen. Die Speditionslieferung ist ab 99 € kostenlos, das Rad kommt fahrfertig montiert zu dir. Mehr dazu unter [Versand & Lieferung](/versand/).',
          'Du zahlst per Überweisung oder mit Krypto. Bei Krypto-Zahlung erhältst du 10 % Rabatt auf den gesamten Warenkorb, beim Cube Kathmandu Hybrid ONE 800 sind das 319,90 €. Details findest du unter [Zahlungsarten](/zahlungsarten/). Es gelten die gesetzlichen zwei Jahre Gewährleistung und ein Widerrufsrecht von 14 Tagen.',
          'Unsicher bei Rahmenhöhe oder Modell? Fordere unten ein kostenloses, unverbindliches Angebot an. Wir antworten per E-Mail. Wenn du das Rad über deinen Arbeitgeber finanzieren willst, hilft der [Ratgeber zu Leasing und JobRad](/ratgeber/e-bike-leasing-jobrad/).',
        ],
      },
    ],
    sectionsEn: [
      {
        heading: "What makes a men's e-bike",
        content: [
          "A men's e-bike usually has a diamond frame with a continuous top tube. That keeps the frame stiff and light, so the power of the motor and your legs goes straight into forward drive. Motor, battery and gears are the same as on women's bikes, and only the frame shape differs.",
          "You find all models under [men's e-bikes](/en/e-bikes/mens/). If you prefer a comfortable entry, look at the [step-through e-bikes](/en/e-bikes/step-through/).",
        ],
      },
      {
        heading: 'Hub motor or mid motor: which suits you',
        content: [
          'A hub motor such as the one in the Zündapp Z802 drives the rear wheel and is enough for flat everyday routes, while keeping the price low. A Bosch mid motor sits at the bottom bracket, rides more naturally and has more reserves on climbs. On the Cube models the torque runs from 75 Nm on the Performance Line to 120 Nm on the Performance Line CX.',
          'If you ride a lot of rough terrain or carry luggage, the stronger motor pays off. If you mostly ride in town, you can manage with less. For higher speeds there are the [speed pedelecs](/en/e-bikes/speed-pedelecs/), which assist up to 45 km/h.',
        ],
      },
      {
        heading: "Our four men's e-bikes at a glance",
        content: [
          'Zündapp Z802 Herren Trekkingrad 28 Zoll at €649: aluminium diamond frame, rear hub motor, a 536 Wh battery, 21 gears, a suspension fork with 63 mm travel and V-brakes, about 23.4 kg. The cheapest way in within this selection. [View the model](/en/e-bike/zuendapp-z802-herren-trekkingrad-28-zoll/).',
          'Cube Touring Hybrid ONE 600 Diamant at €2,599: Bosch Performance Line with up to 75 Nm, a 600 Wh battery, an SR Suntour fork with 100 mm, Shimano Cues gears and hydraulic disc brakes, in four frame heights. [View the model](/en/e-bike/cube-touring-hybrid-one-600/).',
          'Cube Nuride Hybrid Performance 720 Diamant at €2,699: Bosch Performance Line with up to 75 Nm, a 720 Wh battery, Shimano Deore with 12 speeds and hydraulic disc brakes. The big battery carries you over long distances. [View the model](/en/e-bike/cube-nuride-hybrid-performance-720/).',
          'Cube Kathmandu Hybrid ONE 800 Diamant at €3,199: Bosch Performance Line CX with up to 120 Nm, an 800 Wh battery, Shimano XT with 12 speeds, an air fork with 100 mm travel and hydraulic disc brakes. [View the model](/en/e-bike/cube-kathmandu-hybrid-one-800/).',
        ],
      },
      {
        heading: 'Frame height, battery and weight: what to look for',
        content: [
          'Frame height decides your riding position and control. The Cube models here come in 50, 54, 58 and 62 cm. Measure your height and inseam and use the [size guide](/en/size-guide/).',
          'A larger battery such as 720 or 800 Wh gives you more room for long tours and headwinds. The [battery and range guide](/en/guides/battery-and-range/) explains how to estimate range. For more choice by use, see the [electric trekking bikes](/en/e-bikes/electric-trekking-bikes/) and [electric mountain bikes](/en/e-bikes/electric-mountain-bikes/).',
        ],
      },
      {
        heading: 'How to order and save',
        content: [
          'Pick your model below and add it to the cart, or open the product page to check the details. Freight delivery is free from €99, and the bike arrives fully assembled. See [shipping & delivery](/en/shipping/).',
          'You pay by bank transfer or crypto. Pay in crypto and you get 10% off the whole cart, which is €319.90 on the Cube Kathmandu Hybrid ONE 800. Details are under [payment methods](/en/payment-methods/). The statutory two-year warranty and a 14-day right of withdrawal apply.',
          'Unsure about frame height or model? Request a free, no-obligation quote below. We reply by email. If you want to finance the bike through your employer, the [bike leasing guide](/en/guides/bike-leasing-germany/) helps.',
        ],
      },
    ],
    products: ['zuendapp-z802-herren-trekkingrad-28-zoll', 'cube-touring-hybrid-one-600', 'cube-nuride-hybrid-performance-720', 'cube-kathmandu-hybrid-one-800'],
    faqDe: [
      ['Was kostet ein E-Bike für Herren?', 'Im Shop starten E-Bikes für Herren bei 649 €. Die vier Modelle in diesem Ratgeber liegen zwischen 649 € und 3.199 €.'],
      ['Welche Rahmenhöhe brauche ich als Mann?', 'Das hängt von Körpergröße und Schrittlänge ab. Die Cube-Modelle gibt es in 50, 54, 58 und 62 cm. Die Größenberatung hilft bei der Wahl, bei Unsicherheit fragst du uns per Angebotsformular.'],
      ['Nabenmotor oder Mittelmotor: Was ist besser?', 'Der Mittelmotor von Bosch fährt sich natürlicher und hat bei Steigungen mehr Reserven. Ein Nabenmotor genügt für flache Alltagsstrecken und hält den Preis niedrig.'],
      ['Kann ich ein Angebot anfordern, ohne zu bestellen?', 'Ja. Das Angebot ist kostenlos und unverbindlich. Nenne uns im Formular dein Wunschmodell und deine Fragen.'],
      ['Kann ich ein E-Bike mit Krypto bezahlen?', 'Ja. Bei Krypto-Zahlung ziehen wir 10 % vom gesamten Warenkorb ab.'],
    ],
    faqEn: [
      ["How much does a men's e-bike cost?", "In our shop men's e-bikes start at €649. The four models in this guide range from €649 to €3,199."],
      ['Which frame height do I need as a man?', 'It depends on your height and inseam. The Cube models come in 50, 54, 58 and 62 cm. The size guide helps you choose, and if you are unsure ask us through the quote form.'],
      ['Hub motor or mid motor: which is better?', 'The Bosch mid motor rides more naturally and has more reserves on climbs. A hub motor is enough for flat everyday routes and keeps the price low.'],
      ['Can I request a quote without ordering?', 'Yes. The quote is free and non-binding. Tell us your preferred model and your questions in the form.'],
      ['Can I pay for an e-bike in crypto?', 'Yes. When you pay in crypto we deduct 10% from the whole cart.'],
    ],
    quote: true,
    related: [{ de: '/ratgeber/e-bike-motor-mittelmotor-nabenmotor/', en: '/en/guides/e-bike-motor-mid-drive-vs-hub/', labelDe: 'E-Bike Motor: Mittelmotor oder Nabenmotor', labelEn: 'E-bike motor: mid-drive or hub' }, L.mens, L.step, L.trekkingCat, L.mtb, L.spedelec, L.trekking, L.mtbGuide, L.womensGuide, L.size, L.range, L.leasing, L.pay, L.all],
  },
  {
    id: 'e-bike-pendler-kaufen',
    slugDe: 'e-bike-pendler-kaufen',
    slugEn: 'buy-commuter-e-bike',
    categoryDe: 'Kaufberatung',
    categoryEn: 'Buying guide',
    titleDe: 'E-Bike für Pendler kaufen: ab 1.099 €',
    titleEn: 'Buy a Commuter E-Bike: From €1,099',
    summaryDe: 'E-Bike für den Arbeitsweg kaufen: Akku, Motor und Ausstattung erklärt. Vier neue Pendler-Modelle ab 1.099 € bestellen oder kostenloses Angebot anfordern.',
    summaryEn: 'Buying a commuter e-bike: battery, motor and equipment explained, with four new models from €1,099. Order right away or request a free quote.',
    images: {
      dir: 'e-bike-pendler-kaufen',
      heroAltDe: 'Radfahrer mit Gepäcktaschen fährt im Berufsverkehr auf dem Radweg einer Brücke neben Autos',
      heroAltEn: 'Cyclist with pannier bags rides along a bridge bike lane next to rush-hour traffic',
      inline: [
        {
          after: 1,
          altDe: 'Radfahrer fährt auf einem Radweg entlang einer Straße im Licht des frühen Morgens',
          altEn: 'Cyclist rides along a cycle path next to a road in early morning light',
        },
        {
          after: 3,
          altDe: 'Radfahrer mit Rucksack fährt auf einer Brückenstraße an einer Stadtkulisse vorbei',
          altEn: 'Cyclist with a backpack rides along a bridge road past a city skyline',
        },
      ],
    },
    keyTakeawaysDe: [
      'Für den Arbeitsweg zählen Akku, Komfort und Zuverlässigkeit: Licht, Schutzbleche und ein stabiler Gepäckträger machen das Rad alltagstauglich.',
      'Im Shop gibt es über 150 E-Bikes in der Kategorie Pendler, die vier Modelle hier reichen von 1.099 € bis 2.999 €.',
      'Bei Krypto-Zahlung sparst du 10 % auf den gesamten Warenkorb, die Speditionslieferung ist ab 99 € kostenlos.',
      'Bestelle direkt hier oder fordere ein kostenloses, unverbindliches Angebot an.',
    ],
    keyTakeawaysEn: [
      'For the commute, battery, comfort and reliability matter: lights, mudguards and a sturdy rear rack make the bike ready for everyday use.',
      'Our shop lists over 150 e-bikes in the commuter category, and the four models here range from €1,099 to €2,999.',
      'Pay in crypto and you save 10% on the whole cart, and freight delivery is free from €99.',
      'Order right here or request a free, no-obligation quote.',
    ],
    sectionsDe: [
      {
        heading: 'Was ein gutes Pendler-E-Bike braucht',
        content: [
          'Auf dem Arbeitsweg fährst du bei jedem Wetter und jeden Tag. Wichtig sind deshalb ein Akku, der die Strecke mit Reserve schafft, zuverlässige Bremsen und ein Rad, das du ohne Mühe abstellst und trägst. Licht, Schutzbleche und ein Gepäckträger gehören für den Alltag dazu.',
          'Eine Auswahl findest du unter [E-Bikes für Pendler](/e-bikes/pendler/). Für längere Strecken schau bei den [E-Bikes für lange Strecken](/e-bikes/fuer-lange-strecken/) vorbei.',
        ],
      },
      {
        heading: 'Akku und Reichweite für deinen Arbeitsweg',
        content: [
          'Rechne mit Hin- und Rückweg, Gegenwind und Steigungen. Die Reichweite hängt stark von Unterstützungsstufe, Gewicht und Gelände ab. Wer nicht jeden Tag laden möchte, wählt mehr Wattstunden: 360 Wh reichen für kurze Strecken in der Stadt, 600 bis 800 Wh geben Spielraum für längere Wege und Hügel.',
          'Wie sich die Reichweite abschätzen lässt, erklärt der [Ratgeber zu Akku und Reichweite](/ratgeber/e-bike-akku-reichweite/). Bei schweren Gepäckladungen helfen Taschen aus dem [Zubehör](/zubehoer/).',
        ],
      },
      {
        heading: 'Unsere vier E-Bikes für Pendler im Überblick',
        content: [
          'Zündapp Z503 Citybike Damen 28" für 1.099 €: Tiefeinsteiger-Waverahmen aus Aluminium, Ananda-Vorderradmotor mit bis zu 40 Nm, 537-Wh-Akku, 7 Gänge, rund 22,4 kg. Der günstigste Einstieg in dieser Auswahl. [Zum Modell](/e-bike/zuendapp-z503-citybike-damen-28/).',
          'Cube Editor Hybrid Pro 360 FE Diamant für 1.999 €: Bosch Hub Line mit bis zu 45 Nm, 360-Wh-Akku, Gates-Sidetrack-Schaltung, hydraulische Scheibenbremsen und Stadtreifen, in vier Rahmenhöhen. Kompakt für kurze Wege. [Zum Modell](/e-bike/cube-editor-hybrid-pro-360-fe/).',
          'Cube Nuride Hybrid Performance 720 Easy Entry für 2.699 €: Bosch Performance Line mit bis zu 75 Nm, 720-Wh-Akku, Shimano Deore mit 12 Gängen und tiefer Einstieg, in fünf Rahmenhöhen. [Zum Modell](/e-bike/cube-nuride-hybrid-performance-720-easy-entry/).',
          'Cube Touring Hybrid Pro 800 Diamant für 2.999 €: Bosch Performance Line PX mit bis zu 90 Nm, 800-Wh-Akku, Bosch Intuvia 200 Display, Shimano XT mit 12 Gängen und hydraulische Scheibenbremsen. Für lange Pendelstrecken. [Zum Modell](/e-bike/cube-touring-hybrid-pro-800/).',
        ],
      },
      {
        heading: 'Leasing und Förderung für Pendler',
        content: [
          'Viele Pendler finanzieren ihr E-Bike über den Arbeitgeber. Wie das Dienstrad-Leasing funktioniert, erklärt der [Ratgeber zu Leasing und JobRad](/ratgeber/e-bike-leasing-jobrad/). Auch eine Versicherung gegen Diebstahl lohnt sich, wenn das Rad draußen steht, siehe [E-Bike Versicherung](/ratgeber/e-bike-versicherung/).',
          'Eine solide Kette und ein gutes Schloss gehören ebenfalls zum Pendeln, mehr dazu im [Zubehör](/zubehoer/). Wer sein Rad regelmäßig wartet, hält die Kosten niedrig: [Pflege & Wartung](/ratgeber/e-bike-pflege-wartung/).',
        ],
      },
      {
        heading: 'So bestellst du und sparst dabei',
        content: [
          'Wähle unten dein Modell und lege es in den Warenkorb oder öffne die Produktseite, um die Details zu prüfen. Die Speditionslieferung ist ab 99 € kostenlos, das Rad kommt fahrfertig montiert zu dir. Mehr dazu unter [Versand & Lieferung](/versand/).',
          'Du zahlst per Überweisung oder mit Krypto. Bei Krypto-Zahlung erhältst du 10 % Rabatt auf den gesamten Warenkorb, beim Cube Touring Hybrid Pro 800 sind das 299,90 €. Details findest du unter [Zahlungsarten](/zahlungsarten/). Es gelten die gesetzlichen zwei Jahre Gewährleistung und ein Widerrufsrecht von 14 Tagen.',
          'Unsicher bei Rahmenhöhe, Akku oder Modell? Fordere unten ein kostenloses, unverbindliches Angebot an. Wir antworten per E-Mail.',
        ],
      },
    ],
    sectionsEn: [
      {
        heading: 'What a good commuter e-bike needs',
        content: [
          'On your way to work you ride in all weather, every day. That is why you need a battery that covers the route with a reserve, reliable brakes and a bike you can park and carry without effort. Lights, mudguards and a rear rack are part of everyday use.',
          'You find a selection under [e-bikes for commuting](/en/e-bikes/commuter/). For longer routes, look at the [e-bikes for long distances](/en/e-bikes/long-distance/).',
        ],
      },
      {
        heading: 'Battery and range for your commute',
        content: [
          'Count the way there and back, headwinds and climbs. Range depends strongly on the assist level, weight and terrain. If you do not want to charge every day, choose more watt-hours: 360 Wh is enough for short trips in town, and 600 to 800 Wh gives room for longer routes and hills.',
          'The [battery and range guide](/en/guides/battery-and-range/) explains how to estimate range. For heavy luggage, bags from the [accessories](/en/accessories/) help.',
        ],
      },
      {
        heading: 'Our four commuter e-bikes at a glance',
        content: [
          'Zündapp Z503 Citybike Damen 28" at €1,099: aluminium step-through wave frame, Ananda front hub motor with up to 40 Nm, a 537 Wh battery, 7 gears and about 22.4 kg. The cheapest way in within this selection. [View the model](/en/e-bike/zuendapp-z503-citybike-damen-28/).',
          'Cube Editor Hybrid Pro 360 FE Diamant at €1,999: Bosch Hub Line with up to 45 Nm, a 360 Wh battery, Gates Sidetrack gearing, hydraulic disc brakes and city tyres, in four frame heights. Compact for short trips. [View the model](/en/e-bike/cube-editor-hybrid-pro-360-fe/).',
          'Cube Nuride Hybrid Performance 720 Easy Entry at €2,699: Bosch Performance Line with up to 75 Nm, a 720 Wh battery, Shimano Deore with 12 speeds and a low step-through, in five frame heights. [View the model](/en/e-bike/cube-nuride-hybrid-performance-720-easy-entry/).',
          'Cube Touring Hybrid Pro 800 Diamant at €2,999: Bosch Performance Line PX with up to 90 Nm, an 800 Wh battery, a Bosch Intuvia 200 display, Shimano XT with 12 speeds and hydraulic disc brakes. Built for long commutes. [View the model](/en/e-bike/cube-touring-hybrid-pro-800/).',
        ],
      },
      {
        heading: 'Leasing and savings for commuters',
        content: [
          'Many commuters finance their e-bike through their employer. The [bike leasing guide](/en/guides/bike-leasing-germany/) explains how company-bike leasing works. Insurance against theft is also worth it if the bike stands outside, see [e-bike insurance](/en/guides/insurance/).',
          'A solid chain lock also belongs to commuting, and you find more under [accessories](/en/accessories/). Regular upkeep keeps costs down: [care & maintenance](/en/guides/care-and-maintenance/).',
        ],
      },
      {
        heading: 'How to order and save',
        content: [
          'Pick your model below and add it to the cart, or open the product page to check the details. Freight delivery is free from €99, and the bike arrives fully assembled. See [shipping & delivery](/en/shipping/).',
          'You pay by bank transfer or crypto. Pay in crypto and you get 10% off the whole cart, which is €299.90 on the Cube Touring Hybrid Pro 800. Details are under [payment methods](/en/payment-methods/). The statutory two-year warranty and a 14-day right of withdrawal apply.',
          'Unsure about frame height, battery or model? Request a free, no-obligation quote below. We reply by email.',
        ],
      },
    ],
    products: ['zuendapp-z503-citybike-damen-28', 'cube-editor-hybrid-pro-360-fe', 'cube-nuride-hybrid-performance-720-easy-entry', 'cube-touring-hybrid-pro-800'],
    faqDe: [
      ['Welches E-Bike eignet sich zum Pendeln?', 'Für den Arbeitsweg passen E-Citybikes und E-Trekkingbikes mit Licht, Schutzblechen und Gepäckträger. Die Akkugröße richtet sich nach der Strecke: kurze Wege kommen mit 360 Wh aus, längere Strecken profitieren von 600 bis 800 Wh.'],
      ['Wie groß sollte der Akku für den Arbeitsweg sein?', 'Rechne mit Hin- und Rückweg, Gegenwind und Steigungen. Wer nicht täglich laden will, wählt mehr Wattstunden. Eine Orientierung gibt der Ratgeber zu Akku und Reichweite.'],
      ['Kann ich ein E-Bike über den Arbeitgeber leasen?', 'Ja, Dienstrad-Leasing ist weit verbreitet. Wie es funktioniert, erklärt der Ratgeber zu Leasing und JobRad.'],
      ['Kann ich ein Angebot anfordern, ohne zu bestellen?', 'Ja. Das Angebot ist kostenlos und unverbindlich. Nenne uns im Formular dein Wunschmodell und deine Fragen.'],
      ['Kann ich ein E-Bike mit Krypto bezahlen?', 'Ja. Bei Krypto-Zahlung ziehen wir 10 % vom gesamten Warenkorb ab.'],
    ],
    faqEn: [
      ['Which e-bike is suitable for commuting?', 'For the commute, electric city bikes and trekking bikes with lights, mudguards and a rear rack fit well. Battery size depends on the route: short trips manage with 360 Wh, and longer routes benefit from 600 to 800 Wh.'],
      ['How big should the battery be for my commute?', 'Count the way there and back, headwinds and climbs. If you do not want to charge daily, choose more watt-hours. The battery and range guide gives an orientation.'],
      ['Can I lease an e-bike through my employer?', 'Yes, company-bike leasing is widespread. The bike leasing guide explains how it works.'],
      ['Can I request a quote without ordering?', 'Yes. The quote is free and non-binding. Tell us your preferred model and your questions in the form.'],
      ['Can I pay for an e-bike in crypto?', 'Yes. When you pay in crypto we deduct 10% from the whole cart.'],
    ],
    quote: true,
    related: [L.commuter, L.longDist, L.city, L.trekkingCat, L.step, L.cityGuide, L.trekking, L.under3000, L.range, L.leasing, L.insurance, L.access, L.pay, L.all],
  },
];
