import type { SelectedVehicle } from '../../types/catalog'

export function InquiryVehicleSummary({ vehicle }: { vehicle?: SelectedVehicle }) {
  return <section className="inquiry-vehicle"><h3>Vehículo seleccionado</h3>{vehicle ? <p>{vehicle.brand} · {vehicle.model} · {vehicle.numericYear} · {vehicle.engine}</p> : <p className="inquiry-warning">Completá tu vehículo para validar la compatibilidad antes de consultar.</p>}</section>
}
