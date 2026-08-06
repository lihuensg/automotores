import { useState } from 'react'
import type { CatalogProduct } from '../../types/catalog'
import { ProductVisual } from './ProductVisual'

export function ProductGallery({ product }: { product: CatalogProduct }) {
  const stockLabel = product.stock === 0 ? 'Sin stock' : product.stock <= 3 ? 'Últimas unidades' : 'Disponible'
  const [selectedImage, setSelectedImage] = useState(product.image)
  return (
    <div className="product-gallery">
      <div className="product-gallery__badges"><span>{product.category}</span><span data-stock={product.stock > 0 || undefined}>{stockLabel}</span></div>
      <ProductVisual image={selectedImage} loading="eager" product={product} />
      {product.images.length > 1 && (
        <div className="product-gallery__thumbs" aria-label="Vistas del producto">
          {product.images.map((image, index) => (
            <button
              aria-label={`Mostrar vista ${index + 1}`}
              aria-pressed={selectedImage === image}
              key={image}
              onClick={() => setSelectedImage(image)}
              type="button"
            >
              <ProductVisual decorative image={image} loading="lazy" product={product} />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
