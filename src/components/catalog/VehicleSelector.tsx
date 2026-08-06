import {
  getEnginesForYear,
  getModelYears,
  getVehicleBrand,
  getVehicleModel,
  mockVehicles,
} from '../../data/mockVehicles'
import type { VehicleSelection } from '../../types/catalog'

type VehicleSelectorProps = {
  onChange: (selection: VehicleSelection) => void
  onClear: () => void
  selection: VehicleSelection
}

export function VehicleSelector({
  onChange,
  onClear,
  selection,
}: VehicleSelectorProps) {
  const selectedBrand = getVehicleBrand(selection.brandId)
  const selectedModel = getVehicleModel(selection.modelId)
  const years = getModelYears(selectedModel)
  const engines = getEnginesForYear(selectedModel, selection.year)
  const isComplete = Boolean(
    selection.brandId && selection.modelId && selection.year && selection.engineId,
  )

  return (
    <section className="vehicle-selector" aria-labelledby="vehicle-selector-title">
      <div className="vehicle-selector__heading">
        <div>
          <span className="catalog-eyebrow">COMPATIBILIDAD</span>
          <h3 id="vehicle-selector-title">Seleccioná tu vehículo</h3>
        </div>
        {selection.brandId && (
          <button className="catalog-text-button" onClick={onClear} type="button">
            Limpiar selección
          </button>
        )}
      </div>

      <div className="vehicle-selector__fields">
        <label>
          <span>Marca</span>
          <select
            onChange={(event) =>
              onChange({
                brandId: event.target.value,
                modelId: '',
                year: '',
                engineId: '',
              })
            }
            value={selection.brandId}
          >
            <option value="">Elegir marca</option>
            {mockVehicles.map((brand) => (
              <option key={brand.id} value={brand.id}>{brand.name}</option>
            ))}
          </select>
        </label>

        <label>
          <span>Modelo</span>
          <select
            disabled={!selectedBrand}
            onChange={(event) =>
              onChange({
                ...selection,
                modelId: event.target.value,
                year: '',
                engineId: '',
              })
            }
            value={selection.modelId}
          >
            <option value="">Elegir modelo</option>
            {selectedBrand?.models.map((model) => (
              <option key={model.id} value={model.id}>{model.name}</option>
            ))}
          </select>
        </label>

        <label>
          <span>Año</span>
          <select
            disabled={!selectedModel}
            onChange={(event) =>
              onChange({ ...selection, year: event.target.value, engineId: '' })
            }
            value={selection.year}
          >
            <option value="">Elegir año</option>
            {years.map((year) => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
        </label>

        <label>
          <span>Motorización</span>
          <select
            disabled={!selection.year}
            onChange={(event) =>
              onChange({ ...selection, engineId: event.target.value })
            }
            value={selection.engineId}
          >
            <option value="">Elegir motor</option>
            {engines.map((engine) => (
              <option key={engine.id} value={engine.id}>{engine.label}</option>
            ))}
          </select>
        </label>
      </div>

      {isComplete && (
        <p className="vehicle-selector__confirmation" role="status">
          <i aria-hidden="true" />
          Mostrando repuestos compatibles con tu vehículo
        </p>
      )}
    </section>
  )
}
