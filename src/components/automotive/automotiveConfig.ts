export const AUTOMOTIVE_IMAGES = [
  {
    fallback: '/images/automotive/pickup-assembled.png',
    webp: '/images/automotive/pickup-assembled.webp',
  },
  {
    fallback: '/images/automotive/pickup-partial.png',
    webp: '/images/automotive/pickup-partial.webp',
  },
  {
    fallback: '/images/automotive/pickup-exploded.png',
    webp: '/images/automotive/pickup-exploded.webp',
  },
] as const

export const AUTOMOTIVE_CHAPTERS = [
  {
    title: 'Todo lo que mueve tu vehículo',
    description: 'Repuestos para mantener cada sistema en funcionamiento.',
    action: 'Explorar autopartes',
  },
  {
    title: 'Cada sistema cumple una función esencial',
    description:
      'Suspensión, ruedas, chasis y carrocería trabajando como una sola unidad.',
  },
  {
    title: 'Conocé cada parte de tu vehículo',
    description:
      'Motor, transmisión, frenos, suspensión y componentes estructurales.',
  },
  {
    title: 'Encontrá el repuesto correcto',
    description: 'Elegí el sistema y accedé a sus componentes.',
    action: 'Ver categorías',
  },
] as const

export const AUTOMOTIVE_CATEGORIES = [
  { label: 'Motor', href: '#motor' },
  { label: 'Transmisión' },
  { label: 'Suspensión' },
  { label: 'Frenos' },
  { label: 'Ruedas' },
  { label: 'Carrocería' },
] as const
