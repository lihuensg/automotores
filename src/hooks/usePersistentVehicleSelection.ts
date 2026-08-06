import { useEffect, useState } from 'react'
import { EMPTY_VEHICLE_SELECTION, type VehicleSelection } from '../types/catalog'
import { readStorageJson, writeStorageJson } from '../utils/storage'

const STORAGE_KEY = 'motive:selected-vehicle'

function readStoredVehicle(): VehicleSelection {
  return readStorageJson(STORAGE_KEY, EMPTY_VEHICLE_SELECTION, (stored) => {
    const value = typeof stored === 'object' && stored !== null
      ? stored as Partial<VehicleSelection>
      : {}
    return {
      brandId: typeof value.brandId === 'string' ? value.brandId : '',
      modelId: typeof value.modelId === 'string' ? value.modelId : '',
      year: typeof value.year === 'string' ? value.year : '',
      engineId: typeof value.engineId === 'string' ? value.engineId : '',
    }
  })
}

export function usePersistentVehicleSelection() {
  const [vehicle, setVehicle] = useState<VehicleSelection>(readStoredVehicle)

  useEffect(() => {
    writeStorageJson(STORAGE_KEY, vehicle)
  }, [vehicle])

  return { setVehicle, vehicle }
}
