import type { RefObject } from 'react'
import type { VehicleSystem } from '../../../data/vehicleSystems'

type MotorSceneProps = {
  glowRef: RefObject<HTMLDivElement | null>
  gridRef: RefObject<HTMLDivElement | null>
  imageRefs: RefObject<Array<HTMLImageElement | null>>
  system: VehicleSystem
}

export function MotorScene({
  glowRef,
  gridRef,
  imageRefs,
  system,
}: MotorSceneProps) {
  const images = [system.images.entry, system.images.hero, system.images.exploded]

  return (
    <div className="motor-scene" aria-hidden="true">
      {images.map((source, index) => (
        <picture className="motor-scene__picture" key={source.webp}>
          <source srcSet={source.webp} type="image/webp" />
          <img
            alt=""
            className="motor-scene__image"
            decoding="async"
            fetchPriority={index === 0 ? 'auto' : 'low'}
            height={941}
            loading="lazy"
            ref={(node) => {
              imageRefs.current[index] = node
            }}
            src={source.fallback}
            width={1672}
          />
        </picture>
      ))}

      <div className="motor-scene__glow" ref={glowRef} />
      <div className="motor-scene__grid" ref={gridRef} />
      <div className="motor-scene__shade" />
      <div className="motor-scene__vignette" />
    </div>
  )
}
