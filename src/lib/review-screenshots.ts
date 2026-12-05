/**
 * Real customer messages (Instagram / WhatsApp screenshots) curated by the client
 * in Canva, 2026-12. Each Canva page was labelled with where it belongs:
 *   skin              -> Brightening & Cleansing Mask page
 *   hair mask         -> Hair Mask & Cocktail page
 *   hair oil          -> Hair Oil page
 *   hair mask & oil   -> Hair Care Kit page
 *   hair & skin       -> home page (general)
 * The Bridal Kit gets none (client's instruction).
 *
 * Files live in public/reviews/<group>-NN.webp (900x1125).
 */

export type ReviewShotGroup = 'home' | 'mask' | 'hair-mask' | 'hair-oil' | 'hair-care-kit'

const COUNTS: Record<ReviewShotGroup, number> = {
  home: 11,
  mask: 15,
  'hair-mask': 7,
  'hair-oil': 6,
  'hair-care-kit': 2,
}

/** Product slug -> screenshot group. Slugs not listed show no screenshots. */
const GROUP_BY_SLUG: Record<string, ReviewShotGroup> = {
  'brightening-cleansing-mask': 'mask',
  'root-revival-hair-mask-cocktail': 'hair-mask',
  'root-revival-hair-oil': 'hair-oil',
  'hair-care-kit': 'hair-care-kit',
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
