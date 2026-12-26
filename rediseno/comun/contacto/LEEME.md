# Ventana de contacto: cómo se usa

La construye y la cuida el agente 12. Ya la arranca la base (`guion/index.js`); en tu página no hay que importar nada.

## Para abrirla

Pon `data-contacto` en cualquier liga o botón. La liga lleva `href="/contacto/"`, para que funcione también sin JavaScript.

```html
<a href="/contacto/" data-contacto>Contáctanos</a>
<a href="/contacto/" data-contacto data-asunto="renta">Pregunta por esta nave</a>
```

Con los componentes de la base:

```html
{{componente boton {"texto":"Contáctanos","ruta":"/contacto/","estilo":"tinta","contacto":true,"asunto":"venta"}}}
```

- `data-asunto`: `renta`, `venta`, `construccion`, `parque` o `terreno` (quien ofrece tierra: pide dónde está y cuánto mide, y la empresa es opcional). La ventana llega con esa respuesta elegida. Si no lo pones, en `/naves/renta/`, `/naves/venta/`, `/construccion/`, `/parques/` y `/parques/desarrollo/` se elige solo el de la página.
- La ventana nace del elemento que lleva `data-contacto` y regresa a él. Ponlo en el botón, no en un contenedor grande.
- Con Ctrl, Cmd o Mayúsculas la liga abre `/contacto/` en otra pestaña, como cualquier otra.

Desde código:

```js
import { abre, cierra } from "../../comun/contacto/index.js";
abre(elemento, "construccion");   // de dónde nace y con qué tema; los dos son opcionales
```

Mientras está abierta, `<html>` lleva la clase `fija`: la rueda no mueve la página. Si tu sección tiene algo que corre solo, puedes pausarlo con ella.

## Qué hace

Revisa los datos, arma el mensaje y abre WhatsApp (33 1467 1188) con el texto listo. **El sitio no guarda ni envía nada.** Lo que se escribió se conserva mientras no se cambie de página.

## Archivos

| Archivo | Qué lleva |
|---|---|
| `index.js` | la ventana: abre, cierra, amplía, teclado y estado final |
| `forma.js` | lo que comparten la ventana y la página `/contacto/`: revisar, señalar lo que falta y abrir WhatsApp |
| `mensaje.js` | los cinco temas y el texto que se manda |
| `index.css` | los estilos de la ventana |

Para volver opcional un campo, quítale `required` en `index.js` (y en `paginas/contacto/index.html`) y cambia el asterisco por «Opcional».
