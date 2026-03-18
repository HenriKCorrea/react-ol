import { createContext } from 'react'
import type Map from 'ol/Map'

export type RolMapContextValue = {
  setMap: (nextMap: Map | null) => void
  setTarget: typeof Map.prototype.setTarget
  addLayer: typeof Map.prototype.addLayer
  removeLayer: typeof Map.prototype.removeLayer
}

export const RolMapContext = createContext<RolMapContextValue | null>(null)
