'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, Quote, X } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * A swipeable row of real customer message screenshots. Tapping one opens it
 * full size. The viewer is portalled to <body> so no animated ancestor can trap
 * its fixed positioning (see the CSS gotcha in CLAUDE.md).
 */
export default function ReviewScreenshots({
  images,
  subject,
}: {
  images: string[]
  /** What the messages are about, for alt text: "Skinature" or a product name. */
  subject: string
}) {
  const rowRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState<number | null>(null)

  const scrollRow = (dir: 1 | -1) => {
    const row = rowRef.current
    if (row) row.scrollBy({ left: dir * row.clientWidth * 0.8, behavior: 'smooth' })
  }

  const step = useCallback(
    (dir: 1 | -1) =>
      setOpen((i) => (i === null ? i : (i + dir + images.length) % images.length)),
    [images.length]
  )

  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null)
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, step])

  if (images.length === 0) return null

  return (
    <div className="relative">
      <div
        ref={rowRef}
        className="flex gap-5 md:gap-7 overflow-x-auto snap-x snap-mandatory scroll-smooth pt-8 pb-6 -mx-6 px-6 md:mx-0 md:px-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:[mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]"
      >
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setOpen(i)}
            aria-label={`Open customer message ${i + 1} of ${images.length}`}
            className={cn(
              'group relative shrink-0 snap-center w-[72vw] max-w-[290px] sm:w-[260px] md:w-[290px] p-2 rounded-[1.75rem] bg-white shadow-[0_22px_45px_-22px_rgba(42,62,44,0.45)] ring-1 ring-forest-900/5 transition-transform duration-500 ease-out hover:rotate-0 hover:-translate-y-2 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-600',
              i % 2 === 0 ? '-rotate-[1.5deg]' : 'rotate-[1.5deg]'
            )}
          >
            {/* The frame has the screenshots' own 4:5 shape and the image is
                contained, so every screenshot shows whole, never cropped. */}
            <span className="relative block aspect-[4/5] rounded-[1.3rem] overflow-hidden bg-white">
              <Image
                src={src}
                alt={`Customer message about ${subject}, screenshot ${i + 1}`}
                fill
                sizes="(max-width: 640px) 72vw, 290px"
                className="object-contain"
              />
            </span>
            <span className="absolute -top-6 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-gold-500 text-forest-950 flex items-center justify-center shadow-md" aria-hidden="true">
              <Quote size={15} fill="currentColor" strokeWidth={0} />
            </span>
          </button>
        ))}
      </div>

      {images.length > 1 && (
        <div className="flex items-center justify-center gap-4 mt-1">
          <button
            type="button"
            onClick={() => scrollRow(-1)}
            aria-label="Previous messages"
            className="w-12 h-12 rounded-full bg-forest-900 text-gold-300 flex items-center justify-center shadow-lg hover:bg-gold-500 hover:text-forest-950 hover:scale-110 active:scale-95 transition"
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollRow(1)}
            aria-label="More messages"
            className="w-12 h-12 rounded-full bg-forest-900 text-gold-300 flex items-center justify-center shadow-lg hover:bg-gold-500 hover:text-forest-950 hover:scale-110 active:scale-95 transition"
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      )}

      {open !== null &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Customer message"
            className="fixed inset-0 z-[200] bg-forest-900/90 flex items-center justify-center p-4"
            onClick={() => setOpen(null)}
          >
            <button
              type="button"
              onClick={() => setOpen(null)}
              aria-label="Close"
              className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-white/25 transition-colors"
            >
              <X size={20} aria-hidden="true" />
            </button>
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    step(-1)
                  }}
                  aria-label="Previous message"
                  className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-white/25 transition-colors"
                >
                  <ChevronLeft size={22} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    step(1)
                  }}
                  aria-label="Next message"
                  className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-white/25 transition-colors"
                >
                  <ChevronRight size={22} aria-hidden="true" />
                </button>
              </>
            )}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={images[open]}
              alt={`Customer message about ${subject}, screenshot ${open + 1}`}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] max-w-full w-auto rounded-2xl shadow-2xl"
            />
          </div>,
          document.body
        )}
    </div>
  )
}
