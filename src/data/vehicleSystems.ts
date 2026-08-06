export type SystemImage = {
  fallback: string
  webp: string
}

type VehicleSystemCategoryBase = {
  id: string
  label: string
}

export type VehicleSystemCategory = VehicleSystemCategoryBase & (
  | {
      availability: 'available'
      href: string
    }
  | {
      availability: 'coming-soon'
    }
)

export type VehicleSystem = {
  id: string
  systemLabel: string
  title: string
  description: string
  images: {
    entry: SystemImage
    hero: SystemImage
    exploded: SystemImage
  }
  heroCopy: {
    title: string
    description: string
  }
  explodedCopy: {
    title: string
    description: string
  }
  technicalIndicators: readonly string[]
  categories: readonly VehicleSystemCategory[]
  primaryCta: {
    label: string
    href: string
  }
  secondaryCta: {
    label: string
    href: string
  }
}

export const motorSystem: VehicleSystem = {
  id: 'motor',
  systemLabel: 'SISTEMA 01',
  title: 'Motor',
  description: 'El núcleo del rendimiento, la eficiencia y la confiabilidad.',
  images: {
    entry: {
      fallback: '/images/automotive/motor-entry.png',
      webp: '/images/automotive/motor-entry.webp',
    },
    hero: {
      fallback: '/images/automotive/motor-hero.png',
      webp: '/images/automotive/motor-hero.webp',
    },
    exploded: {
      fallback: '/images/automotive/motor-exploded.png',
      webp: '/images/automotive/motor-exploded.webp',
    },
  },
  heroCopy: {
    title: 'Todo comienza en el motor',
    description: 'Cada componente trabaja para transformar energía en movimiento.',
  },
  explodedCopy: {
    title: 'Explorá cada componente',
    description:
      'Identificá el sistema y accedé a los repuestos que necesitás.',
  },
  technicalIndicators: [
    'Combustión',
    'Refrigeración',
    'Lubricación',
    'Admisión',
  ],
  categories: [
    { id: 'bloque-motor', label: 'Bloque motor', availability: 'coming-soon' },
    { id: 'admision', label: 'Admisión', availability: 'coming-soon' },
    {
      id: 'correas-poleas',
      label: 'Correas y poleas',
      availability: 'available',
      href: '#catalogo-correas-poleas',
    },
    {
      id: 'refrigeracion',
      label: 'Refrigeración',
      availability: 'coming-soon',
    },
    { id: 'lubricacion', label: 'Lubricación', availability: 'coming-soon' },
    {
      id: 'sensores-inyeccion',
      label: 'Sensores e inyección',
      availability: 'coming-soon',
    },
  ],
  primaryCta: {
    label: 'Ver todos los repuestos de motor',
    href: '#motor-categories',
  },
  secondaryCta: {
    label: 'Volver a sistemas',
    href: '#systems',
  },
}

export const vehicleSystems: readonly VehicleSystem[] = [motorSystem]
