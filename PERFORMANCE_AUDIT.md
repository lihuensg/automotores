# Auditoría de rendimiento del hero

Fecha: 2026-08-05

## Resultado

El diseño, los cuatro capítulos y los puntos narrativos se conservaron. Las transiciones principales siguen usando exclusivamente `transform` y `opacity`.

## Assets

Las tres imágenes originales miden `1672 × 941` y se mantienen como fallback PNG.

| Estado | PNG | WebP calidad 92 | Reducción |
| --- | ---: | ---: | ---: |
| Armada | 1.687.774 B | 133.652 B | 92,1% |
| Parcial | 1.860.742 B | 162.902 B | 91,2% |
| Explotada | 1.994.500 B | 198.968 B | 90,0% |
| **Total transferible** | **5.543.016 B** | **495.522 B** | **91,1%** |

Las variantes WebP conservaron las dimensiones originales. La comparación objetiva con FFmpeg dio un SSIM de `0,9908–0,9921`, además de una revisión visual sin pérdida perceptible.

WebP se sirve con `<picture>` y PNG queda como fallback. El primer WebP se precarga desde `index.html` con prioridad alta. Los otros dos se solicitan inmediatamente desde el hero. ScrollTrigger se activa sólo después de que los tres elementos terminen de cargar y decodificar.

La compresión reduce transferencia y tiempo de decodificación, pero no el tamaño del bitmap ya decodificado: las tres capas ocupan aproximadamente 18 MB en memoria RGBA. Por eso `will-change` sólo se activa mientras el ScrollTrigger está dentro del viewport.

## Composición y pintura

- No se animan `filter`, `blur`, `width`, `height`, `top`, `left` ni `background-position`.
- Las imágenes usan sólo escala, desplazamiento transformado y opacidad.
- Los textos, categorías, glow y progreso usan únicamente transform y opacidad durante el scroll.
- Se eliminó `mix-blend-mode` del grano.
- El indicador inferior pasó de animar el fondo a animar un pseudo-elemento con `transform`.
- El grano se desactiva en móvil y dispositivos con `update: slow`.
- La escena usa contención de layout y pintura para limitar invalidaciones externas.
- Las sombras restantes son estáticas y no cambian durante la animación.

## ScrollTrigger y React

- Existe una única timeline y un único ScrollTrigger para la secuencia.
- Escritorio usa `scrub: 0.55`; dispositivos táctiles o de hasta 720 px usan `scrub: 0.35` para reducir trabajo posterior al gesto.
- `invalidateOnRefresh` conserva el encuadre en cambios de viewport.
- Sólo se solicita un `requestAnimationFrame` para ejecutar `ScrollTrigger.refresh()` después de la decodificación.
- `gsap.context().revert()` elimina timeline y ScrollTrigger al desmontar.
- Los listeners de carga y error se eliminan al resolver o desmontar.
- El listener de `prefers-reduced-motion` también tiene cleanup, por lo que React StrictMode no deja duplicados.

## Verificaciones

- TypeScript: correcto.
- Oxlint: correcto.
- `npm run build`: correcto.
- Documento, tres WebP y tres PNG: HTTP 200 con MIME correcto.
- Build de JavaScript: 310,78 kB; gzip 106,50 kB.

No se pudo tomar un perfil de FPS/GPU ni capturas responsive porque el navegador integrado no estaba disponible en la sesión. La variante móvil fue verificada a nivel de reglas, propiedades animadas, carga de assets y compilación.
