import { useLayoutEffect, type RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ANIMATION_MEDIA } from '../config/app'

gsap.registerPlugin(ScrollTrigger)

type AutomotiveImageSequenceOptions = {
  categoriesRef: RefObject<HTMLElement | null>
  copyRefs: RefObject<Array<HTMLElement | null>>
  glowRef: RefObject<HTMLDivElement | null>
  imageRefs: RefObject<Array<HTMLImageElement | null>>
  isReady: boolean
  prefersReducedMotion: boolean
  progressRef: RefObject<HTMLSpanElement | null>
  triggerRef: RefObject<HTMLElement | null>
}

export function useAutomotiveImageSequence({
  categoriesRef,
  copyRefs,
  glowRef,
  imageRefs,
  isReady,
  prefersReducedMotion,
  progressRef,
  triggerRef,
}: AutomotiveImageSequenceOptions) {
  useLayoutEffect(() => {
    const trigger = triggerRef.current
    const images = imageRefs.current.filter(
      (image): image is HTMLImageElement => image !== null,
    )
    const copies = copyRefs.current.filter(
      (copy): copy is HTMLElement => copy !== null,
    )
    const categories = categoriesRef.current
    const progress = progressRef.current
    const glow = glowRef.current

    if (
      !isReady ||
      prefersReducedMotion ||
      !trigger ||
      images.length !== 3 ||
      copies.length !== 4 ||
      !categories ||
      !progress
    ) {
      return
    }

    let refreshFrame = 0
    const compositorTargets = glow ? [...images, glow] : images
    const media = gsap.matchMedia()

    const context = gsap.context(() => {
      media.add(ANIMATION_MEDIA, (mediaContext) => {
      const isLimitedDevice = Boolean(mediaContext.conditions?.mobile)
        || ScrollTrigger.isTouch !== 0

      gsap.set(compositorTargets, { willChange: 'opacity, transform' })
      gsap.set(images, {
        autoAlpha: 0,
        scale: 1,
        transformOrigin: '36% 55%',
        xPercent: 0,
      })
      gsap.set(images[0], { autoAlpha: 1 })
      gsap.set(copies, { autoAlpha: 0, y: 18 })
      gsap.set(copies[0], { autoAlpha: 1, y: 0 })
      gsap.set(categories, { autoAlpha: 0, y: 12 })
      gsap.set(progress, { scaleY: 0, transformOrigin: 'top center' })

      const timeline = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger,
          start: 'top top',
          end: 'bottom bottom',
          invalidateOnRefresh: true,
          onToggle: (self) => {
            gsap.set(compositorTargets, {
              willChange: self.isActive ? 'opacity, transform' : 'auto',
            })
          },
          scrub: isLimitedDevice ? 0.35 : 0.55,
        },
      })

      timeline
        .to(progress, { duration: 1, scaleY: 1 }, 0)
        .to(images[0], { duration: 0.25, scale: 1.04, xPercent: -0.7 }, 0)
        .to(copies[0], { autoAlpha: 0, duration: 0.05, y: -18 }, 0.18)
        .fromTo(
          images[1],
          { autoAlpha: 0, scale: 1.025, xPercent: 0.35 },
          { autoAlpha: 1, duration: 0.16, scale: 1.015, xPercent: 0 },
          0.2,
        )
        .to(images[0], { autoAlpha: 0, duration: 0.16 }, 0.2)
        .to(images[1], { duration: 0.28, scale: 1.035, xPercent: -0.45 }, 0.25)
        .to(copies[1], { autoAlpha: 1, duration: 0.06, y: 0 }, 0.24)
        .to(copies[1], { autoAlpha: 0, duration: 0.06, y: -18 }, 0.42)
        .fromTo(
          images[2],
          { autoAlpha: 0, scale: 0.99, xPercent: 0.3 },
          { autoAlpha: 1, duration: 0.18, scale: 1.015, xPercent: 0 },
          0.45,
        )
        .to(images[1], { autoAlpha: 0, duration: 0.18 }, 0.45)
        .to(copies[2], { autoAlpha: 1, duration: 0.06, y: 0 }, 0.49)
        .to(copies[2], { autoAlpha: 0, duration: 0.06, y: -18 }, 0.69)
        .to(images[2], { duration: 0.25, scale: 1.055, xPercent: -0.8 }, 0.75)
        .to(copies[3], { autoAlpha: 1, duration: 0.06, y: 0 }, 0.76)
        .to(categories, { autoAlpha: 1, duration: 0.08, y: 0 }, 0.82)

      if (glow) {
        timeline
          .to(glow, { duration: 0.12, opacity: 0.5 }, 0.2)
          .to(glow, { duration: 0.12, opacity: 0.22 }, 0.34)
          .to(glow, { duration: 0.14, opacity: 0.48 }, 0.45)
          .to(glow, { duration: 0.14, opacity: 0.18 }, 0.62)
      }

      window.cancelAnimationFrame(refreshFrame)
      refreshFrame = window.requestAnimationFrame(() => ScrollTrigger.refresh())

      return () => {
        gsap.set(compositorTargets, { willChange: 'auto' })
      }
      })
    }, trigger)

    return () => {
      window.cancelAnimationFrame(refreshFrame)
      media.revert()
      context.revert()
    }
  }, [
    categoriesRef,
    copyRefs,
    glowRef,
    imageRefs,
    isReady,
    prefersReducedMotion,
    progressRef,
    triggerRef,
  ])

}
