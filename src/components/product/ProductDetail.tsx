import { useCallback, useState } from 'react'
import type { CatalogProduct, VehicleSelection } from '../../types/catalog'
import { InquiryDrawer } from '../inquiry/InquiryDrawer'
import { ProductCompatibility } from './ProductCompatibility'
import { ProductGallery } from './ProductGallery'
import { ProductInfo } from './ProductInfo'
import { ProductSpecifications } from './ProductSpecifications'
import { RelatedProducts } from './RelatedProducts'
import './product-detail.css'

type ProductDetailProps = {
  onBack: () => void
  onProductSelect: (id: string) => void
  onVehicleChange: (value: VehicleSelection) => void
  product: CatalogProduct
  vehicle: VehicleSelection
}

export function ProductDetail({
  onBack,
  onProductSelect,
  onVehicleChange,
  product,
  vehicle,
}: ProductDetailProps) {
  const [quantity, setQuantity] = useState(1)
  const [isInquiryOpen, setIsInquiryOpen] = useState(false)
  const openInquiry = useCallback(() => setIsInquiryOpen(true), [])
  const closeInquiry = useCallback(() => setIsInquiryOpen(false), [])

  return (
    <main className="product-detail" id="product-detail" tabIndex={-1}>
      <div className="product-detail__shell">
        <header className="product-detail__header">
          <nav aria-label="Migas de pan">
            <button onClick={onBack} type="button">Motor</button>
            <span aria-hidden="true">/</span>
            <button onClick={onBack} type="button">Correas y poleas</button>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{product.name}</span>
          </nav>
          <button className="product-detail__back" onClick={onBack} type="button">
            ← Volver al catálogo
          </button>
        </header>

        <section className="product-detail__hero" aria-labelledby="product-title">
          <ProductGallery product={product} />
          <ProductInfo
            onInquiry={openInquiry}
            onQuantityChange={setQuantity}
            product={product}
            quantity={quantity}
          />
        </section>

        <ProductCompatibility
          onChange={onVehicleChange}
          onInquiry={openInquiry}
          product={product}
          selection={vehicle}
        />
        <ProductSpecifications product={product} />
        <RelatedProducts onSelect={onProductSelect} product={product} />
      </div>

      <button className="product-detail__mobile-cta" onClick={openInquiry} type="button">
        Consultar repuesto
      </button>
      <InquiryDrawer
        isOpen={isInquiryOpen}
        onClose={closeInquiry}
        onVehicleChange={onVehicleChange}
        product={product}
        quantity={quantity}
        vehicleSelection={vehicle}
      />
    </main>
  )
}
