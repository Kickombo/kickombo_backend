export interface HeatRules {
  /** Hot-take counts for levels 1, 2 and 3 */
  thresholds: [number, number, number];
  /** Hot takes must be at least this share of all reactions (0-100) */
  minSharePercent: number;
}

/**
 * How hot a kick is, decided by the community (decision K12): 0 none,
 * 1 Hot take, 2 Heating up, 3 On fire. Needs enough hot takes AND enough of
 * the reactions being hot takes, so a big account's every kick doesn't qualify.
 */
export class HeatLevel {
  static of(hotTakes: number, totalReactions: number, rules: HeatRules): number {
    if (!hotTakes || !totalReactions) return 0;
    if ((hotTakes * 100) / totalReactions < rules.minSharePercent) return 0;
    return rules.thresholds.filter((threshold) => hotTakes >= threshold).length;
  }
}
