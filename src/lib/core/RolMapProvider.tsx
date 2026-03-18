import { useMemo, useState, type PropsWithChildren } from 'react'
import type Map from 'ol/Map'
import { RolMapContext } from './RolMapContext'

export type RolMapProviderProps = PropsWithChildren

export function RolMapProvider({ children }: RolMapProviderProps) {
  const [map, setMap] = useState<Map | null>(null)

  const value = useMemo(() => ({ map, setMap }), [map])

  return <RolMapContext.Provider value={value}>{children}</RolMapContext.Provider>
}
