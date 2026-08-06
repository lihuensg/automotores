import type { CatalogProduct } from '../../types/catalog'
import { priceFormatterARS } from '../../utils/catalog'

type ProductInfoProps = {
  onInquiry: () => void
  onQuantityChange: (value: number) => void
  product: CatalogProduct
  quantity: number
}

function normalizeQuantity(value: string): number {
  const quantity = Number(value)
  if (!Number.isFinite(quantity)) return 1
  return Math.min(99, Math.max(1, Math.trunc(quantity)))
}

export function ProductInfo({
  onInquiry,
  onQuantityChange,
  product,
  quantity,
}: ProductInfoProps) {
  const stockLabel = product.stock === 0
    ? 'Sin stock'
    : product.stock <= 3
      ? `Últimas ${product.stock} unidades`
      : `En stock · ${product.stock} unidades disponibles`

  return (
    <div className="product-info">
      <span className="product-detail__eyebrow">
        {product.brand} · SKU {product.sku}
      </span>
      <h1 id="product-title">{product.name}</h1>
      <p className="product-info__part">Código de pieza {product.partNumber}</p>
      <p className="product-info__stock">{stockLabel}</p>
      <p className="product-info__description">{product.description}</p>
      <div className="product-info__price">
        <span>Precio de referencia</span>
        <strong>{priceFormatterARS.format(product.price)}</strong>
        <small>El precio y la disponibilidad se confirman al realizar la consulta.</small>
      </div>
      <label className="product-info__quantity">
        <span>Cantidad requerida</span>
        <input
          inputMode="numeric"
          max="99"
          min="1"
          onChange={(event) => onQuantityChange(normalizeQuantity(event.target.value))}
          type="number"
          value={quantity}
        />
      </label>
      <div className="product-info__actions">
        <button onClick={onInquiry} type="button">Consultar este repuesto</button>
        <button onClick={onInquiry} type="button">Consultar por WhatsApp</button>
      </div>
    </div>
  )
}
