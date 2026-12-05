import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/**
 * The dark forest surface the customer message screenshots sit on: soft gold
 * and sage glows, an oversized quote mark, a centred heading. `bleed` makes it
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
        'relative overflow-hidden bg-forest-950 text-cream',
        bleed ? 'py-12 md:py-16' : 'rounded-[2rem] py-9 md:py-11'
      )}
    >
      {/* Glows + grain-free texture, purely decorative */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 55% at 85% 0%, rgba(197,160,89,0.22), transparent 70%), radial-gradient(55% 60% at 5% 100%, rgba(92,107,79,0.55), transparent 70%)',
        }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 left-4 md:left-12 font-serif text-[16rem] md:text-[22rem] leading-none text-gold-500/10 select-none"
      >
        &ldquo;
      </span>

      <div className={cn('relative mx-auto px-6', bleed ? 'max-w-7xl' : 'max-w-none md:px-12')}>
        <div className="max-w-2xl mx-auto text-center mb-4 md:mb-6">
          <span className="inline-flex items-center gap-3 text-gold-400 uppercase tracking-[0.25em] text-xs font-bold mb-4">
            <span className="h-px w-8 bg-gold-500/60" aria-hidden="true" />
            {eyebrow}
            <span className="h-px w-8 bg-gold-500/60" aria-hidden="true" />
          </span>
          <Heading
            id={headingId}
            className={cn(
              'font-serif text-cream leading-tight mb-4',
              bleed ? 'text-4xl md:text-6xl' : 'text-3xl md:text-4xl'
            )}
          >
            {title}
          </Heading>
          <p className="text-cream/70 text-base md:text-lg leading-relaxed">{text}</p>
        </div>
        {children}
      </div>
    </div>
  )
}
