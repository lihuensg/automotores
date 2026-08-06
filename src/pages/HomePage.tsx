import { useState } from 'react'
import { AutomotiveScrollHero } from '../components/automotive/AutomotiveScrollHero'
import { MotorSystemSection } from '../components/automotive/motor/MotorSystemSection'
import { CatalogSection } from '../components/catalog/CatalogSection'
import { RouteNotFound } from '../components/navigation/RouteNotFound'
import { ProductDetail } from '../components/product/ProductDetail'
import { APP_ROUTES } from '../config/app'
import { mockProducts } from '../data/mockProducts'
import { motorSystem } from '../data/vehicleSystems'
import { useAppNavigation } from '../hooks/useAppNavigation'
import { usePersistentVehicleSelection } from '../hooks/usePersistentVehicleSelection'

export function HomePage() {
  const [selectedCategoryId, setSelectedCategoryId] = useState('')
  const { vehicle, setVehicle } = usePersistentVehicleSelection()
  const { navigateToHome, navigateToProduct, route } = useAppNavigation()
  const product = route.kind === 'product'
    ? mockProducts.find((item) => item.id === route.productId)
    : undefined

  if (route.kind === 'product' && product) {
    return (
      <ProductDetail
        key={product.id}
        onBack={() => navigateToHome('catalogo-correas-poleas')}
        onProductSelect={navigateToProduct}
        onVehicleChange={setVehicle}
        product={product}
        vehicle={vehicle}
      />
    )
  }

  if (route.kind !== 'home') {
    const path = route.kind === 'product'
      ? APP_ROUTES.product(route.productId)
      : route.path

    return (
      <RouteNotFound
        onCatalog={() => navigateToHome('catalogo-correas-poleas')}
        onHome={() => navigateToHome()}
        path={path}
      />
    )
  }

  return (
    <main>
      <AutomotiveScrollHero />
      <MotorSystemSection
        onCategorySelect={setSelectedCategoryId}
        selectedCategoryId={selectedCategoryId}
        system={motorSystem}
      />
      <CatalogSection
        isActive={selectedCategoryId === 'correas-poleas'}
        onProductSelect={navigateToProduct}
        onVehicleChange={setVehicle}
        vehicle={vehicle}
      />
    </main>
  )
}
