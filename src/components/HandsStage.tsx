import gsap from 'gsap'
import { useEffect, useRef } from 'react'
import { MOTION, toLayerOrigin, toViewportPercent } from '../config/motion'
import { createMonotoneEase } from '../lib/monotone-ease'

const approachEase = createMonotoneEase(MOTION.approachCurve.tau, MOTION.approachCurve.p)

declare global {
  interface Window {
    /** Dev-only handle for stepping the loop while comparing against reference frames. */
    __handsTimeline?: gsap.core.Timeline
  }
}

export function HandsStage() {
  const stageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return

    const media = gsap.matchMedia()

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const hands = Array.from(stage.querySelectorAll<HTMLImageElement>('[data-hand]'))

      // On repeat the playhead returns to 0, where the "from" value is applied
      // without a tween: that is the single-frame hard cut to the far pose.
      const timeline = gsap
        .timeline({ paused: true, repeat: -1, repeatDelay: MOTION.restHold })
        .fromTo(
          hands,
          { scale: MOTION.farScale },
          { scale: 1, duration: MOTION.approachDuration, ease: approachEase, force3D: true },
        )

      let isOnScreen = false
      const syncPlayback = () => {
        if (isOnScreen && !document.hidden) timeline.play()
        else timeline.pause()
      }

      const observer = new IntersectionObserver(([entry]) => {
        isOnScreen = entry.isIntersecting
        syncPlayback()
      })
      observer.observe(stage)
      document.addEventListener('visibilitychange', syncPlayback)

      if (import.meta.env.DEV) window.__handsTimeline = timeline

      return () => {
        observer.disconnect()
        document.removeEventListener('visibilitychange', syncPlayback)
        if (import.meta.env.DEV) delete window.__handsTimeline
      }
    })

    return () => media.revert()
  }, [])

  return (
    <div
      ref={stageRef}
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-0 h-544 w-full overflow-hidden"
    >
      {MOTION.hands.map((hand) => (
        <img
          key={hand.id}
          data-hand={hand.id}
          src={hand.src}
          alt=""
          draggable={false}
          decoding="async"
          onError={(event) => {
            const image = event.currentTarget
            if (!image.src.endsWith(hand.fallbackSrc)) image.src = hand.fallbackSrc
          }}
          className="absolute block max-w-none select-none will-change-transform"
          style={{
            left: toViewportPercent(hand.restBox.x),
            top: `calc(var(--spacing) * ${hand.restBox.y})`,
            width: toViewportPercent(hand.restBox.w),
            height: `calc(var(--spacing) * ${hand.restBox.h})`,
            transformOrigin: toLayerOrigin(hand),
            transform: 'translateZ(0)',
          }}
        />
      ))}
    </div>
  )
}
