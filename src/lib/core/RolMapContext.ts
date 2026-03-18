import { createContext } from 'react'
import type Map from 'ol/Map'

export type RolMapContextValue = {
  map: Map | null
  setMap: (nextMap: Map | null) => void
}

export const RolMapContext = createContext<RolMapContextValue | null>(null)
