import type { CatalogProduct } from '../../types/catalog'

export function ProductSpecifications({ product }: { product: CatalogProduct }) {
  const sections = [
    ['Descripción', [product.description]],
    ['Códigos equivalentes', product.equivalentCodes],
    ['Contenido del kit', product.kitContents],
    ['Garantía', [product.warranty]],
    ['Recomendaciones de instalación', [product.installationNotes]],
  ] as const
  return (
    <section className="product-specifications" aria-labelledby="specifications-title">
      <h2 id="specifications-title">Información técnica</h2>
      <div className="product-specifications__grid"><article><h3>Especificaciones</h3><dl>{product.specifications.map((item) => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl></article>{sections.map(([title, values]) => <article key={title}><h3>{title}</h3><ul>{values.map((value) => <li key={value}>{value}</li>)}</ul></article>)}</div>
    </section>
  )
}
