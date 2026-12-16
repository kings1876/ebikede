import type { GuideArticle, GuideLink } from './guides';

// Ninth guide batch: one transactional post (returning an e-bike: withdrawal steps, cost, refund, for readers who want a safe purchase) and one commercial-investigation post (belt-drive e-bikes).
// Same rules as guides-commercial.ts: facts come from the service pages and the catalogue, paragraphs may contain [label](path) links.
// Returns facts (returns page): 14 days without giving a reason, email with order number, a freight carrier collects the bike, original packaging where possible,
// refund after arrival and check, flat 79 EUR within Germany, defects: email with order number and photos, two years statutory warranty. No refund times are promised.
// Belt-drive figures (catalogue, checked 16 Dec 2026): 7 models with a belt drive: Cube Editor Hybrid Pro 360 FE (diamond and step-through, 1,999 EUR, Bosch Hub Line 45 Nm, 360 Wh, Gates Sidetrack),
// Cube Fold Hybrid Deluxe 540 (3,199 EUR, Bosch Performance Line 75 Nm, 540 Wh, Nexus 5 with Gates CDX, 25.5 kg), Stromer ST2 6,890 / ST3 8,882 / ST5 10,990 / ST7 11,490 EUR
// (speed pedelecs, Pinion gearbox with Gates belt, 983 Wh, ST7 1,440 Wh, 40 to 52 Nm).

const L: Record<string, GuideLink> = {
  all: { de: '/e-bikes/', en: '/en/e-bikes/', labelDe: 'Alle E-Bikes', labelEn: 'All e-bikes' },
  u2000: { de: '/e-bikes/unter-2000-euro/', en: '/en/e-bikes/under-2000-euro/', labelDe: 'E-Bikes unter 2.000 €', labelEn: 'E-bikes under €2,000' },
  u3000: { de: '/e-bikes/unter-3000-euro/', en: '/en/e-bikes/under-3000-euro/', labelDe: 'E-Bikes unter 3.000 €', labelEn: 'E-bikes under €3,000' },
  city: { de: '/e-bikes/e-citybikes/', en: '/en/e-bikes/electric-city-bikes/', labelDe: 'E-Citybikes', labelEn: 'Electric city bikes' },
  trekkingCat: { de: '/e-bikes/e-trekkingbikes/', en: '/en/e-bikes/electric-trekking-bikes/', labelDe: 'E-Trekkingbikes', labelEn: 'Electric trekking bikes' },
  folding: { de: '/e-bikes/e-faltraeder/', en: '/en/e-bikes/electric-folding-bikes/', labelDe: 'E-Falträder', labelEn: 'Electric folding bikes' },
  spedelec: { de: '/e-bikes/s-pedelecs/', en: '/en/e-bikes/speed-pedelecs/', labelDe: 'S-Pedelecs', labelEn: 'Speed pedelecs' },
  bosch: { de: '/e-bikes/antrieb/bosch/', en: '/en/e-bikes/motor/bosch/', labelDe: 'E-Bikes mit Bosch-Motor', labelEn: 'E-bikes with Bosch motor' },
  size: { de: '/groessenberatung/', en: '/en/size-guide/', labelDe: 'Größenberatung', labelEn: 'Size guide' },
  ship: { de: '/versand/', en: '/en/shipping/', labelDe: 'Versand & Lieferung', labelEn: 'Shipping & delivery' },
  pay: { de: '/zahlungsarten/', en: '/en/payment-methods/', labelDe: 'Zahlungsarten & 10 % Krypto-Rabatt', labelEn: 'Payment methods & 10% crypto discount' },
  returns: { de: '/rueckgabe/', en: '/en/returns/', labelDe: 'Rückgabe & Widerruf', labelEn: 'Returns & withdrawal' },
  withdraw: { de: '/widerruf/', en: '/en/withdrawal/', labelDe: 'Widerrufsrecht', labelEn: 'Right of withdrawal' },
  warranty: { de: '/garantie/', en: '/en/warranty/', labelDe: 'Garantie & Gewährleistung', labelEn: 'Warranty' },
  contact: { de: '/kontakt/', en: '/en/contact/', labelDe: 'Kontakt', labelEn: 'Contact' },
  faq: { de: '/faq/', en: '/en/faq/', labelDe: 'Häufige Fragen', labelEn: 'FAQ' },
  cube: { de: '/marken/cube/', en: '/en/brands/cube/', labelDe: 'Cube E-Bikes', labelEn: 'Cube e-bikes' },
  stromer: { de: '/marken/stromer/', en: '/en/brands/stromer/', labelDe: 'Stromer E-Bikes', labelEn: 'Stromer e-bikes' },
  buying: { de: '/ratgeber/e-bike-kaufberatung/', en: '/en/guides/e-bike-buying-guide/', labelDe: 'E-Bike Kaufberatung', labelEn: 'E-bike buying guide' },
  online: { de: '/ratgeber/e-bike-online-kaufen/', en: '/en/guides/buy-e-bike-online/', labelDe: 'E-Bike online kaufen', labelEn: 'Buy an e-bike online' },
  quoteGuide: { de: '/ratgeber/e-bike-angebot-anfordern/', en: '/en/guides/request-e-bike-quote/', labelDe: 'E-Bike Angebot anfordern', labelEn: 'Request an e-bike quote' },
  deliveryGuide: { de: '/ratgeber/e-bike-lieferung-versand/', en: '/en/guides/e-bike-delivery/', labelDe: 'E-Bike Lieferung & Versand', labelEn: 'E-bike delivery & shipping' },
  payGuide: { de: '/ratgeber/e-bike-zahlung/', en: '/en/guides/payment-and-crypto-discount/', labelDe: 'Zahlung & Krypto-Rabatt', labelEn: 'Payment & crypto discount' },
  brandGuide: { de: '/ratgeber/beste-e-bike-marken/', en: '/en/guides/best-e-bike-brands/', labelDe: 'Beste E-Bike Marken im Vergleich', labelEn: 'Best e-bike brands compared' },
  careGuide: { de: '/ratgeber/e-bike-pflege-wartung/', en: '/en/guides/care-and-maintenance/', labelDe: 'Pflege & Wartung', labelEn: 'Care & maintenance' },
  motorGuide: { de: '/ratgeber/e-bike-motor-mittelmotor-nabenmotor/', en: '/en/guides/e-bike-motor-mid-drive-vs-hub/', labelDe: 'E-Bike Motor: Mittelmotor oder Nabenmotor', labelEn: 'E-bike motor: mid-drive or hub' },
  lawGuide: { de: '/ratgeber/e-bike-recht/', en: '/en/guides/e-bike-laws-germany/', labelDe: 'E-Bike Recht in Deutschland', labelEn: 'E-bike laws in Germany' },
  spedelecGuide: { de: '/ratgeber/s-pedelec-kaufen/', en: '/en/guides/buy-speed-pedelec/', labelDe: 'S-Pedelec kaufen', labelEn: 'Buy a speed pedelec' },
  foldGuide: { de: '/ratgeber/e-faltrad-kaufen/', en: '/en/guides/buy-folding-e-bike/', labelDe: 'E-Faltrad kaufen', labelEn: 'Buy a folding e-bike' },
  commuterGuide: { de: '/ratgeber/e-bike-pendler-kaufen/', en: '/en/guides/buy-commuter-e-bike/', labelDe: 'E-Bike für Pendler', labelEn: 'E-bike for commuters' },
};

