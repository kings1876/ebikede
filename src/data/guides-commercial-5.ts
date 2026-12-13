import type { GuideArticle, GuideLink } from './guides';

// Fifth guide batch: the first purely informational post (motor types). Same rules as guides-commercial.ts:
// facts come from the catalogue and the service pages, paragraphs may contain [label](path) links.
// Catalogue figures used below (checked 9 Dec 2026): 17 hub-motor models (all Zündapp, 649-1,499 EUR, 30-50 Nm where stated),
// 232 Bosch models (40-120 Nm, 360-1,500 Wh, from 1,849 EUR), 18 Yamaha models (75-85 Nm, 720 Wh, from 3,199 EUR).

const L: Record<string, GuideLink> = {
  bosch: { de: '/e-bikes/antrieb/bosch/', en: '/en/e-bikes/motor/bosch/', labelDe: 'E-Bikes mit Bosch-Motor', labelEn: 'E-bikes with Bosch motor' },
  yamaha: { de: '/e-bikes/antrieb/yamaha/', en: '/en/e-bikes/motor/yamaha/', labelDe: 'E-Bikes mit Yamaha-Motor', labelEn: 'E-bikes with Yamaha motor' },
  shimano: { de: '/e-bikes/antrieb/shimano-steps/', en: '/en/e-bikes/motor/shimano-steps/', labelDe: 'E-Bikes mit Shimano Steps', labelEn: 'E-bikes with Shimano Steps' },
  bafang: { de: '/e-bikes/antrieb/bafang/', en: '/en/e-bikes/motor/bafang/', labelDe: 'E-Bikes mit Bafang-Motor', labelEn: 'E-bikes with Bafang motor' },
  fazua: { de: '/e-bikes/antrieb/fazua/', en: '/en/e-bikes/motor/fazua/', labelDe: 'E-Bikes mit Fazua-Motor', labelEn: 'E-bikes with Fazua motor' },
  trekkingCat: { de: '/e-bikes/e-trekkingbikes/', en: '/en/e-bikes/electric-trekking-bikes/', labelDe: 'E-Trekkingbikes', labelEn: 'Electric trekking bikes' },
  city: { de: '/e-bikes/e-citybikes/', en: '/en/e-bikes/electric-city-bikes/', labelDe: 'E-Citybikes', labelEn: 'Electric city bikes' },
  mtb: { de: '/e-bikes/e-mountainbikes/', en: '/en/e-bikes/electric-mountain-bikes/', labelDe: 'E-Mountainbikes', labelEn: 'Electric mountain bikes' },
  spedelec: { de: '/e-bikes/s-pedelecs/', en: '/en/e-bikes/speed-pedelecs/', labelDe: 'S-Pedelecs (45 km/h)', labelEn: 'Speed pedelecs (45 km/h)' },
  u2000: { de: '/e-bikes/unter-2000-euro/', en: '/en/e-bikes/under-2000-euro/', labelDe: 'E-Bikes unter 2.000 €', labelEn: 'E-bikes under €2,000' },
  all: { de: '/e-bikes/', en: '/en/e-bikes/', labelDe: 'Alle E-Bikes', labelEn: 'All e-bikes' },
  pay: { de: '/zahlungsarten/', en: '/en/payment-methods/', labelDe: 'Zahlungsarten & 10 % Krypto-Rabatt', labelEn: 'Payment methods & 10% crypto discount' },
  ship: { de: '/versand/', en: '/en/shipping/', labelDe: 'Versand & Lieferung', labelEn: 'Shipping & delivery' },
  size: { de: '/groessenberatung/', en: '/en/size-guide/', labelDe: 'Größenberatung', labelEn: 'Size guide' },
  range: { de: '/ratgeber/e-bike-akku-reichweite/', en: '/en/guides/battery-and-range/', labelDe: 'Akku & Reichweite', labelEn: 'Battery & range' },
  buying: { de: '/ratgeber/e-bike-kaufberatung/', en: '/en/guides/e-bike-buying-guide/', labelDe: 'E-Bike Kaufberatung', labelEn: 'E-bike buying guide' },
  types: { de: '/ratgeber/e-bike-typen/', en: '/en/guides/e-bike-types/', labelDe: 'E-Bike-Typen im Überblick', labelEn: 'E-bike types compared' },
  care: { de: '/ratgeber/e-bike-pflege-wartung/', en: '/en/guides/care-and-maintenance/', labelDe: 'Pflege & Wartung', labelEn: 'Care & maintenance' },
  law: { de: '/ratgeber/e-bike-recht/', en: '/en/guides/e-bike-laws-germany/', labelDe: 'E-Bike Gesetze in Deutschland', labelEn: 'E-bike laws in Germany' },
  leasing: { de: '/ratgeber/e-bike-leasing-jobrad/', en: '/en/guides/bike-leasing-germany/', labelDe: 'E-Bike Leasing & JobRad', labelEn: 'Bike leasing in Germany' },
  mtbGuide: { de: '/ratgeber/e-mountainbike-kaufen/', en: '/en/guides/buy-electric-mountain-bike/', labelDe: 'E-Mountainbike kaufen', labelEn: 'Buy an e-mountain bike' },
  trekkingGuide: { de: '/ratgeber/trekking-e-bike-kaufen/', en: '/en/guides/buy-trekking-e-bike/', labelDe: 'Trekking E-Bike kaufen', labelEn: 'Buy a trekking e-bike' },
  cheapGuide: { de: '/ratgeber/e-bike-guenstig-kaufen/', en: '/en/guides/buy-cheap-e-bike/', labelDe: 'E-Bike günstig kaufen', labelEn: 'Buy a cheap e-bike' },
};

