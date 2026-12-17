# La Colonial Vélez v3 - Astro + Tailwind CSS

Incluye:
- Carta oficial completa (Menú Principal, Brunch & Desayunos, Postres & Helados, Bebidas & Cócteles).
- Carrito de pedidos (`CartDrawer.astro`) para ir agregando múltiples platos, variantes y bebidas y enviar todo el pedido consolidado en un solo mensaje por WhatsApp (+57 310 850 0999).
- Animaciones de aparición suave al hacer scroll (`IntersectionObserver` + `.reveal`).

## Cómo reemplazar en tu proyecto
1. Reemplaza la carpeta `src/` completa en tu proyecto actual de Astro.
2. Si tu proyecto usa Tailwind v3 (`@astrojs/tailwind`), elimina `@import "tailwindcss";` en `src/styles/global.css` y deja las clases `.reveal`.
