type RouteNotFoundProps = {
  onCatalog: () => void
  onHome: () => void
  path: string
}

export function RouteNotFound({ onCatalog, onHome, path }: RouteNotFoundProps) {
  return (
    <main className="route-state" id="route-state" tabIndex={-1}>
      <span>RUTA NO DISPONIBLE</span>
      <h1>No encontramos esta página</h1>
      <p>
        La dirección <code>{path}</code> no corresponde a una sección disponible en
        esta demostración.
      </p>
      <div>
        <button onClick={onCatalog} type="button">Ir al catálogo</button>
        <button onClick={onHome} type="button">Volver al inicio</button>
      </div>
    </main>
  )
}
