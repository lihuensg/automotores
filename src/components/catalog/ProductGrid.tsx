import type { CatalogProduct } from '../../types/catalog'
import { ProductCard } from './ProductCard'

type ProductGridProps = {
  onViewDetail: (product: CatalogProduct) => void
  products: readonly CatalogProduct[]
}

export function ProductGrid({ onViewDetail, products }: ProductGridProps) {
  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} onViewDetail={onViewDetail} product={product} />
      ))}
    </div>
  )
}
