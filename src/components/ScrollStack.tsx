'use client'

import React, { useLayoutEffect, useRef, useCallback } from 'react'
import type { ReactNode } from 'react'

export interface ScrollStackItemProps {
  itemClassName?: string
  children: ReactNode
}

export const ScrollStackItem: React.FC<ScrollStackItemProps> = ({ children, itemClassName = '' }) => (
  <div
    className={`scroll-stack-card relative w-full box-border origin-top will-change-transform ${itemClassName}`.trim()}
    style={{
      backfaceVisibility: 'hidden',
      transformStyle: 'preserve-3d',
    }}
  >
    {children}
  </div>
)

interface Transform {
  translateY: number
  scale: number
  rotation: number
  blur: number
}

interface ScrollStackProps {
  className?: string
  children: ReactNode
  itemDistance?: number
  itemScale?: number
  itemStackDistance?: number
  stackPosition?: string
  scaleEndPosition?: string
  baseScale?: number
  rotationAmount?: number
  blurAmount?: number
  onStackComplete?: () => void
}

/**
 * Self-driven, window-scroll ScrollStack.
 *
 * This component spawns NO smooth-scroll engine of its own. It reads
 * `window.scrollY` once per animation frame and applies translate3d + scale
 * (+ optional rotation) to each card, so it simply rides whatever scroll the
 * page already has (native window scroll here). That means it can never fight
 * the site's existing GSAP ScrollTrigger animations — there is exactly one
 * scroll engine on the page.
 *
 * Card layout offsets are CACHED (cumulative offsetTop up the offsetParent
 * chain — transform-independent) on mount, on resize and after fonts load, so
 * the per-frame loop never touches layout. The rAF loop only runs while the
 * stack is on screen (IntersectionObserver).
 */
