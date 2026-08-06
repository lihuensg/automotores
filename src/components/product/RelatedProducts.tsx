import { mockProducts } from '../../data/mockProducts'
import type { CatalogProduct } from '../../types/catalog'
import { ProductGrid } from '../catalog/ProductGrid'

export function RelatedProducts({ product, onSelect }: { product: CatalogProduct; onSelect: (id: string) => void }) {
  const related = product.relatedProductIds.map((id) => mockProducts.find((item) => item.id === id)).filter((item): item is CatalogProduct => Boolean(item)).slice(0, 4)
  return <section className="related-products" aria-labelledby="related-title"><h2 id="related-title">También puede interesarte</h2><ProductGrid products={related} onViewDetail={(item) => onSelect(item.id)} /></section>
}
