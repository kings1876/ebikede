import type { Product } from '../types';

/**
 * Per-model buying context computed only from catalogue figures (price, battery, torque, weight, sizes),
 * so every sentence is a fact about this bike's position in its category. Nothing is invented.
 */
export interface InsightAlt {
  slug: string;
  name: string;
  text: string;
}
export interface ProductInsight {
  heading: string;
  paragraphs: string[];
  alts: InsightAlt[];
  altsHeading: string;
}

const CAT_DE: Record<string, [string, string]> = {
  'e-trekkingbikes': ['E-Trekkingbikes', 'E-Trekkingbike'],
  's-pedelecs': ['S-Pedelecs', 'S-Pedelec'],
  'e-mountainbikes-fully': ['vollgefederte E-Mountainbikes', 'vollgefedertes E-Mountainbike'],
  'e-mountainbikes-hardtail': ['E-Mountainbike-Hardtails', 'E-Mountainbike-Hardtail'],
  'e-mountainbikes': ['E-Mountainbikes', 'E-Mountainbike'],
  'e-citybikes': ['E-Citybikes', 'E-Citybike'],
  'e-lastenraeder': ['E-Lastenräder', 'E-Lastenrad'],
  'e-faltraeder': ['E-Falträder', 'E-Faltrad'],
  'e-gravelbikes': ['E-Gravelbikes', 'E-Gravelbike'],
  'e-rennraeder': ['E-Rennräder', 'E-Rennrad'],
};
const CAT_EN: Record<string, [string, string]> = {
  'e-trekkingbikes': ['electric trekking bikes', 'electric trekking bike'],
  's-pedelecs': ['speed pedelecs', 'speed pedelec'],
  'e-mountainbikes-fully': ['full-suspension e-MTBs', 'full-suspension e-MTB'],
  'e-mountainbikes-hardtail': ['hardtail e-MTBs', 'hardtail e-MTB'],
  'e-mountainbikes': ['e-mountain bikes', 'e-mountain bike'],
  'e-citybikes': ['electric city bikes', 'electric city bike'],
  'e-lastenraeder': ['electric cargo bikes', 'electric cargo bike'],
  'e-faltraeder': ['electric folding bikes', 'electric folding bike'],
  'e-gravelbikes': ['electric gravel bikes', 'electric gravel bike'],
  'e-rennraeder': ['electric road bikes', 'electric road bike'],
};

const median = (a: number[]) => {
  const s = [...a].sort((x, y) => x - y);
  const m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};

/** 1 = highest value. Returns [rank, ofTotal] among peers that have the value. */
function rankDesc(p: Product, peers: Product[], get: (x: Product) => number | undefined): [number, number] | null {
  const mine = get(p);
  if (!mine) return null;
  const vals = peers.map(get).filter((v): v is number => !!v);
  if (vals.length < 4) return null;
  return [vals.filter((v) => v > mine).length + 1, vals.length];
}

