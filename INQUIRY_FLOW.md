# Detalle de producto y consultas

El flujo comercial se completa sin carrito, checkout ni pagos:

```text
Catálogo → /productos/:id → compatibilidad → consulta
```

## Navegación

La aplicación utiliza History API, sin dependencias adicionales. `HomePage` interpreta `/productos/:id`, escucha `popstate` y permite acceso directo bajo el fallback SPA de Vite. En producción, el hosting debe redirigir las rutas desconocidas a `index.html`.

## WhatsApp

El único número configurable está en:

```text
src/config/contact.ts
```

Reemplazar `549XXXXXXXXXX` por el número comercial internacional, sin `+`, espacios ni guiones. La URL se genera como `https://wa.me/{numero}?text={mensaje}` y el mensaje se codifica con `encodeURIComponent`.

El mensaje omite correo, localidad, vehículo o comentario cuando no fueron completados.

## Formulario web

Actualmente “Enviar consulta desde la web” valida y construye un objeto `ProductInquiry`, pero no realiza una petición de red. La confirmación declara expresamente que la consulta solo fue preparada.

Para conectarlo a un backend:

1. Crear un cliente HTTP, por ejemplo `src/services/inquiries.ts`.
2. Enviar `inquiry.inquiry` desde `useProductInquiry.submitWeb` mediante `POST /api/inquiries`.
3. Reemplazar el estado simulado por estados `idle`, `loading`, `success` y `error`.
4. Mantener la validación del servidor como fuente definitiva y mostrar errores mediante la región `aria-live` existente.
5. Configurar la URL de API mediante una variable `VITE_API_URL`, sin hardcodearla en componentes.

## Persistencia

`localStorage` conserva únicamente:

- vehículo seleccionado;
- último nombre;
- último teléfono;
- última localidad.

El correo, comentario, motivos y consulta completa no se persisten.

## Accesibilidad

El drawer usa `role="dialog"`, `aria-modal`, foco inicial, trampa de Tab, cierre con Escape, restauración del foco que lo abrió y bloqueo temporal del scroll de fondo. Los errores se asocian con `aria-describedby` y las confirmaciones usan `aria-live`.

## Verificación

```bash
npm run typecheck
npm run lint
npm run build
```
