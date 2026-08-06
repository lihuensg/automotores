import type { CatalogProduct } from '../../types/catalog'

const price = new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', minimumFractionDigits: 2 })

export function InquiryProductSummary({ product, quantity }: { product: CatalogProduct; quantity: number }) {
  return <section className="inquiry-summary"><span>REPUESTO</span><h3>{product.name}</h3><p>{product.brand} · SKU {product.sku}</p><dl><div><dt>Cantidad</dt><dd>{quantity}</dd></div><div><dt>Referencia</dt><dd>{price.format(product.price)}</dd></div></dl></section>
}
