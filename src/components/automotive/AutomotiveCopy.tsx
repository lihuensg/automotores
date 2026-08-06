import type { RefObject } from 'react'
import { AUTOMOTIVE_CHAPTERS } from './automotiveConfig'

type AutomotiveCopyProps = {
  copyRefs: RefObject<Array<HTMLElement | null>>
}

export function AutomotiveCopy({ copyRefs }: AutomotiveCopyProps) {
  return (
    <div className="automotive-copy">
      {AUTOMOTIVE_CHAPTERS.map((chapter, index) => {
        const Heading = index === 0 ? 'h1' : 'h2'

        return (
          <article
            className="automotive-copy__chapter"
            key={chapter.title}
            ref={(node) => {
              copyRefs.current[index] = node
            }}
          >
            <span className="automotive-copy__index" aria-hidden="true">
              0{index + 1}
            </span>
            <Heading>{chapter.title}</Heading>
            <p>{chapter.description}</p>
            {'action' in chapter && (
              <button className="automotive-button" type="button">
                {chapter.action}
                <span aria-hidden="true">↗</span>
              </button>
            )}
          </article>
        )
      })}
    </div>
  )
}
