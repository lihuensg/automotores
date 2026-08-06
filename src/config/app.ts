export const APP_ROUTES = {
  catalog: '/#catalogo-correas-poleas',
  home: '/',
  product: (productId: string) => `/productos/${encodeURIComponent(productId)}`,
  systems: '/#systems',
} as const

export const ANIMATION_MEDIA = {
  desktop: '(min-width: 1025px)',
  mobile: '(max-width: 720px)',
  tablet: '(min-width: 721px) and (max-width: 1024px)',
} as const
