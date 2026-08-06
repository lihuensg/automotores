type MotorLoaderProps = {
  hasError: boolean
  isReady: boolean
  systemTitle: string
}

export function MotorLoader({ hasError, isReady, systemTitle }: MotorLoaderProps) {
  if (isReady) return null

  return (
    <div className="motor-loader" role="status" aria-live="polite">
      <span aria-hidden="true" />
      {hasError
        ? 'No se pudieron cargar todas las imágenes'
        : `Cargando sistema ${systemTitle.toLowerCase()}`}
    </div>
  )
}
