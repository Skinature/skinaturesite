import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/**
 * The light, warm surface the customer message screenshots sit on (cream to
 * sand, soft gold glows, a faint oversized quote mark, a centred
 * heading). Was dark forest until 2026-12-08; the developer asked for a lighter
 * look that sits with the rest of the site. `bleed` makes it
 * a full-width page section (home); otherwise it is a rounded panel (product page).
 */
export default function ReviewPanel({
  eyebrow,
  title,
  text,
  headingId,
  bleed = false,
  children,
}: {
  eyebrow: string
  title: ReactNode
  text: string
  headingId?: string
  bleed?: boolean
  children: ReactNode
}) {
  const Heading = bleed ? 'h2' : 'h3'
  return (
    <div
      className={cn(
        'relative overflow-hidden bg-gold-100 text-forest-900',
        bleed ? 'py-12 md:py-16' : 'rounded-[2rem] py-9 md:py-11 border border-gold-500/20'
      )}
    >
      {/* Glows + grain-free texture, purely decorative */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(55% 60% at 88% 0%, rgba(197,160,89,0.16), transparent 70%), radial-gradient(50% 55% at 8% 100%, rgba(197,160,89,0.10), transparent 70%), linear-gradient(180deg, #FBF7EC 0%, #F4EBD9 100%)',
        }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 left-4 md:left-12 font-serif text-[16rem] md:text-[22rem] leading-none text-gold-500/15 select-none"
      >
        &ldquo;
      </span>

      <div className={cn('relative mx-auto px-6', bleed ? 'max-w-7xl' : 'max-w-none md:px-12')}>
        <div className="max-w-2xl mx-auto text-center mb-4 md:mb-6">
          <span className="inline-flex items-center gap-3 text-gold-600 uppercase tracking-[0.25em] text-xs font-bold mb-4">
            <span className="h-px w-8 bg-gold-500/60" aria-hidden="true" />
            {eyebrow}
            <span className="h-px w-8 bg-gold-500/60" aria-hidden="true" />
          </span>
          <Heading
            id={headingId}
            className={cn(
              'font-serif text-forest-900 leading-tight mb-4',
              bleed ? 'text-4xl md:text-6xl' : 'text-3xl md:text-4xl'
            )}
          >
            {title}
          </Heading>
          <p className="text-forest-800/80 text-base md:text-lg leading-relaxed">{text}</p>
        </div>
        {children}
      </div>
    </div>
  )
}
