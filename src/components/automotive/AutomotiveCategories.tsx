import type { RefObject } from 'react'
import { AUTOMOTIVE_CATEGORIES } from './automotiveConfig'

type AutomotiveCategoriesProps = {
  categoriesRef: RefObject<HTMLElement | null>
}

export function AutomotiveCategories({
  categoriesRef,
}: AutomotiveCategoriesProps) {
  return (
    <nav
      aria-label="Categorías de autopartes"
      className="automotive-categories"
      id="automotive-categories"
      ref={categoriesRef}
    >
      {AUTOMOTIVE_CATEGORIES.map((category) =>
        'href' in category ? (
          <a href={category.href} key={category.label}>
            {category.label}
          </a>
        ) : (
          <button type="button" key={category.label}>
            {category.label}
          </button>
        ),
      )}
    </nav>
  )
}
