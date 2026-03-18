import { createContext } from 'react'
import type Map from 'ol/Map'

export type MapContextValue = {
  map: Map | null
  setMap: (nextMap: Map | null) => void
}

export const MapContext = createContext<MapContextValue | null>(null)
