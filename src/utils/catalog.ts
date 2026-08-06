import { getVehicleBrand } from '../data/mockVehicles'
import type {
  AvailabilityFilter,
  CatalogProduct,
  SelectedVehicle,
  VehicleSelection,
} from '../types/catalog'

export const priceFormatterARS = new Intl.NumberFormat('es-AR', {
  currency: 'ARS',
  currencyDisplay: 'narrowSymbol',
  minimumFractionDigits: 2,
  style: 'currency',
})

export function normalizeSearchText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('es')
}

export function matchesAvailability(
  product: CatalogProduct,
  availability: AvailabilityFilter,
): boolean {
  if (!availability) return true
  if (availability === 'out-of-stock') return product.stock === 0
  if (availability === 'low-stock') return product.stock > 0 && product.stock <= 3
  return product.stock > 3
}

export function matchesVehicleSelection(
  product: CatalogProduct,
  selection: VehicleSelection,
): boolean {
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

export function isProductCompatible(
  product: CatalogProduct,
  vehicle: SelectedVehicle,
): boolean {
  return product.compatibilities.some(
    (compatibility) =>
      compatibility.modelId === vehicle.modelId &&
      vehicle.numericYear >= compatibility.yearFrom &&
      vehicle.numericYear <= compatibility.yearTo &&
      compatibility.engineIds.includes(vehicle.engineId),
  )
}
