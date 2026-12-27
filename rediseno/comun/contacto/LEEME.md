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

- `data-asunto`: `renta`, `venta`, `construccion`, `parque`, `terreno` (quien ofrece tierra: pide dónde está y cuánto mide, y la empresa es opcional) u `otro` (cualquier otra cosa: solo nombre y mensaje). La ventana llega con esa respuesta elegida. Si no lo pones, en `/naves/renta/`, `/naves/venta/`, `/construccion/`, `/parques/` y `/parques/desarrollo/` se elige solo el de la página.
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

Al final de los dos formularios va el aviso de privacidad corto (`comun/componentes/aviso-corto.html`: quién es el responsable, su domicilio, qué datos usa, para qué y cómo limitarlo, como pide el artículo 16 de la ley). La ventana lo toma del `<template id="aviso-corto">` que `comun/pagina.html` pone en cada página. Solo sale cuando `/privacidad/` se publica.

## Archivos

| Archivo | Qué lleva |
|---|---|
| `index.js` | la ventana: abre, cierra, amplía, teclado y estado final |
| `forma.js` | lo que comparten la ventana y la página `/contacto/`: revisar, señalar lo que falta y abrir WhatsApp |
| `mensaje.js` | los seis temas y el texto que se manda |
| `index.css` | los estilos de la ventana |

Para volver opcional un campo, quítale `required` en `index.js` (y en `paginas/contacto/index.html`) y cambia el asterisco por «Opcional». Lo que cambia según el tema (letreros, ejemplos, campos opcionales o que no se preguntan) está en `TEMAS`, en `forma.js`, y vale para la ventana y para la página.

Las ligas sueltas a WhatsApp (barra, menú, pie y `{{whatsapp}}`) no pasan por aquí: llevan el mensaje de la página donde están, que se escribe en `comun/mapa.json` (`contacto.mensajes`).