export const COMMERCIAL_GUIDES_9: GuideArticle[] = [
  {
    id: 'e-bike-rueckgabe-widerruf',
    slugDe: 'e-bike-rueckgabe-widerruf',
    slugEn: 'return-e-bike',
    categoryDe: 'Kaufen',
    categoryEn: 'Buying',
    titleDe: 'E-Bike zurückgeben: Widerruf & Rückgabe',
    titleEn: 'Returning an E-Bike: Withdrawal Steps',
    summaryDe: 'So gibst du ein E-Bike zurück: 14 Tage Widerruf, Ablauf in vier Schritten, 79 € pauschale Rücksendekosten und was bei einem Defekt gilt.',
    summaryEn: 'How to return an e-bike: 14-day withdrawal, the process in four steps, the flat €79 return cost and what applies if the bike is defective.',
    images: {
      dir: 'e-bike-rueckgabe-widerruf',
      heroAltDe: 'Zwei Personen nehmen an der Haustür ein Paket entgegen und unterschreiben die Übergabe',
      heroAltEn: 'Two people at a front door signing for a package delivery',
      inline: [
        {
          after: 2,
          altDe: 'Geschlossener brauner Pappkarton mit weißem Etikett auf hellem Hintergrund',
          altEn: 'A closed brown cardboard box with a white label against a light background',
        },
        {
          after: 4,
          altDe: 'Person fährt auf einem roten Klapprad durch eine Straße',
          altEn: 'Person riding a red folding bike along a street',
        },
      ],
    },
    keyTakeawaysDe: [
      'Du kannst deine Bestellung innerhalb von 14 Tagen ohne Angabe von Gründen widerrufen. Eine E-Mail mit der Bestellnummer genügt für den Start.',
      'Eine Spedition holt das Rad bei dir ab. Die direkten Kosten der Rücksendung betragen pauschal 79 € innerhalb Deutschlands.',
      'Packe das Rad möglichst in der Originalverpackung. Nach Eingang und Prüfung erstatten wir den Kaufpreis.',
      'Bei Transportschaden oder Defekt schreibst du uns mit Bestellnummer und Fotos. Zwei Jahre gesetzliche Gewährleistung gelten unabhängig vom Widerruf.',
    ],
    keyTakeawaysEn: [
      'You can withdraw from your order within 14 days without giving a reason. An email with your order number is enough to start.',
      'A freight carrier collects the bike from you. The direct cost of the return is a flat €79 within Germany.',
      'Pack the bike in its original packaging where possible. Once it has arrived and been checked, we refund the purchase price.',
      'For transport damage or a defect you write to us with your order number and photos. Two years of statutory warranty apply regardless of withdrawal.',
    ],
    noteDe: 'Stand: Dezember 2026. Die Angaben stammen von den Seiten Rückgabe und Garantie. Rechtlich verbindlich sind AGB und Widerrufsbelehrung, bei Fragen schreibst du uns vor der Bestellung.',
    noteEn: 'As of December 2026. The details come from the returns and warranty pages. The terms and the withdrawal policy are legally binding, and if you have questions you can write to us before ordering.',
    sectionsDe: [
      {
        heading: 'Dein Widerrufsrecht in Kürze',
        content: [
          'Als Verbraucher in Deutschland kannst du eine Online-Bestellung innerhalb von 14 Tagen ohne Angabe von Gründen widerrufen. Das gilt für jedes E-Bike im Shop und bei jeder Zahlungsart. Die vollständigen Bedingungen und das Muster-Widerrufsformular stehen in der [Widerrufsbelehrung](/widerrufsbelehrung/), eine Übersicht gibt die Seite [Widerrufsrecht](/widerruf/).',
          'Die Frist beginnt nach den gesetzlichen Regeln in der Regel mit dem Erhalt der Ware. Prüfe das Rad deshalb direkt nach der Lieferung in Ruhe und entscheide nicht erst am letzten Tag.',
        ],
      },
      {
        heading: 'Die Rückgabe in vier Schritten',
        content: [
          'Erstens schreibst du uns eine E-Mail mit deiner Bestellnummer und teilst mit, dass du widerrufen möchtest. Zweitens vereinbaren wir die Abholung. Weil ein E-Bike sperrig ist, holt eine Spedition es bei dir ab, du musst es nicht selbst zur Post bringen.',
          'Drittens packst du das Rad möglichst in der Originalverpackung, damit es auf dem Transport nicht beschädigt wird. Hebe den Karton deshalb in den ersten Tagen auf. Viertens erstatten wir den Kaufpreis, sobald das Rad bei uns angekommen und geprüft ist.',
        ],
      },
      {
        heading: 'Was die Rücksendung kostet',
        content: [
          'Die unmittelbaren Kosten der Rücksendung eines sperrigen Fahrrads betragen pauschal 79 € innerhalb Deutschlands. Das ist ein fester Betrag, er hängt nicht vom Modell ab. Rechne ihn bei der Kaufentscheidung mit ein, besonders wenn du zwischen zwei Rahmengrößen schwankst.',
          'Die Hinlieferung ist dagegen kostenlos, wie der Ratgeber [E-Bike Lieferung & Versand](/ratgeber/e-bike-lieferung-versand/) zeigt. Die genauen Regeln zu Rücksendekosten stehen in der Widerrufsbelehrung.',
        ],
      },
      {
        heading: 'So vermeidest du eine Rückgabe',
        content: [
          'Die häufigsten Gründe sind die falsche Rahmengröße und ein anderer Fahrstil als erwartet. Die [Größenberatung](/groessenberatung/) hilft bei der Rahmenhöhe, und der Ratgeber [E-Bike Kaufberatung](/ratgeber/e-bike-kaufberatung/) zeigt, welcher Typ zu deinem Alltag passt.',
          'Unsicher? Schreibe uns vor der Bestellung über die Seite [Kontakt](/kontakt/) oder fordere unten ein kostenloses, unverbindliches Angebot an. Wie das geht, erklärt der Ratgeber [E-Bike Angebot anfordern](/ratgeber/e-bike-angebot-anfordern/).',
        ],
      },
      {
        heading: 'Prüfen ja, dauerhaft nutzen nein',
        content: [
          'Du darfst das Rad ansehen und ausprobieren, so wie du es in einem Geschäft tun würdest. Fahre es nur so weit, wie es zum Prüfen nötig ist, und schütze es vor Kratzern und Schmutz. Wie Nutzungsspuren rechtlich behandelt werden, steht in der Widerrufsbelehrung.',
        ],
      },
      {
        heading: 'Und wenn etwas defekt ist?',
        content: [
          'Bei einem Transportschaden oder Mangel melde dich so schnell wie möglich per E-Mail mit Bestellnummer und Fotos. Wir klären den Fall und finden eine Lösung. Das ist kein Widerruf, sondern ein Gewährleistungsfall: Auf Neuware gelten zwei Jahre gesetzliche Gewährleistung, die Details stehen unter [Garantie & Gewährleistung](/garantie/).',
        ],
      },
    ],
    sectionsEn: [
      {
        heading: 'Your right of withdrawal in brief',
        content: [
          'As a consumer in Germany you can withdraw from an online order within 14 days without giving a reason. This applies to every e-bike in the shop and to every payment method. The full terms and the model withdrawal form are in the [withdrawal policy](/en/withdrawal-policy/), and the page [right of withdrawal](/en/withdrawal/) gives an overview.',
          'Under the statutory rules the period usually starts when you receive the goods. So check the bike calmly right after delivery instead of deciding on the last day.',
        ],
      },
      {
        heading: 'Returning the bike in four steps',
        content: [
          'First you email us with your order number and say you want to withdraw. Second we arrange the pickup. Because an e-bike is bulky, a freight carrier collects it from you, and you do not have to take it to the post office yourself.',
          'Third you pack the bike in its original packaging where possible, so it is not damaged in transit. So keep the box for the first few days. Fourth we refund the purchase price once the bike has arrived and been checked.',
        ],
      },
      {
        heading: 'What the return costs',
        content: [
          'The direct cost of returning a bulky bicycle is a flat €79 within Germany. It is a fixed amount and does not depend on the model. Factor it in when you decide, especially if you are torn between two frame sizes.',
          'Delivery to you, by contrast, is free, as the guide [e-bike delivery & shipping](/en/guides/e-bike-delivery/) shows. The exact rules on return costs are in the withdrawal policy.',
        ],
      },
      {
        heading: 'How to avoid a return',
        content: [
          'The most common reasons are the wrong frame size and a riding style that differs from what you expected. The [size guide](/en/size-guide/) helps with frame height, and the guide [e-bike buying guide](/en/guides/e-bike-buying-guide/) shows which type fits your daily life.',
          'Not sure? Write to us before ordering via the [contact](/en/contact/) page or request a free, non-binding quote below. The guide [request an e-bike quote](/en/guides/request-e-bike-quote/) explains how.',
        ],
      },
      {
        heading: 'Checking yes, permanent use no',
        content: [
          'You may look at the bike and try it out, as you would in a shop. Ride it only as far as is needed to check it, and protect it from scratches and dirt. How signs of use are treated legally is set out in the withdrawal policy.',
        ],
      },
      {
        heading: 'And if something is defective?',
        content: [
          'For transport damage or a defect, email us as soon as possible with your order number and photos. We will look into it and find a solution. That is not a withdrawal but a warranty case: New goods come with two years of statutory warranty, and the details are under [warranty](/en/warranty/).',
        ],
      },
    ],
    products: ['cube-editor-hybrid-pro-360-fe', 'winora-tria-x7-wtbr1', 'haibike-trekking-3-htbu1'],
    faqDe: [
      ['Wie lange habe ich Zeit für den Widerruf?', 'Du hast 14 Tage ohne Angabe von Gründen. Die Frist beginnt nach den gesetzlichen Regeln in der Regel mit dem Erhalt der Ware.'],
      ['Wie widerrufe ich eine Bestellung?', 'Schreibe uns eine E-Mail mit deiner Bestellnummer und teile mit, dass du widerrufen möchtest. Das Muster-Widerrufsformular steht in der Widerrufsbelehrung.'],
      ['Was kostet die Rücksendung?', 'Die unmittelbaren Kosten der Rücksendung eines sperrigen Fahrrads betragen pauschal 79 € innerhalb Deutschlands.'],
      ['Wer holt das E-Bike ab?', 'Eine Spedition. Wir vereinbaren die Abholung mit dir, und du packst das Rad möglichst in der Originalverpackung.'],
      ['Wann bekomme ich mein Geld zurück?', 'Nach Eingang und Prüfung des Rades erstatten wir den Kaufpreis. Die genauen Regeln stehen in der Widerrufsbelehrung.'],
      ['Was gilt bei einem Defekt oder Transportschaden?', 'Schreibe uns schnell per E-Mail mit Bestellnummer und Fotos. Zwei Jahre gesetzliche Gewährleistung gelten unabhängig vom Widerrufsrecht.'],
    ],
    faqEn: [
      ['How long do I have to withdraw?', 'You have 14 days without giving a reason. Under the statutory rules the period usually starts when you receive the goods.'],
      ['How do I withdraw from an order?', 'Email us with your order number and say you want to withdraw. The model withdrawal form is in the withdrawal policy.'],
      ['What does the return cost?', 'The direct cost of returning a bulky bicycle is a flat €79 within Germany.'],
      ['Who collects the e-bike?', 'A freight carrier. We arrange the pickup with you, and you pack the bike in its original packaging where possible.'],
      ['When do I get my money back?', 'Once the bike has arrived and been checked, we refund the purchase price. The exact rules are in the withdrawal policy.'],
      ['What applies to a defect or transport damage?', 'Email us quickly with your order number and photos. Two years of statutory warranty apply independently of the right of withdrawal.'],
    ],
    quote: true,
    related: [L.all, L.u2000, L.u3000, L.city, L.trekkingCat, L.size, L.ship, L.pay, L.returns, L.withdraw, L.warranty, L.contact, L.faq, L.buying, L.online, L.quoteGuide, L.deliveryGuide, L.payGuide, L.lawGuide, L.brandGuide],
  },
  {
    id: 'e-bike-riemenantrieb',
    slugDe: 'e-bike-riemenantrieb',
    slugEn: 'belt-drive-e-bike',
    categoryDe: 'Vergleich',
    categoryEn: 'Comparison',
    titleDe: 'E-Bike mit Riemenantrieb: 7 Modelle',
    titleEn: 'Belt-Drive E-Bikes: 7 Models Compared',
    summaryDe: 'Riemen statt Kette: Vorteile, Grenzen und die 7 Modelle im Shop mit Gates-Riemenantrieb, von 1.999 € (Cube Editor) bis 11.490 € (Stromer ST7).',
    summaryEn: 'Belt instead of chain: benefits, limits and the 7 models in the shop with a Gates belt drive, from €1,999 (Cube Editor) to €11,490 (Stromer ST7).',
    images: {
      dir: 'e-bike-riemenantrieb',
      heroAltDe: 'Menschen gehen an einer regennassen Straße mit abgestellten Fahrrädern entlang',
      heroAltEn: 'People walking along a rain-wet street lined with parked bicycles',
      inline: [
        {
          after: 2,
          altDe: 'Radfahrer fährt auf nasser Straße an einem Platz mit historischen Gebäuden',
          altEn: 'A cyclist riding on a wet street at a square with historic buildings',
        },
        {
          after: 4,
          altDe: 'Person geht mit einem zusammengeklappten Fahrrad an einem roten Zug auf dem Bahnsteig vorbei',
          altEn: 'Person walking a folded bicycle past a red train on a platform',
        },
      ],
    },
    keyTakeawaysDe: [
      'Ein Riemenantrieb braucht kein Ölen und fettet die Hose nicht ein. Dafür braucht er einen passenden Rahmen und eine Nabenschaltung oder ein Getriebe, eine Kettenschaltung geht nicht.',
      'Im Shop gibt es 7 Modelle mit Gates-Riemen: zwei Cube Editor ab 1.999 €, das Cube Fold Hybrid Deluxe 540 für 3.199 € und vier Stromer von 6.890 € bis 11.490 €.',
      'Die Stromer ST2, ST3, ST5 und ST7 sind S-Pedelecs mit Unterstützung bis 45 km/h. Dafür brauchst du Führerschein der Klasse AM und Versicherungskennzeichen.',
      'Unsicher bei Rahmen oder Modell? Das kostenlose Angebot ist unverbindlich, wir antworten per E-Mail.',
    ],
    keyTakeawaysEn: [
      'A belt drive needs no oiling and does not grease your trousers. In return it needs a suitable frame and a hub gear or gearbox, a derailleur does not work.',
      'The shop has 7 models with a Gates belt: two Cube Editor from €1,999, the Cube Fold Hybrid Deluxe 540 for €3,199 and four Stromer from €6,890 to €11,490.',
      'The Stromer ST2, ST3, ST5 and ST7 are speed pedelecs with assistance up to 45 km/h. For these you need an AM driving licence and an insurance plate.',
      'Unsure about the frame or the model? The free quote is non-binding, and we reply by email.',
    ],
    noteDe: 'Stand: Dezember 2026. Die Angaben stammen aus den Produktdaten im Shop (Gates-Riemen, Motor, Akku, Gewicht). Preise und Verfügbarkeit stehen auf der jeweiligen Produktseite.',
    noteEn: 'As of December 2026. The details come from the product data in the shop (Gates belt, motor, battery, weight). Prices and availability are shown on each product page.',
    sectionsDe: [
      {
        heading: 'Was ein Riemenantrieb anders macht',
        content: [
          'Statt einer Kette läuft ein Zahnriemen aus Carbon-verstärktem Material, bei den Modellen im Shop von Gates. Er braucht keine Schmierung, ist leise und hinterlässt keinen Ölfilm. Auch bei Regen und Schmutz musst du ihn nicht pflegen wie eine Kette. Das macht ihn zum Favoriten für Pendler, die im Alltag fahren, wie der Ratgeber [E-Bike für Pendler](/ratgeber/e-bike-pendler-kaufen/) beschreibt.',
          'Das Prinzip hat Grenzen. Der Riemen lässt sich nicht öffnen wie ein Kettenglied, deshalb braucht der Rahmen eine passende Konstruktion. Und er arbeitet nur mit Nabenschaltung oder Getriebe zusammen, eine Kettenschaltung mit Ritzelpaket geht nicht. Allgemeine Tipps zur Pflege gibt der Ratgeber [Pflege & Wartung](/ratgeber/e-bike-pflege-wartung/).',
        ],
      },
      {
        heading: 'Die 7 Modelle im Überblick',
        content: [
          'Im Shop findest du sieben E-Bikes mit Riemenantrieb. Das Cube Editor Hybrid Pro 360 FE gibt es als Diamant- und als Trapezrahmen, beide für 1.999 €: Bosch Hub Line mit bis zu 45 Nm, 360-Wh-Akku, Gates Sidetrack. Das Cube Fold Hybrid Deluxe 540 kostet 3.199 €: Bosch Performance Line mit bis zu 75 Nm, 540-Wh-Akku, Shimano-Nexus-5-Nabenschaltung mit Gates-CDX-Riemen, 25,5 kg.',
          'Dazu kommen vier Modelle von [Stromer](/marken/stromer/): ST2 für 6.890 €, ST3 für 8.882 €, ST5 für 10.990 € und ST7 für 11.490 €. Alle haben ein Pinion-Getriebe mit Gates-Riemen und einen 983-Wh-Akku, beim ST7 sind es 1.440 Wh. Das Drehmoment steigt von 40 Nm beim ST2 über 44 Nm (ST3) und 48 Nm (ST5) auf 52 Nm beim ST7.',
        ],
      },
      {
        heading: 'Für den Alltag: Cube Editor Hybrid Pro 360 FE',
        content: [
          'Der Cube Editor ist der günstigste Einstieg und ein [E-Citybike](/e-bikes/e-citybikes/) für die tägliche Strecke. Hydraulische Shimano-Scheibenbremsen (180/180 mm) und der Bosch-Motor mit 45 Nm sorgen für sicheres Anfahren in der Stadt. Er ist in den Größen 50, 54, 58 und 62 cm erhältlich, die Trapezversion in 50, 54 und 58 cm. Welche Größe passt, zeigt die [Größenberatung](/groessenberatung/).',
          'Mit 360 Wh ist der Akku kleiner als bei den anderen Modellen. Wie sich die Kapazität auf die Reichweite auswirkt, erklärt der Ratgeber [Akku & Reichweite](/ratgeber/e-bike-akku-reichweite/).',
        ],
      },
      {
        heading: 'Für Bahn und Auto: Cube Fold Hybrid Deluxe 540',
        content: [
          'Das Cube Fold Hybrid Deluxe 540 ist ein Falt-E-Bike mit 20-Zoll-Rädern für Pendler, Camper und Reisende. Der wartungsarme Riemen passt zu einem Rad, das du in Bahn, Auto oder Wohnung mitnimmst, denn du kommst nicht mit einer öligen Kette in Kontakt. Ein integrierter Gepäckträger hinten und ein Frontgepäckträger sind montiert.',
          'Mehr zu diesem Radtyp steht im Ratgeber [E-Faltrad kaufen](/ratgeber/e-faltrad-kaufen/) und in der Kategorie [E-Falträder](/e-bikes/e-faltraeder/).',
        ],
      },
      {
        heading: 'Für Vielfahrer: die Stromer-S-Pedelecs',
        content: [
          'Die vier Stromer sind S-Pedelecs: Sie unterstützen bis 45 km/h und sind als Kleinkraftrad (EU L1e-B) typgenehmigt. In Deutschland brauchst du dafür einen Führerschein der Klasse AM, ein Versicherungskennzeichen und die Betriebserlaubnis, mehr dazu im Ratgeber [E-Bike Recht in Deutschland](/ratgeber/e-bike-recht/). Wer lange Strecken fährt, profitiert vom wartungsarmen Riemen besonders.',
          'ST5 und ST7 haben zusätzlich ABS. Ob ein S-Pedelec für dich sinnvoll ist, klärt der Ratgeber [S-Pedelec kaufen](/ratgeber/s-pedelec-kaufen/), die Auswahl findest du unter [S-Pedelecs](/e-bikes/s-pedelecs/).',
        ],
      },
      {
        heading: 'Kette oder Riemen: wie du entscheidest',
        content: [
          'Wähle den Riemen, wenn du viel im Alltag fährst, wenig schrauben willst und Wert auf saubere Kleidung legst. Bleib bei der Kette, wenn du viele Gänge, Ersatzteile überall und einen niedrigen Preis brauchst: Unter 1.999 € gibt es im Shop kein Modell mit Riemen, günstige Alternativen zeigt [E-Bikes unter 2.000 €](/e-bikes/unter-2000-euro/).',
          'Du willst das Modell vor dem Kauf klären? Lege eines der Räder unten in den Warenkorb oder fordere ein kostenloses, unverbindliches Angebot an. Dein Widerrufsrecht von 14 Tagen bleibt bestehen, wie [Rückgabe & Widerruf](/rueckgabe/) erklärt.',
        ],
      },
    ],
    sectionsEn: [
      {
        heading: 'What a belt drive does differently',
        content: [
          'Instead of a chain it runs a toothed belt made of carbon-reinforced material, from Gates on the models in the shop. It needs no lubrication, is quiet and leaves no oil film. In rain and dirt you also do not have to care for it as you would a chain. That makes it a favourite for commuters who ride every day, as the guide [e-bike for commuters](/en/guides/buy-commuter-e-bike/) describes.',
          'The principle has limits. A belt cannot be opened like a chain link, so the frame needs a matching design. And it only works with a hub gear or gearbox, a derailleur with a cassette does not work. For general care tips see the guide [care & maintenance](/en/guides/care-and-maintenance/).',
        ],
      },
      {
        heading: 'The 7 models at a glance',
        content: [
          'The shop has seven e-bikes with a belt drive. The Cube Editor Hybrid Pro 360 FE comes in a diamond and a step-over (trapeze) frame, both for €1,999: Bosch Hub Line with up to 45 Nm, 360 Wh battery, Gates Sidetrack. The Cube Fold Hybrid Deluxe 540 costs €3,199: Bosch Performance Line with up to 75 Nm, 540 Wh battery, a 5-speed Shimano Nexus hub gear with a Gates CDX belt, 25.5 kg.',
          'Four models from [Stromer](/en/brands/stromer/) complete the list: ST2 for €6,890, ST3 for €8,882, ST5 for €10,990 and ST7 for €11,490. All have a Pinion gearbox with a Gates belt and a 983 Wh battery, and the ST7 has 1,440 Wh. Torque rises from 40 Nm on the ST2 through 44 Nm (ST3) and 48 Nm (ST5) to 52 Nm on the ST7.',
        ],
      },
      {
        heading: 'For daily use: Cube Editor Hybrid Pro 360 FE',
        content: [
          'The Cube Editor is the cheapest way in and an [electric city bike](/en/e-bikes/electric-city-bikes/) for the daily commute. Hydraulic Shimano disc brakes (180/180 mm) and the Bosch motor with 45 Nm give safe starts in town. It comes in frame sizes 50, 54, 58 and 62 cm, and the step-through version in 50, 54 and 58 cm. The [size guide](/en/size-guide/) shows which size fits.',
          'At 360 Wh the battery is smaller than on the other models. How capacity affects range is explained in the guide [battery & range](/en/guides/battery-and-range/).',
        ],
      },
      {
        heading: 'For train and car: Cube Fold Hybrid Deluxe 540',
        content: [
          'The Cube Fold Hybrid Deluxe 540 is a folding e-bike with 20-inch wheels for commuters, campers and travellers. The low-maintenance belt suits a bike you carry onto a train, into a car or a flat, because you never touch an oily chain. An integrated rear rack and a front rack are fitted.',
          'More on this bike type is in the guide [buy a folding e-bike](/en/guides/buy-folding-e-bike/) and in the category [electric folding bikes](/en/e-bikes/electric-folding-bikes/).',
        ],
      },
      {
        heading: 'For high mileage: the Stromer speed pedelecs',
        content: [
          'The four Stromer models are speed pedelecs: they assist up to 45 km/h and are type-approved as a light moped (EU L1e-B). In Germany you need an AM driving licence, an insurance plate and a type approval, more in the guide [e-bike laws in Germany](/en/guides/e-bike-laws-germany/). Anyone riding long distances benefits most from the low-maintenance belt.',
          'The ST5 and ST7 also have ABS. Whether a speed pedelec makes sense for you is covered in the guide [buy a speed pedelec](/en/guides/buy-speed-pedelec/), and the selection is under [speed pedelecs](/en/e-bikes/speed-pedelecs/).',
        ],
      },
      {
        heading: 'Chain or belt: how to decide',
        content: [
          'Choose the belt if you ride a lot every day, want to do little tinkering and care about clean clothes. Stay with the chain if you want many gears, spare parts everywhere and a low price: there is no belt model in the shop below €1,999, and cheaper alternatives are shown under [e-bikes under €2,000](/en/e-bikes/under-2000-euro/).',
          'Want to settle the model before buying? Add one of the bikes below to the cart or request a free, non-binding quote. Your 14-day right of withdrawal stays in place, as [returns & withdrawal](/en/returns/) explains.',
        ],
      },
    ],
    products: ['cube-editor-hybrid-pro-360-fe', 'cube-fold-hybrid-deluxe-540', 'stromer-st2'],
    faqDe: [
      ['Wie viele E-Bikes mit Riemenantrieb gibt es im Shop?', 'Sieben: zwei Cube Editor Hybrid Pro 360 FE (Diamant und Trapez), das Cube Fold Hybrid Deluxe 540 und die Stromer ST2, ST3, ST5 und ST7.'],
      ['Was ist der Vorteil eines Riemenantriebs?', 'Er braucht keine Schmierung, ist leise und hinterlässt keinen Ölfilm. Dafür braucht er einen passenden Rahmen und eine Nabenschaltung oder ein Getriebe.'],
      ['Was kostet das günstigste E-Bike mit Riemen?', 'Das Cube Editor Hybrid Pro 360 FE kostet 1.999 €, das teuerste Modell ist der Stromer ST7 für 11.490 €.'],
      ['Gibt es einen Riemen am Falt-E-Bike?', 'Ja, das Cube Fold Hybrid Deluxe 540 hat eine Shimano-Nexus-5-Nabenschaltung mit Gates-CDX-Riemen. Es wiegt laut Produktdaten 25,5 kg.'],
      ['Sind die Stromer normale E-Bikes?', 'Nein, es sind S-Pedelecs mit Unterstützung bis 45 km/h. Du brauchst einen Führerschein der Klasse AM, ein Versicherungskennzeichen und die Betriebserlaubnis.'],
      ['Kann ich ein Rad zurückgeben, wenn es nicht passt?', 'Ja, du hast 14 Tage Widerrufsrecht. Die direkten Kosten der Rücksendung betragen pauschal 79 € innerhalb Deutschlands.'],
    ],
    faqEn: [
      ['How many belt-drive e-bikes does the shop have?', 'Seven: two Cube Editor Hybrid Pro 360 FE (diamond and step-through), the Cube Fold Hybrid Deluxe 540 and the Stromer ST2, ST3, ST5 and ST7.'],
      ['What is the benefit of a belt drive?', 'It needs no lubrication, is quiet and leaves no oil film. In return it needs a suitable frame and a hub gear or gearbox.'],
      ['What does the cheapest belt-drive e-bike cost?', 'The Cube Editor Hybrid Pro 360 FE costs €1,999, and the most expensive model is the Stromer ST7 at €11,490.'],
      ['Is there a belt on the folding e-bike?', 'Yes, the Cube Fold Hybrid Deluxe 540 has a 5-speed Shimano Nexus hub gear with a Gates CDX belt. According to the product data it weighs 25.5 kg.'],
      ['Are the Stromer models normal e-bikes?', 'No, they are speed pedelecs with assistance up to 45 km/h. You need an AM driving licence, an insurance plate and a type approval.'],
      ['Can I return a bike if it does not fit?', 'Yes, you have a 14-day right of withdrawal. The direct cost of the return is a flat €79 within Germany.'],
    ],
    quote: true,
    related: [L.all, L.u2000, L.u3000, L.city, L.folding, L.spedelec, L.bosch, L.cube, L.stromer, L.size, L.returns, L.contact, L.buying, L.motorGuide, L.careGuide, L.commuterGuide, L.foldGuide, L.spedelecGuide, L.lawGuide, L.quoteGuide],
  },
];
