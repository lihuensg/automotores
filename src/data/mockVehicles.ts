import type {
  ProductCompatibility,
  VehicleBrand,
  VehicleEngine,
  VehicleModel,
  SelectedVehicle,
  VehicleSelection,
} from '../types/catalog'

export const mockVehicles: readonly VehicleBrand[] = [
  {
    id: 'pampa-motors',
    name: 'Pampa Motors',
    models: [
      {
        id: 'pampa-rastro',
        name: 'Rastro',
        yearFrom: 2015,
        yearTo: 2020,
        engines: [
          { id: 'pr-16', label: '1.6 Nafta', yearFrom: 2015, yearTo: 2020 },
          { id: 'pr-20', label: '2.0 Nafta', yearFrom: 2016, yearTo: 2020 },
        ],
      },
      {
        id: 'pampa-sur',
        name: 'Sur',
        yearFrom: 2019,
        yearTo: 2024,
        engines: [
          { id: 'ps-14t', label: '1.4 Turbo', yearFrom: 2019, yearTo: 2024 },
          { id: 'ps-20', label: '2.0 Nafta', yearFrom: 2020, yearTo: 2024 },
        ],
      },
    ],
  },
  {
    id: 'austral',
    name: 'Austral',
    models: [
      {
        id: 'austral-condor',
        name: 'Cóndor',
        yearFrom: 2012,
        yearTo: 2018,
        engines: [
          { id: 'ac-16', label: '1.6 Nafta', yearFrom: 2012, yearTo: 2018 },
          { id: 'ac-18', label: '1.8 Nafta', yearFrom: 2014, yearTo: 2018 },
        ],
      },
      {
        id: 'austral-faro',
        name: 'Faro',
        yearFrom: 2020,
        yearTo: 2025,
        engines: [
          { id: 'af-13t', label: '1.3 Turbo', yearFrom: 2020, yearTo: 2025 },
        ],
      },
    ],
  },
  {
    id: 'rio-automotores',
    name: 'Río Automotores',
    models: [
      {
        id: 'rio-plata',
        name: 'Plata',
        yearFrom: 2010,
        yearTo: 2016,
        engines: [
          { id: 'rp-14', label: '1.4 Nafta', yearFrom: 2010, yearTo: 2016 },
          { id: 'rp-16', label: '1.6 Nafta', yearFrom: 2011, yearTo: 2016 },
        ],
      },
      {
        id: 'rio-cruce',
        name: 'Cruce',
        yearFrom: 2017,
        yearTo: 2023,
        engines: [
          { id: 'rc-18', label: '1.8 Nafta', yearFrom: 2017, yearTo: 2023 },
          { id: 'rc-20d', label: '2.0 Diésel', yearFrom: 2018, yearTo: 2023 },
        ],
      },
    ],
  },
]

export function getVehicleBrand(brandId: string): VehicleBrand | undefined {
  return mockVehicles.find((brand) => brand.id === brandId)
}

export function getVehicleModel(modelId: string): VehicleModel | undefined {
  return mockVehicles
    .flatMap((brand) => brand.models)
    .find((model) => model.id === modelId)
}

export function getVehicleEngine(engineId: string): VehicleEngine | undefined {
  return mockVehicles
    .flatMap((brand) => brand.models)
    .flatMap((model) => model.engines)
    .find((engine) => engine.id === engineId)
}

export function getModelBrand(modelId: string): VehicleBrand | undefined {
  return mockVehicles.find((brand) =>
    brand.models.some((model) => model.id === modelId),
  )
}

export function getModelYears(model: VehicleModel | undefined): readonly number[] {
  if (!model) return []

  return Array.from(
    { length: model.yearTo - model.yearFrom + 1 },
    (_, index) => model.yearFrom + index,
  ).reverse()
}

export function getEnginesForYear(
  model: VehicleModel | undefined,
  year: string,
): readonly VehicleEngine[] {
  if (!model || !year) return []

  const numericYear = Number(year)
  return model.engines.filter(
    (engine) => numericYear >= engine.yearFrom && numericYear <= engine.yearTo,
  )
}

export function describeCompatibility(
  compatibility: ProductCompatibility,
): string {
  const model = getVehicleModel(compatibility.modelId)
  const brand = getModelBrand(compatibility.modelId)
  const engines = compatibility.engineIds
    .map((engineId) => getVehicleEngine(engineId)?.label)
    .filter((label): label is string => Boolean(label))
    .join(' / ')

  if (!model || !brand) return 'Compatibilidad a confirmar'

  return `${brand.name} ${model.name} · ${compatibility.yearFrom}–${compatibility.yearTo} · ${engines}`
}

export function resolveSelectedVehicle(
  selection: VehicleSelection,
): SelectedVehicle | undefined {
  const brand = getVehicleBrand(selection.brandId)
  const model = getVehicleModel(selection.modelId)
  const engine = getVehicleEngine(selection.engineId)
  const numericYear = Number(selection.year)

  if (!brand || !model || !engine || !numericYear) return undefined

  return { ...selection, brand: brand.name, model: model.name, engine: engine.label, numericYear }
}
