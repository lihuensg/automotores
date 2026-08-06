import { useLayoutEffect, type RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ANIMATION_MEDIA } from '../config/app'

gsap.registerPlugin(ScrollTrigger)

type MotorScrollTimelineOptions = {
  actionsRef: RefObject<HTMLDivElement | null>
  categoryRefs: RefObject<Array<HTMLElement | null>>
  copyRefs: RefObject<Array<HTMLElement | null>>
  glowRef: RefObject<HTMLDivElement | null>
  gridRef: RefObject<HTMLDivElement | null>
  imageRefs: RefObject<Array<HTMLImageElement | null>>
  isReady: boolean
  panelRef: RefObject<HTMLElement | null>
  prefersReducedMotion: boolean
  progressRef: RefObject<HTMLSpanElement | null>
  technicalRefs: RefObject<Array<HTMLLIElement | null>>
  triggerRef: RefObject<HTMLElement | null>
}

export function useMotorScrollTimeline({
  actionsRef,
  categoryRefs,
  copyRefs,
  glowRef,
  gridRef,
  imageRefs,
  isReady,
  panelRef,
  prefersReducedMotion,
  progressRef,
  technicalRefs,
  triggerRef,
}: MotorScrollTimelineOptions) {
  useLayoutEffect(() => {
    const trigger = triggerRef.current
    const images = imageRefs.current.filter(
      (image): image is HTMLImageElement => image !== null,
    )
    const copies = copyRefs.current.filter(
      (copy): copy is HTMLElement => copy !== null,
    )
    const technicalItems = technicalRefs.current.filter(
      (item): item is HTMLLIElement => item !== null,
    )
    const categoryItems = categoryRefs.current.filter(
      (item): item is HTMLElement => item !== null,
    )
    const panel = panelRef.current
    const actions = actionsRef.current
    const progress = progressRef.current
    const glow = glowRef.current
    const grid = gridRef.current

    if (
      !isReady ||
      prefersReducedMotion ||
      !trigger ||
      images.length !== 3 ||
      copies.length !== 3 ||
      technicalItems.length === 0 ||
      categoryItems.length === 0 ||
      !panel ||
      !actions ||
      !progress ||
      !glow ||
      !grid
    ) {
      return
    }

    let refreshFrame = 0
    const compositorTargets = [...images, glow, grid]
    const media = gsap.matchMedia()

    const context = gsap.context(() => {
      media.add(ANIMATION_MEDIA, (mediaContext) => {
      const isLimitedDevice = Boolean(mediaContext.conditions?.mobile)
        || ScrollTrigger.isTouch !== 0
      const transformOrigin = isLimitedDevice ? '36% 56%' : '28% 56%'

      gsap.set(compositorTargets, { willChange: 'opacity, transform' })
      gsap.set(images, {
        autoAlpha: 0,
        scale: 1,
        transformOrigin,
        xPercent: 0,
        yPercent: 0,
      })
      gsap.set(images[0], { autoAlpha: 1 })
      gsap.set(copies, { autoAlpha: 0, y: 18 })
      gsap.set(copies[0], { autoAlpha: 1, y: 0 })
      gsap.set(technicalItems, { autoAlpha: 0, x: -10 })
      gsap.set(panel, { autoAlpha: 0, y: 14 })
      gsap.set(categoryItems, { autoAlpha: 0, y: 10 })
      gsap.set(actions, { autoAlpha: 0, y: 10 })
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
        .to(grid, { duration: 1, xPercent: 1.5 }, 0)
        .to(images[0], { duration: 0.25, scale: 1.085, xPercent: 1.2 }, 0)
        .to(glow, { duration: 0.22, opacity: 0.62, scale: 1.08 }, 0.03)
        .to(copies[0], { autoAlpha: 0, duration: 0.05, y: -18 }, 0.17)
        .fromTo(
          images[1],
          { autoAlpha: 0, scale: 0.955, xPercent: -0.7 },
          { autoAlpha: 1, duration: 0.19, scale: 1.01, xPercent: 0 },
          0.2,
        )
        .to(images[0], { autoAlpha: 0, duration: 0.18 }, 0.2)
        .to(images[1], { duration: 0.28, scale: 1.035, xPercent: -0.35 }, 0.27)
        .to(copies[1], { autoAlpha: 1, duration: 0.06, y: 0 }, 0.25)
        .to(
          technicalItems,
          { autoAlpha: 1, duration: 0.035, stagger: 0.035, x: 0 },
          0.3,
        )
        .to(technicalItems, { autoAlpha: 0, duration: 0.05, x: 8 }, 0.47)
        .to(copies[1], { autoAlpha: 0, duration: 0.06, y: -18 }, 0.49)
        .fromTo(
          images[2],
          { autoAlpha: 0, scale: 0.985, xPercent: 0.45 },
          { autoAlpha: 1, duration: 0.2, scale: 1.015, xPercent: 0 },
          0.5,
        )
        .to(images[1], { autoAlpha: 0, duration: 0.2 }, 0.5)
        .to(glow, { duration: 0.18, opacity: 0.3, scale: 1.18 }, 0.5)
        .to(copies[2], { autoAlpha: 1, duration: 0.06, y: 0 }, 0.57)
        .to(panel, { autoAlpha: 1, duration: 0.06, y: 0 }, 0.62)
        .to(
          categoryItems,
          { autoAlpha: 1, duration: 0.035, stagger: 0.025, y: 0 },
          0.65,
        )
        .to(images[2], { duration: 0.25, scale: 1.045, xPercent: -0.6 }, 0.75)
        .to(copies[2], { autoAlpha: 0, duration: 0.06, y: -18 }, 0.81)
        .to(actions, { autoAlpha: 1, duration: 0.07, y: 0 }, 0.86)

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
    actionsRef,
    categoryRefs,
    copyRefs,
    glowRef,
    gridRef,
    imageRefs,
    isReady,
    panelRef,
    prefersReducedMotion,
    progressRef,
    technicalRefs,
    triggerRef,
  ])
}
