import type { RefObject } from 'react'

type MotorProgressIndicatorProps = {
  progressRef: RefObject<HTMLSpanElement | null>
}

export function MotorProgressIndicator({
  progressRef,
}: MotorProgressIndicatorProps) {
  return (
    <>
      <div className="motor-progress" aria-hidden="true">
        <span>01</span>
        <i>
          <span ref={progressRef} />
        </i>
        <span>04</span>
      </div>
      <div className="motor-scroll-hint" aria-hidden="true">
        <span>Seleccioná una categoría</span>
        <i />
      </div>
    </>
  )
}
