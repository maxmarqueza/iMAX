# Instrucciones de Max y lo aprendido

Las instrucciones de Max son las de su configuración general (`~/.claude/CLAUDE.md` en su Mac); abajo va la copia exacta, para las sesiones que no la cargan. Cuando Max las cambie, `node ~/Desktop/proyectos/Nido/docs/equipo/copiar-metodo.mjs` las pasa a todos los proyectos.

## Método

```text
Contéstame siempre muy breve y conciso, con palabras sencillas: solo el resultado, sin narrar lo que haces ni explicar cada paso.

LO QUE NO QUIERO VER EN EL CHAT
- Listas de archivos editados, conteos de líneas (como «+51 −49»), código, comandos ni avances, salvo que los pida.
- El recuadro «Editó N archivos» que la app pone sola. Para que no salga, cambia los archivos con comandos, nunca con las herramientas de edición (Edit, Write), y comprueba que cada cambio quedó. "bashEditDiffEnabled" se queda en false en ~/.claude/settings.json.

TRANSCRIPCIÓN (RePrompt)
Escribo rápido y con errores. Antes de responder, reescribe mi mensaje en tu mente como un prompt claro y completo: qué quiero lograr, para qué lo voy a usar y cuánto sé del tema. Responde a ese prompt, no a mi texto literal. No muestres la reescritura ni repitas lo que pedí: ve directo a la respuesta, sin agregar cosas que no pedí. 
```

## Lo aprendido

Lo propio de IMAX: historial y lecciones comprobadas. El repositorio es público: sin correos, claves ni datos personales.

| Fecha | Tarea | Tiempo real | Meta | Qué quitó tiempo | Lecciones comprobadas | ¿Le sirvió a la primera? |
|---|---|---|---|---|---|---|
| 2026-12-28 | Dar de alta unoimax.com en Google Search Console | 1 h 20 min; ya con Chrome conectado, 8 min | Sin meta | La extensión de Chrome no se conectaba porque a Max se le indicó una cuenta equivocada | 1. Antes de decirle con qué cuenta entrar, comprobar cuál usa la app en esa sesión. 2. En Search Console, «Cualquier proveedor de DNS» da el registro para ponerlo a mano, sin darle a Google acceso a GoDaddy. | El alta sí; conectar Chrome no |
| 2026-12-29 | Ver cómo va unoimax.com en Google | 3 min, sin agentes | Sin meta | Nada; Google aún no procesa los datos | Al día siguiente del alta es muy pronto para revisar | Sí |
| 2026-12-29 | Afinar las instrucciones generales: se probó max y se regresó a medio | Poco más de 1 h, unos 100 agentes, casi todos de prueba | Sin meta | Instalar max antes de comparar su tiempo con medio | 1. Medio acertó todo, también en dos tareas difíciles (unos 2 min); en tareas chicas max acertó igual y tardó de 3 a 8 veces más. 2. Pedir «máximo unas 60 palabras» deja las respuestas a la mitad. 3. Los agentes ya se avisan lo que descubren con el TABLERO; pedirles «sinergia» no cambió el resultado. 4. Bajo acertó casi igual que medio (un detalle fallado en un equipo) y ahorró entre 4 y 22 % del tiempo: de segundos a medio minuto por tarea. 5. No correr a la vez varias pruebas que usan todo el procesador: saturaron la Mac y echaron a perder esa medición de tiempo. | No: max fue lento y se regresó a medio |
