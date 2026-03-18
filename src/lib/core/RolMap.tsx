import type { CSSProperties, ReactNode } from 'react'

export type RolMapProps = {
  className?: string
  style?: CSSProperties
  children?: ReactNode
}

export function RolMap({ className, style, children }: RolMapProps) {
  return (
    <div className={className} style={style}>
      {children}
    </div>
  )
}
