import { useEffect, useState } from 'react'
import { EMPTY_VEHICLE_SELECTION, type VehicleSelection } from '../types/catalog'

const STORAGE_KEY = 'motive:selected-vehicle'

function readStoredVehicle(): VehicleSelection {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) return EMPTY_VEHICLE_SELECTION
    const value = JSON.parse(stored) as Partial<VehicleSelection>
    return {
      brandId: typeof value.brandId === 'string' ? value.brandId : '',
      modelId: typeof value.modelId === 'string' ? value.modelId : '',
      year: typeof value.year === 'string' ? value.year : '',
      engineId: typeof value.engineId === 'string' ? value.engineId : '',
    }
  } catch {
    return EMPTY_VEHICLE_SELECTION
  }
}

export function usePersistentVehicleSelection() {
  const [vehicle, setVehicle] = useState<VehicleSelection>(readStoredVehicle)

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(vehicle))
  }, [vehicle])

  return { setVehicle, vehicle }
}
