# Portada con fotos reales de IMAX mejoradas (2026-11-30)

Max mandó dos fotos reales de su hilera de naves (de día, cielo azul) y pidió:
- Quitar todos los carros; dejar solo tráilers **completos** (tracto + caja) metidos en cada cochera hasta la cortina.
- Vertical: que a la derecha ya no se vea otro edificio, sino **puras bodegas de corrido**.
- Horizontal: la toma se ve muy de abajo; subir la cámara **a media altura**.
- Más cinematográficas, **sin perder la esencia de lo real**. Ir paso a paso.

Originales (no van a GitHub): `material-real/portada/real-vertical.jpg` (960×1280) y `real-horizontal.jpg` (1280×960).
En Higgsfield (cuenta Ultra): vertical `6a33ad9e-6510-4312-95fb-8d974fa84427`, horizontal `77934605-c24d-4341-8d7a-1b7a73be202e`.

Modelo: GPT Image 2.6 Sunburst (`gpt_image_2_6`), calidad `max`, resolución `4k`.
- Celular: la vertical en 9:16 (la portada de celular actual es 2286×4096).
- Computadora: la horizontal en 3:2 (la portada de computadora actual es 3504×2336), con cielo arriba para el título centrado.

Regla 10 de AGENTS: no rediseñar las naves; cambiar solo cámara, luz, cielo y lo que hay en la calle.

## Paso 1 — Vertical (celular, 9:16)

```text
Edit this real photograph of our industrial warehouse row. Keep the buildings exactly as they are in the reference:
same architecture, proportions, two-story height, curved white roof eaves with exposed purlins, white corrugated
metal upper walls, salmon-pink split-face block walls with windows, gray concrete-block base, thin white steel
columns and downpipes, red fire-sprinkler pipe along the facade, covered truck bays recessed under the building with
roll-up doors at the back. Do not redesign or restyle the buildings.
Changes:
1) On the right side, remove the different gray building in the background and continue the SAME row with more
identical units receding into the distance, so the whole frame shows only one continuous row of these warehouses,
no other buildings.
2) Remove every car, van and pickup, the cones and the overhead cable. No people.
3) In every truck bay, one complete semi-truck: a clean white unbranded 53 ft dry-van trailer backed all the way in,
its rear against the roll-up door, with its modern tractor unit attached and parked on the apron facing the street.
Every bay has one, all neatly aligned.
4) Same camera position, height and lens as the original: eye-level view with strong perspective down the row. Vertical
9:16 framing with more open sky above. Deep clean blue sky, a few thin high clouds. Warm late-afternoon sun raking
along the facade, crisp shadows under the eaves, clean dry concrete with fresh yellow lane lines.
Professional architectural photograph, cinematic, high dynamic range, ultra sharp, photorealistic. No added text,
no logos, no watermark.
```

## Paso 2 — Horizontal (computadora, 3:2)

```text
Using this real photograph of our industrial warehouse row, show the same buildings from a higher camera. Keep the
buildings exactly as they are in the reference: same architecture, proportions, two-story height, the zigzag of
curved white roof eaves with exposed purlins, white corrugated metal upper walls, salmon-pink split-face block walls
with black windows, gray concrete-block base, thin white steel columns and downpipes, red fire-sprinkler pipe,
covered truck bays recessed under the building with roll-up doors at the back. Do not redesign or restyle the
buildings.
Changes:
1) Camera raised to mid-height of the building (about 6 to 7 m above the ground, level with the second-floor
windows), standing across the wide internal street, facing the facade straight on with a gentle downward angle, so
the facade, the bays and the street are clearly visible and the shot no longer looks taken from the ground.
2) Wider 3:2 frame: the same row continues on both sides with more identical units; only these warehouses, no other
buildings.
3) Remove every car, van and pickup, the dumpster, boxes, the orange barrel and cones. No people.
4) In every truck bay, one complete semi-truck: a clean white unbranded 53 ft dry-van trailer backed all the way in,
its rear against the roll-up door, with its modern tractor unit attached and parked on the apron facing the street.
Every bay has one, all neatly aligned.
5) The upper 30% of the frame is open sky above the roofline: deep clean blue sky, a few thin high clouds. Warm
late-afternoon sun, crisp shadows under the eaves, clean dry concrete with fresh yellow lane lines.
Professional architectural photograph, cinematic, high dynamic range, ultra sharp, photorealistic. No added text,
no logos, no watermark.
```

## Paso 1b — Corregir los tráilers de la de Flux 3 (vertical, 9:16, 4K)

A Max le gustó más el realismo de Flux 3, pero no los tráilers: «está muy raro que se vea metida la caja y que por el
otro lado se vea el frente del camión. Debe de ser realista eso también». Se edita la propia imagen de Flux 3
(referencia 1, trabajo `9635156f`) y se usa la de Sunburst (referencia 2, trabajo `32848cf6`) solo como guía de cómo van
los tráilers. Cotización: 19 créditos (`quote:dlZ3KfT0LQ6FOTO_4kDP_g`).

```text
Edit image 1, a real photograph of our warehouse row. Keep everything in image 1 exactly as it is: the buildings,
camera position, framing, sunlight, sky, pavement, and its natural photographic realism and texture. Fix only two things.
1) The trucks. Replace every truck with one correct, complete, realistic tractor-trailer per covered bay. A white 53 ft
dry-van semi-trailer is backed straight into the bay, perpendicular to the facade, its rear end against the roll-up door
at the back of the bay, so the trailer's rear doors are hidden inside. The front of the trailer comes out from under the
canopy toward the street and is coupled to a white conventional tractor unit standing on the apron, its grille and front
bumper facing the street. Tractor and trailer form one straight, continuous vehicle: no loose boxes, no trailer rear
doors visible, no trailer standing beside the cab, no box trucks. From this camera angle each rig is seen in
three-quarter view: cab and grille in front, the trailer body behind it going into the bay. Every bay has one, all
aligned the same way. Image 2 is only a guide for how the rigs sit in the bays; do not copy its style.
2) The far right end: remove the brown building at the right edge. The same warehouse row continues with more identical
units receding toward the horizon; only these warehouses, no other buildings.
Unbranded trucks, no text, no logos, no people. Photorealistic, same look and light as image 1.
```
