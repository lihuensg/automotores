import { useRef } from 'react'
import { useAutomotiveImageSequence } from '../../hooks/useAutomotiveImageSequence'
import { useImageReadiness } from '../../hooks/useImageReadiness'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { AutomotiveCategories } from './AutomotiveCategories'
import { AutomotiveCopy } from './AutomotiveCopy'
import { AutomotiveLoader } from './AutomotiveLoader'
import { AutomotiveScene } from './AutomotiveScene'
import './automotive-scroll-hero.css'

export function AutomotiveScrollHero() {
  const sectionRef = useRef<HTMLElement>(null)
  const imageRefs = useRef<Array<HTMLImageElement | null>>([])
  const copyRefs = useRef<Array<HTMLElement | null>>([])
  const categoriesRef = useRef<HTMLElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLSpanElement>(null)
  const prefersReducedMotion = useReducedMotion()
  const { hasError, isReady } = useImageReadiness(imageRefs, 3)

  useAutomotiveImageSequence({
    categoriesRef,
    copyRefs,
    glowRef,
    imageRefs,
    isReady,
    prefersReducedMotion,
    progressRef,
    triggerRef: sectionRef,
  })

  return (
    <section
      className="automotive-hero"
      data-error={hasError || undefined}
      data-ready={isReady || undefined}
      data-reduced-motion={prefersReducedMotion || undefined}
      id="top"
      ref={sectionRef}
    >
      <div className="automotive-hero__sticky">
        <header className="automotive-header">
          <a href="#top" aria-label="Volver al inicio">
            MOTIVE<span>_LAB</span>
          </a>
          <p>Arquitectura automotriz · 03</p>
        </header>

        <AutomotiveScene glowRef={glowRef} imageRefs={imageRefs} />
        <AutomotiveLoader hasError={hasError} isReady={isReady} />

        <div className="automotive-interface">
          <AutomotiveCopy copyRefs={copyRefs} />
          <AutomotiveCategories categoriesRef={categoriesRef} />

          {!prefersReducedMotion && (
            <>
              <div className="automotive-progress" aria-hidden="true">
                <span>01</span>
                <i>
                  <span ref={progressRef} />
                </i>
                <span>04</span>
              </div>
              <div className="automotive-hint" aria-hidden="true">
                <span>Deslizá para explorar</span>
                <i />
              </div>
            </>
          )}
        </div>
      </div>
      <span className="automotive-systems-anchor" id="systems" aria-hidden="true" />
    </section>
  )
}
