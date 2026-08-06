import { useMemo, useState } from 'react'
import { mockProducts } from '../../data/mockProducts'
import {
  EMPTY_CATALOG_FILTERS,
  EMPTY_VEHICLE_SELECTION,
  type CatalogFilters,
  type VehicleSelection,
} from '../../types/catalog'
import {
  matchesAvailability,
  matchesVehicleSelection,
  normalizeSearchText,
} from '../../utils/catalog'
import { CatalogEmptyState } from './CatalogEmptyState'
import { CatalogHeader } from './CatalogHeader'
import { ProductFilters } from './ProductFilters'
import { ProductGrid } from './ProductGrid'
import { VehicleSelector } from './VehicleSelector'
import './catalog.css'

type CatalogSectionProps = {
  isActive: boolean
  onProductSelect: (productId: string) => void
  onVehicleChange: (vehicle: VehicleSelection) => void
  vehicle: VehicleSelection
}

export function CatalogSection({
  isActive,
  onProductSelect,
  onVehicleChange,
  vehicle,
}: CatalogSectionProps) {
  const [search, setSearch] = useState('')
  const [filters, setFilters] = useState<CatalogFilters>(EMPTY_CATALOG_FILTERS)
  const [isFiltersOpen, setIsFiltersOpen] = useState(false)

  const filteredProducts = useMemo(() => {
    const normalizedSearch = normalizeSearchText(search.trim())
    const minPrice = filters.minPrice ? Number(filters.minPrice) : null
    const maxPrice = filters.maxPrice ? Number(filters.maxPrice) : null

    return mockProducts.filter((product) => {
      const searchableText = normalizeSearchText(
        `${product.name} ${product.sku} ${product.brand} ${product.category}`,
      )

      return (
        (!normalizedSearch || searchableText.includes(normalizedSearch)) &&
        (!filters.productType || product.category === filters.productType) &&
        (!filters.brand || product.brand === filters.brand) &&
        matchesAvailability(product, filters.availability) &&
        (minPrice === null || product.price >= minPrice) &&
        (maxPrice === null || product.price <= maxPrice) &&
        matchesVehicleSelection(product, vehicle)
      )
    })
  }, [filters, search, vehicle])

  const resetFilters = () => setFilters(EMPTY_CATALOG_FILTERS)
  const resetAll = () => {
    setSearch('')
    setFilters(EMPTY_CATALOG_FILTERS)
    onVehicleChange(EMPTY_VEHICLE_SELECTION)
  }

  return (
    <section
      aria-labelledby="catalogo-correas-poleas-title"
      className="catalog-section"
      data-active={isActive || undefined}
      id="catalogo-correas-poleas"
      tabIndex={-1}
    >
      <div className="catalog-shell">
        <CatalogHeader
          onSearchChange={setSearch}
          resultCount={filteredProducts.length}
          search={search}
        />
        <VehicleSelector
          onChange={onVehicleChange}
          onClear={() => onVehicleChange(EMPTY_VEHICLE_SELECTION)}
          selection={vehicle}
        />

        <div className="catalog-layout">
          <ProductFilters
            filters={filters}
            isOpen={isFiltersOpen}
            onChange={setFilters}
            onReset={resetFilters}
            onToggle={() => setIsFiltersOpen((isOpen) => !isOpen)}
          />
          <div className="catalog-products">
            {filteredProducts.length > 0 ? (
              <ProductGrid
                onViewDetail={(product) => onProductSelect(product.id)}
                products={filteredProducts}
              />
            ) : (
              <CatalogEmptyState onReset={resetAll} />
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
