// Portada «Cortina de andén» (la eligió Max el 2026-11-30). La palabra IMAX es una placa de concreto con las letras
// recortadas; adentro se ve un parque industrial clase A al atardecer (img/portada-*-real-5.webp). Al cargar, las letras
// se abren de abajo hacia arriba y la placa se vuelve cortina metálica (acanalado y franja de seguridad): se destraba,
// sube de golpe y deja el parque a pantalla completa. El título sube palabra por palabra y se subraya en amarillo;
// después queda polvo dorado flotando en la luz del sol. Corre sola en unos 3 s; nada va ligado al scroll.
(function portada() {
  const hero = document.getElementById("inicio");
  if (!hero) return;
  const stage = hero.querySelector(".hero__stage");
  const scene = hero.querySelector(".hero__scene");
  const img = scene.querySelector("img");
  const plate = hero.querySelector(".hero__plate");
  const intro = hero.querySelector(".hero__intro");
  const say = hero.querySelector(".hero__say p");
  const top = document.getElementById("top");
  const cel = () => innerWidth <= 860;
  const EASE = "cubic-bezier(.22,1,.36,1)";
  const clamp01 = FX.clamp01;
  FX.espera.push(FX.cargada(img));

  // Ya se ve el parque: el menú va en blanco sobre el cielo (styles.css, .top.sobre-foto) y Safari toma el color
  // oscuro de .is-dentro para la franja bajo su barra
  const foto = () => { stage.classList.add("is-dentro"); if (top) top.classList.add("sobre-foto"); };

  // Título: cada palabra sube desde su máscara; la raya amarilla va debajo
  const texto = say.textContent.trim();
  const palabras = texto.split(/\s+/);
  say.setAttribute("aria-label", texto);
  say.innerHTML = palabras.map((w) => `<span class="hero__w" aria-hidden="true"><span>${w}</span></span>`).join(" ");
  const raya = document.createElement("i");
  raya.className = "hero__raya";
  raya.setAttribute("aria-hidden", "true");
  say.after(raya);

  if (FX.reduce) { plate.remove(); foto(); stage.style.setProperty("--hero-scrim", "1"); return; }

  // Luz del sol encima de la foto (brillo y polvo)
  const luz = document.createElement("canvas");
  luz.className = "hero__luz";
  luz.setAttribute("aria-hidden", "true");
  plate.after(luz);
  const h1 = intro.firstElementChild;
  h1.style.opacity = "0";

  const setZ = (z) => { st.z = z; stage.style.setProperty("--hero-z", z.toFixed(4)); };
  const setScrim = (s) => stage.style.setProperty("--hero-scrim", s.toFixed(3));

  // ------------------------------------------------------------------ Placa de concreto con IMAX recortado
  const PLATE = "#e9ebe8";
  const WORD = FX.plate.word;
  const ctx = plate.getContext("2d");
  const st = { open: [0, 0, 0, 0], dip: 0, lift: 0, grooves: 0, z: 1.12, glow: 0, dust: 0, fin: false };
  let W = 0, H = 0, dpr = 1, m = null, size = 0, k = 1, left = 0, base = 0, cap = 0, cy = 0;
  // Cuánto ha subido la cortina, en px: primero baja un poco (se destraba) y luego sube más de una pantalla
  const dy = () => H * (1.12 * st.lift - 0.014 * st.dip);

  function lay() {
    const r = stage.getBoundingClientRect();
    W = r.width; H = r.height;
    dpr = Math.min(devicePixelRatio || 1, 2);
    plate.width = Math.round(W * dpr); plate.height = Math.round(H * dpr);
    luz.width = Math.round(W); luz.height = Math.round(H);
    m = FX.plate.measure(ctx);
    const narrow = W < 700;
    const target = Math.min(W * (narrow ? 0.9 : 0.84), 1440, H * (narrow ? 1.2 : 1.9));
    size = (100 * target) / m.width; k = size / 100; cap = m.cap * k;
    cy = H * 0.42; base = cy + cap / 2; left = (W - target) / 2;
    stage.style.setProperty("--wm-bottom", Math.round(base + size * 0.14) + "px");
    paint();
  }

  function holes(c) {
    FX.plate.setFont(c, size);
    c.textBaseline = "alphabetic"; c.textAlign = "left"; c.fillStyle = "#000";
    const pad = size * 0.06;
    for (let i = 0; i < 4; i++) {
      const o = st.open[i];
      if (o <= 0) continue;
      const x0 = left + m.stops[i] * k, x1 = left + m.stops[i + 1] * k;
      c.save();
      if (o < 1) { const hh = (cap + pad * 2) * o; c.beginPath(); c.rect(x0 - 2, base + pad - hh, x1 - x0 + 4, hh); c.clip(); }
      c.fillText(WORD[i], x0, base);
      c.restore();
    }
  }

  // Franja de seguridad amarilla y negra en la orilla de abajo de la cortina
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
    if (st.fin) return;
    c.save();
    c.translate(0, -dy());
    c.fillStyle = PLATE; c.fillRect(0, 0, W, H);
    if (st.grooves > 0) {
      const g = Math.max(10, Math.round(H / 58));
      c.globalAlpha = st.grooves;
      for (let y = g; y < H - 20; y += g) {
        c.fillStyle = "rgba(17,20,22,.10)"; c.fillRect(0, y, W, 2);
        c.fillStyle = "rgba(255,255,255,.7)"; c.fillRect(0, y + 2, W, 1);
      }
      c.globalAlpha = 1;
    }
    c.globalCompositeOperation = "destination-out";
    holes(c);
    c.globalCompositeOperation = "source-over";
    if (st.grooves > 0) { c.globalAlpha = st.grooves; franja(c, H); }
    c.restore();
  }

  // ------------------------------------------------------------------ Luz: brillo del sol y polvo dorado
  const lc = luz.getContext("2d");
  // Dónde está el sol en cada imagen (fracción del ancho y del alto)
  const SOL = { pc: [0.792, 0.321], cel: [0.516, 0.411] };
  function sol() {
    const [fx0, fy0] = cel() ? SOL.cel : SOL.pc;
    const iw = img.naturalWidth || (cel() ? 2160 : 3504), ih = img.naturalHeight || (cel() ? 3840 : 2336);
    const s = Math.max(W / iw, H / ih), dw = iw * s, dh = ih * s;
    const x = (W - dw) * 0.5 + fx0 * dw, y = (H - dh) * 0.6 + fy0 * dh;
    return [W / 2 + (x - W / 2) * st.z, H / 2 + (y - H / 2) * st.z];
  }
  const motas = [];
  for (let i = 0, n = cel() ? 46 : 80; i < n; i++) motas.push({ x: Math.random(), y: Math.random(), r: 0.7 + Math.random() * 2.2, v: 0.4 + Math.random(), f: Math.random() * 6.28 });
  function paintLuz(t) {
    const c = lc;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, W, H);
    const [sx, sy] = sol();
    const D = Math.max(W, H);
    if (st.glow > 0) {
      const a = st.glow * (0.5 + 0.14 * Math.sin(t / 1600));
      const g = c.createRadialGradient(sx, sy, 0, sx, sy, D * 0.42);
      g.addColorStop(0, `rgba(255,226,170,${a})`);
      g.addColorStop(0.18, `rgba(255,190,110,${a * 0.45})`);
      g.addColorStop(1, "rgba(255,160,80,0)");
      c.fillStyle = g; c.fillRect(0, 0, W, H);
    }
    if (st.dust > 0) {
      const x0 = sx - W * 0.55, x1 = sx + W * 0.3, y0 = sy - H * 0.2, y1 = H * 0.9;
      for (const p of motas) {
        p.x = (p.x + 0.00032 * p.v) % 1;
        p.y = (p.y - 0.00019 * p.v + 1) % 1;
        const x = x0 + p.x * (x1 - x0) + Math.sin(t * 0.0005 * p.v + p.f) * 14;
        const y = y0 + p.y * (y1 - y0);
        const near = Math.max(0, 1 - Math.hypot(x - sx, y - sy) / (D * 0.6));
        const a = st.dust * (0.25 + 0.75 * near) * (0.45 + 0.55 * Math.sin(t * 0.002 * p.v + p.f));
        if (a <= 0.02) continue;
        c.fillStyle = `rgba(255,214,150,${a * 0.22})`; c.beginPath(); c.arc(x, y, p.r * 3.2, 0, 6.283); c.fill();
        c.fillStyle = `rgba(255,236,200,${a})`; c.beginPath(); c.arc(x, y, p.r, 0, 6.283); c.fill();
      }
    }
  }

  // ------------------------------------------------------------------ Línea de tiempo: [inicio ms, duración ms, fn(avance), curva]
  const E = {
    lin: (t) => t,
    out3: (t) => 1 - Math.pow(1 - t, 3),
    io3: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  };
  let corriendo = false;
  function correr(tracks, done) {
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
      paint(); paintLuz(now);
      if (t < end + 20) requestAnimationFrame(step);
      else { corriendo = false; done(); }
    };
    requestAnimationFrame(step);
  }

  function entrar() {
    setZ(1.12); setScrim(0);
    const T = 2300;
    const intro0 = intro.style.transform;
    correr([
      ...[0, 1, 2, 3].map((i) => [120 + i * 80, 520, (u) => { st.open[i] = u; }, E.io3]),
      [300, 700, (u) => { st.grooves = u; }, E.out3],
      // La cortina se destraba (baja un poco) y sube de golpe; el texto de abajo sube con ella
      [1450, 170, (u) => { st.dip = u; }, E.out3],
      [1620, 950, (u, lin) => {
        st.lift = u;
        intro.style.transform = `translate3d(0,${(-Math.max(0, dy())).toFixed(1)}px,0)`;
        if (lin >= 1) { st.fin = true; intro.style.transform = intro0; intro.style.opacity = "0"; }
      }, E.io3],
      [1750, 1400, (u) => setZ(1.12 - 0.08 * u), E.out3],
      [1900, 10, () => foto()],
      [2150, 600, (u) => setScrim(u)],
      [2000, 1300, (u) => { st.glow = u; }],
      [2500, 1500, (u) => { st.dust = u; }],
    ], () => FX.loop(stage, (t) => { if (!corriendo) paintLuz(t); }));
    h1.style.opacity = "";
    h1.animate([{ opacity: 0, transform: "translate3d(0,18px,0)" }, { opacity: 1, transform: "none" }], { duration: 700, delay: 380, easing: EASE, fill: "backwards" });
    say.querySelectorAll(".hero__w > span").forEach((s, i) => s.animate(
      [{ opacity: 0, transform: "translate3d(0,110%,0) scaleX(.6) rotate(3deg)" }, { opacity: 1, offset: 0.25 }, { opacity: 1, transform: "none" }],
      { duration: 700, delay: T + i * 70, easing: EASE, fill: "both" }));
    raya.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: 650, delay: T + palabras.length * 70 + 250, easing: EASE, fill: "both" });
  }

  // ------------------------------------------------------------------ Arranque: cuando cargan la letra y la imagen
  const fontReady = document.fonts ? Promise.race([document.fonts.load(FX.plate.font(100), "IMAX"), new Promise((r) => setTimeout(r, 1200))]) : Promise.resolve();
  addEventListener("resize", () => { lay(); if (!corriendo) paintLuz(performance.now()); });
  stage.style.setProperty("--hero-z", "1.12");
  lay();
  if (document.fonts) document.fonts.ready.then(lay);
  Promise.all([fontReady, FX.portadaLista]).then(() => { lay(); entrar(); });

  // La escena flota un poco con el cursor
  if (FX.fine) {
    let tx = 0, ty = 0, cx = 0, cy2 = 0, raf = 0;
    const step = () => {
      cx = FX.lerp(cx, tx, 0.08); cy2 = FX.lerp(cy2, ty, 0.08);
      stage.style.setProperty("--px", cx.toFixed(4));
      stage.style.setProperty("--py", cy2.toFixed(4));
      raf = Math.abs(cx - tx) + Math.abs(cy2 - ty) > 0.002 ? requestAnimationFrame(step) : 0;
    };
    stage.addEventListener("pointermove", (e) => { tx = e.clientX / innerWidth - 0.5; ty = e.clientY / innerHeight - 0.5; if (!raf) raf = requestAnimationFrame(step); });
  }
})();
