# 12 · Contacto, privacidad y 404

**Rama:** `rediseno/12-contacto-404` · **Entrega:** `rediseno/docs/entregas/12.md`
**Referencia:** La ventana «Nuevo mensaje» que abre cualquier «Contáctanos» en https://primero.com/?lang=es; https://primero.com/careers/ai-engineer-fde?lang=es (texto y formulario); https://primero.com/privacy-clients?lang=es y https://primero.com/terms?lang=es; https://primero.com/404?lang=es.
**Nuestra:** La ventana de contacto en todo el sitio, `/contacto/`, `/privacidad/` y `404`.
**Archivos que puedes modificar:** `rediseno/comun/contacto/`, `rediseno/paginas/contacto/`, `rediseno/paginas/privacidad/`, `rediseno/paginas/404/` y `rediseno/recursos/contacto/`.
**Dependes de:** la base (00). El índice con buscador de privacidad es del agente 11 (`rediseno/comun/documento/`).

## Objetivo

Que pedir una nave sea lo más fácil del sitio. La ventana nace del botón que se tocó, se llena en segundos y abre WhatsApp con el mensaje listo. Que el aviso y la página no encontrada conserven su comportamiento.

## Qué estudiar con lupa en la referencia

- La ventana: de dónde nace, su curva, qué pasa con la página de atrás, los tres puntos (cerrar, minimizar, ampliar), si se puede arrastrar, los campos escalonados, los errores, el envío y el estado final. En celular es otra: mídela.
- El teclado: a dónde va el foco, qué hace Escape, a dónde regresa.
- La página de vacante: columna de texto y formulario final con sus estados.
- El documento legal: índice, buscador, pestañas y tablas.
- La 404: cómo están hechos los números, cómo reaccionan al cursor, qué juego empieza con el teclado y qué pasa en celular.
- **No envíes sus formularios.** Míralos hasta antes de enviar.

## Qué lleva la nuestra

- **La ventana** va primero: la usa todo el sitio. Título: «Hablemos de tu nave.» Campos: nombre, empresa, qué necesitas (rentar, comprar, construir, parque), zona, superficie aproximada (opcional) y mensaje. «Enviar por WhatsApp ↗» arma el texto y abre `https://wa.me/523314671188?text=…`. Estado final con los tres pasos que siguen. El sitio no guarda ni manda datos a ningún otro lado: dilo.
- Se abre con cualquier elemento que tenga `data-contacto`; si trae `data-asunto="renta"`, llega con esa opción elegida. Sin JavaScript, la liga lleva a `/contacto/`.
- **`/contacto/`:** qué pasa después de escribir, qué conviene tener a la mano y el mismo formulario en página.
- **`/privacidad/`:** con los textos de `sitio/privacidad/`. Faltan razón social, domicilio, correo y responsable: déjalos marcados como pendientes, visibles solo en la vista previa, y no enlaces la página desde el pie hasta que estén.
- **404:** «404» de cuadros blancos sobre el cielo que reaccionan al cursor, con una interacción equivalente hecha con lo nuestro (por ejemplo, acomodar tarimas o estacionar un tráiler), mensaje y botón al inicio.

## Se acepta cuando

- Puestas lado a lado con el mismo tamaño y el mismo avance, coinciden estructura, proporciones, letra, colores, huecos y ritmo del movimiento.
- Se comporta igual al bajar, al subir y al detenerse a la mitad; nada salta ni se queda a medias.
- Está hecha para 1440×900, 1920×1080, 1024×768, 820×1180 y 390×844, sin textos encimados ni barra horizontal.
- Funciona con teclado, con lector (textos alternativos, un solo h1) y con «reducir movimiento».
- Sin errores en la consola, sin recursos que falten, imágenes en su tamaño justo y carga diferida debajo de la primera pantalla.
- La información es cierta o es orientación general; nada inventado de IMAX.
- La ventana abre y cierra desde cualquier botón del sitio, también en celular y con teclado, y el mensaje de WhatsApp llega bien escrito, con acentos.
