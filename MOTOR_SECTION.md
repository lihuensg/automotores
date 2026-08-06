# Sección inmersiva Motor

La sección se monta debajo del hero existente y reutiliza la misma estrategia visual: imágenes estáticas superpuestas, contenido HTML accesible y una única línea de tiempo GSAP/ScrollTrigger. No incorpora video, canvas ni un modelo 3D.

## Recorrido

- El acceso `Motor` del selector del hero enlaza con `#motor` mediante scroll suave.
- La sección ocupa `720svh` en escritorio y `460svh` en móvil; su escena interna permanece sticky durante el recorrido.
- La secuencia recorre entrada, vista hero, indicadores técnicos, vista explotada, categorías y llamados a la acción.
- `Volver a sistemas` enlaza con `#systems`, un ancla ubicada en el tramo del hero donde aparece el selector.
- Con `prefers-reduced-motion` se desactiva ScrollTrigger para esta sección, se muestra una composición estática y el contenido vuelve al flujo normal.

## Assets

Los originales PNG se conservaron como fallback y se generaron WebP con calidad 92. Las imágenes se sirven con `<picture>`.

| Imagen | PNG | WebP | Reducción | SSIM |
| --- | ---: | ---: | ---: | ---: |
| `motor-entry` | 1.86 MiB | 168 KiB | 91.2% | 0.989963 |
| `motor-hero` | 1.93 MiB | 196 KiB | 90.1% | 0.991820 |
| `motor-exploded` | 2.06 MiB | 223 KiB | 89.4% | 0.990274 |

Los tres archivos tienen 1672×941 px. Sus rutas públicas son:

```text
/images/automotive/motor-entry.webp
/images/automotive/motor-hero.webp
/images/automotive/motor-exploded.webp
```

La carga espera los eventos reales de los elementos `<img>` y su decodificación antes de crear la línea de tiempo. El loader sigue visible hasta que las tres capas quedan utilizables.

## Arquitectura

- `src/data/vehicleSystems.ts`: modelo `VehicleSystem` y contenido del sistema Motor.
- `src/components/automotive/motor/MotorSystemSection.tsx`: composición de la sección.
- `MotorScene.tsx`: capas de imagen y ambientación visual.
- `MotorCopy.tsx`: bloques editoriales e indicadores técnicos.
- `MotorCategoriesPanel.tsx`: categorías y CTA accesibles.
- `src/hooks/useMotorScrollTimeline.ts`: única línea de tiempo y único ScrollTrigger de la sección.
- `src/hooks/useImageReadiness.ts`: carga y decodificación reutilizable, segura bajo React StrictMode.
- `motor-system-section.css`: sticky, responsive y alternativa de movimiento reducido.

La animación principal modifica únicamente `transform` y `opacity`. `will-change` se aplica a las capas compositoras solo mientras el ScrollTrigger está activo. El cleanup cancela el `requestAnimationFrame` pendiente y revierte el contexto GSAP, eliminando timeline, trigger y estilos inline al desmontar.

## Agregar otro sistema

1. Incorporar sus tres imágenes (`entry`, `hero` y `exploded`) en PNG y WebP.
2. Crear otro objeto que cumpla `VehicleSystem` en `src/data/vehicleSystems.ts`, con identificador, textos, indicadores, categorías y CTA propios.
3. Agregar ese objeto a `vehicleSystems` y renderizar otro `MotorSystemSection` pasándole el nuevo sistema, o renombrar el componente a uno genérico cuando se active el segundo sistema.
4. Añadir el enlace del selector hacia el `id` del sistema.

Los identificadores de sección, títulos, panel de categorías, loader y cabecera se derivan de los datos. La secuencia de scroll y la gestión de carga no necesitan duplicarse.

## Dependencias y verificación

No se añadieron dependencias. La implementación usa React, TypeScript y las dependencias GSAP/ScrollTrigger ya presentes.

```bash
npm run typecheck
npm run lint
npm run build
```
