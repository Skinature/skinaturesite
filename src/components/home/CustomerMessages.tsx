import ReviewScreenshots from '@/components/reviews/ReviewScreenshots'
import ReviewPanel from '@/components/reviews/ReviewPanel'
import { reviewShots } from '@/lib/review-screenshots'

/**
 * Home page reviews: the client's curated "hair & skin" customer messages
 * (2026-12). Replaces the placeholder ReviewDeck, whose testimonials were
 * invented stand-ins.
 */
export default function CustomerMessages() {
  return (
    <section aria-labelledby="reviews-heading">
      <ReviewPanel
        bleed
        headingId="reviews-heading"
        eyebrow="In Their Words"
        title={
          <>
            Real people. <span className="italic text-gold-600">Real results.</span>
          </>
        }
        text="Unedited messages our customers send us after using Skinature. Tap any message to read it in full."
      >
        <ReviewScreenshots images={reviewShots('home')} subject="Skinature hair and skin care" />
      </ReviewPanel>
    </section>
  )
}
