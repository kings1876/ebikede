/**
 * Hand-written buying notes for the models we feature most in the guides.
 * Every claim comes from the manufacturer figures in the catalogue (motor, battery, brakes, weights,
 * sizes) or from German rules that apply to the vehicle class. No ride-feel or range promises.
 * Order: [German, English].
 */
export interface EditorialNote {
  forWho: [string, string];
  pros: [string, string];
  know: [string, string];
}

export const PRODUCT_EDITORIAL: Record<string, EditorialNote> = {
  'cube-nuride-hybrid-performance-720': {
    forWho: [
      'Für alle, die werktags pendeln und am Wochenende auf Feld- und Waldwegen unterwegs sind und dafür unter 3.000 € bleiben wollen.',
      'For riders who commute on weekdays, head onto field and forest tracks at weekends, and want to stay under €3,000.',
    ],
    pros: [
      '720-Wh-Akku, 12-Gang-Deore-Schaltung und eine Federgabel mit 100 mm Federweg. Die 57-mm-Reifen (Schwalbe Smart Sam) geben auf losem Untergrund mehr Reserve als schmale Citybike-Reifen.',
      'A 720 Wh battery, a 12-speed Deore drivetrain and a suspension fork with 100 mm of travel. The 57 mm Schwalbe Smart Sam tyres give more margin on loose ground than slim city tyres.',
    ],
    know: [
      'Der Bosch Performance Line liefert hier bis 75 Nm. Das Touring Hybrid Pro 800 kostet 300 € mehr und bringt 90 Nm und 80 Wh mehr Akku mit. Erhältlich in 50, 54, 58 und 62 cm.',
      'The Bosch Performance Line delivers up to 75 Nm here. The Touring Hybrid Pro 800 costs €300 more and offers 90 Nm and 80 Wh more battery. Available in 50, 54, 58 and 62 cm.',
    ],
  },
  'cube-touring-hybrid-pro-800': {
    forWho: [
      'Für Vielfahrer mit langem Arbeitsweg oder Radreisende, die den kräftigsten Antrieb der Touring-Reihe wollen.',
      'For high-mileage commuters and touring riders who want the strongest drive in the Touring range.',
    ],
    pros: [
      'Bosch Performance Line PX mit bis zu 90 Nm, 800-Wh-Akku, Shimano-XT-12-Gang und eine einstellbare Luftgabel (SR Suntour NVX-32, 100 mm). Hydraulische Scheibenbremsen mit 180-mm-Scheiben vorn und hinten.',
      'Bosch Performance Line PX with up to 90 Nm, an 800 Wh battery, Shimano XT 12-speed and an adjustable air fork (SR Suntour NVX-32, 100 mm). Hydraulic disc brakes with 180 mm rotors front and rear.',
    ],
    know: [
      'Angezeigt werden die Fahrdaten über das einfache Bosch Intuvia 200 statt des größeren Kiox. Wer weniger ausgeben will, findet im Nuride Performance 720 die kleinere Variante mit 75 Nm.',
      'Ride data runs through the simple Bosch Intuvia 200 rather than the larger Kiox. If you want to spend less, the Nuride Performance 720 is the smaller option with 75 Nm.',
    ],
  },
  'cube-editor-hybrid-one-360-fe-trapez': {
    forWho: [
      'Für den Stadtverkehr mit kurzen bis mittleren Strecken, vor allem wenn du einen tiefen Einstieg brauchst.',
      'For city riding over short to medium distances, especially if you need a low step-through.',
    ],
    pros: [
      'Trapezrahmen zum bequemen Aufsteigen, hydraulische Scheibenbremsen (180 mm), Shimano-Essa-8-Gang und Conti-Contact-Urban-Reifen in 50 mm Breite. Der Bosch-Hub-Line-Antrieb unterstützt mit bis zu 45 Nm.',
      'A step-through frame for easy mounting, hydraulic disc brakes (180 mm), Shimano Essa 8-speed and 50 mm Conti Contact Urban tyres. The Bosch Hub Line drive assists with up to 45 Nm.',
    ],
    know: [
      '360 Wh sind ein kompakter Akku. Für den Alltag in der Stadt reicht das, für lange Touren ist ein Modell mit größerem Akku die bessere Wahl. Es gibt keine Federgabel. Rahmengrößen: 50, 54 und 58 cm.',
      '360 Wh is a compact battery. It suits everyday city use, while long tours call for a model with a bigger battery. There is no suspension fork. Frame sizes: 50, 54 and 58 cm.',
    ],
  },
  'zuendapp-z503-citybike-damen-28': {
    forWho: [
      'Für Einsteigerinnen, die ein E-Citybike mit tiefem Einstieg zum kleinen Budget suchen.',
      'For first-time buyers who want a step-through electric city bike on a small budget.',
    ],
    pros: [
      '537-Wh-Akku bei 1.099 €, rund 22,4 kg laut Hersteller, Wave-Rahmen aus Aluminium und ein Ananda-Display mit Bluetooth und App. Der Frontmotor leistet bis zu 40 Nm.',
      'A 537 Wh battery at €1,099, about 22.4 kg according to the maker, an aluminium wave frame and an Ananda display with Bluetooth and app. The front motor delivers up to 40 Nm.',
    ],
    know: [
      'Gebremst wird mit V-Brakes statt Scheibenbremsen, und die Gabel ist starr. Es gibt eine Rahmengröße (49 cm), prüf sie vor der Bestellung mit dem Größenberater. Zulässiges Gesamtgewicht: 120 kg.',
      'Braking is by V-brakes rather than disc brakes, and the fork is rigid. There is one frame size (49 cm), so check it in the size guide before ordering. Total permissible weight: 120 kg.',
    ],
  },
  'zuendapp-z802-herren-trekkingrad-28-zoll': {
    forWho: [
      'Für alle, die ein E-Bike mit möglichst niedrigem Einstiegspreis ausprobieren wollen, etwa für kurze Alltagswege.',
      'For anyone who wants to try an e-bike at the lowest possible entry price, for example on short everyday trips.',
    ],
    pros: [
      'Mit 649 € das günstigste E-Bike in unserem Sortiment, mit 536-Wh-Akku, 21 Gängen, Federgabel (63 mm) und Aluminium-Diamantrahmen. Rund 23,4 kg laut Hersteller.',
      'At €649 the lowest-priced e-bike we sell, with a 536 Wh battery, 21 gears, a suspension fork (63 mm) and an aluminium diamond frame. About 23.4 kg according to the maker.',
    ],
    know: [
      'Der Hinterradmotor hat 250 W, ein Drehmoment gibt der Hersteller nicht an. Gebremst wird mit V-Brakes. Es gibt nur eine Rahmengröße (48 cm), das Gesamtgewicht ist auf 120 kg begrenzt.',
      'The rear-wheel motor is rated 250 W and the maker does not publish a torque figure. Braking is by V-brakes. Only one frame size (48 cm) is offered, and total weight is limited to 120 kg.',
    ],
  },
  'zuendapp-x900-mountainbike-hardtail': {
    forWho: [
      'Für Waldwege, Schotter und leichte Trails, wenn du Mittelmotor-Kraft ohne Cube-Preis willst.',
      'For forest roads, gravel and light trails when you want mid-motor power without Cube prices.',
    ],
    pros: [
      'Ananda-M100-Mittelmotor mit bis zu 110 Nm, 734-Wh-Akku, hydraulische Shimano-MT200-Scheibenbremsen und eine Federgabel mit 100 mm und Lockout. 27,5-Zoll-Reifen in 2,35". Für 1.899 €.',
      'Ananda M100 mid motor with up to 110 Nm, a 734 Wh battery, Shimano MT200 hydraulic disc brakes and a 100 mm fork with lockout. 27.5-inch tyres at 2.35". For €1,899.',
    ],
    know: [
      'Das ist ein Hardtail mit 10 Gängen, für grobes Gelände ist ein vollgefedertes Modell besser geeignet. Es gibt eine Rahmengröße (46 cm), rund 26,7 kg laut Hersteller, zulässig sind 120 kg.',
      'This is a hardtail with 10 gears; rough terrain suits a full-suspension model better. One frame size (46 cm), about 26.7 kg according to the maker, 120 kg permitted.',
    ],
  },
  'cube-kathmandu-hybrid-45-800': {
    forWho: [
      'Für lange Pendelstrecken, auf denen 25 km/h zu langsam sind und du bis 45 km/h unterstützt werden willst.',
      'For long commutes where 25 km/h is too slow and you want assistance up to 45 km/h.',
    ],
    pros: [
      'Bosch Performance Line Speed mit bis zu 100 Nm, 800-Wh-Akku, Kiox-500-Display, Magura-Gustav-Elite-Bremsen mit ABS (203 mm) und Shimano-XT-LinkGlide mit 11 Gängen. Rund 28,9 kg laut Hersteller.',
      'Bosch Performance Line Speed with up to 100 Nm, an 800 Wh battery, Kiox 500 display, Magura Gustav Elite brakes with ABS (203 mm) and Shimano XT LinkGlide with 11 gears. About 28.9 kg according to the maker.',
    ],
    know: [
      'Als S-Pedelec brauchst du in Deutschland Führerschein AM, Versicherungskennzeichen und Betriebserlaubnis, und innerorts darfst du nicht auf Radwegen fahren. Rahmengrößen: 50, 54, 58 und 62 cm.',
      'As a speed pedelec in Germany you need an AM licence, an insurance plate and a type approval, and inside towns you may not use cycle paths. Frame sizes: 50, 54, 58 and 62 cm.',
    ],
  },
  'zuendapp-longtail-m400-lastenrad-24-zoll': {
    forWho: [
      'Für Familien und Einkäufe, die ein Lastenrad zum niedrigsten Preis im Sortiment suchen.',
      'For families and shopping runs that need a cargo bike at the lowest price we offer.',
    ],
    pros: [
      'Mit 2.999 € das günstigste E-Lastenrad bei uns: Bafang-M400-Mittelmotor mit bis zu 80 Nm, 468-Wh-Akku, hydraulische 160-mm-Scheibenbremsen und 24-Zoll-Räder. Zulässiges Gesamtgewicht 180 kg.',
      'At €2,999 the lowest-priced electric cargo bike we sell: Bafang M400 mid motor with up to 80 Nm, a 468 Wh battery, 160 mm hydraulic disc brakes and 24-inch wheels. Total permissible weight 180 kg.',
    ],
    know: [
      'Die Gabel ist starr und es gibt 7 Gänge. Die Cube-Longtail-Modelle ab 3.899 € bringen 800 Wh und 120 Nm mit. Es gibt eine Rahmengröße (48 cm), das Rad wiegt rund 22,4 kg laut Hersteller.',
      'The fork is rigid and there are 7 gears. The Cube Longtail models from €3,899 offer 800 Wh and 120 Nm. One frame size (48 cm); the bike weighs about 22.4 kg according to the maker.',
    ],
  },
  'cube-longtail-hybrid-800': {
    forWho: [
      'Für den Alltag mit Kindern, Einkauf und Freizeit, wenn das Rad kompakt bleiben soll.',
      'For daily life with children, shopping and leisure when the bike needs to stay compact.',
    ],
    pros: [
      'Bosch Cargo Line mit bis zu 120 Nm, 800-Wh-Akku, Magura-Gustav-PRO-Vierkolbenbremsen (203 mm), Shimano Cues mit 11 Gängen und ein Frontgepäckträger. 26-Zoll-Laufräder mit Schwalbe Motion Pick-Up.',
      'Bosch Cargo Line with up to 120 Nm, an 800 Wh battery, Magura Gustav PRO four-piston brakes (203 mm), Shimano Cues with 11 gears and a front carrier. 26-inch wheels with Schwalbe Motion Pick-Up tyres.',
    ],
    know: [
      'Das Rad gibt es in einer Einheitsgröße. Die Family-Variante kostet 200 € mehr und hat dieselben Eckdaten bei Motor, Akku und Bremsen. Welches Zubehör passt, klären wir gern vorab per Angebotsformular.',
      'The bike comes in one size. The Family variant costs €200 more and shares the same motor, battery and brake figures. We are happy to clarify which accessories fit beforehand via the quote form.',
    ],
  },
  'cube-longtail-hybrid-family-800': {
    forWho: [
      'Für Familien, die ein Longtail mit voller Cargo-Line-Leistung und großem Akku suchen.',
      'For families who want a longtail with full Cargo Line power and a large battery.',
    ],
    pros: [
      'Bosch Cargo Line mit bis zu 120 Nm, 800 Wh, Kiox 500, Shimano Cues mit 11 Gängen und Magura-Gustav-PRO-Vierkolbenbremsen (203 mm) vorn und hinten. Bereifung: Schwalbe Motion Pick-Up.',
      'Bosch Cargo Line with up to 120 Nm, 800 Wh, Kiox 500, Shimano Cues with 11 gears and Magura Gustav PRO four-piston brakes (203 mm) front and rear. Tyres: Schwalbe Motion Pick-Up.',
    ],
    know: [
      'Motor, Akku und Bremsen entsprechen dem Longtail Hybrid 800, das 200 € günstiger ist. Einheitsgröße. Frag uns per Angebotsformular, wenn du Kindersitze oder Zubehör mitbestellen willst.',
      'Motor, battery and brakes match the Longtail Hybrid 800, which is €200 cheaper. One size. Ask us via the quote form if you want to add child seats or accessories.',
    ],
  },
  'cube-cargo-hybrid-comfort-pro-800': {
    forWho: [
      'Für Transport im Alltag, wenn dir Komfort und wenig Wartung wichtiger sind als viele Gänge.',
      'For everyday transport when comfort and low maintenance matter more than many gears.',
    ],
    pros: [
      'Bosch Cargo Line mit bis zu 95 Nm, 800 Wh, Kiox 500, eine Federgabel (SR Suntour Mobie34 Cargo), Shimano-Nexus-5-Gang-Nabenschaltung und hydraulische Shimano-MT520-Scheibenbremsen (180/203 mm).',
      'Bosch Cargo Line with up to 95 Nm, 800 Wh, Kiox 500, a suspension fork (SR Suntour Mobie34 Cargo), a Shimano Nexus 5-speed hub gear and hydraulic Shimano MT520 disc brakes (180/203 mm).',
    ],
    know: [
      'Mit 95 Nm liegt der Motor unter den 120 Nm der Longtail-Modelle, und 5 Gänge bieten weniger Abstufung als 11. Einheitsgröße, Preis 4.499 €.',
      'The motor, at 95 Nm, sits below the 120 Nm of the Longtail models, and 5 gears give less spread than 11. One size, priced at €4,499.',
    ],
  },
  'zuendapp-z101-klapprad-20-zoll': {
    forWho: [
      'Für kleine Wohnungen, Bahn und Kofferraum, wenn du ein Falt-E-Bike zum günstigsten Preis suchst.',
      'For small flats, trains and car boots when you want a folding e-bike at the lowest price.',
    ],
    pros: [
      'Mit 999 € das günstigste Falt-E-Bike im Sortiment: Aluminium-Faltrahmen mit vollintegriertem Akku, Hinterradmotor bis 30 Nm, 6 Gänge und rund 21,1 kg laut Hersteller.',
      'At €999 the lowest-priced folding e-bike we sell: an aluminium folding frame with fully integrated battery, a rear-wheel motor up to 30 Nm, 6 gears and about 21.1 kg according to the maker.',
    ],
    know: [
      'Der Akku hat 270 Wh, das passt zu kurzen Wegen. Gebremst wird mit V-Brakes, zulässig sind 110 kg Gesamtgewicht, und die Rahmenhöhe beträgt 37 cm.',
      'The battery is 270 Wh, which suits short trips. Braking is by V-brakes, total permissible weight is 110 kg, and the frame height is 37 cm.',
    ],
  },
  'zuendapp-zxt20-klapprad-20-zoll': {
    forWho: [
      'Für alle, die ein Faltrad mit tiefem Einstieg und Rücktrittbremse bevorzugen.',
      'For riders who prefer a folding bike with a low step-through and a coaster brake.',
    ],
    pros: [
      'Tiefeinsteiger-Faltrahmen, Bafang-Vorderradmotor bis 38 Nm, mechanische 160-mm-Scheibenbremse vorn plus Rücktrittbremse hinten und breite 2,125"-Reifen. Rund 21 kg laut Hersteller.',
      'A step-through folding frame, a Bafang front-wheel motor up to 38 Nm, a mechanical 160 mm disc brake in front plus a coaster brake behind and wide 2.125" tyres. About 21 kg according to the maker.',
    ],
    know: [
      'Mit 230 Wh ist der Akku der kleinste in dieser Auswahl, und es gibt 3 Gänge. Für hügelige Strecken ist der Zündapp X20 mit Bosch-Mittelmotor die stärkere Wahl. Zulässig sind 120 kg.',
      'At 230 Wh the battery is the smallest in this selection, with 3 gears. For hilly routes the Zündapp X20 with a Bosch mid motor is the stronger choice. 120 kg is permitted.',
    ],
  },
  'zuendapp-x20-faltrad-active-line': {
    forWho: [
      'Für Pendler mit Hügeln auf dem Weg, die ein Faltrad mit Mittelmotor und Nabenschaltung wollen.',
      'For commuters with hills on the route who want a folding bike with a mid motor and hub gear.',
    ],
    pros: [
      'Bosch Active Line Mittelmotor mit bis zu 40 Nm, 400-Wh-Akku, Bosch-Purion-Display, Shimano-Nexus-8-Gang und hydraulische Scheibenbremsen. Einheitsgröße, 2.290 €.',
      'A Bosch Active Line mid motor with up to 40 Nm, a 400 Wh battery, Bosch Purion display, Shimano Nexus 8-speed and hydraulic disc brakes. One size, €2,290.',
    ],
    know: [
      'Der Active Line ist der sanftere Bosch-Antrieb, kräftiger sind die Performance-Motoren in Cube-Modellen. Wer mehr Akku will, findet im Cube Fold Hybrid Deluxe 540 540 Wh, kostet aber 909 € mehr.',
      'The Active Line is the gentler Bosch drive; the Performance motors in Cube models are stronger. If you want more battery, the Cube Fold Hybrid Deluxe 540 offers 540 Wh but costs €909 more.',
    ],
  },
  'cube-fold-hybrid-deluxe-540': {
    forWho: [
      'Für Pendler, Camper und Reisende, die das Rad in Bahn, Auto oder Wohnung mitnehmen.',
      'For commuters, campers and travellers who take the bike on trains, in cars or into flats.',
    ],
    pros: [
      'Bosch Performance Line mit bis zu 75 Nm, 540-Wh-Akku, Nexus-5-Gang mit wartungsarmem Gates-CDX-Riemenantrieb, hydraulische 180-mm-Scheibenbremsen sowie Gepäckträger vorn und hinten. Rund 25,5 kg laut Hersteller.',
      'Bosch Performance Line with up to 75 Nm, a 540 Wh battery, Nexus 5-speed with a low-maintenance Gates CDX belt drive, 180 mm hydraulic disc brakes and carriers front and rear. About 25.5 kg according to the maker.',
    ],
    know: [
      'Mit 3.199 € ist es das teuerste Faltrad in dieser Auswahl und mit 25,5 kg schwerer als die Zündapp-Modelle. Dafür bringt es den größten Akku der Faltrad-Klasse bei uns mit. Einheitsgröße.',
      'At €3,199 it is the priciest folding bike in this selection and, at 25.5 kg, heavier than the Zündapp models. In return it has the largest battery in our folding class. One size.',
    ],
  },
  'zuendapp-z502-citybike-damen-28': {
    forWho: [
      'Für Einsteigerinnen, die das günstigste E-Citybike im Sortiment mit Komfort-Ausstattung suchen.',
      'For first-time buyers who want the lowest-priced e-city bike we sell, with comfort features.',
    ],
    pros: [
      'Für 999 € gibt es einen 522-Wh-Akku, Aluminium-Tiefeinsteiger, eine Federgabel, ein 2,4-Zoll-TFT-Display mit Bluetooth und Fernbedienung sowie Rücktrittbremse. Rund 23,5 kg laut Hersteller.',
      'For €999 you get a 522 Wh battery, an aluminium step-through frame, a suspension fork, a 2.4-inch TFT display with Bluetooth and remote, and a coaster brake. About 23.5 kg according to the maker.',
    ],
    know: [
      'Der Vorderradmotor leistet bis 40 Nm, gebremst wird mit V-Brakes. Eine Rahmengröße (50 cm), zulässig sind 120 kg. Das Z503 kostet 100 € mehr und hat 15 Wh mehr Akku.',
      'The front-wheel motor delivers up to 40 Nm and braking is by V-brakes. One frame size (50 cm), 120 kg permitted. The Z503 costs €100 more and has 15 Wh more battery.',
    ],
  },
  'zuendapp-z901-hollandrad-damen': {
    forWho: [
      'Für aufrechtes Sitzen und entspannte Stadtfahrten mit Mittelmotor.',
      'For upright riding and relaxed city trips with a mid motor.',
    ],
    pros: [
      'Ananda-M80-Mittelmotor mit bis zu 80 Nm, 418-Wh-Akku, Aluminium-Waverahmen, Federgabel (63 mm) und 7 Gänge. 28-Zoll-Räder, rund 23 kg laut Hersteller, 1.699 €.',
      'An Ananda M80 mid motor with up to 80 Nm, a 418 Wh battery, an aluminium wave frame, a 63 mm suspension fork and 7 gears. 28-inch wheels, about 23 kg according to the maker, €1,699.',
    ],
    know: [
      'Gebremst wird mit V-Brakes. Der Mittelmotor ist kräftiger als die Nabenmotoren der Z50x-Reihe, der Akku mit 418 Wh aber kleiner. Eine Rahmengröße (46 cm), zulässig sind 130 kg.',
      'Braking is by V-brakes. The mid motor is stronger than the hub motors in the Z50x range, but the 418 Wh battery is smaller. One frame size (46 cm), 130 kg permitted.',
    ],
  },
  'cube-editor-hybrid-one-360-fe': {
    forWho: [
      'Für Stadtfahrer mit kurzen bis mittleren Wegen, die einen Diamantrahmen bevorzugen.',
      'For city riders on short to medium trips who prefer a diamond frame.',
    ],
    pros: [
      'Bosch Hub Line mit bis zu 45 Nm, hydraulische Shimano-Scheibenbremsen (180 mm), Shimano-Essa-8-Gang und Conti-Contact-Urban-Reifen in 50 mm. Aluminiumrahmen in vier Größen von 50 bis 62 cm.',
      'Bosch Hub Line with up to 45 Nm, Shimano hydraulic disc brakes (180 mm), Shimano Essa 8-speed and 50 mm Conti Contact Urban tyres. An aluminium frame in four sizes from 50 to 62 cm.',
    ],
    know: [
      'Mit 360 Wh ist der Akku kompakt, und es gibt keine Federgabel. Wer mehr Reserve will, findet im Touring Hybrid ONE 600 600 Wh, kostet aber 750 € mehr. Die Trapez-Variante hat einen tieferen Einstieg.',
      'The 360 Wh battery is compact and there is no suspension fork. If you want more reserve, the Touring Hybrid ONE 600 has 600 Wh but costs €750 more. The step-through variant has a lower entry.',
    ],
  },
  'zuendapp-z810-trekkingrad-damen': {
    forWho: [
      'Für Alltag und Touren mit tiefem Einstieg, wenn ein großer Akku und hydraulische Bremsen zum kleinen Preis wichtig sind.',
      'For everyday riding and tours with a low step-through when a big battery and hydraulic brakes at a low price matter.',
    ],
    pros: [
      '550-Wh-Akku, Hinterradmotor mit bis zu 50 Nm, Shimano-MT200-Hydraulikbremsen (160/180 mm), Federgabel mit Lockout und 8 Gänge. Das Display hat Bluetooth und App. Für 1.449 €.',
      'A 550 Wh battery, a rear-wheel motor with up to 50 Nm, Shimano MT200 hydraulic brakes (160/180 mm), a suspension fork with lockout and 8 gears. The display has Bluetooth and an app. For €1,449.',
    ],
    know: [
      'Es gibt eine Rahmengröße (50 cm) und der Hinterradmotor ist kein Mittelmotor, also weniger Bergkraft als bei 80-Nm-Mittelmotoren. Rund 26,5 kg laut Hersteller, zulässig sind 120 kg.',
      'There is one frame size (50 cm), and the rear hub motor is not a mid motor, so it has less hill-climbing strength than the 80 Nm mid motors. About 26.5 kg according to the maker, 120 kg permitted.',
    ],
  },
  'cube-touring-hybrid-one-600-trapez': {
    forWho: [
      'Für Pendler und Tourenfahrer, die einen tiefen Einstieg und mehr Akku als im Citybike wollen.',
      'For commuters and tourers who want a step-through and more battery than a city bike offers.',
    ],
    pros: [
      'Bosch Performance Line mit bis zu 75 Nm, 600-Wh-Akku, Federgabel (SR Suntour X32, 100 mm), hydraulische Scheibenbremsen und breite Schwalbe-Motion-Big-Apple-Reifen (55 mm). Rahmen in 46, 50, 54 und 58 cm.',
      'Bosch Performance Line with up to 75 Nm, a 600 Wh battery, a suspension fork (SR Suntour X32, 100 mm), hydraulic disc brakes and wide Schwalbe Motion Big Apple tyres (55 mm). Frames in 46, 50, 54 and 58 cm.',
    ],
    know: [
      'Der Preis liegt bei 2.599 €. Der Nuride Performance 720 bringt 120 Wh mehr Akku für 100 € Aufpreis, hat aber einen Diamantrahmen ohne tiefen Einstieg.',
      'The price is €2,599. The Nuride Performance 720 adds 120 Wh of battery for €100 more but has a diamond frame without the low step-through.',
    ],
  },
};
