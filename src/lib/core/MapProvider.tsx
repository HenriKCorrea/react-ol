import { useMemo, useState, type PropsWithChildren } from 'react'
import type Map from 'ol/Map'
import { MapContext } from './MapContext'

export type MapProviderProps = PropsWithChildren

export function MapProvider({ children }: MapProviderProps) {
  const [map, setMap] = useState<Map | null>(null)

  const value = useMemo(() => ({ map, setMap }), [map])

  return <MapContext.Provider value={value}>{children}</MapContext.Provider>
}
