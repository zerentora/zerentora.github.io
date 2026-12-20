# Zeréntora Lab — Sitio Web Modular (GitHub Pages)

Proyecto estático, independiente y modular. No modifica ningún archivo previo de identidad de marca.

## Publicación en GitHub Pages
1. Suba el contenido de `zerentora-lab-website/` a un repositorio de GitHub.
2. Active **Settings → Pages** (`main` / `/ (root)`).
3. Rutas relativas (`./`) garantizan compatibilidad en subcarpetas.

## Ocultar, activar o eliminar secciones
- En `js/config.js`, cambie `modules.<clave>` a `false` o `true`.
- Para eliminar permanentemente, borre el `<section data-module="...">` del HTML.

## Actualizar datos y enlaces
- Edite `js/data.js` para productos y FAQs.
- Configure `canonicalBaseUrl`, `whatsapp.phoneE164`, `googleForms.pilotCohortUrl` y `googleForms.contactFormUrl` en `js/config.js`, además de `robots.txt` y `sitemap.xml`.
