import { productBrands, productTypes } from '../../data/mockProducts'
import type { CatalogFilters } from '../../types/catalog'

type ProductFiltersProps = {
  filters: CatalogFilters
  isOpen: boolean
  onChange: (filters: CatalogFilters) => void
  onReset: () => void
  onToggle: () => void
}

export function ProductFilters({
  filters,
  isOpen,
  onChange,
  onReset,
  onToggle,
}: ProductFiltersProps) {
  return (
    <aside className="product-filters" data-open={isOpen || undefined}>
      <button
        aria-controls="product-filter-fields"
        aria-expanded={isOpen}
        className="product-filters__toggle"
        onClick={onToggle}
        type="button"
      >
        Filtros
        <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
      </button>

      <div id="product-filter-fields" className="product-filters__body">
        <div className="product-filters__heading">
          <h3>Filtrar productos</h3>
          <button className="catalog-text-button" onClick={onReset} type="button">
            Limpiar filtros
          </button>
        </div>

        <label>
          <span>Tipo de producto</span>
          <select
            onChange={(event) =>
              onChange({
                ...filters,
                productType: event.target.value as CatalogFilters['productType'],
              })
            }
            value={filters.productType}
          >
            <option value="">Todos los tipos</option>
            {productTypes.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </label>

        <label>
          <span>Marca</span>
          <select
            onChange={(event) => onChange({ ...filters, brand: event.target.value })}
            value={filters.brand}
          >
            <option value="">Todas las marcas</option>
            {productBrands.map((brand) => (
              <option key={brand} value={brand}>{brand}</option>
            ))}
          </select>
        </label>

        <label>
          <span>Disponibilidad</span>
          <select
            onChange={(event) =>
              onChange({
                ...filters,
                availability: event.target.value as CatalogFilters['availability'],
              })
            }
            value={filters.availability}
          >
            <option value="">Cualquier estado</option>
            <option value="available">En stock</option>
            <option value="low-stock">Últimas unidades</option>
            <option value="out-of-stock">Sin stock</option>
          </select>
        </label>

        <fieldset>
          <legend>Rango de precio</legend>
          <div className="product-filters__price">
            <label>
              <span>Desde</span>
              <input
                inputMode="numeric"
                min="0"
                onChange={(event) => onChange({ ...filters, minPrice: event.target.value })}
                placeholder="$ 0"
                step="1000"
                type="number"
                value={filters.minPrice}
              />
            </label>
            <label>
              <span>Hasta</span>
              <input
                inputMode="numeric"
                min="0"
                onChange={(event) => onChange({ ...filters, maxPrice: event.target.value })}
                placeholder="Sin límite"
                step="1000"
                type="number"
                value={filters.maxPrice}
              />
            </label>
          </div>
        </fieldset>
      </div>
    </aside>
  )
}
