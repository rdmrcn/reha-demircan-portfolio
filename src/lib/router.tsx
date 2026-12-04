import { useCallback, useEffect, useState, type ReactNode } from 'react'
import { RouterContext } from './router-context'

function normalizePath(path: string): string {
  if (!path || path === '/') return '/'
  return path.endsWith('/') ? path.slice(0, -1) : path
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window === 'undefined' ? '/' : normalizePath(window.location.pathname),
  )

  useEffect(() => {
    const onPopState = () => {
      setPathname(normalizePath(window.location.pathname))
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const navigate = useCallback((to: string, options?: { hash?: string }) => {
    const nextPath = normalizePath(to)
    const hash = options?.hash ? (options.hash.startsWith('#') ? options.hash : `#${options.hash}`) : ''
    const nextUrl = `${nextPath}${hash}`

    if (typeof window !== 'undefined') {
      const currentFull = `${normalizePath(window.location.pathname)}${window.location.hash}`
      if (currentFull !== nextUrl) {
        window.history.pushState(null, '', nextUrl)
      }
    }

    setPathname(nextPath)

    if (hash) {
      const targetId = hash.slice(1)
      window.requestAnimationFrame(() => {
        const el = document.getElementById(targetId)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' })
        }
      })
    } else if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [])

  return (
    <RouterContext.Provider value={{ pathname, navigate }}>
      {children}
    </RouterContext.Provider>
  )
}
