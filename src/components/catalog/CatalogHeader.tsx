type CatalogHeaderProps = {
  onSearchChange: (value: string) => void
  resultCount: number
  search: string
}

export function CatalogHeader({
  onSearchChange,
  resultCount,
  search,
}: CatalogHeaderProps) {
  return (
    <header className="catalog-header">
      <nav aria-label="Migas de pan" className="catalog-breadcrumb">
        <a href="#motor-categories">Motor</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Correas y poleas</span>
      </nav>

      <div className="catalog-header__intro">
        <div>
          <span className="catalog-eyebrow">CATÁLOGO TÉCNICO</span>
          <h2 id="catalogo-correas-poleas-title">Correas y poleas</h2>
          <p>Encontrá componentes compatibles con tu vehículo.</p>
        </div>
        <p className="catalog-result-count" role="status" aria-live="polite">
          <strong>{resultCount}</strong> {resultCount === 1 ? 'resultado' : 'resultados'}
        </p>
      </div>

      <label className="catalog-search">
        <span>Buscar repuestos</span>
        <span className="catalog-search__control">
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="6.5" />
            <path d="m16 16 4 4" />
          </svg>
          <input
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Buscar por nombre, código o número de pieza"
            type="search"
            value={search}
          />
        </span>
      </label>
    </header>
  )
}
