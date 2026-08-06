import { useState, type RefObject } from 'react'
import type {
  VehicleSystem,
  VehicleSystemCategory,
} from '../../../data/vehicleSystems'

type MotorCategoriesPanelProps = {
  actionsRef: RefObject<HTMLDivElement | null>
  categoryRefs: RefObject<Array<HTMLElement | null>>
  onCategorySelect: (categoryId: string) => void
  panelRef: RefObject<HTMLElement | null>
  selectedCategoryId: string
  system: VehicleSystem
}

export function MotorCategoriesPanel({
  actionsRef,
  categoryRefs,
  onCategorySelect,
  panelRef,
  selectedCategoryId,
  system,
}: MotorCategoriesPanelProps) {
  const categoriesId = `${system.id}-categories`
  const categoriesTitleId = `${categoriesId}-title`
  const [availabilityMessage, setAvailabilityMessage] = useState('')

  const handleAvailableCategory = (category: VehicleSystemCategory) => {
    setAvailabilityMessage('')
    onCategorySelect(category.id)
  }

  const handleComingSoonCategory = (category: VehicleSystemCategory) => {
    onCategorySelect(category.id)
    setAvailabilityMessage(`${category.label}: Esta categoría estará disponible próximamente.`)
  }

  return (
    <nav
      aria-labelledby={categoriesTitleId}
      className="motor-categories-panel"
      id={categoriesId}
      ref={panelRef}
    >
      <div className="motor-categories-panel__heading">
        <span>CATÁLOGO TÉCNICO</span>
        <h2 id={categoriesTitleId}>Repuestos de {system.title.toLowerCase()}</h2>
      </div>

      <div className="motor-categories-panel__grid">
        {system.categories.map((category, index) => {
          const isSelected = selectedCategoryId === category.id
          const content = (
            <>
              <i aria-hidden="true" />
              <span>{category.label}</span>
              <b aria-hidden="true">{category.availability === 'available' ? '↘' : '·'}</b>
            </>
          )

          return category.availability === 'available' ? (
            <a
              aria-current={isSelected ? 'true' : undefined}
              data-selected={isSelected || undefined}
              href={category.href}
              key={category.id}
              onClick={() => handleAvailableCategory(category)}
              ref={(node) => {
                categoryRefs.current[index] = node
              }}
            >
              {content}
            </a>
          ) : (
            <button
              aria-pressed={isSelected}
              data-selected={isSelected || undefined}
              key={category.id}
              onClick={() => handleComingSoonCategory(category)}
              ref={(node) => {
                categoryRefs.current[index] = node
              }}
              type="button"
            >
              {content}
            </button>
          )
        })}
      </div>

      <p className="motor-category-feedback" role="status" aria-live="polite">
        {availabilityMessage}
      </p>

      <div className="motor-categories-panel__actions" ref={actionsRef}>
        <a className="motor-cta motor-cta--primary" href={system.primaryCta.href}>
          {system.primaryCta.label}
        </a>
        <a className="motor-cta motor-cta--secondary" href={system.secondaryCta.href}>
          {system.secondaryCta.label}
        </a>
      </div>
    </nav>
  )
}