export function buildProductInsight(p: Product, all: Product[], lang: 'de' | 'en'): ProductInsight | null {
  const de = lang === 'de';
  const peers = all.filter((x) => x.category === p.category);
  if (peers.length < 3) return null;
  const nf = (n: number) => Math.round(n).toLocaleString(de ? 'de-DE' : 'en-GB');
  const eur = (n: number) => (de ? `${nf(n)} €` : `€${nf(n)}`);
  const [catPl, catSg] = (de ? CAT_DE : CAT_EN)[p.category] ?? (de ? ['E-Bikes', 'E-Bike'] : ['e-bikes', 'e-bike']);
  const name = de ? p.name_de : p.name_en;

  const medPrice = median(peers.map((x) => x.price));
  const cheaper = peers.filter((x) => x.price < p.price).length;
  const priceRank = cheaper + 1; // 1 = cheapest
  const n = peers.length;
  const diffPct = Math.round(Math.abs(p.price - medPrice) / medPrice * 100);
  const med = median(peers.map((x) => x.batteryWh).filter(Boolean));

  const paras: string[] = [];

  // 1. Price position
  let pos: string;
  if (priceRank <= Math.ceil(n * 0.15)) {
    pos = de
      ? `Mit ${eur(p.price)} gehört das ${name} zu den günstigsten ${catPl} im Sortiment (Platz ${priceRank} von ${n}, Median ${eur(medPrice)}).`
      : `At ${eur(p.price)} the ${name} is among the lowest-priced ${catPl} we sell (${priceRank} of ${n}, median ${eur(medPrice)}).`;
  } else if (priceRank > n - Math.ceil(n * 0.15)) {
    pos = de
      ? `Mit ${eur(p.price)} liegt das ${name} im oberen Preisbereich unserer ${n} ${catPl} (${n - priceRank + 1 === 1 ? 'das teuerste' : `Platz ${n - priceRank + 1} der teuersten`}, Median ${eur(medPrice)}).`
      : `At ${eur(p.price)} the ${name} sits in the upper price band of our ${n} ${catPl} (${n - priceRank + 1 === 1 ? 'the most expensive' : `price rank ${n - priceRank + 1} from the top`}, median ${eur(medPrice)}).`;
  } else {
    pos = de
      ? `Mit ${eur(p.price)} liegt das ${name} ${diffPct < 5 ? 'direkt am Median' : p.price > medPrice ? `etwa ${diffPct} % über dem Median` : `etwa ${diffPct} % unter dem Median`} von ${eur(medPrice)} unserer ${n} ${catPl}.`
      : `At ${eur(p.price)} the ${name} ${diffPct < 5 ? 'is right at' : p.price > medPrice ? `is about ${diffPct}% above` : `is about ${diffPct}% below`} the median of ${eur(medPrice)} across our ${n} ${catPl}.`;
  }
  paras.push(pos);

  // 2. Battery / torque / weight standing
  const bat = rankDesc(p, peers, (x) => x.batteryWh);
  const tq = rankDesc(p, peers, (x) => x.torqueNm);
  const wt = (() => {
    if (!p.weightKg) return null;
    const vals = peers.map((x) => x.weightKg).filter((v): v is number => !!v);
    if (vals.length < 4) return null;
    return [vals.filter((v) => v < p.weightKg!).length + 1, vals.length] as [number, number];
  })();
  const bits: string[] = [];
  if (bat) {
    const top = bat[0] <= Math.ceil(bat[1] * 0.25);
    bits.push(
      de
        ? `${p.batteryWh} Wh Akku (${top ? `Platz ${bat[0]} von ${bat[1]}` : p.batteryWh >= med ? 'mindestens Mittelfeld' : 'unter dem Median von ' + nf(med) + ' Wh'})`
        : `a ${p.batteryWh} Wh battery (${top ? `rank ${bat[0]} of ${bat[1]}` : p.batteryWh >= med ? 'at or above the middle' : 'below the ' + nf(med) + ' Wh median'})`,
    );
  }
  if (tq) {
    bits.push(
      de
        ? `${p.torqueNm} Nm Drehmoment (Platz ${tq[0]} von ${tq[1]} mit Herstellerangabe)`
        : `${p.torqueNm} Nm of torque (rank ${tq[0]} of ${tq[1]} where the maker publishes it)`,
    );
  }
  if (wt) {
    bits.push(
      de
        ? `${p.weightKg} kg laut Herstellerangabe (Platz ${wt[0]} von ${wt[1]} nach Leichtigkeit)`
        : `${p.weightKg} kg listed weight (rank ${wt[0]} of ${wt[1]} by lightness)`,
    );
  }
  if (bits.length) {
    paras.push(
      de
        ? `Im Vergleich der ${catPl}: ${bits.join(', ')}.`
        : `Among ${catPl}: ${bits.join(', ')}.`,
    );
  }

  // 3. Brand and motor context
  const sameBrand = peers.filter((x) => x.brand === p.brand && x.id !== p.id);
  const sameMotor = peers.filter((x) => x.motor === p.motor);
  const sizeN = p.sizes.length;
  const ctx: string[] = [];
  if (sameBrand.length)
    ctx.push(
      de
        ? `${sameBrand.length} weitere ${p.brand}-Modelle führen wir in dieser Klasse`
        : `we list ${sameBrand.length} other ${p.brand} models in this class`,
    );
  if (p.motor)
    ctx.push(
      de
        ? `${sameMotor.length} von ${n} ${catPl} nutzen einen ${p.motor}-Antrieb`
        : `${sameMotor.length} of ${n} ${catPl} use a ${p.motor} drive`,
    );
  if (sizeN)
    ctx.push(
      de
        ? sizeN === 1 && /einheit/i.test(p.sizes[0]) ? 'es gibt eine Einheitsgröße' : `es ist in ${sizeN} Rahmenvarianten erhältlich`
        : sizeN === 1 && /einheit|one/i.test(p.sizes[0]) ? 'it comes in one size' : `it is offered in ${sizeN} frame options`,
    );
  if (ctx.length) paras.push((de ? 'Einordnung: ' : 'Context: ') + ctx.join(de ? '; ' : '; ') + '.');

  // 4. Money
  const crypto = p.price * 0.9;
  const lease = Math.round(p.price * 0.014);
  let money = de
    ? `Bei Überweisung oder Krypto zahlst du ${eur(crypto)} statt ${eur(p.price)}, das sind ${eur(p.price - crypto)} weniger. Als grobe Leasing-Orientierung liegt die Monatsrate bei etwa ${eur(lease)}.`
    : `Paying by bank transfer or crypto costs ${eur(crypto)} instead of ${eur(p.price)}, a saving of ${eur(p.price - crypto)}. As a rough leasing guide the monthly rate is about ${eur(lease)}.`;
  if (p.isPreviousYear && p.originalPrice && p.originalPrice > p.price) {
    money += de
      ? ` Es ist ein Vorjahresmodell: ${eur(p.originalPrice - p.price)} unter dem ursprünglichen Preis von ${eur(p.originalPrice)}.`
      : ` It is a previous-year model, ${eur(p.originalPrice - p.price)} below its original ${eur(p.originalPrice)}.`;
  }
  paras.push(money);

  // Alternatives: cheaper, more battery for similar money, next step up
  const others = peers.filter((x) => x.id !== p.id);
  const alts: InsightAlt[] = [];
  const used = new Set<string>();
  const add = (x: Product | undefined, text: string) => {
    if (x && !used.has(x.id)) {
      used.add(x.id);
      alts.push({ slug: x.slug, name: de ? x.name_de : x.name_en, text });
    }
  };
  const below = others.filter((x) => x.price < p.price).sort((a, b) => b.price - a.price)[0];
  if (below) {
    const d = p.price - below.price;
    const bd = p.batteryWh - below.batteryWh;
    add(
      below,
      de
        ? `${eur(d)} günstiger${bd > 0 ? `, dafür ${bd} Wh weniger Akku` : bd < 0 ? `, mit ${-bd} Wh mehr Akku` : ', gleiche Akkugröße'}.`
        : `${eur(d)} cheaper${bd > 0 ? `, with ${bd} Wh less battery` : bd < 0 ? `, with ${-bd} Wh more battery` : ', same battery size'}.`,
    );
  }
  const moreBat = others
    .filter((x) => x.batteryWh > p.batteryWh && x.price <= p.price * 1.2)
    .sort((a, b) => b.batteryWh - a.batteryWh || a.price - b.price)[0];
  if (moreBat) {
    const d = moreBat.price - p.price;
    add(
      moreBat,
      de
        ? `${moreBat.batteryWh - p.batteryWh} Wh mehr Akku für ${d >= 0 ? eur(d) + ' Aufpreis' : eur(-d) + ' weniger'}.`
        : `${moreBat.batteryWh - p.batteryWh} Wh more battery for ${d >= 0 ? eur(d) + ' extra' : eur(-d) + ' less'}.`,
    );
  }
  const above = others.filter((x) => x.price > p.price).sort((a, b) => a.price - b.price)[0];
  if (above) {
    const d = above.price - p.price;
    const bd = above.batteryWh - p.batteryWh;
    add(
      above,
      de
        ? `Nächste Preisstufe: ${eur(d)} Aufpreis${bd ? `, ${bd > 0 ? '+' : ''}${bd} Wh Akku` : ', gleiche Akkugröße'}.`
        : `Next price step: ${eur(d)} more${bd ? `, ${bd > 0 ? '+' : ''}${bd} Wh battery` : ', same battery size'}.`,
    );
  }

  return {
    heading: de ? `So ordnet sich das ${name} ein` : `How the ${name} compares`,
    altsHeading: de ? `Alternativen in der Klasse ${catSg}` : `Alternatives in the ${catSg} class`,
    paragraphs: paras,
    alts,
  };
}
