import { useCallback, useEffect, useState } from 'react'
import { AutomotiveScrollHero } from '../components/automotive/AutomotiveScrollHero'
import { MotorSystemSection } from '../components/automotive/motor/MotorSystemSection'
import { CatalogSection } from '../components/catalog/CatalogSection'
import { ProductDetail } from '../components/product/ProductDetail'
import { mockProducts } from '../data/mockProducts'
import { motorSystem } from '../data/vehicleSystems'
import { usePersistentVehicleSelection } from '../hooks/usePersistentVehicleSelection'

function getProductIdFromPath() {
  const match = window.location.pathname.match(/^\/productos\/([^/]+)\/?$/)
  return match?.[1] ? decodeURIComponent(match[1]) : ''
}

export function HomePage() {
  const [selectedCategoryId, setSelectedCategoryId] = useState('')
  const [productId, setProductId] = useState(getProductIdFromPath)
  const { vehicle, setVehicle } = usePersistentVehicleSelection()
  const product = mockProducts.find((item) => item.id === productId)

  useEffect(() => {
    const handlePopState = () => setProductId(getProductIdFromPath())
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const navigateToProduct = useCallback((nextProductId: string) => {
    window.history.pushState({}, '', `/productos/${encodeURIComponent(nextProductId)}`)
    setProductId(nextProductId)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  const returnToCatalog = useCallback(() => {
    window.history.pushState({}, '', '/#catalogo-correas-poleas')
    setProductId('')
    window.requestAnimationFrame(() => document.getElementById('catalogo-correas-poleas')?.scrollIntoView())
  }, [])

  if (product) {
    return <ProductDetail key={product.id} product={product} vehicle={vehicle} onVehicleChange={setVehicle} onBack={returnToCatalog} onProductSelect={navigateToProduct} />
  }

  return (
    <main>
      <AutomotiveScrollHero />
      <MotorSystemSection
        onCategorySelect={setSelectedCategoryId}
        selectedCategoryId={selectedCategoryId}
        system={motorSystem}
      />
      <CatalogSection isActive={selectedCategoryId === 'correas-poleas'} onProductSelect={navigateToProduct} onVehicleChange={setVehicle} vehicle={vehicle} />
    </main>
  )
}
