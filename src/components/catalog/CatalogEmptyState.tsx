type CatalogEmptyStateProps = {
  onReset: () => void
}

export function CatalogEmptyState({ onReset }: CatalogEmptyStateProps) {
  return (
    <div className="catalog-empty-state" role="status">
      <span aria-hidden="true">Ø</span>
      <h3>No encontramos productos compatibles</h3>
      <p>Probá con otro vehículo, término de búsqueda o rango de filtros.</p>
      <button onClick={onReset} type="button">Restablecer filtros</button>
    </div>
  )
}
