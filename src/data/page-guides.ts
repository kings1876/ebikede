import { GUIDES, type GuideArticle } from './guides';

/**
 * Which guides to link from a category, landing or brand page. Category pages are linked from every page of the
 * site, the guides only from a handful, so these links pass that weight on to the guides that already show up
 * in Search Console for the matching queries (insurance, commuting, speed pedelecs, women's bikes).
 */
interface Criteria {
  category?: string;
  gender?: string;
  brand?: string;
  priceMax?: number;
}

const BY_CATEGORY: Record<string, string[]> = {
  'e-citybikes': ['e-citybike-kaufen', 'e-bike-rahmengroesse-bestellen', 'e-bike-pendler-kaufen'],
  'e-trekkingbikes': ['trekking-e-bike-kaufen', 'e-bike-bis-150-kg-bestellen', 'e-bike-800-wh-akku', 'xxl-e-bike-grosse-menschen', 'e-bike-pendler-kaufen'],
  'e-mountainbikes': ['e-mountainbike-kaufen', 'fully-oder-hardtail'],
  'e-mountainbikes-fully': ['e-mountainbike-kaufen', 'fully-oder-hardtail', 'e-bike-800-wh-akku', 'e-bike-yamaha-motor', 'bosch-oder-yamaha-motor', 'cube-oder-haibike', 'e-bike-bis-4000-euro'],
  'e-mountainbikes-hardtail': ['e-mountainbike-kaufen', 'fully-oder-hardtail', 'xxl-e-bike-grosse-menschen'],
  's-pedelecs': ['s-pedelec-kaufen', 'e-bike-riemenantrieb', 'e-bike-recht'],
  'e-faltraeder': ['e-faltrad-kaufen', 'e-bike-riemenantrieb'],
  'e-lastenraeder': ['e-lastenrad-kaufen'],
  'e-gravelbikes': ['e-gravelbike-e-rennrad', 'e-bike-akku-reichweite'],
  'e-rennraeder': ['e-gravelbike-e-rennrad', 'e-bike-akku-reichweite'],
};
const BY_GENDER: Record<string, string> = { damen: 'e-bike-damen-kaufen', herren: 'e-bike-herren-kaufen' };
const BY_ID: Record<string, string[]> = {
  pendler: ['e-bike-pendler-kaufen'],
  tiefeinsteiger: ['e-bike-senioren', 'e-bike-damen-kaufen'],
  'unter-1000-euro': ['e-bike-guenstig-kaufen'],
  'unter-1500-euro': ['e-bike-guenstig-kaufen'],
  'unter-2000-euro': ['e-bike-guenstig-kaufen'],
  'unter-3000-euro': ['beste-e-bikes-unter-3000-euro', 'e-bike-guenstig-kaufen'],
  'antrieb-bosch': ['e-bike-motor-mittelmotor-nabenmotor'],
  'antrieb-yamaha': ['e-bike-yamaha-motor', 'bosch-oder-yamaha-motor', 'e-bike-motor-mittelmotor-nabenmotor'],
  'antrieb-bafang': ['e-bike-motor-mittelmotor-nabenmotor'],
  'antrieb-fazua': ['e-bike-motor-mittelmotor-nabenmotor'],
  'antrieb-brose': ['e-bike-motor-mittelmotor-nabenmotor'],
};

/** Up to four guides: the topical ones first, then insurance and the brand comparison as fillers. */
export function guidesForPage(routeId: string | undefined, fc: Criteria | undefined, brandPage: boolean): GuideArticle[] {
  const ids: string[] = [];
  if (routeId && BY_ID[routeId]) ids.push(...BY_ID[routeId]);
  if (fc?.category && BY_CATEGORY[fc.category]) ids.push(...BY_CATEGORY[fc.category]);
  if (fc?.gender && BY_GENDER[fc.gender]) ids.push(BY_GENDER[fc.gender]);
  if (fc?.priceMax && fc.priceMax <= 3000) ids.push('e-bike-guenstig-kaufen');
  if (brandPage || fc?.brand) ids.push('beste-e-bike-marken');
  ids.push('e-bike-versicherung', 'beste-e-bike-marken', 'e-bike-kaufberatung');
  const out: GuideArticle[] = [];
  for (const id of new Set(ids)) {
    const g = GUIDES.find((x) => x.slugDe === id);
    if (g) out.push(g);
    if (out.length === 4) break;
  }
  return out;
}
