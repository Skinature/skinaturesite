'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import Lenis from 'lenis'

declare global {
  interface Window {
    __lenis?: Lenis
  }
}

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const firstRender = useRef(true)
  const backOrForward = useRef(false)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
    })

    window.__lenis = lenis

    let rafId: number

    function raf(time: number) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }

    rafId = requestAnimationFrame(raf)

    const onPopState = () => {
      backOrForward.current = true
    }
    window.addEventListener('popstate', onPopState)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('popstate', onPopState)
      lenis.destroy()
      delete window.__lenis
    }
  }, [])

  // Every new page opens at the top. Without this, a click made while a wheel
  // scroll was still gliding (duration 1.2s) let Lenis finish that glide on the
  // NEW page, so it opened part way down. Back/forward keeps the browser's
  // restored position; only the leftover glide is cancelled there.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    const lenis = window.__lenis
    if (backOrForward.current) {
      backOrForward.current = false
      lenis?.scrollTo(window.scrollY, { immediate: true, force: true })
      return
    }
    window.scrollTo(0, 0)
    lenis?.scrollTo(0, { immediate: true, force: true })
  }, [pathname])

  return <>{children}</>
}
