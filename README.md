# Para ti, Mery — Quiroz Experience

Primera versión navegable y local de la experiencia privada de cumpleaños para Mery.

## Estado de esta fase

- Auditoría multimedia realizada.
- Dirección visual y arquitectura base implementadas.
- Dedicatorias y orden narrativo todavía pendientes de confirmación.
- No se ha publicado ni actualizado ninguna versión externa.
- Los archivos originales se conservan sin sobrescribir.

## Previsualización local

Desde la raíz del proyecto:

```powershell
py -m http.server 4173 --directory .
```

Abrir: `http://localhost:4173/dist/`

La URL local solo funciona mientras el servidor esté activo en este equipo.

## Estructura

- `dist/index.html`: estructura de la experiencia.
- `dist/styles.css`: sistema visual responsive, animaciones y accesibilidad.
- `dist/app.js`: renderizado, navegación, galería y reproducción de vídeo bajo interacción.
- `dist/content.js`: fuente centralizada para incorporar personas, textos y recursos.
- `dist/persona.html`: plantilla reutilizable para abrir una carta individual mediante `?id=...`.
- `dist/persona.js` y `dist/persona.css`: renderizado y composición común de cada capítulo personal.
- `dist/cuadrilla.html`: página especial de la cuadrilla de Alba, Maider e Idoia.
- `dist/quadrilla.js` y `dist/quadrilla.css`: composición narrativa y sistema visual de esa página, reutilizando la fuente central.
- `dist/media/`: copia de publicación de los recursos multimedia; los originales se conservan en `img/`.
- Las imágenes optimizadas de publicación usan WebP cuando mejora la carga; los originales se conservan como respaldo.
- `AUDIT.md`: inventario, criterios de identificación, hallazgos y decisiones de esta fase.
- `img/`: recursos recibidos, conservados en su ubicación original.

## Próximo paso

Recibir y validar cada dedicatoria, firma y relación con sus recursos antes de cerrar el orden y las composiciones individuales.
