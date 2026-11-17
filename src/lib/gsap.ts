import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)

/** Animações só correm quando o utilizador não pediu menos movimento. */
export const NO_REDUCED_MOTION = '(prefers-reduced-motion: no-preference)'

export { gsap, ScrollTrigger, useGSAP }
