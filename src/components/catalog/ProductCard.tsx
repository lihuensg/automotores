import { describeCompatibility } from '../../data/mockVehicles'
import type { CatalogProduct } from '../../types/catalog'
import { ProductVisual } from '../product/ProductVisual'

type ProductCardProps = {
  onViewDetail: (product: CatalogProduct) => void
  product: CatalogProduct
}

const priceFormatter = new Intl.NumberFormat('es-AR', {
  currency: 'ARS',
  currencyDisplay: 'narrowSymbol',
  minimumFractionDigits: 2,
  style: 'currency',
})

function getStockState(stock: number) {
  if (stock === 0) return { className: 'is-empty', label: 'Sin stock' }
  if (stock <= 3) return { className: 'is-low', label: `Últimas ${stock} unidades` }
  return { className: 'is-available', label: 'En stock' }
}

export function ProductCard({ onViewDetail, product }: ProductCardProps) {
  const stockState = getStockState(product.stock)
  const primaryCompatibility = product.compatibilities[0]
  const compatibilityLabel = primaryCompatibility
    ? describeCompatibility(primaryCompatibility)
    : 'Compatibilidad a confirmar'
  const additionalCompatibilities = product.compatibilities.length - 1

  return (
    <article className="product-card">
      <div className="product-card__visual">
        <ProductVisual loading="lazy" product={product} />
      </div>

      <div className="product-card__body">
        <div className="product-card__meta">
          <span>{product.brand}</span>
          <span>SKU {product.sku}</span>
        </div>
        <h3>{product.name}</h3>
        <p className="product-card__compatibility">
          {compatibilityLabel}
          {additionalCompatibilities > 0 && ` +${additionalCompatibilities}`}
        </p>
        <span className={`product-card__stock ${stockState.className}`}>
          <i aria-hidden="true" />
          {stockState.label}
        </span>

        <div className="product-card__footer">
          <strong>{priceFormatter.format(product.price)}</strong>
          <button onClick={() => onViewDetail(product)} type="button">
            Ver detalle
          </button>
        </div>
      </div>
    </article>
  )
}
