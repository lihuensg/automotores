import { useCallback, useState } from 'react'
import type { CatalogProduct, VehicleSelection } from '../../types/catalog'
import { InquiryDrawer } from '../inquiry/InquiryDrawer'
import { ProductCompatibility } from './ProductCompatibility'
import { ProductGallery } from './ProductGallery'
import { ProductInfo } from './ProductInfo'
import { ProductSpecifications } from './ProductSpecifications'
import { RelatedProducts } from './RelatedProducts'
import './product-detail.css'

type Props = { product: CatalogProduct; vehicle: VehicleSelection; onVehicleChange: (value: VehicleSelection) => void; onBack: () => void; onProductSelect: (id: string) => void }

export function ProductDetail({ product, vehicle, onVehicleChange, onBack, onProductSelect }: Props) {
  const [quantity, setQuantity] = useState(1)
  const [isInquiryOpen, setIsInquiryOpen] = useState(false)
  const openInquiry = useCallback(() => setIsInquiryOpen(true), [])
  const closeInquiry = useCallback(() => setIsInquiryOpen(false), [])

  return <main className="product-detail"><div className="product-detail__shell"><header className="product-detail__header"><nav aria-label="Migas de pan"><button onClick={onBack} type="button">Motor</button><span>/</span><button onClick={onBack} type="button">Correas y poleas</button><span>/</span><span aria-current="page">{product.name}</span></nav><button className="product-detail__back" onClick={onBack} type="button">← Volver al catálogo</button></header><section className="product-detail__hero"><ProductGallery product={product} /><ProductInfo product={product} quantity={quantity} onQuantityChange={setQuantity} onInquiry={openInquiry} /></section><ProductCompatibility product={product} selection={vehicle} onChange={onVehicleChange} onInquiry={openInquiry} /><ProductSpecifications product={product} /><RelatedProducts product={product} onSelect={onProductSelect} /></div><button className="product-detail__mobile-cta" onClick={openInquiry} type="button">Consultar repuesto</button><InquiryDrawer isOpen={isInquiryOpen} onClose={closeInquiry} product={product} quantity={quantity} vehicleSelection={vehicle} onVehicleChange={onVehicleChange} /></main>
}
