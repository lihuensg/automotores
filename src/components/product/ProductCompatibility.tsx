import { describeCompatibility, resolveSelectedVehicle } from '../../data/mockVehicles'
import type { CatalogProduct, VehicleSelection } from '../../types/catalog'
import { VehicleSelector } from '../catalog/VehicleSelector'

type Props = { product: CatalogProduct; selection: VehicleSelection; onChange: (value: VehicleSelection) => void; onInquiry: () => void }

export function ProductCompatibility({ product, selection, onChange, onInquiry }: Props) {
  const vehicle = resolveSelectedVehicle(selection)
  const compatible = vehicle ? product.compatibilities.some((item) => item.modelId === vehicle.modelId && vehicle.numericYear >= item.yearFrom && vehicle.numericYear <= item.yearTo && item.engineIds.includes(vehicle.engineId)) : false
  return (
    <section className="product-compatibility" aria-labelledby="compatibility-title">
      <div className="product-compatibility__status" data-state={!vehicle ? 'empty' : compatible ? 'compatible' : 'incompatible'}>
        <span>COMPATIBILIDAD</span><h2 id="compatibility-title">{!vehicle ? 'Seleccioná tu vehículo para verificar compatibilidad.' : compatible ? 'Compatible con el vehículo seleccionado' : 'Este repuesto no figura como compatible con el vehículo seleccionado.'}</h2>
        {vehicle && <p>{vehicle.brand} · {vehicle.model} · {vehicle.numericYear} · {vehicle.engine}</p>}
        {!vehicle && <button onClick={() => document.querySelector<HTMLElement>('#detail-vehicle-selector select')?.focus()} type="button">Seleccionar vehículo</button>}
        {vehicle && !compatible && <button onClick={onInquiry} type="button">Consultar igualmente</button>}
      </div>
      <div id="detail-vehicle-selector"><VehicleSelector onChange={onChange} onClear={() => onChange({ brandId: '', modelId: '', year: '', engineId: '' })} selection={selection} /></div>
      <details><summary>Ver compatibilidad detallada</summary><ul>{product.compatibilities.map((item) => <li key={`${item.modelId}-${item.yearFrom}`}>{describeCompatibility(item)}</li>)}</ul></details>
    </section>
  )
}