export const COMMERCIAL_GUIDES_5: GuideArticle[] = [
  {
    id: 'e-bike-motor-mittelmotor-nabenmotor',
    slugDe: 'e-bike-motor-mittelmotor-nabenmotor',
    slugEn: 'e-bike-motor-mid-drive-vs-hub',
    categoryDe: 'Technik',
    categoryEn: 'Technology',
    titleDe: 'E-Bike Motor: Mittelmotor oder Nabenmotor?',
    titleEn: 'E-Bike Motor: Mid-Drive or Hub Motor?',
    summaryDe: 'Mittelmotor oder Nabenmotor? Drehmoment, Preis und Einsatz im Vergleich, mit Zahlen aus 290 Modellen. E-Bike direkt bestellen oder Angebot anfordern.',
    summaryEn: 'Mid-drive or hub motor? Torque, weight, price and use compared, with figures from 290 models. Order the right e-bike right away or request a free quote.',
    images: {
      dir: 'e-bike-motor-mittelmotor-nabenmotor',
      heroAltDe: 'Zwei Radfahrer fahren auf einer Bergstraße mit Kurven durch eine grüne Berglandschaft',
      heroAltEn: 'Two cyclists ride along a winding mountain road through a green mountain landscape',
      inline: [
        {
          after: 1,
          altDe: 'Nahaufnahme von Kurbel, Kettenblatt und Kette an einem Mountainbike',
          altEn: 'Close-up of the crank, chainring and chain on a mountain bike',
        },
        {
          after: 3,
          altDe: 'Mechaniker arbeitet in der Werkstatt am Tretlagerbereich eines Fahrrads',
          altEn: "Mechanic working on a bike's bottom bracket area in a workshop",
        },
      ],
    },
    keyTakeawaysDe: [
      'Ein Mittelmotor sitzt am Tretlager und nutzt die Gangschaltung mit, ein Nabenmotor sitzt im Vorder- oder Hinterrad und arbeitet unabhängig davon.',
      'Im Shop haben die 17 Modelle mit Nabenmotor zwischen 30 und 50 Nm und kosten 649 bis 1.499 €. Die 232 Bosch-Modelle liefern 40 bis 120 Nm und starten bei 1.849 €.',
      'Für flache Strecken und kleines Budget reicht ein Nabenmotor, für Steigungen, Gepäck und lange Touren lohnt sich ein Mittelmotor.',
      'Bei Krypto-Zahlung sparst du 10 % auf den gesamten Warenkorb. Bestelle direkt hier oder fordere ein kostenloses, unverbindliches Angebot an.',
    ],
    keyTakeawaysEn: [
      'A mid-drive motor sits at the bottom bracket and works together with the gears, while a hub motor sits in the front or rear wheel and works independently of them.',
      'In our shop the 17 hub-motor models deliver 30 to 50 Nm and cost €649 to €1,499. The 232 Bosch models deliver 40 to 120 Nm and start at €1,849.',
      'For flat routes and a small budget a hub motor is enough, for climbs, luggage and long tours a mid-drive motor pays off.',
      'Pay in crypto and you save 10% on the whole cart. Order right here or request a free, no-obligation quote.',
    ],
    noteDe: 'Stand: Dezember 2026. Die Zahlen stammen aus den Datenblättern der Hersteller und dem aktuellen Sortiment im Shop.',
    noteEn: 'As of December 2026. The figures come from the manufacturers\' data sheets and the current range in our shop.',
    sectionsDe: [
      {
        heading: 'So arbeitet ein E-Bike-Motor',
        content: [
          'Ein Pedelec unterstützt nur, solange du in die Pedale trittst. Die Unterstützung endet bei 25 km/h, die Nenndauerleistung des Motors liegt bei höchstens 250 W. Rechtlich bleibt das Rad damit ein Fahrrad, mehr dazu im Ratgeber [E-Bike Gesetze in Deutschland](/ratgeber/e-bike-recht/).',
          'Was einen Motor im Alltag unterscheidet, ist vor allem das Drehmoment in Newtonmeter (Nm). Es beschreibt, wie kräftig der Motor anschiebt, etwa am Berg oder mit Gepäck. Die Wattstunden (Wh) des Akkus bestimmen dagegen, wie weit du kommst, das erklärt der Ratgeber [Akku & Reichweite](/ratgeber/e-bike-akku-reichweite/). Beide Werte gehören zusammen, die Bauart des Motors entscheidet zusätzlich über Fahrgefühl, Gewicht und Preis.',
        ],
      },
      {
        heading: 'Mittelmotor: Kraft am Tretlager',
        content: [
          'Der Mittelmotor sitzt im Rahmen zwischen den Pedalen und treibt die Kette an. Weil er über die Gangschaltung arbeitet, nutzt er deine Übersetzung mit: Am Berg schaltest du herunter, und der Motor dreht im günstigen Bereich. Das Gewicht liegt tief und mittig, das Rad fährt sich ausgewogen.',
          'Im Shop gibt es 232 Modelle mit Bosch-Antrieb. Das Drehmoment reicht von 40 bis 120 Nm, die Akkus von 360 bis 1.500 Wh. Das stärkste Bosch-Modell ist die Performance Line CX mit bis zu 120 Nm, etwa im Cube Kathmandu. Dazu kommen 18 Modelle mit Yamaha-Motor (75 bis 85 Nm, 720-Wh-Akku, ab 3.199 €) sowie Shimano Steps, Fazua, TQ und Bafang. Alle Modelle findest du unter [E-Bikes mit Bosch-Motor](/e-bikes/antrieb/bosch/) und [E-Bikes mit Yamaha-Motor](/e-bikes/antrieb/yamaha/).',
          'Der Nachteil: Der Mittelmotor belastet Kette und Ritzel stärker, und er kostet mehr. Im Shop beginnen Bosch-Modelle bei 1.849 €. Günstiger geht es mit Mittelmotoren von Ananda und Bafang, zum Beispiel das [Zündapp Z901 Hollandrad](/e-bike/zuendapp-z901-hollandrad-damen/) mit 80 Nm für 1.699 €.',
        ],
      },
      {
        heading: 'Nabenmotor: einfach und günstig',
        content: [
          'Der Nabenmotor sitzt in der Nabe des Vorder- oder Hinterrads. Er arbeitet unabhängig von der Schaltung, der Antrieb ist einfach gebaut und das Rad bleibt günstig. Bei einer Reifenpanne am Hinterrad muss die Motorverkabelung beachtet werden, deshalb ist das Rad etwas aufwendiger auszubauen als ein normales Laufrad.',
          'Im Shop haben 17 Modelle einen Nabenmotor, alle von Zündapp. Sie kosten 649 bis 1.499 € und liefern, soweit angegeben, 30 bis 50 Nm. Das Gewicht liegt laut Hersteller im Schnitt bei 23,3 kg. Das Einstiegsmodell ist das [Zündapp Z802 Herren](/e-bike/zuendapp-z802-herren-trekkingrad-28-zoll/) für 649 €. Wer mehr Kraft und bessere Bremsen will, schaut sich das [Zündapp Z810 Herren](/e-bike/zuendapp-z810-trekkingrad-herren/) mit 50 Nm und hydraulischen Scheibenbremsen an.',
        ],
      },
      {
        heading: 'Mittelmotor und Nabenmotor im Vergleich',
        content: [
          'Beim Drehmoment liegt der Mittelmotor vorn: 144 Modelle in unserem Sortiment erreichen 85 Nm oder mehr, alle mit Mittelmotor von Bosch, Yamaha, Shimano Steps oder Ananda. Kein Modell mit Nabenmotor kommt über 50 Nm. Beim Preis ist es umgekehrt: Nabenmotor-Modelle starten bei 649 €, Bosch-Modelle bei 1.849 €. Beim Gewicht lässt sich keine feste Regel ableiten, hier zählen Rahmen, Akku und Ausstattung mehr als die Motorbauart.',
          'Für das Fahrgefühl gilt: Ein Mittelmotor fährt sich meist natürlicher, weil er mit der Gangschaltung arbeitet und das Gewicht in der Mitte sitzt. Ein Nabenmotor schiebt gleichmäßiger von vorn oder hinten an. Auf flachen Wegen fällt der Unterschied klein aus, am Berg und mit Gepäck wird er deutlich.',
          'Eine Hilfe bei der Auswahl gibt der Ratgeber [E-Bike Kaufberatung](/ratgeber/e-bike-kaufberatung/). Wer das Budget im Blick hat, findet Modelle unter [E-Bikes unter 2.000 €](/e-bikes/unter-2000-euro/).',
        ],
      },
      {
        heading: 'Welcher Motor passt zu deiner Strecke',
        content: [
          'Flache Stadtstrecke, kurze Wege, kleines Budget: Ein Nabenmotor reicht aus. Du zahlst weniger und bekommst ein einfaches, robustes Rad. Passende Modelle gibt es bei den [E-Citybikes](/e-bikes/e-citybikes/) und [E-Trekkingbikes](/e-bikes/e-trekkingbikes/).',
          'Hügel, Gepäck oder Kinderanhänger: Wähle einen Mittelmotor mit mindestens 75 Nm, etwa die Bosch Performance Line. Im [Cube Nuride Hybrid Performance 720](/e-bike/cube-nuride-hybrid-performance-720/) kommen 75 Nm und ein 720-Wh-Akku zusammen, dazu eine 12-Gang-Schaltung von Shimano.',
          'Gelände und Berge: Setze auf die stärkeren Mittelmotoren. Mehr dazu bei den [E-Mountainbikes](/e-bikes/e-mountainbikes/) und im Ratgeber [E-Mountainbike kaufen](/ratgeber/e-mountainbike-kaufen/). Für 45 km/h gibt es die [S-Pedelecs](/e-bikes/s-pedelecs/), die zulassungspflichtig sind.',
        ],
      },
      {
        heading: 'Pflege, Garantie und Bestellung',
        content: [
          'Der Motor selbst ist wartungsarm. Wichtiger sind Kette, Ritzel und Bremsbeläge, die beim Mittelmotor schneller verschleißen. Tipps für lange Haltbarkeit gibt der Ratgeber [Pflege & Wartung](/ratgeber/e-bike-pflege-wartung/). Auf alle Räder gelten die gesetzlichen zwei Jahre Gewährleistung und ein Widerrufsrecht von 14 Tagen.',
          'Wähle unten dein Modell und lege es in den Warenkorb oder öffne die Produktseite. Die Speditionslieferung ist ab 99 € kostenlos, das Rad kommt fahrfertig montiert, siehe [Versand & Lieferung](/versand/). Bei Krypto-Zahlung erhältst du 10 % Rabatt auf den gesamten Warenkorb, beim Cube Nuride 720 sind das 269,90 €. Details unter [Zahlungsarten](/zahlungsarten/).',
          'Du bist unsicher, welcher Motor zu dir passt? Fordere unten ein kostenloses, unverbindliches Angebot an und nenne uns deine Strecke und dein Budget. Wir antworten per E-Mail. Wenn dein Arbeitgeber das Rad finanziert, hilft der Ratgeber [E-Bike Leasing & JobRad](/ratgeber/e-bike-leasing-jobrad/).',
        ],
      },
    ],
    sectionsEn: [
      {
        heading: 'How an e-bike motor works',
        content: [
          'A pedelec only assists while you pedal. The assistance ends at 25 km/h, and the motor\'s rated continuous power is at most 250 W. Legally the bike remains a bicycle, and the guide [E-bike laws in Germany](/en/guides/e-bike-laws-germany/) tells you more.',
          'What sets a motor apart in daily use is mostly its torque in newton metres (Nm). It describes how strongly the motor pushes you off, for example on a climb or with luggage. The battery\'s watt hours (Wh), on the other hand, decide how far you get, which the [battery and range guide](/en/guides/battery-and-range/) explains. The two values belong together, and the motor\'s design also decides ride feel, weight and price.',
        ],
      },
      {
        heading: 'Mid-drive motor: power at the bottom bracket',
        content: [
          'The mid-drive motor sits in the frame between the pedals and drives the chain. Because it works through the gears, it uses your gearing: you shift down on a climb and the motor spins in its efficient range. The weight sits low and central, so the bike rides in balance.',
          'Our shop lists 232 models with a Bosch drive. Torque ranges from 40 to 120 Nm and batteries from 360 to 1,500 Wh. The strongest Bosch option is the Performance Line CX with up to 120 Nm, for example in the Cube Kathmandu. On top come 18 models with a Yamaha motor (75 to 85 Nm, 720 Wh battery, from €3,199) as well as Shimano Steps, Fazua, TQ and Bafang. You find them all under [e-bikes with Bosch motor](/en/e-bikes/motor/bosch/) and [e-bikes with Yamaha motor](/en/e-bikes/motor/yamaha/).',
          'The downside: a mid-drive motor wears the chain and sprocket harder, and it costs more. In our shop Bosch models start at €1,849. Mid-drive motors from Ananda and Bafang are cheaper, for example the [Zündapp Z901 Hollandrad](/en/e-bike/zuendapp-z901-hollandrad-damen/) with 80 Nm for €1,699.',
        ],
      },
      {
        heading: 'Hub motor: simple and affordable',
        content: [
          'The hub motor sits in the hub of the front or rear wheel. It works independently of the gears, the drive is simple in design and the bike stays affordable. When you fix a flat on the rear wheel, you have to mind the motor cabling, so the wheel takes a little more effort to remove than an ordinary one.',
          'In our shop 17 models have a hub motor, all from Zündapp. They cost €649 to €1,499 and deliver 30 to 50 Nm where stated. According to the manufacturers the weight averages 23.3 kg. The entry model is the [Zündapp Z802 Herren](/en/e-bike/zuendapp-z802-herren-trekkingrad-28-zoll/) at €649. If you want more power and better brakes, look at the [Zündapp Z810 Herren](/en/e-bike/zuendapp-z810-trekkingrad-herren/) with 50 Nm and hydraulic disc brakes.',
        ],
      },
      {
        heading: 'Mid-drive and hub motor compared',
        content: [
          'On torque the mid-drive motor leads: 144 models in our range reach 85 Nm or more, all of them with a mid-drive motor from Bosch, Yamaha, Shimano Steps or Ananda. No hub-motor model goes above 50 Nm. On price it is the other way round: hub-motor models start at €649, Bosch models at €1,849. On weight no fixed rule emerges, and the frame, battery and equipment matter more than the motor design.',
          'For ride feel: a mid-drive motor usually rides more naturally because it works with the gears and the weight sits in the middle. A hub motor pushes steadily from the front or the back. On flat paths the difference is small, and on climbs and with luggage it becomes clear.',
          'The [e-bike buying guide](/en/guides/e-bike-buying-guide/) helps with choosing. If you watch your budget, you find models under [e-bikes under €2,000](/en/e-bikes/under-2000-euro/).',
        ],
      },
      {
        heading: 'Which motor suits your route',
        content: [
          'Flat city route, short trips, small budget: a hub motor is enough. You pay less and get a simple, sturdy bike. Suitable models are among the [electric city bikes](/en/e-bikes/electric-city-bikes/) and [electric trekking bikes](/en/e-bikes/electric-trekking-bikes/).',
          'Hills, luggage or a child trailer: choose a mid-drive motor with at least 75 Nm, such as the Bosch Performance Line. The [Cube Nuride Hybrid Performance 720](/en/e-bike/cube-nuride-hybrid-performance-720/) combines 75 Nm and a 720 Wh battery, plus a 12-speed Shimano drivetrain.',
          'Rough terrain and mountains: go for the stronger mid-drive motors. More under [electric mountain bikes](/en/e-bikes/electric-mountain-bikes/) and in the guide [Buy an e-mountain bike](/en/guides/buy-electric-mountain-bike/). For 45 km/h there are the [speed pedelecs](/en/e-bikes/speed-pedelecs/), which need registration.',
        ],
      },
      {
        heading: 'Care, warranty and ordering',
        content: [
          'The motor itself needs little maintenance. Chain, sprocket and brake pads matter more, and they wear faster with a mid-drive motor. Tips for a long life are in the [care & maintenance guide](/en/guides/care-and-maintenance/). The statutory two-year warranty and a 14-day right of withdrawal apply to every bike.',
          'Pick your model below and add it to the cart, or open the product page. Freight delivery is free from €99 and the bike arrives fully assembled, see [shipping & delivery](/en/shipping/). Pay in crypto and you get 10% off the whole cart, which is €269.90 on the Cube Nuride 720. Details under [payment methods](/en/payment-methods/).',
          'Not sure which motor suits you? Request a free, no-obligation quote below and tell us your route and budget. We reply by email. If your employer finances the bike, the guide [bike leasing in Germany](/en/guides/bike-leasing-germany/) helps.',
        ],
      },
    ],
    products: ['zuendapp-z802-herren-trekkingrad-28-zoll', 'zuendapp-z810-trekkingrad-herren', 'zuendapp-z901-hollandrad-damen', 'cube-nuride-hybrid-performance-720'],
    faqDe: [
      ['Was ist besser: Mittelmotor oder Nabenmotor?', 'Das hängt von Strecke und Budget ab. Der Mittelmotor hat mehr Drehmoment und fährt sich natürlicher, der Nabenmotor ist günstiger und für flache Strecken ausreichend.'],
      ['Wie viel Drehmoment brauche ich?', 'Für flache Strecken genügen 40 bis 50 Nm. Bei Steigungen, Gepäck oder Anhänger sind 75 Nm und mehr sinnvoll. Die Bosch Performance Line CX erreicht im Sortiment bis zu 120 Nm.'],
      ['Was kostet ein E-Bike mit Nabenmotor?', 'Im Shop kosten die 17 Modelle mit Nabenmotor zwischen 649 und 1.499 €. Bosch-Modelle beginnen bei 1.849 €.'],
      ['Darf ich mit einem E-Bike-Motor ohne Führerschein fahren?', 'Ja, solange die Unterstützung bei 25 km/h endet und die Nenndauerleistung höchstens 250 W beträgt. Dann gilt das Rad als Fahrrad. S-Pedelecs bis 45 km/h brauchen Führerschein und Kennzeichen.'],
      ['Kann ich ein Angebot anfordern, ohne zu bestellen?', 'Ja. Das Angebot ist kostenlos und unverbindlich. Nenne uns im Formular dein Wunschmodell, deine Strecke und deine Fragen.'],
      ['Kann ich ein E-Bike mit Krypto bezahlen?', 'Ja. Bei Krypto-Zahlung ziehen wir 10 % vom gesamten Warenkorb ab.'],
    ],
    faqEn: [
      ['Which is better: mid-drive or hub motor?', 'It depends on your route and budget. The mid-drive motor has more torque and rides more naturally, while the hub motor is cheaper and enough for flat routes.'],
      ['How much torque do I need?', 'For flat routes 40 to 50 Nm is enough. For climbs, luggage or a trailer 75 Nm and more makes sense. The Bosch Performance Line CX reaches up to 120 Nm in our range.'],
      ['How much does an e-bike with a hub motor cost?', 'In our shop the 17 hub-motor models cost between €649 and €1,499. Bosch models start at €1,849.'],
      ['Can I ride an e-bike without a licence?', 'Yes, as long as the assistance ends at 25 km/h and the rated continuous power is at most 250 W. Then the bike counts as a bicycle. Speed pedelecs up to 45 km/h need a licence and a plate.'],
      ['Can I request a quote without ordering?', 'Yes. The quote is free and non-binding. Tell us your preferred model, your route and your questions in the form.'],
      ['Can I pay for an e-bike in crypto?', 'Yes. When you pay in crypto we deduct 10% from the whole cart.'],
    ],
    quote: true,
    related: [{ de: '/ratgeber/beste-e-bike-marken/', en: '/en/guides/best-e-bike-brands/', labelDe: 'Beste E-Bike Marken im Vergleich', labelEn: 'Best e-bike brands compared' }, L.bosch, L.yamaha, L.shimano, L.bafang, L.fazua, L.trekkingCat, L.city, L.mtb, L.spedelec, L.u2000, L.range, L.buying, L.types, L.care, L.law, L.size, L.pay, L.all],
  },
];
