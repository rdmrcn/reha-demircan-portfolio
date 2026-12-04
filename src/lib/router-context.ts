import { createContext, useContext } from 'react'

export type RouterContextValue = {
  pathname: string
  navigate: (to: string, options?: { hash?: string }) => void
}

export const RouterContext = createContext<RouterContextValue | null>(null)

export function useRouter() {
  const ctx = useContext(RouterContext)
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider')
  }
  return ctx
}
