// Portada con movimiento: opciones para Max (?v=mov-a|b|c|d, 2026-11-30). Sin ?v=mov-… no hace nada.
// Todas usan las imágenes clase A corregidas (img/portada-*-real-5.webp), arrancan con IMAX grande y la frase de
// abajo, y se reproducen solas al cargar (unos 3 s). Nada va ligado al scroll.
//  A «Cortina de andén»: las letras se abren y toda la placa sube como una cortina metálica con su franja de
//    seguridad; el título sube palabra por palabra y se subraya en amarillo; después, polvo dorado en la luz.
//  B «Estallido»: las letras entran de golpe y salen volando hacia las orillas; la nave rebota al quedar a pantalla
//    completa; el título cae letra por letra y rebota (como las tarjetas); el sol respira con destellos.
//  C «Se enciende el atardecer»: por las letras se ve el parque apagado; sale la luz del sol, baña la placa y la
//    cámara cruza la M con un destello; el título se enfoca y lo recorre un brillo; rayos de sol giran despacio.
//  D «Del plano a la nave»: dentro de las letras se dibuja el plano en líneas blancas; una línea amarilla lo escanea y
//    lo vuelve foto; la placa se abre en dos; el título se escribe con un cursor amarillo.
(function portadaMov() {
  const root = document.documentElement;
  const op = root.getAttribute("data-v-mov");
  const hero = document.getElementById("inicio");
  if (!hero || !/^[abcd]$/.test(op || "")) return;
  const stage = hero.querySelector(".hero__stage");
  const scene = hero.querySelector(".hero__scene");
  const img = scene.querySelector("img");
  const intro = hero.querySelector(".hero__intro");
  const say = hero.querySelector(".hero__say p");
  const cel = () => innerWidth <= 860;
  const EASE = "cubic-bezier(.22,1,.36,1)";
  const clamp01 = FX.clamp01, smooth = FX.smooth;

  scene.querySelector("source").srcset = "img/portada-celular-real-5.webp";
  img.src = "img/portada-pc-real-5.webp";
  FX.espera.push(FX.cargada(img));
  root.classList.add("vm", "vm-" + op);
  // La cámara de auto.js (cruzar la M) no entra sola: aquí se lleva toda la entrada
  FX.retrasoM = 1e9;

  const el = (tag, cls, html) => { const n = document.createElement(tag); n.className = cls; if (html) n.innerHTML = html; n.setAttribute("aria-hidden", "true"); return n; };
  const plate = el("canvas", "vm-plate");
  const fx = el("canvas", "vm-fx");
  stage.querySelector(".hero__scrim").after(plate, fx);
  const setZ = (z) => { st.z = z; stage.style.setProperty("--vm-z", z.toFixed(4)); };
  const setScrim = (s) => stage.style.setProperty("--vm-scrim", s.toFixed(3));

  // ------------------------------------------------------------------ Título: se arma distinto en cada opción
  const texto = say.getAttribute("aria-label") || say.textContent.trim();
  say.setAttribute("aria-label", texto);
  const palabras = texto.split(/\s+/);
  const letras = (w, cls) => [...w].map((c) => `<span class="${cls}">${c}</span>`).join("");
  if (op === "a") say.innerHTML = palabras.map((w) => `<span class="vm-w"><span>${w}</span></span>`).join(" ");
  if (op === "b") say.innerHTML = palabras.map((w) => `<span class="vm-pal">${letras(w, "vm-c")}</span>`).join(" ");
  if (op === "c") say.innerHTML = palabras.map((w) => `<span class="vm-w2">${w}</span>`).join(" ");
  if (op === "d") say.innerHTML = palabras.map((w) => `<span class="vm-pal">${letras(w, "vm-t")}</span>`).join(" ");
  [...say.children].forEach((n) => n.setAttribute("aria-hidden", "true"));
  const raya = op === "a" ? el("i", "vm-raya") : null;
  if (raya) say.after(raya);

  // ------------------------------------------------------------------ Capas propias de cada opción
  const noche = op === "c" ? el("div", "vm-noche") : null;
  if (noche) stage.querySelector(".hero__scrim").after(noche);
  let plano = null, lineas = null, scan = null;
  if (op === "d") {
    plano = el("div", "vm-plano");
    lineas = el("div", "vm-lineas");
    plano.appendChild(lineas);
    scene.appendChild(plano);
    scan = el("i", "vm-scan");
    fx.after(scan);
    const src = cel() ? "img/mov/plano-cel.webp" : "img/mov/plano-pc.webp";
    // Ruta completa: una url() relativa dentro de una variable se resolvería desde fx/
    lineas.style.setProperty("--plano", `url("${new URL(src, location.href).href}")`);
    const pre = new Image();
    pre.src = src;
    FX.espera.push(new Promise((r) => { pre.onload = pre.onerror = r; }));
  }

  if (FX.reduce) {
    plate.remove(); fx.remove();
    if (noche) noche.remove();
    if (plano) plano.remove();
    if (scan) scan.remove();
    root.classList.add("vm-fin");
    setScrim(1);
    return;
  }

  // ------------------------------------------------------------------ Placa de concreto con IMAX recortado
  const PLATE = "#e9ebe8";
  const WORD = FX.plate.word;
  const ctx = plate.getContext("2d");
  const st = {
    open: [0, 0, 0, 0], L: [0, 1, 2, 3].map(() => ({ x: 0, y: 0, s: 1, r: 0 })),
    dy: 0, grooves: 0, alpha: 1, zoom: 1, split: 0, z: 1,
    glow: 0, wash: 0, flash: 0, rays: 0, dust: 0, flare: 0,
  };
  let W = 0, H = 0, dpr = 1, m = null, size = 0, k = 1, left = 0, base = 0, cap = 0, cy = 0, ox = 0, dive = 1;

  function lay() {
    const r = stage.getBoundingClientRect();
    W = r.width; H = r.height;
    dpr = Math.min(devicePixelRatio || 1, 2);
    plate.width = Math.round(W * dpr); plate.height = Math.round(H * dpr);
    fx.width = Math.round(W); fx.height = Math.round(H);
    m = FX.plate.measure(ctx);
    const narrow = W < 700;
    const target = Math.min(W * (narrow ? 0.9 : 0.84), 1440, H * (narrow ? 1.2 : 1.9));
    size = (100 * target) / m.width; k = size / 100; cap = m.cap * k;
    cy = H * 0.42; base = cy + cap / 2; left = (W - target) / 2;
    // Asta derecha de la M: por ahí cruza la cámara (como en fx/portada.js)
    ox = left + m.stops[2] * k - 0.17 * size;
    const cover = (2 * Math.max(cy, H - cy)) / cap;
    dive = Math.max(1, Math.log(cover) / Math.log(4.6));
    stage.style.setProperty("--wm-bottom", Math.round(base + size * 0.14) + "px");
    paint();
  }

  function holes(c) {
    FX.plate.setFont(c, size);
    c.textBaseline = "alphabetic"; c.textAlign = "left"; c.fillStyle = "#000";
    const pad = size * 0.06;
    for (let i = 0; i < 4; i++) {
      const o = st.open[i], L = st.L[i];
      if (o <= 0 || L.s <= 0.001) continue;
      const x0 = left + m.stops[i] * k, x1 = left + m.stops[i + 1] * k, mx = (x0 + x1) / 2;
      c.save();
      c.translate(mx + L.x, cy + L.y); c.rotate(L.r); c.scale(L.s, L.s); c.translate(-mx, -cy);
      if (o < 1) { const hh = (cap + pad * 2) * o; c.beginPath(); c.rect(x0 - 2, base + pad - hh, x1 - x0 + 4, hh); c.clip(); }
      c.fillText(WORD[i], x0, base);
      c.restore();
    }
  }

  // Franja de seguridad amarilla y negra en la orilla de abajo de la cortina (opción A)
  function franja(c, y) {
    const hh = Math.max(10, Math.round(H * 0.014));
    c.fillStyle = "#ffc20e"; c.fillRect(0, y - hh - 6, W, hh);
    c.fillStyle = "#111416";
    for (let x = -hh * 2; x < W + hh; x += hh * 2) {
      c.beginPath(); c.moveTo(x, y - 6); c.lineTo(x + hh, y - hh - 6); c.lineTo(x + hh * 2, y - hh - 6); c.lineTo(x + hh, y - 6); c.fill();
    }
    c.fillStyle = "#1c2024"; c.fillRect(0, y - 6, W, 6);
    const g = c.createLinearGradient(0, y, 0, y + 40);
    g.addColorStop(0, "rgba(0,0,0,.35)"); g.addColorStop(1, "rgba(0,0,0,0)");
    c.fillStyle = g; c.fillRect(0, y, W, 40);
  }

  function paint() {
    if (!m) return;
    const c = ctx;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.globalCompositeOperation = "source-over"; c.globalAlpha = 1;
    c.clearRect(0, 0, W, H);
    if (st.alpha <= 0) return;
    // Mitades: la D se abre en dos por la mitad de las letras; las demás son una sola placa
    const parts = st.split > 0 ? [[-1, 0, cy], [1, cy, H]] : [[0, 0, H]];
    for (const [dir, y0, y1] of parts) {
      c.save();
      c.globalAlpha = st.alpha;
      c.translate(0, dir * st.split - st.dy);
      c.beginPath(); c.rect(0, y0, W, y1 - y0 + (op === "a" ? 44 : 0)); c.clip();
      c.globalCompositeOperation = "source-over";
      c.fillStyle = PLATE; c.fillRect(0, y0, W, y1 - y0);
      if (st.grooves > 0) {
        const g = Math.max(10, Math.round(H / 58));
        c.globalAlpha = st.alpha * st.grooves;
        for (let y = y0 + g; y < y1 - 20; y += g) {
          c.fillStyle = "rgba(17,20,22,.10)"; c.fillRect(0, y, W, 2);
          c.fillStyle = "rgba(255,255,255,.7)"; c.fillRect(0, y + 2, W, 1);
        }
        c.globalAlpha = st.alpha;
      }
      c.globalCompositeOperation = "destination-out";
      c.save();
      if (st.zoom !== 1) { c.translate(ox, cy); c.scale(st.zoom, st.zoom); c.translate(-ox, -cy); }
      holes(c);
      c.restore();
      c.globalCompositeOperation = "source-over";
      if (op === "a" && st.grooves > 0) { c.globalAlpha = st.alpha * st.grooves; franja(c, H); }
      if (dir !== 0) {
        // Corte del plano: una línea amarilla encendida en la orilla de cada mitad
        const y = cy;
        c.globalAlpha = 1;
        c.shadowColor = "rgba(255,194,14,.9)"; c.shadowBlur = 18;
        c.fillStyle = "#ffc20e"; c.fillRect(0, y - (dir < 0 ? 3 : 0), W, 3);
        c.shadowBlur = 0;
      }
      c.restore();
    }
  }

  // ------------------------------------------------------------------ Luz: brillo del sol, polvo, rayos, destellos
  const fxc = fx.getContext("2d");
  const SOL = { pc: [0.792, 0.321], cel: [0.516, 0.411] };
  function sol() {
    const [fx0, fy0] = cel() ? SOL.cel : SOL.pc;
    const iw = img.naturalWidth || (cel() ? 2160 : 3504), ih = img.naturalHeight || (cel() ? 3840 : 2336);
    const s = Math.max(W / iw, H / ih), dw = iw * s, dh = ih * s;
    const x = (W - dw) * 0.5 + fx0 * dw, y = (H - dh) * 0.6 + fy0 * dh;
    return [W / 2 + (x - W / 2) * st.z, H / 2 + (y - H / 2) * st.z];
  }
  const motas = [];
  function sembrar() {
    motas.length = 0;
    const n = cel() ? 46 : 80;
    for (let i = 0; i < n; i++) motas.push({ x: Math.random(), y: Math.random(), r: 0.7 + Math.random() * 2.2, v: 0.4 + Math.random(), f: Math.random() * 6.28 });
  }
  sembrar();
  function paintFx(t) {
    const c = fxc;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, W, H);
    const [sx, sy] = sol();
    const D = Math.max(W, H);
    if (st.wash > 0) {
      // Luz cálida que entra desde el sol y baña la placa (C)
      const g = c.createRadialGradient(sx, sy, 0, sx, sy, D * 1.1);
      g.addColorStop(0, `rgba(255,214,150,${0.85 * st.wash})`);
      g.addColorStop(0.35, `rgba(255,170,90,${0.35 * st.wash})`);
      g.addColorStop(1, "rgba(255,150,80,0)");
      c.fillStyle = g; c.fillRect(0, 0, W, H);
    }
    if (st.glow > 0) {
      const a = st.glow * (0.5 + 0.14 * Math.sin(t / 1600));
      const g = c.createRadialGradient(sx, sy, 0, sx, sy, D * 0.42);
      g.addColorStop(0, `rgba(255,226,170,${a})`);
      g.addColorStop(0.18, `rgba(255,190,110,${a * 0.45})`);
      g.addColorStop(1, "rgba(255,160,80,0)");
      c.fillStyle = g; c.fillRect(0, 0, W, H);
    }
    if (st.rays > 0) {
      const g = c.createRadialGradient(sx, sy, 0, sx, sy, D);
      g.addColorStop(0, "rgba(255,220,160,1)");
      g.addColorStop(0.3, "rgba(255,190,120,.4)");
      g.addColorStop(1, "rgba(255,170,100,0)");
      c.save(); c.translate(sx, sy); c.rotate(t * 0.00003);
      c.fillStyle = g;
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2 + (i % 3) * 0.09, w = 0.035 + (i % 4) * 0.018;
        c.globalAlpha = st.rays * (0.07 + 0.05 * Math.sin(t * 0.0006 + i * 1.7));
        c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, D * 1.2, a - w, a + w); c.closePath(); c.fill();
      }
      c.restore();
      c.globalAlpha = 1;
    }
    if (st.flare > 0) {
      // Destellos de lente sobre la línea del sol al centro
      const vx = W / 2 - sx, vy = H / 2 - sy;
      const G = [[0.45, 0.05, "255,200,120", 0.10], [0.8, 0.025, "140,200,255", 0.08], [1.25, 0.07, "255,180,110", 0.06], [1.6, 0.04, "180,255,220", 0.07]];
      for (const [f, rr, col, al] of G) {
        const x = sx + vx * f + Math.sin(t * 0.0004 + f) * 6, y = sy + vy * f, r = D * rr;
        const g = c.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, `rgba(${col},${al * st.flare})`); g.addColorStop(0.7, `rgba(${col},${al * st.flare * 0.6})`); g.addColorStop(1, `rgba(${col},0)`);
        c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.fill();
      }
    }
    if (st.dust > 0) {
      // Polvo dorado que flota en la luz del sol (A)
      const x0 = sx - W * 0.55, x1 = sx + W * 0.3, y0 = sy - H * 0.2, y1 = H * 0.9;
      for (const p of motas) {
        p.x = (p.x + 0.00002 * p.v * 16) % 1;
        p.y = (p.y - 0.000012 * p.v * 16 + 1) % 1;
        const x = x0 + p.x * (x1 - x0) + Math.sin(t * 0.0005 * p.v + p.f) * 14;
        const y = y0 + p.y * (y1 - y0);
        const near = Math.max(0, 1 - Math.hypot(x - sx, y - sy) / (D * 0.6));
        const a = st.dust * (0.25 + 0.75 * near) * (0.45 + 0.55 * Math.sin(t * 0.002 * p.v + p.f));
        if (a <= 0.02) continue;
        c.fillStyle = `rgba(255,214,150,${a * 0.22})`; c.beginPath(); c.arc(x, y, p.r * 3.2, 0, 6.283); c.fill();
        c.fillStyle = `rgba(255,236,200,${a})`; c.beginPath(); c.arc(x, y, p.r, 0, 6.283); c.fill();
      }
    }
    if (st.flash > 0) { c.fillStyle = `rgba(255,236,205,${st.flash})`; c.fillRect(0, 0, W, H); }
  }

  // ------------------------------------------------------------------ Línea de tiempo: [inicio ms, duración ms, fn(u), curva]
  const E = {
    lin: (t) => t,
    out3: (t) => 1 - Math.pow(1 - t, 3),
    in2: (t) => t * t,
    io3: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
    back: (t) => { const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); },
  };
  let corriendo = false;
  function correr(tracks) {
    const t0 = performance.now();
    const list = tracks.map(([a, d, fn, e]) => ({ a, d, fn, e: e || E.lin, done: false }));
    const end = Math.max(...list.map((q) => q.a + q.d));
    corriendo = true;
    const step = (now) => {
      const t = now - t0;
      for (const q of list) {
        if (q.done || t < q.a) continue;
        const u = clamp01((t - q.a) / q.d);
        q.fn(q.e(u), u);
        if (u >= 1) q.done = true;
      }
      paint(); paintFx(now);
      if (t < end + 20) requestAnimationFrame(step);
      else { corriendo = false; ambiente(); }
    };
    requestAnimationFrame(step);
  }
  // Después de la entrada, la luz sigue viva mientras la portada está en pantalla
  let amb = null;
  function ambiente() {
    if (amb || !(st.glow || st.rays || st.dust || st.flare)) return;
    amb = FX.loop(stage, (t) => { if (!corriendo) paintFx(t); });
  }

  // Menú en blanco cuando ya se ve la foto (como en fx/portada.js)
  const foto = () => { const top = document.getElementById("top"); if (top) top.classList.add("sobre-foto"); };
  const salir = (ms) => intro.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 320, delay: ms, fill: "forwards", easing: "ease-out" });
  const entrarIntro = () => intro.firstElementChild.animate([{ opacity: 0, transform: "translate3d(0,18px,0)" }, { opacity: 1, transform: "none" }], { duration: 700, delay: 380, easing: EASE, fill: "backwards" });

  // ------------------------------------------------------------------ Las cuatro entradas
  function A() {
    setZ(1.12); setScrim(0);
    const T = 2300;
    correr([
      ...[0, 1, 2, 3].map((i) => [120 + i * 80, 520, (u) => { st.open[i] = u; }, E.io3]),
      [300, 700, (u) => { st.grooves = u; }, E.out3],
      // La cortina se destraba (baja un poco) y sube de golpe
      [1450, 170, (u) => { st.dy = -H * 0.014 * u; intro.style.transform = ""; }, E.out3],
      [1620, 950, (u) => { st.dy = -H * 0.014 + H * 1.12 * u; intro.style.transform = `translate3d(0,${-Math.max(0, st.dy)}px,0)`; }, E.io3],
      [1750, 1400, (u) => setZ(1.12 - 0.08 * u), E.out3],
      [1900, 10, () => foto()],
      [2150, 600, (u) => setScrim(u)],
      [2000, 1300, (u) => { st.glow = u; }],
      [2500, 1500, (u) => { st.dust = u; }],
    ]);
    entrarIntro();
    say.querySelectorAll(".vm-w > span").forEach((s, i) => s.animate(
      [{ transform: "translate3d(0,110%,0) scaleX(.6) rotate(3deg)" }, { transform: "none" }],
      { duration: 700, delay: T + i * 70, easing: EASE, fill: "backwards" }));
    raya.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: 650, delay: T + palabras.length * 70 + 250, easing: EASE, fill: "backwards" });
  }

  function B() {
    st.open = [1, 1, 1, 1];
    st.L.forEach((L) => { L.s = 0; });
    setZ(1.2); setScrim(0);
    const T = 2250;
    const DX = [-1, -0.42, 0.42, 1], DY = [-0.38, 0.34, -0.34, 0.38];
    correr([
      ...[0, 1, 2, 3].map((i) => [150 + i * 95, 620, (u) => { st.L[i].s = u; st.L[i].r = (1 - u) * (i % 2 ? 0.3 : -0.3); }, E.back]),
      [1500, 820, (u) => st.L.forEach((L, i) => { L.x = DX[i] * W * 0.95 * u; L.y = DY[i] * H * u; L.s = 1 + 11 * u * u; L.r = DX[i] * 0.7 * u; }), E.in2],
      [1900, 420, (u) => { st.alpha = 1 - u; }],
      [1560, 1150, (u) => setZ(1.2 - 0.16 * u), E.back],
      [1950, 10, () => foto()],
      [2000, 600, (u) => setScrim(u)],
      [1950, 1200, (u) => { st.glow = u; st.flare = u; }],
    ]);
    entrarIntro();
    salir(1400);
    say.querySelectorAll(".vm-c").forEach((s, i) => {
      const r = (Math.random() * 2 - 1) * 14;
      s.animate([
        { opacity: 0, transform: `translate3d(0,-60vh,0) rotate(${r}deg)` },
        { opacity: 1, transform: `translate3d(0,0,0) rotate(${r * 0.15}deg) scaleY(.92)`, offset: 0.62 },
        { transform: "translate3d(0,-.18em,0) rotate(0deg) scaleY(1.02)", offset: 0.8 },
        { opacity: 1, transform: "none" },
      ], { duration: 820, delay: T + i * 17, easing: "cubic-bezier(.45,0,.55,1)", fill: "backwards" });
    });
  }

  function C() {
    st.open = [1, 1, 1, 1];
    setZ(1.08); setScrim(0);
    const T = 2650;
    correr([
      [350, 1350, (u) => { noche.style.opacity = (1 - u).toFixed(3); }, E.io3],
      [350, 1300, (u) => { st.wash = 0.55 * u; st.glow = u; }, E.out3],
      [900, 1600, (u) => { st.rays = u; }],
      [1800, 1150, (u) => {
        st.zoom = Math.pow(1 + Math.pow(u, 2.6) * 26, dive);
        st.alpha = 1 - smooth((u - 0.5) / 0.42);
        st.wash = 0.55 * (1 - u);
      }, E.io3],
      [2300, 750, (u) => { st.flash = Math.sin(Math.PI * u) * 0.38; }],
      [1800, 1500, (u) => setZ(1.08 - 0.04 * u), E.out3],
      [2350, 10, () => foto()],
      [2400, 600, (u) => setScrim(u)],
      [2600, 900, (u) => { st.flare = u; }],
    ]);
    entrarIntro();
    salir(1700);
    const ws = [...say.querySelectorAll(".vm-w2")];
    ws.forEach((w, i) => {
      w.animate([{ opacity: 0, filter: "blur(16px)", transform: "scale(1.35)" }, { opacity: 1, filter: "blur(0px)", transform: "none" }],
        { duration: 950, delay: T + i * 85, easing: EASE, fill: "backwards" });
      w.animate([{ backgroundPosition: "100% 0" }, { backgroundPosition: "0% 0" }],
        { duration: 1100, delay: T + 900 + i * 75, easing: "ease-in-out", fill: "both" });
    });
  }

  function D() {
    setZ(1.1); setScrim(0);
    const T = 3050;
    const xScan = (p) => W / 2 + (p * W - W / 2) * st.z;
    correr([
      [80, 520, (u) => { st.open = [u, u, u, u]; }, E.io3],
      [250, 1150, (u) => { lineas.style.setProperty("--d", (-16 + 132 * u).toFixed(1) + "%"); }, E.io3],
      [1450, 120, (u) => { scan.style.opacity = u.toFixed(2); }],
      [1500, 950, (u) => { plano.style.clipPath = `inset(0 0 0 ${(u * 100).toFixed(2)}%)`; scan.style.transform = `translate3d(${xScan(u).toFixed(1)}px,0,0)`; }, E.io3],
      [2420, 200, (u) => { scan.style.opacity = (1 - u).toFixed(2); }],
      [2450, 950, (u) => { st.split = H * 0.64 * u; intro.style.transform = `translate3d(0,${st.split.toFixed(1)}px,0)`; }, E.io3],
      [2450, 1400, (u) => setZ(1.1 - 0.06 * u), E.out3],
      [2750, 10, () => foto()],
      [2800, 600, (u) => setScrim(u)],
      [2800, 1200, (u) => { st.glow = u; }],
    ]);
    entrarIntro();
    // Máquina de escribir con cursor amarillo
    const ts = [...say.querySelectorAll(".vm-t")];
    const cur = el("i", "vm-cur");
    setTimeout(() => {
      let i = 0;
      ts[0].after(cur);
      const tick = () => {
        ts[i].classList.add("on");
        ts[i].after(cur);
        i++;
        if (i < ts.length) setTimeout(tick, 24 + (ts[i - 1].parentNode !== ts[i].parentNode ? 40 : 0));
        else setTimeout(() => cur.classList.add("fin"), 1600);
      };
      tick();
    }, T);
  }

  // ------------------------------------------------------------------ Arranque: cuando cargan la letra y las imágenes
  const fontReady = document.fonts ? Promise.race([document.fonts.load(FX.plate.font(100), "IMAX"), new Promise((r) => setTimeout(r, 1200))]) : Promise.resolve();
  addEventListener("resize", () => { lay(); if (!corriendo) paintFx(performance.now()); });
  lay();
  Promise.all([fontReady, FX.portadaLista]).then(() => {
    lay();
    ({ a: A, b: B, c: C, d: D })[op]();
  });
})();
