export type ProductType =
  | 'Kit de distribución'
  | 'Correa auxiliar'
  | 'Tensor automático'
  | 'Polea tensora'
  | 'Polea de cigüeñal'
  | 'Kit de correa y tensor'
  | 'Correa de distribución'
  | 'Rodillo guía'

export type ProductCompatibility = {
  modelId: string
  yearFrom: number
  yearTo: number
  engineIds: readonly string[]
}

export type CatalogProduct = {
  id: string
  name: string
  category: ProductType
  brand: string
  sku: string
  price: number
  stock: number
  image: string
  thumbnail: string
  images: readonly string[]
  altText: string
  compatibilities: readonly ProductCompatibility[]
  description: string
  partNumber: string
  specifications: readonly { label: string; value: string }[]
  equivalentCodes: readonly string[]
  kitContents: readonly string[]
  warranty: string
  installationNotes: string
  relatedProductIds: readonly string[]
}

export type VehicleEngine = {
  id: string
  label: string
  yearFrom: number
  yearTo: number
}

export type VehicleModel = {
  id: string
  name: string
  yearFrom: number
  yearTo: number
  engines: readonly VehicleEngine[]
}

export type VehicleBrand = {
  id: string
  name: string
  models: readonly VehicleModel[]
}

export type VehicleSelection = {
  brandId: string
  modelId: string
  year: string
  engineId: string
}

export type SelectedVehicle = VehicleSelection & {
  brand: string
  model: string
  numericYear: number
  engine: string
}

export type AvailabilityFilter = '' | 'available' | 'low-stock' | 'out-of-stock'

export type CatalogFilters = {
  productType: ProductType | ''
  brand: string
  availability: AvailabilityFilter
  minPrice: string
  maxPrice: string
}

export const EMPTY_VEHICLE_SELECTION: VehicleSelection = {
  brandId: '',
  modelId: '',
  year: '',
  engineId: '',
}

export const EMPTY_CATALOG_FILTERS: CatalogFilters = {
  productType: '',
  brand: '',
  availability: '',
  minPrice: '',
  maxPrice: '',
}
