import { useRef } from 'react'
import type { VehicleSystem } from '../../../data/vehicleSystems'
import { useImageReadiness } from '../../../hooks/useImageReadiness'
import { useMotorScrollTimeline } from '../../../hooks/useMotorScrollTimeline'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import { MotorCategoriesPanel } from './MotorCategoriesPanel'
import { MotorCopy } from './MotorCopy'
import { MotorLoader } from './MotorLoader'
import { MotorProgressIndicator } from './MotorProgressIndicator'
import { MotorScene } from './MotorScene'
import './motor-system-section.css'

type MotorSystemSectionProps = {
  onCategorySelect: (categoryId: string) => void
  selectedCategoryId: string
  system: VehicleSystem
}

export function MotorSystemSection({
  onCategorySelect,
  selectedCategoryId,
  system,
}: MotorSystemSectionProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const imageRefs = useRef<Array<HTMLImageElement | null>>([])
  const copyRefs = useRef<Array<HTMLElement | null>>([])
  const technicalRefs = useRef<Array<HTMLLIElement | null>>([])
  const categoryRefs = useRef<Array<HTMLElement | null>>([])
  const panelRef = useRef<HTMLElement>(null)
  const actionsRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLSpanElement>(null)
  const prefersReducedMotion = useReducedMotion()
  const { hasError, isReady } = useImageReadiness(imageRefs, 3)

  useMotorScrollTimeline({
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
    triggerRef: sectionRef,
  })

  return (
    <section
      aria-labelledby={`${system.id}-section-title`}
      className="motor-system"
      data-error={hasError || undefined}
      data-ready={isReady || undefined}
      data-reduced-motion={prefersReducedMotion || undefined}
      id={system.id}
      ref={sectionRef}
    >
      <div className="motor-system__sticky">
        <header className="motor-system__header">
          <span>MOTIVE_LAB</span>
          <p>{system.systemLabel} · {system.title}</p>
        </header>

        <MotorScene
          glowRef={glowRef}
          gridRef={gridRef}
          imageRefs={imageRefs}
          system={system}
        />
        <MotorLoader
          hasError={hasError}
          isReady={isReady}
          systemTitle={system.title}
        />

        <div className="motor-interface">
          <MotorCopy
            copyRefs={copyRefs}
            system={system}
            technicalRefs={technicalRefs}
          />
          <MotorCategoriesPanel
            actionsRef={actionsRef}
            categoryRefs={categoryRefs}
            onCategorySelect={onCategorySelect}
            panelRef={panelRef}
            selectedCategoryId={selectedCategoryId}
            system={system}
          />
          {!prefersReducedMotion && (
            <MotorProgressIndicator progressRef={progressRef} />
          )}
        </div>
      </div>
    </section>
  )
}
