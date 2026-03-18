import type { ReactNode } from 'react'

export type TileLayerProps = {
  children?: ReactNode
}

export function TileLayer({ children }: TileLayerProps) {
  return <>{children}</>
}
