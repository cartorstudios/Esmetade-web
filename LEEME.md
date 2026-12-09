# Esmetade S.R.L. — Propuesta de rediseño web

Sitio estático (HTML + CSS + JS, sin dependencias). Compatible con GitHub Pages, Netlify
o el hosting actual de metalurgicaade.com.ar. Se abre con doble clic en `index.html`.

## Contenido

Todos los datos salen del sitio actual (metalurgicaade.com.ar): año de inicio (1966), lema,
servicios, maquinaria (12 tornos automáticos, torno automático CNC, torno CNC, centro de
mecanizado, microcreadora de engranajes, pasaje de barra de hasta 60 mm), productos,
dirección, teléfono y email. No se agregaron certificaciones, medidas, modelos ni precios.

Las fotos son de referencia (Unsplash, uso libre). Reemplazarlas por fotos reales de la planta
y de los productos: mismo nombre de archivo en `img/` y actualizar la ruta en `index.html`.

## Para pasar de demo a sitio oficial

1. `index.html`: borrar el bloque "AVISO DE DEMO".
2. `index.html`: cambiar `<meta name="robots" content="noindex, nofollow">` por `index, follow`.
3. Reemplazar las fotos de referencia por fotos reales.
4. WhatsApp: si la empresa confirma un número, agregar en el bloque `info__actions` de `index.html`:
   `<a class="btn btn--accent btn--block" href="https://wa.me/549XXXXXXXXXX" target="_blank" rel="noopener">WhatsApp</a>`
5. Formulario: hoy abre el correo del visitante con la solicitud armada para info@metalurgicaade.com.ar.
   Para que llegue directo sin abrir el correo, crear un formulario en Formspree y pegar la URL en
   `FORM_ENDPOINT` (arriba de todo en `js/main.js`).
