import { useMemo, useState } from 'react'
import { mockProducts } from '../../data/mockProducts'
import { getVehicleBrand } from '../../data/mockVehicles'
import {
  EMPTY_CATALOG_FILTERS,
  EMPTY_VEHICLE_SELECTION,
  type CatalogFilters,
  type CatalogProduct,
  type VehicleSelection,
} from '../../types/catalog'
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

function normalizeText(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('es')
}

function matchesAvailability(product: CatalogProduct, availability: CatalogFilters['availability']) {
  if (!availability) return true
  if (availability === 'out-of-stock') return product.stock === 0
  if (availability === 'low-stock') return product.stock > 0 && product.stock <= 3
  return product.stock > 3
}

function matchesVehicle(product: CatalogProduct, selection: VehicleSelection) {
  if (!selection.brandId) return true

  const selectedBrand = getVehicleBrand(selection.brandId)
  const brandModelIds = selectedBrand?.models.map((model) => model.id) ?? []
  const selectedYear = selection.year ? Number(selection.year) : null

  return product.compatibilities.some((compatibility) => {
    const matchesModel = selection.modelId
      ? compatibility.modelId === selection.modelId
      : brandModelIds.includes(compatibility.modelId)
    const matchesYear = selectedYear
      ? selectedYear >= compatibility.yearFrom && selectedYear <= compatibility.yearTo
      : true
    const matchesEngine = selection.engineId
      ? compatibility.engineIds.includes(selection.engineId)
      : true

    return matchesModel && matchesYear && matchesEngine
  })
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
    const normalizedSearch = normalizeText(search.trim())
    const minPrice = filters.minPrice ? Number(filters.minPrice) : null
    const maxPrice = filters.maxPrice ? Number(filters.maxPrice) : null

    return mockProducts.filter((product) => {
      const searchableText = normalizeText(
        `${product.name} ${product.sku} ${product.brand} ${product.category}`,
      )

      return (
        (!normalizedSearch || searchableText.includes(normalizedSearch)) &&
        (!filters.productType || product.category === filters.productType) &&
        (!filters.brand || product.brand === filters.brand) &&
        matchesAvailability(product, filters.availability) &&
        (minPrice === null || product.price >= minPrice) &&
        (maxPrice === null || product.price <= maxPrice) &&
        matchesVehicle(product, vehicle)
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
