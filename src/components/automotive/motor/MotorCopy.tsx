import type { RefObject } from 'react'
import type { VehicleSystem } from '../../../data/vehicleSystems'

type MotorCopyProps = {
  copyRefs: RefObject<Array<HTMLElement | null>>
  system: VehicleSystem
  technicalRefs: RefObject<Array<HTMLLIElement | null>>
}

export function MotorCopy({
  copyRefs,
  system,
  technicalRefs,
}: MotorCopyProps) {
  return (
    <div className="motor-copy">
      <article
        className="motor-copy__chapter"
        ref={(node) => {
          copyRefs.current[0] = node
        }}
      >
        <span className="motor-copy__eyebrow">{system.systemLabel}</span>
        <h2 id={`${system.id}-section-title`}>{system.title}</h2>
        <p>{system.description}</p>
      </article>

      <article
        className="motor-copy__chapter"
        ref={(node) => {
          copyRefs.current[1] = node
        }}
      >
        <span className="motor-copy__eyebrow">INGENIERÍA EN MOVIMIENTO</span>
        <h2>{system.heroCopy.title}</h2>
        <p>{system.heroCopy.description}</p>
        <ul className="motor-technical-list" aria-label="Sistemas del motor">
          {system.technicalIndicators.map((indicator, index) => (
            <li
              key={indicator}
              ref={(node) => {
                technicalRefs.current[index] = node
              }}
            >
              <i aria-hidden="true" />
              {indicator}
            </li>
          ))}
        </ul>
      </article>

      <article
        className="motor-copy__chapter"
        ref={(node) => {
          copyRefs.current[2] = node
        }}
      >
        <span className="motor-copy__eyebrow">DESPIECE TÉCNICO</span>
        <h2>{system.explodedCopy.title}</h2>
        <p>{system.explodedCopy.description}</p>
      </article>
    </div>
  )
}
