/**
 * Real customer messages (Instagram / WhatsApp screenshots) curated by the client
 * in Canva, 2026-12. Second arrangement (2026-12-08): each Canva page is labelled
 * with the page it belongs on, in the order the client set:
 *   Home Page  -> home page (20)
 *   Face Mask  -> Brightening & Cleansing Mask page (39; page 44 repeated page 22)
 *   Hair Mask  -> Hair Mask & Cocktail page (18)
 *   Hair Oil   -> Hair Oil page (15; page 87 repeated 81, page 93 repeated 79)
 * The Hair Care Kit and Bridal Kit get none (client's instruction).
 *
 * Files live in public/reviews/<group>-NN.webp (900x1125), NN = Canva page order, repeats dropped.
 */

export type ReviewShotGroup = 'home' | 'mask' | 'hair-mask' | 'hair-oil'

const COUNTS: Record<ReviewShotGroup, number> = {
  home: 20,
  mask: 39,
  'hair-mask': 18,
  'hair-oil': 15,
}

/** Product slug -> screenshot group. Slugs not listed show no screenshots. */
const GROUP_BY_SLUG: Record<string, ReviewShotGroup> = {
  'brightening-cleansing-mask': 'mask',
  'root-revival-hair-mask-cocktail': 'hair-mask',
  'root-revival-hair-oil': 'hair-oil',
}

export function reviewShots(group: ReviewShotGroup): string[] {
  return Array.from(
    { length: COUNTS[group] },
    (_, i) => `/reviews/${group}-${String(i + 1).padStart(2, '0')}.webp`
  )
}

export function reviewShotsForProduct(slug: string): string[] {
  const group = GROUP_BY_SLUG[slug]
  return group ? reviewShots(group) : []
}
