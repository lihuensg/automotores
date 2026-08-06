import type { RefObject } from 'react'
import { AUTOMOTIVE_IMAGES } from './automotiveConfig'

type AutomotiveSceneProps = {
  glowRef: RefObject<HTMLDivElement | null>
  imageRefs: RefObject<Array<HTMLImageElement | null>>
}

export function AutomotiveScene({
  glowRef,
  imageRefs,
}: AutomotiveSceneProps) {
  return (
    <div className="automotive-scene" aria-hidden="true">
      {AUTOMOTIVE_IMAGES.map((source, index) => (
        <picture className="automotive-scene__picture" key={source.webp}>
          <source srcSet={source.webp} type="image/webp" />
          <img
            className="automotive-scene__image"
            decoding="async"
            fetchPriority={index === 0 ? 'high' : 'auto'}
            loading="eager"
            ref={(node) => {
              imageRefs.current[index] = node
            }}
            src={source.fallback}
            width={1672}
            height={941}
            alt=""
          />
        </picture>
      ))}

      <div className="automotive-scene__glow" ref={glowRef} />
      <div className="automotive-scene__shade" />
      <div className="automotive-scene__grain" />
    </div>
  )
}
