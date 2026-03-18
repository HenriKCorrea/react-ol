import { useContext } from 'react'
import { RolMapContext } from '../core/RolMapContext'

export function useRolMap() {
  const context = useContext(RolMapContext)

  if (!context) {
    throw new Error('useRolMap must be used inside RolMapProvider')
  }

  return context
}