const ScrollStack: React.FC<ScrollStackProps> = ({
  children,
  className = '',
  itemDistance = 88,
  itemScale = 0.02,
  itemStackDistance = 26,
  stackPosition = '20%',
  scaleEndPosition = '10%',
  baseScale = 0.88,
  rotationAmount = 0,
  blurAmount = 0,
  onStackComplete,
}) => {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const stackCompletedRef = useRef(false)
  const rafRef = useRef<number | null>(null)
  const runningRef = useRef(false)
  const cardsRef = useRef<HTMLElement[]>([])
  const cardOffsetsRef = useRef<number[]>([])
  const endOffsetRef = useRef(0)
  const lastScrollYRef = useRef(-1)
  const lastTransformsRef = useRef(new Map<number, Transform>())

  const calculateProgress = useCallback((scrollTop: number, start: number, end: number) => {
    if (end <= start) return scrollTop >= end ? 1 : 0
    if (scrollTop < start) return 0
    if (scrollTop > end) return 1
    return (scrollTop - start) / (end - start)
  }, [])

  const parsePercentage = useCallback((value: string | number, containerHeight: number) => {
    if (typeof value === 'string' && value.includes('%')) {
      return (parseFloat(value) / 100) * containerHeight
    }
    return parseFloat(value as string)
  }, [])

  // Transform-independent vertical offset: walk the offsetParent chain.
  // CSS transforms (which we apply every frame) do NOT change offsetTop, so
  // this stays stable no matter how the cards are translated/scaled.
  const cumulativeOffsetTop = useCallback((element: HTMLElement) => {
    let top = 0
    let el: HTMLElement | null = element
    while (el) {
      top += el.offsetTop
      el = el.offsetParent as HTMLElement | null
    }
    return top
  }, [])

  // Measure & cache every card's offset (plus the end spacer). Called on mount,
  // on resize, and after document.fonts.ready — never inside the rAF loop.
  const measure = useCallback(() => {
    cardOffsetsRef.current = cardsRef.current.map((c) => cumulativeOffsetTop(c))
    const endEl = document.querySelector('.scroll-stack-end') as HTMLElement | null
    endOffsetRef.current = endEl ? cumulativeOffsetTop(endEl) : 0
    lastScrollYRef.current = -1 // force a redraw on next frame
  }, [cumulativeOffsetTop])

  const updateCardTransforms = useCallback(() => {
    const cards = cardsRef.current
    if (!cards.length) return

    const scrollTop = window.scrollY
    const containerHeight = window.innerHeight
    const stackPositionPx = parsePercentage(stackPosition, containerHeight)
    const scaleEndPositionPx = parsePercentage(scaleEndPosition, containerHeight)
    const endElementTop = endOffsetRef.current
    const pinEnd = endElementTop - containerHeight / 2

    cards.forEach((card, i) => {
      const cardTop = cardOffsetsRef.current[i] ?? 0
      const triggerStart = cardTop - stackPositionPx - itemStackDistance * i
      const triggerEnd = cardTop - scaleEndPositionPx
      const pinStart = triggerStart

      const scaleProgress = calculateProgress(scrollTop, triggerStart, triggerEnd)
      const targetScale = baseScale + i * itemScale
      const scale = 1 - scaleProgress * (1 - targetScale)
      const rotation = rotationAmount ? i * rotationAmount * scaleProgress : 0

      let blur = 0
      if (blurAmount) {
        let topCardIndex = 0
        for (let j = 0; j < cards.length; j++) {
          const jTriggerStart =
            (cardOffsetsRef.current[j] ?? 0) - stackPositionPx - itemStackDistance * j
          if (scrollTop >= jTriggerStart) topCardIndex = j
        }
        if (i < topCardIndex) blur = Math.max(0, (topCardIndex - i) * blurAmount)
      }

      let translateY = 0
      const isPinned = scrollTop >= pinStart && scrollTop <= pinEnd
      if (isPinned) {
        translateY = scrollTop - cardTop + stackPositionPx + itemStackDistance * i
      } else if (scrollTop > pinEnd) {
        translateY = pinEnd - cardTop + stackPositionPx + itemStackDistance * i
      }

      const newTransform: Transform = {
        translateY: Math.round(translateY * 100) / 100,
        scale: Math.round(scale * 1000) / 1000,
        rotation: Math.round(rotation * 100) / 100,
        blur: Math.round(blur * 100) / 100,
      }

      const last = lastTransformsRef.current.get(i)
      const hasChanged =
        !last ||
        Math.abs(last.translateY - newTransform.translateY) > 0.1 ||
        Math.abs(last.scale - newTransform.scale) > 0.001 ||
        Math.abs(last.rotation - newTransform.rotation) > 0.1 ||
        Math.abs(last.blur - newTransform.blur) > 0.1

      if (hasChanged) {
        card.style.transform = `translate3d(0, ${newTransform.translateY}px, 0) scale(${newTransform.scale}) rotate(${newTransform.rotation}deg)`
        card.style.filter = newTransform.blur > 0 ? `blur(${newTransform.blur}px)` : ''
        lastTransformsRef.current.set(i, newTransform)
      }

      if (i === cards.length - 1) {
        const inView = scrollTop >= pinStart && scrollTop <= pinEnd
        if (inView && !stackCompletedRef.current) {
          stackCompletedRef.current = true
          onStackComplete?.()
        } else if (!inView && stackCompletedRef.current) {
          stackCompletedRef.current = false
        }
      }
    })
  }, [
    itemStackDistance,
    stackPosition,
    scaleEndPosition,
    baseScale,
    itemScale,
    rotationAmount,
    blurAmount,
    onStackComplete,
    calculateProgress,
    parsePercentage,
  ])

  // Single rAF loop. Reads window.scrollY each frame; skips the DOM work
  // entirely when the page hasn't scrolled since the last frame.
  const tick = useCallback(() => {
    if (!runningRef.current) return
    if (window.scrollY !== lastScrollYRef.current) {
      lastScrollYRef.current = window.scrollY
      updateCardTransforms()
    }
    rafRef.current = requestAnimationFrame(tick)
  }, [updateCardTransforms])

  const startLoop = useCallback(() => {
    if (runningRef.current) return
    runningRef.current = true
    lastScrollYRef.current = -1
    rafRef.current = requestAnimationFrame(tick)
  }, [tick])

  const stopLoop = useCallback(() => {
    runningRef.current = false
    if (rafRef.current != null) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
  }, [])

  useLayoutEffect(() => {
    const scroller = scrollerRef.current
    if (!scroller) return

    const cards = Array.from(
      scroller.querySelectorAll('.scroll-stack-card')
    ) as HTMLElement[]
    cardsRef.current = cards
    const transformsCache = lastTransformsRef.current

    cards.forEach((card, i) => {
      if (i < cards.length - 1) card.style.marginBottom = `${itemDistance}px`
      card.style.willChange = 'transform, filter'
      card.style.transformOrigin = 'top center'
      card.style.backfaceVisibility = 'hidden'
      // Later cards paint above earlier ones, so the currently-pinned (front)
      // card always sits on top and fully occludes the stack behind it.
      card.style.zIndex = String(i + 1)
    })

    measure()
    updateCardTransforms()

    // Re-measure once webfonts settle (they shift card heights/offsets).
    let cancelled = false
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) measure()
      })
    }

    const onResize = () => measure()
    window.addEventListener('resize', onResize)

    // Only run the rAF loop while the section is near/on screen.
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) startLoop()
        else stopLoop()
      },
      { rootMargin: '300px 0px 300px 0px' }
    )
    io.observe(scroller)

    return () => {
      cancelled = true
      io.disconnect()
      window.removeEventListener('resize', onResize)
      stopLoop()
      stackCompletedRef.current = false
      cardsRef.current = []
      transformsCache.clear()
    }
  }, [
    itemDistance,
    itemScale,
    itemStackDistance,
    stackPosition,
    scaleEndPosition,
    baseScale,
    rotationAmount,
    blurAmount,
    onStackComplete,
    measure,
    updateCardTransforms,
    startLoop,
    stopLoop,
  ])

  // The wrapper must NOT be a scroll container (no fixed height, no overflow)
  // or it would spawn the nested scrollbars. Cards live in normal document
  // flow; the parent section owns max-width + horizontal padding.
  return (
    <div className={`relative w-full ${className}`.trim()} ref={scrollerRef}>
      <div className="scroll-stack-inner pt-[6vh]">
        {children}
        {/* Spacer so the last card pins and releases cleanly with no big gap. */}
        <div className="scroll-stack-end w-full" style={{ height: '55vh' }} />
      </div>
    </div>
  )
}

export default ScrollStack
