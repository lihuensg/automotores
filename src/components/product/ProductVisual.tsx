import { useEffect, useState } from 'react'
import type { CatalogProduct } from '../../types/catalog'
import { ProductImageFallback } from './ProductImageFallback'

type ProductVisualProps = {
  altText?: string
  decorative?: boolean
  image?: string
  loading?: 'eager' | 'lazy'
  product: CatalogProduct
}

export function ProductVisual({
  altText,
  decorative = false,
  image,
  loading = 'lazy',
  product,
}: ProductVisualProps) {
  const imageSource = image ?? product.image
  const resolvedAltText = altText ?? product.altText
  const [hasError, setHasError] = useState(false)

  useEffect(() => setHasError(false), [imageSource])

  return (
    <div className="product-visual">
      {hasError ? (
        <ProductImageFallback altText={resolvedAltText} decorative={decorative} />
      ) : (
        <img
          alt={decorative ? '' : resolvedAltText}
          decoding="async"
          height="1254"
          loading={loading}
          onError={() => setHasError(true)}
          src={imageSource}
          width="1254"
        />
      )}
    </div>
  )
}
