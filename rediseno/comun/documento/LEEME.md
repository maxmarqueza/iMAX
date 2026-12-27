# Documento con índice, buscador y pestañas

Medido contra las páginas de seguridad y legales de la referencia. Lo usan el glosario (agente 11) y privacidad (agente 12).

## Cómo se usa

`index.css` de tu página: `@import "../../comun/documento/index.css";` (los `../` según tu carpeta).

`index.js` de tu página:

```js
import { documento } from "../../comun/documento/index.js";
documento();
```

`index.html`:

```html
<div class="hoja">
  <div class="documento caja" data-documento>
    <aside class="documento-lado" aria-label="Índice y buscador">
      <div class="documento-temas" aria-label="Documentos"><a href="#privacidad">Privacidad</a><a href="#terminos">Términos</a></div>
      <label class="documento-busca">{{icono busca}}<span class="solo-lector">Busca en el aviso</span><input type="search" placeholder="Busca en el aviso" autocomplete="off" spellcheck="false" enterkeyhint="search" aria-describedby="cuenta"></label>
      <p class="documento-cuenta" id="cuenta" role="status"></p>
      <nav class="documento-indice" aria-label="Índice"></nav>
    </aside>
    <article class="documento-texto">
      <div class="documento-tema" id="privacidad">
        <p class="documento-fecha">Última actualización: …</p>
        <h1>Aviso de privacidad</h1>
        <p class="documento-entrada">Frase de entrada, en tinta y más grande.</p>
        <section id="responsable"><h2>1. Responsable</h2><p>…</p></section>
      </div>
      <div class="documento-tema" id="terminos">
        <p class="documento-fecha">…</p>
        <h2 class="documento-titulo">Términos de uso</h2>   <!-- un solo h1 por página -->
        <section id="uso-del-sitio"><h2>Uso del sitio</h2><p>…</p></section>
      </div>
    </article>
  </div>
</div>
```

- **Índice:** se deja vacío y se arma solo con el `h2` de cada `section[id]`. Un nombre más corto se pone con `data-indice="Responsable"` en la sección. También puedes escribir tú las ligas; entonces no se toca.
- **Sin pestañas:** quita `.documento-temas` y los `.documento-tema`; las secciones van directo en `.documento-texto`. Un encabezado común a todas las pestañas también puede ir suelto, arriba de ellas (así está el glosario).
- **Pestañas que son otra página:** pon la ruta en lugar del ancla (`href="/terminos/"`) y `aria-current="page"` en la de esta página. La pastilla se desliza, el texto se va y la otra página lo trae.
- **Nombres de sección:** no uses `contenido` como `id`: es el del `<main>` de todas las páginas y esa sección no sale en el índice.
- **Dentro del texto:** `p`, `ul`, `ol` (a, b, c y adentro i, ii, iii), `h3`, `b` para el arranque en negritas y `<a class="liga">`. Las tablas, dentro de `<div class="documento-tabla"><table>…`: en celular se deslizan solas.

## Qué hace solo

- La sección activa es la última cuya orilla de arriba pasó el 28 % de la pantalla; si el índice no cabe, la sigue.
- Tocar el índice salta a la sección (a 104 px de arriba) y cambia la dirección. Una liga del texto a otra sección se desliza.
- `…/glosario/#anden` abre su pestaña y llega al término. También con «atrás» y viniendo de otra página.
- Buscador desde dos letras, con o sin acentos, en todas las pestañas, aunque la frase cruce una liga o una negrita. Enter va al siguiente, Mayús+Enter al anterior, Escape limpia. Cada sección y cada pestaña enseña cuántos tiene; las que no tienen se apagan.
- Con teclado: las flechas cambian de pestaña. Con «reducir movimiento» todo cambia de golpe.

Desde tu código: `const d = documento(); d.busca("andén"); d.llega(document.getElementById("anden"));`
