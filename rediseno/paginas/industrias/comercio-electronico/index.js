// Comercio electrónico: mesas para la hora más cargada, puertas según la unidad y distancia a los clientes.
// Las cuentas son de ejemplo: una mesa prepara 20 pedidos por hora.
import { industria, acuesta, avisa } from "../../../comun/industria/industria.js";
import * as iconos from "./iconos.js";

const crea = (tag, clase, html = "") => { const e = document.createElement(tag); e.className = clase; e.innerHTML = html; return e; };

// ——— La hoja del turno ———
const HORAS = [["09:00", "Lo de la noche"], ["10:00", "Primer corte"], ["11:00", "Tienda y redes"], ["12:00", "Hora más cargada"], ["13:00", "Segundo corte"], ["14:00", "Últimos envíos"]];
const HOJA = [[.4895, .3445], [.747, .458], [.6055, .934], [.28, .725]], PICO = 3, miles = n => n.toLocaleString("es-MX");   // las cuatro esquinas del papel en la foto, de 0 a 1
const alto = i => 150 + 46 * i;
let renglones = [], lee = [], halla = [], sub, total;
function imprime(e) { sub.textContent = e.sub; total.textContent = e.a[1]; renglones.forEach((r, i) => [HORAS[i][0], HORAS[i][1], miles(e.plan[i]), e.plan[i] / 20].forEach((t, k) => { r.children[k].textContent = t; })); }
function armaHoja(ctx, e) {
  if (sub) return;
  const h = ctx.$(".com-hoja"); sub = h.querySelector(".com-hoja-s"); total = h.querySelector(".com-r--t [data-h]");
  renglones = HORAS.map((_, i) => { const r = crea("div", "com-r", '<span data-h></span><span data-h></span><span data-h></span><span data-h></span>'); r.style.top = alto(i) + "px"; h.append(r); return r; });
  const marca = (i, der, an) => { const m = crea("i", "com-marca"); m.style.cssText = `top:${alto(i) - 4}px; right:${der}px; width:${an}px`; h.append(m); return m; };
  lee = HORAS.map((_, i) => marca(i, 84, 49)); halla = [marca(PICO, 84, 49), marca(PICO, 14, 46)]; imprime(e); acuesta(h, ctx.plano, HOJA);
}
function revisa(e, ctx) {
  armaHoja(ctx, e); [...lee, ...halla].forEach(m => { m.className = "com-marca"; }); imprime(e);
  if (ctx.quieto) { halla.forEach(m => m.classList.add("ve", "com-marca--" + e.resultado[0])); return; }
  if (ctx.escrita) renglones.forEach((r, i) => { const S = [...r.children]; S.forEach(s => s.classList.add("no")); ctx.luego(40 * i + 30, () => S.forEach(s => s.classList.remove("no"))); }); ctx.escrita = true;
  lee.forEach((m, i) => { ctx.luego(1350 + 210 * i, () => m.classList.add("ve")); ctx.luego(1350 + 210 * (i + 1), () => m.classList.remove("ve")); });
  ctx.luego(1500, () => ctx.di({ nota: "Buscando la hora más cargada" })); ctx.luego(2860, () => halla.forEach(m => m.classList.add("ve"))); ctx.luego(4340, () => halla.forEach(m => m.classList.add("com-marca--" + e.resultado[0])));
}
const turno = (pestana, sub, plan, resultado, nota) => { const total = miles(plan.reduce((a, b) => a + b)), t = [`${pestana}, ejemplo`, ["Pedidos al día", total]]; return { pestana, sub, plan, titulo: t[0], a: t[1], b: ["Mesas", String(plan[PICO] / 20)], resultado, nota, antes: { a: t[1], b: ["Mesas", "—"], resultado: ["", "Revisando", ""], nota: "Leyendo el plan del turno" } }; };
const DIAS = [
  turno("Día normal", "Un día normal, seis horas", [40, 60, 80, 100, 60, 40], ["bien", "Caben en una fila", ""], ["bien", "Manda la hora más cargada"]),
  turno("Quincena", "Día de quincena, seis horas", [100, 140, 180, 240, 160, 100], ["aviso", "Piden dos filas y banda", ""], ["aviso", "Más del doble de lo normal"]),
  turno("Buen Fin", "Buen Fin, seis horas", [240, 380, 500, 600, 420, 260], ["mal", "No caben en la zona de diario", ""], ["mal", "Se prepara un área temporal"]),
];

