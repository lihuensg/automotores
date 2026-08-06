# Flujo de catálogo: Correas y poleas

El primer flujo comercial funciona completamente en frontend y conserva el hero y la experiencia visual Motor existentes:

```text
Motor → Correas y poleas → selección de vehículo → búsqueda y filtros
```

No se incorporaron rutas externas, backend, carrito, pagos, autenticación ni dependencias nuevas.

## Navegación

- `#motor-categories`: panel final de categorías del sistema Motor.
- `#catalogo-correas-poleas`: catálogo funcional de Correas y poleas.
- `#systems`: regreso al selector de sistemas del hero.

La categoría activa se conserva en el estado local de `HomePage`. “Correas y poleas” es un enlace semántico y las categorías pendientes son botones que publican el mensaje accesible “Esta categoría estará disponible próximamente.”

## Datos y filtrado

- `src/types/catalog.ts`: tipos estrictos para productos, compatibilidades, vehículos, selección y filtros.
- `src/data/mockProducts.ts`: ocho productos, precios en ARS, stock, SKU y compatibilidades.
- `src/data/mockVehicles.ts`: tres marcas ficticias, seis modelos, años y motorizaciones normalizados.

El filtrado se deriva con `useMemo` y combina:

- texto por nombre, SKU, marca o tipo;
- tipo de producto;
- marca del repuesto;
- disponibilidad;
- precio mínimo y máximo;
- marca, modelo, año y motorización del vehículo.

La selección de vehículo es progresiva: modelo, año y motor permanecen deshabilitados hasta que el paso anterior se completa. Cambiar un paso superior restablece solamente sus dependencias.

## Componentes

```text
src/components/catalog/
├── CatalogSection.tsx
├── CatalogHeader.tsx
├── VehicleSelector.tsx
├── ProductFilters.tsx
├── ProductGrid.tsx
├── ProductCard.tsx
├── CatalogEmptyState.tsx
└── catalog.css
```

`CatalogSection` contiene solamente el estado local de esta etapa. Las listas filtradas son derivadas, por lo que no existe estado duplicado ni un store global.

Las imágenes de producto usan un placeholder técnico SVG consistente generado en el componente, sin descargas ni logotipos de terceros.

## Imágenes de producto

Las seis imágenes disponibles se sirven en WebP desde las rutas centralizadas en `src/data/mockProducts.ts`. Los PNG originales de 1254×1254 se conservan como fuente.

| Producto | WebP | Peso WebP | SSIM |
| --- | --- | ---: | ---: |
| Kit de distribución | `timing-kit.webp` | 206 KiB | 0.990320 |
| Correa auxiliar | `accessory-belt.webp` | 196 KiB | 0.989845 |
| Tensor automático | `automatic-tensioner.webp` | 236 KiB | 0.988317 |
| Polea tensora | `tensioner-pulley.webp` | 210 KiB | 0.989057 |
| Polea de cigüeñal | `crankshaft-pulley.webp` | 244 KiB | 0.988549 |
| Rodillo guía | `guide-roller.webp` | 198 KiB | 0.989656 |

La conversión WebP calidad 92 redujo los archivos entre aproximadamente 89% y 90%, sin cambiar dimensiones. `Kit de correa y tensor` y `Correa de distribución` usan `product-fallback.svg` hasta contar con una imagen específica.

`ProductVisual` concentra carga diferida, dimensiones explícitas, texto alternativo y fallback por error. Las tarjetas reservan un contenedor cuadrado y la galería omite miniaturas cuando el producto solo tiene una imagen.

## Responsive y accesibilidad

- Escritorio estándar: grid de tres productos y filtros laterales sticky.
- Escritorio amplio desde 1700 px: cuatro productos.
- Tablet: dos productos y filtros reorganizados sobre el grid.
- Móvil: una columna y filtros dentro de un panel desplegable.
- Todos los controles tienen labels, foco visible, estados disabled y objetivos táctiles adecuados.
- Resultados, compatibilidad completa, categorías pendientes y acciones de detalle usan regiones de estado accesibles.
- Las transiciones principales usan `transform` y `opacity`; `prefers-reduced-motion` desactiva la entrada animada.

El panel final de Motor se elevó respecto del borde inferior para preservar espacio en 1366×768, 1440×900 y 1920×1080. Su indicación ahora dice “Seleccioná una categoría”.

## Verificación

```bash
npm run typecheck
npm run lint
npm run build
```
