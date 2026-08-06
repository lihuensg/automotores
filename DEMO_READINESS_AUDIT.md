# Auditoría de preparación para demo

Fecha: 6 de agosto de 2026

## Alcance

Se auditó y optimizó la experiencia existente sin modificar su diseño, contenido narrativo ni orden de secciones. El recorrido sigue siendo:

1. Hero automotriz controlado por scroll.
2. Exploración visual del sistema Motor.
3. Catálogo de Correas y poleas.
4. Ficha de producto y consulta comercial.

## Rendimiento y animación

- Los dos recorridos GSAP conservan un único `ScrollTrigger` por sección.
- Las transiciones principales animan únicamente `transform` y `opacity`.
- No se animan `filter`, `blur`, `width`, `height`, `top` ni `left`.
- `will-change` se activa mientras el `ScrollTrigger` está activo y vuelve a `auto` al salir o desmontar.
- `gsap.matchMedia()` recrea cada timeline sólo cuando cambia el grupo de breakpoint. El contexto, los media queries, los timelines y sus `ScrollTrigger` se revierten al desmontar.
- Los `requestAnimationFrame` de refresco se cancelan antes de programar otro y durante el cleanup.
- Los listeners de imágenes, `prefers-reduced-motion`, teclado y navegación se eliminan en sus respectivos cleanup. Esto mantiene el comportamiento correcto bajo React StrictMode.
- En dispositivos con actualización lenta se desactivan el grano animado y la grilla decorativa; la narrativa principal se mantiene.

## Imágenes

Las fuentes grandes se conservaron para las fichas. Para las tarjetas se generaron WebP de 640 × 640 con calidad alta:

| Producto | WebP principal | WebP de tarjeta |
| --- | ---: | ---: |
| Kit de distribución | 210.682 B | 56.788 B |
| Correa auxiliar | 200.422 B | 51.980 B |
| Tensor automático | 241.176 B | 62.986 B |
| Polea tensora | 214.860 B | 56.878 B |
| Polea de cigüeñal | 249.454 B | 63.624 B |
| Rodillo guía | 202.760 B | 53.838 B |
| **Total** | **1.319.354 B** | **346.094 B** |

La descarga potencial inicial de las seis tarjetas baja aproximadamente un 73,8%. Las rutas originales y los PNG fuente permanecen sin cambios.

- Hero: la primera imagen WebP se precarga y tiene prioridad alta; las otras dos se cargan de forma anticipada porque forman parte inmediata del scrub.
- Motor: las imágenes se cargan de forma diferida al acercarse a la segunda sección.
- Catálogo: miniaturas WebP con `loading="lazy"`, dimensiones intrínsecas y `aspect-ratio` estable.
- Ficha: usa el WebP grande con carga prioritaria y conserva el fallback SVG.
- Todos los loaders distinguen estado listo/error y evitan revelar una escena incompleta.

## Responsive

Breakpoints funcionales:

- Móvil: hasta 720 px.
- Tablet: 721–1024 px.
- Escritorio: desde 1025 px.
- Escritorio amplio del catálogo: desde 1700 px.
- Pantalla baja: hasta 780 px de alto.
- Móvil apaisado: hasta 960 px de ancho y 520 px de alto.

Se añadieron unidades `dvh`, márgenes de zona segura para iOS, objetivos táctiles de al menos 44 px y una distribución específica para móvil apaisado. En esa última condición sólo el panel técnico puede tener scroll interno cuando la altura no alcanza.

Duraciones de scrollytelling:

- Hero: 650 viewport heights en escritorio y 480 en móvil.
- Motor: 720 viewport heights en escritorio y 460 en móvil.
- En móvil apaisado se acortan a 400 y 380 viewport heights respectivamente para evitar un recorrido excesivo.

## Arquitectura y datos

- `src/config/app.ts`: rutas y media queries compartidos.
- `src/utils/catalog.ts`: búsqueda, disponibilidad, compatibilidad y moneda ARS.
- `src/utils/storage.ts`: lectura/escritura segura de `localStorage`.
- `src/hooks/useAppNavigation.ts`: History API, `popstate`, rutas de producto y foco posterior a navegación.
- `src/data/mockProducts.ts`: catálogo y rutas de imágenes/miniaturas.
- `src/data/mockVehicles.ts`: vehículos de demostración.
- `src/data/vehicleSystems.ts`: contenido y assets de sistemas; hoy sólo Motor.
- `src/config/contact.ts`: número de WhatsApp configurable.

No se añadieron dependencias. React, React DOM y GSAP están en uso; no se detectaron paquetes de producción sobrantes.

## Accesibilidad y resiliencia

- Idioma del documento actualizado a español.
- Foco visible, títulos semánticos y navegación con teclado conservados.
- El panel de consulta mantiene foco dentro del diálogo, cierra con Escape, restaura el foco y lleva al primer campo inválido.
- `prefers-reduced-motion` reemplaza el scrollytelling por una presentación estática y navegable.
- Rutas y productos inexistentes muestran un estado explícito con acciones para volver; ya no caen silenciosamente al inicio.
- `localStorage` está protegido ante restricciones del navegador.
- Se añadieron descripción, Open Graph básico, color de tema y favicon.

## Pendientes antes de una demo comercial real

- Reemplazar `549XXXXXXXXXX` en `src/config/contact.ts` por el número comercial internacional.
- El botón “Enviar consulta desde la web” sigue siendo una confirmación local de demostración; requiere un backend para entrega real.
- Los productos y vehículos son datos mock y deben validarse antes de presentarlos como catálogo real.
- Completar dominio canónico y una imagen Open Graph definitiva cuando exista la URL pública.
- Realizar una pasada visual manual en Safari iOS y un Android de gama baja. El navegador integrado no estuvo disponible en esta sesión, por lo que la comprobación responsive fue estática y por build/HTTP, no por captura automatizada.

## Verificaciones ejecutadas

- `npm.cmd run build`: correcto.
- `npm.cmd run lint`: correcto.
- `git diff --check`: correcto.
- Respuesta HTTP 200 verificada para inicio, ruta de producto, fallback SPA, primer asset del hero, miniatura WebP y favicon.
- Build generado: JS 358,70 kB (118,94 kB gzip), CSS 41,78 kB (8,25 kB gzip).