// ——— Las puertas: cada unidad se señala en su lugar de la foto ———
const salida = (pestana, titulo, minutos, porHora, resultado, nota, letrero, [x, y], antes = "Cargando") => ({
  pestana, titulo, a: ["Tarda en cargar", minutos], b: ["Salidas por hora", porHora], resultado, nota, marcas: { puerta: { x, y, a: 631, texto: avisa(resultado[0], letrero) } },
  antes: { a: ["Tarda en cargar", minutos], b: ["Salidas por hora", "—"], resultado: ["", "Revisando", ""], nota: "Contando salidas por puerta", letreros: { puerta: `<b>${antes}</b>` } },
});

// ——— La ruta: sale por el portón de la nave y llega a la zona 1 ———
const curva = (a, b, c, d, n = 20) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, u = 1 - t; return [0, 1].map(k => u ** 3 * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t ** 3 * d[k]); });
const RUTA = curva([.803, .69], [.84, .57], [.70, .53], [.589, .482]);

const papel = { lado: "derecha papel cel-centro", nombre: "Elige un día" };
const hechas = industria({
  iconos,
  demos: {
    "#preparacion": {
      carta: "aviso", pestanas: papel, tiempos: { b: 3314, resultado: 4340 },
      estados: DIAS, alPoner: revisa,
    },
    "#puertas": {
      carta: "aviso cel-abajo", pestanas: { lado: "derecha papel cel-centro cel-arriba", nombre: "Elige una unidad" }, tiempos: { b: 1524, resultado: 2822 },
      estados: [
        salida("Moto", "Reparto en moto, ejemplo", "5 min", "12", ["bien", "Basta una puerta chica", ""], ["bien", "A nivel de piso, sin andén"], "Sale en 5 min", [30.6, 61]),
        salida("Camioneta", "Reparto en camioneta, ejemplo", "15 min", "4", ["bien", "Puertas chicas en fila", ""], ["bien", "Cuatro salidas en cada una"], "Sale en 15 min", [63.2, 62.4]),
        salida("Camión", "Envío en camión, ejemplo", "45 min", "1", ["aviso", "Ya pide andén", ""], ["aviso", "Con rampa, en otro costado"], "Puerta sin rampa", [48.5, 60], "Revisando"),
      ],
    },
    "#cercania": {
      carta: "aviso cel-abajo", tiempos: { a: 3180, b: 3180, resultado: 4844 },
      estados: [{
        titulo: "Reparto a la zona 1, ejemplo", a: ["De la nave", "3 km"], b: ["Vueltas al día", "4"], resultado: ["bien", "Llega el mismo día", ""], nota: ["bien", "Con la misma camioneta"],
        antes: { titulo: "3 zonas de reparto, ejemplo", a: ["De la nave", "—"], b: ["Vueltas al día", "—"], resultado: ["", "Revisando", ""], nota: "Midiendo los recorridos" },
        marcas: { zona2: { a: 309 }, zona3: { a: 471 }, zona1: { a: 633, elegida: 3020 } },
        trazos: [{ puntos: RUTA, a: 3020, dura: 1200 }],
        pasos: [[1806, ({ marcas }) => Object.values(marcas).forEach(m => m.classList.add("contada"))], [3020, ({ di }) => di({ titulo: "Reparto a la zona 1, ejemplo", nota: "Contando las vueltas" })]],
      }],
      alPoner(e, { marcas, quieto }) { if (quieto) Object.values(marcas).forEach(m => m.classList.add("contada")); },
    },
  },
});
armaHoja(hechas["#preparacion"].ctx, DIAS[0]);                                                  // la hoja ya está escrita cuando la foto aparece
