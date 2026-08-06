import { useCallback, useEffect, useState } from 'react'
import { APP_ROUTES } from '../config/app'

export type AppRoute =
  | { kind: 'home' }
  | { kind: 'product'; productId: string }
  | { kind: 'not-found'; path: string }

function readRoute(): AppRoute {
  if (typeof window === 'undefined') return { kind: 'home' }
  if (window.location.pathname === '/') return { kind: 'home' }

  const match = window.location.pathname.match(/^\/productos\/([^/]+)\/?$/)
  if (match?.[1]) {
    try {
      return { kind: 'product', productId: decodeURIComponent(match[1]) }
    } catch {
      return { kind: 'not-found', path: window.location.pathname }
    }
  }

  return { kind: 'not-found', path: window.location.pathname }
}

function focusRouteTarget(targetId: string) {
  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => {
      const target = document.getElementById(targetId)
      target?.scrollIntoView()
      target?.focus({ preventScroll: true })
    })
  })
}

export function useAppNavigation() {
  const [route, setRoute] = useState<AppRoute>(readRoute)

  useEffect(() => {
    const handlePopState = () => setRoute(readRoute())
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const navigateToProduct = useCallback((productId: string) => {
    window.history.pushState({}, '', APP_ROUTES.product(productId))
    setRoute({ kind: 'product', productId })
    window.scrollTo({ top: 0, behavior: 'auto' })
    focusRouteTarget('product-detail')
  }, [])

  const navigateToHome = useCallback((targetId?: string) => {
    const destination = targetId ? `/#${targetId}` : APP_ROUTES.home
    window.history.pushState({}, '', destination)
    setRoute({ kind: 'home' })
    if (targetId) focusRouteTarget(targetId)
    else window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  return { navigateToHome, navigateToProduct, route }
}
