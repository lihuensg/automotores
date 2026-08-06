import type { CatalogProduct } from '../../types/catalog'

const price = new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', currencyDisplay: 'narrowSymbol', minimumFractionDigits: 2 })

type Props = { product: CatalogProduct; quantity: number; onQuantityChange: (value: number) => void; onInquiry: () => void }

export function ProductInfo({ product, quantity, onQuantityChange, onInquiry }: Props) {
  return (
    <div className="product-info">
      <span className="product-detail__eyebrow">{product.brand} · SKU {product.sku}</span>
      <h1>{product.name}</h1>
      <p className="product-info__part">Código de pieza {product.partNumber}</p>
      <p className="product-info__stock">{product.stock === 0 ? 'Sin stock' : product.stock <= 3 ? `Últimas ${product.stock} unidades` : `En stock · ${product.stock} unidades disponibles`}</p>
      <p className="product-info__description">{product.description}</p>
      <div className="product-info__price"><span>Precio de referencia</span><strong>{price.format(product.price)}</strong><small>El precio y la disponibilidad se confirman al realizar la consulta.</small></div>
      <label className="product-info__quantity"><span>Cantidad requerida</span><input min="1" max="99" onChange={(event) => onQuantityChange(Math.max(1, Number(event.target.value)))} type="number" value={quantity} /></label>
      <div className="product-info__actions"><button onClick={onInquiry} type="button">Consultar este repuesto</button><button onClick={onInquiry} type="button">Consultar por WhatsApp</button></div>
    </div>
  )
}
