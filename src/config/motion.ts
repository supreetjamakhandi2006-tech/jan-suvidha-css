import leftHandPng from '../assets/left-hand@3x.png'
import leftHandSvg from '../assets/left-hand.svg'
import rightHandPng from '../assets/right-hand@3x.png'
import rightHandSvg from '../assets/right-hand.svg'

export interface Box {
  x: number
  y: number
  w: number
  h: number
}

export interface HandLayer {
  id: 'left' | 'right'
  src: string
  fallbackSrc: string
  /** Rest box in reference px; identical to the SVG viewBox. */
  restBox: Box
  /** Fixed scale origin in reference px (off-screen, near a bottom corner). */
  origin: readonly [x: number, y: number]
}

/** All px values live in the 1026x748 reference frame. */
export const MOTION = {
  referenceWidth: 1026,
  /** The hands are cropped flat here, where the next section's card begins. */
  stageBottom: 544,
  farScale: 0.65,
  approachDuration: 5.2,
  /** Rest hold; approachDuration + restHold = the ~7.3 s loop period. */
  restHold: 2.1,
  /** Approach progress p(tau): 0 at the far pose, 1 at rest. */
  approachCurve: {
    tau: [0, 0.45, 0.85, 1.25, 1.65, 2.05, 2.45, 2.85, 3.25, 3.65, 4.05, 4.45, 4.85, 5.2],
    p: [0, 0.06, 0.195, 0.33, 0.415, 0.5, 0.585, 0.665, 0.74, 0.795, 0.845, 0.9, 0.97, 1],
  },
  hands: [
    {
      id: 'left',
      src: leftHandSvg,
      fallbackSrc: leftHandPng,
      restBox: { x: 27, y: 156, w: 629, h: 394 },
      origin: [-224, 467],
    },
    {
      id: 'right',
      src: rightHandSvg,
      fallbackSrc: rightHandPng,
      restBox: { x: 567, y: 195, w: 440, h: 279 },
      origin: [1242, 501],
    },
  ],
} as const satisfies {
  referenceWidth: number
  stageBottom: number
  farScale: number
  approachDuration: number
  restHold: number
  approachCurve: { tau: readonly number[]; p: readonly number[] }
  hands: readonly HandLayer[]
}

/** Share of the viewport width, as a CSS percentage. */
export const toViewportPercent = (px: number): string =>
  `${(px / MOTION.referenceWidth) * 100}%`

/** The page-space origin expressed relative to the layer's own box. */
export const toLayerOrigin = ({ restBox, origin }: HandLayer): string => {
  const x = ((origin[0] - restBox.x) / restBox.w) * 100
  const y = ((origin[1] - restBox.y) / restBox.h) * 100
  return `${x}% ${y}%`
}
