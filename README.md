# Experiencia automotriz de imágenes con scroll

Experiencia de scrollytelling y consulta comercial construida con React. Incluye el hero original, la sección inmersiva Motor, el catálogo de Correas y poleas, fichas de producto y consultas por WhatsApp o formulario simulado.

## Ejecutar

```bash
npm install
npm run dev
```

Vite mostrará la URL local en la terminal (normalmente `http://localhost:5173`).

## Verificar

```bash
npm run typecheck
npm run lint
npm run build
```

## Imágenes

La secuencia utiliza estas rutas:

```text
public/images/automotive/pickup-assembled.png
public/images/automotive/pickup-partial.png
public/images/automotive/pickup-exploded.png
```

Cada PNG conserva una variante `.webp` optimizada que se sirve mediante `<picture>`, manteniendo el PNG como fallback. Las imágenes se cargan y decodifican antes de activar ScrollTrigger. Con `prefers-reduced-motion` se muestra la vista explotada y todo el contenido conserva un flujo de navegación normal.

La arquitectura y los puntos de animación están documentados en [MOTOR_SECTION.md](./MOTOR_SECTION.md). El catálogo, sus filtros y datos mock se describen en [CATALOG_FLOW.md](./CATALOG_FLOW.md).

La ficha de producto, configuración de WhatsApp y futura integración del formulario están documentadas en [INQUIRY_FLOW.md](./INQUIRY_FLOW.md).
