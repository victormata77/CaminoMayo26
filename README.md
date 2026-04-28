# Camino de Santiago 2026 · Web

Web sencilla y elegante para el viaje familiar al Camino de Santiago (mayo 2026).

## Cómo verla

Abre `index.html` directamente en el navegador, o sirve la carpeta:

```bash
cd web
python3 -m http.server 8000
# luego abrir http://localhost:8000
```

## Añadir fotos

1. Copia las fotos a la carpeta `fotos/`
2. Edita `script.js` y añade los nombres de archivo en el array `photoList`:

```js
const photoList = ['leon.jpg', 'obradoiro.jpg', 'noia.jpg'];
```

Las fotos aparecerán automáticamente en la galería.

## Estructura

- `index.html` — estructura
- `styles.css` — estilos (paleta crema/terracota/dorado)
- `script.js` — contador, mapa Leaflet, galería
- `fotos/` — coloca aquí tus imágenes

## Personalizar

- Contador: cambia la fecha en `script.js` (`target`)
- Itinerario: edita las tarjetas `<article class="day">` en `index.html`
- Recorrido del mapa: ajusta el array `stops` en `script.js`

¡Buen Camino! 🐚
