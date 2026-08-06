type AutomotiveLoaderProps = {
  hasError: boolean
  isReady: boolean
}

export function AutomotiveLoader({
  hasError,
  isReady,
}: AutomotiveLoaderProps) {
  if (isReady) return null

  return (
    <div className="automotive-loader" role="status" aria-live="polite">
      <span aria-hidden="true" />
      {hasError ? 'No se pudieron cargar todas las imágenes' : 'Preparando escena'}
    </div>
  )
}
