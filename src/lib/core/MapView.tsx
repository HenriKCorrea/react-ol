import type { CSSProperties, ReactNode } from 'react'

export type MapViewProps = {
  className?: string
  style?: CSSProperties
  children?: ReactNode
}

export function MapView({ className, style, children }: MapViewProps) {
  return (
    <div className={className} style={style}>
      {children}
    </div>
  )
}
