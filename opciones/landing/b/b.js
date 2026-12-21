// Opción B · «Plano de obra». Cada sección se reproduce sola, una vez, al aparecer en pantalla; nada va ligado al scroll.
(function () {
  const reduce = FX.reduce;
  const cel = () => innerWidth <= 860;
  const EASE = "cubic-bezier(.22,1,.36,1)";
  const clamp01 = FX.clamp01;
  if (!reduce) document.documentElement.classList.add("b-anim");

  // ---------------------------------------------------------------- Datos de contacto, menú y formulario (como script.js)
  const CONFIG = { whatsapp: "523314671188", whatsappText: "33 1467 1188", phone: "", email: "", address: "" };
  document.querySelectorAll("[data-cfg]").forEach((el) => {
    const value = CONFIG[el.dataset.cfg];
    if (!value) { el.closest("div").hidden = true; return; }
    el.textContent = value;
    if (el.dataset.cfg === "whatsappText") { el.href = "https://wa.me/" + CONFIG.whatsapp; el.target = "_blank"; el.rel = "noopener"; }
  });
  document.getElementById("anio").textContent = new Date().getFullYear();

  const top = document.getElementById("top");
  const mega = document.getElementById("mega");
  const btn = top.querySelector(".menu-btn");
  const setMenu = (open) => { mega.hidden = !open; top.classList.toggle("is-open", open); btn.setAttribute("aria-expanded", String(open)); };
  btn.addEventListener("click", () => setMenu(mega.hidden));
  mega.addEventListener("click", (e) => e.target.closest("a") && setMenu(false));
  document.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));
  const solid = () => top.classList.toggle("is-solid", scrollY > 40);
  addEventListener("scroll", solid, { passive: true });
  solid();

  const form = document.getElementById("form-contacto");
  document.querySelectorAll("[data-interes]").forEach((a) => a.addEventListener("click", () => { form.interes.value = a.dataset.interes; }));
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const status = form.querySelector(".b-form__status");
    status.textContent = "";
    const required = [form.nombre, form.telefono];
    required.forEach((i) => i.setAttribute("aria-invalid", String(!i.value.trim())));
    const empty = required.find((i) => !i.value.trim());
    if (empty) { status.textContent = "Escribe tu nombre y tu teléfono para poder contactarte."; empty.focus(); return; }
    const v = (n) => form[n].value.trim();
    const lines = [
      "Hola, soy " + v("nombre") + (v("empresa") ? " de " + v("empresa") : "") + ".",
      "Me interesa: " + form.interes.value + ".",
      v("superficie") && "Superficie aproximada: " + v("superficie") + " m².",
      v("zona") && "Zona: " + v("zona") + ".",
      v("altura") && "Altura libre: " + v("altura") + " m.",
      v("andenes") && "Andenes: " + v("andenes") + ".",
      v("energia") && "Energía: " + v("energia") + " kVA.",
      v("fecha") && "Fecha de ocupación: " + v("fecha") + ".",
      v("mensaje"),
      "Mi teléfono: " + v("telefono"),
    ].filter(Boolean);
    window.open("https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
  });

  // ---------------------------------------------------------------- Utilidades
  // Corre fn una vez cuando el elemento se ve en la proporción indicada
  function onShow(el, fn, ratio) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { io.disconnect(); fn(); } }), { threshold: ratio || 0.4 });
    io.observe(el);
  }
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  function replay(frame, fn) {
    const b = document.createElement("button");
    b.type = "button"; b.className = "b-replay"; b.textContent = "Repetir";
    b.addEventListener("click", fn);
    frame.appendChild(b);
  }
  // Video: elige el archivo de celular o de computadora y espera a tener suficiente para no detenerse
  function prep(v) {
    if (v.dataset.on) return;
    v.dataset.on = "1";
    v.muted = true; v.playsInline = true; v.preload = "auto";
    v.src = cel() ? v.dataset.srcMobile || v.dataset.src : v.dataset.src;
  }
  const ready = (v) => new Promise((res) => {
    if (v.readyState >= 3) return res();
    const t = setTimeout(res, 3000);
    v.addEventListener("canplaythrough", () => { clearTimeout(t); res(); }, { once: true });
  });
  // Precarga el video cuando la sección se acerca
  function near(el, v) {
    const io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { io.disconnect(); prep(v); } }, { rootMargin: "600px 0px" });
    io.observe(el);
  }
  // Tarjetas que caen una tras otra, un poco giradas, y rebotan al asentarse
  function fall(box, step) {
    box.classList.add("cayo");
    if (reduce) return;
    [...box.children].forEach((s, i) => {
      const rot = (Math.random() * 2 - 1) * 9, d = 80 + i * (step || 110);
      s.animate([
        { opacity: 0, transform: `translateY(-70vh) rotate(${rot}deg)` },
        { opacity: 1, transform: `translateY(0) rotate(${rot * 0.15}deg) scaleY(.96)`, offset: 0.62 },
        { transform: "translateY(-16px) rotate(0deg) scaleY(1.01)", offset: 0.8 },
        { opacity: 1, transform: "none" },
      ], { duration: 950, delay: d, easing: "cubic-bezier(.45,0,.55,1)", fill: "backwards" });
    });
  }

  // ---------------------------------------------------------------- Encabezados: franja, número que se pinta, título estampado
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { threshold: 0.25 });
  document.querySelectorAll(".b-head, .b-strip, .b-tt-head, .b-sheet, .b-sheet__head, .b-foot").forEach((el) => io.observe(el));
  document.querySelectorAll(".b-tape").forEach((t) => onShow(t.parentElement, () => t.classList.add("is-in"), 0.08));

  // ---------------------------------------------------------------- 2. Servicios: caen y se traza el dibujo de cada foto
  const svcGrid = document.querySelector(".b-svc .b-cards");
  onShow(svcGrid, () => {
    fall(svcGrid, 120);
    svcGrid.querySelectorAll(".b-draw").forEach((d, i) => setTimeout(() => d.classList.add("is-on"), reduce ? 0 : 700 + i * 120));
    if (!reduce) svcGrid.querySelectorAll("figure img").forEach((img, i) =>
      img.animate([{ transform: "scale(1.18)" }, { transform: "scale(1)" }], { duration: 1300, delay: 80 + i * 120, easing: EASE, fill: "backwards" }));
  }, 0.3);

  // ---------------------------------------------------------------- 3. De polvo a nave
  (function anat() {
    const sec = document.getElementById("anatomia");
    const frame = sec.querySelector(".b-frame");
    const world = sec.querySelector(".b-world");
    const v = sec.querySelector(".b-video");
    const poster = sec.querySelector(".b-poster");
    const svg = sec.querySelector(".b-guides");
    const box = sec.querySelector(".b-labels");
    const stamp = sec.querySelector(".b-stamp");
    const steps = [...sec.querySelectorAll(".b-rail__steps li")];
    const texts = [...sec.querySelectorAll(".b-rail__text p")];
    const bar = sec.querySelector(".b-rail__bar");
    const PAUSA = 2.43; // segundo en que la nave está en piezas
    // Pieza (punto en %), etiqueta en computadora [x, y, lado] y en celular (null: no se muestra)
    const P = [
      ["Lámina de cubierta", [46, 17.5], [34, 7, "r"], [30, 6, "l"]],
      ["Largueros", [66.5, 27.5], [77, 17, "l"], null],
      ["Armaduras", [30, 36], [16, 27, "r"], [26, 27, "l"]],
      ["Columnas", [53.3, 52.8], [47, 44, "r"], [58, 43, "l"]],
      ["Paneles de muro", [76.5, 66], [86, 56, "l"], [76, 55, "r"]],
      ["Andenes", [60, 61.2], [70, 73, "l"], [64, 72, "l"]],
      ["Oficinas", [24.6, 64], [12, 75, "r"], [25, 80, "l"]],
      ["Piso industrial", [35.5, 62.5], [33, 85, "r"], null],
      ["Patio de maniobras", [58.7, 79], [62, 91, "l"], [47, 92, "l"]],
    ];
    const NS = "http://www.w3.org/2000/svg";
    const VB = [1000, 556.3];
    const items = P.map(([name, p, d, m]) => {
      const g = document.createElementNS(NS, "g");
      const path = document.createElementNS(NS, "path");
      path.setAttribute("pathLength", "1");
      const dot = document.createElementNS(NS, "circle");
      dot.setAttribute("cx", (p[0] / 100) * VB[0]); dot.setAttribute("cy", (p[1] / 100) * VB[1]); dot.setAttribute("r", "5");
      g.append(path, dot); svg.appendChild(g);
      const lbl = document.createElement("span");
      lbl.className = "b-lbl"; lbl.textContent = name;
      box.appendChild(lbl);
      return { p, d, m, g, path, dot, lbl };
    });
    function place() {
      const mob = cel();
      items.forEach((it) => {
        const a = mob ? it.m : it.d;
        it.g.style.display = a ? "" : "none";
        it.lbl.style.display = a ? "" : "none";
        if (!a) return;
        const [lx, ly, side] = a;
        it.lbl.classList.toggle("r", side === "r");
        it.lbl.style.left = lx + "%"; it.lbl.style.top = ly + "%";
        const px = (it.p[0] / 100) * VB[0], py = (it.p[1] / 100) * VB[1], qx = (lx / 100) * VB[0], qy = (ly / 100) * VB[1];
        // Línea guía con un quiebre: diagonal desde la pieza y horizontal hasta la etiqueta
        const ex = qx + (px > qx ? 1 : -1) * Math.min(Math.abs(px - qx) * 0.5, 40);
        it.path.setAttribute("d", `M${px} ${py} L${ex} ${qy} L${qx} ${qy}`);
      });
    }
    place();
    addEventListener("resize", place);

    const show = (on) => items.forEach((it, i) => {
      const t = on ? i * 110 : 0;
      setTimeout(() => {
        it.lbl.classList.toggle("on", on);
        if (reduce) return;
        if (on) {
          it.dot.animate([{ transform: "scale(0)" }, { transform: "scale(1.5)", offset: 0.6 }, { transform: "scale(1)" }], { duration: 380, easing: EASE, fill: "forwards" });
          it.path.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 420, delay: 80, easing: EASE, fill: "forwards" });
        } else {
          it.dot.animate([{ transform: "scale(1)" }, { transform: "scale(0)" }], { duration: 200, fill: "forwards" });
          it.path.animate([{ strokeDashoffset: 0 }, { strokeDashoffset: 1 }], { duration: 260, fill: "forwards" });
        }
      }, t);
    });
    const TXT = (t) => (t < 0.9 ? 0 : t < 1.8 ? 1 : t < 3.0 ? 2 : t < 4.9 ? 3 : 4);
    function paint(t, dur) {
      bar.style.setProperty("--p", clamp01(t / dur).toFixed(4));
      steps.forEach((s) => s.classList.toggle("on", t + 0.01 >= parseFloat(s.dataset.t)));
      const k = TXT(t);
      texts.forEach((p, i) => p.classList.toggle("on", i === k));
    }
    paint(0, 5.4);

    if (reduce) {
      poster.src = "../../../img/despiece-piezas.webp";
      show(true); paint(2.5, 5.4);
      return;
    }
    near(sec, v);
    let run = 0, raf = 0;
    async function play() {
      const id = ++run;
      prep(v);
      show(false); stamp.classList.remove("on");
      v.pause(); v.currentTime = 0; paint(0, 5.4);
      await ready(v);
      if (id !== run) return;
      let paused = false;
      const follow = () => {
        if (id !== run) return;
        const d = v.duration || 5.4;
        if (!paused && v.currentTime >= PAUSA) {
          paused = true; v.pause();
          show(true);
          setTimeout(() => { if (id !== run) return; show(false); setTimeout(() => id === run && v.play().catch(() => {}), 260); }, 3000);
        }
        paint(v.currentTime, d);
        if (v.ended) { paint(d, d); stamp.classList.add("on"); raf = 0; return; }
        raf = requestAnimationFrame(follow);
      };
      v.addEventListener("playing", () => v.classList.add("is-on"), { once: true });
      cancelAnimationFrame(raf);
      v.play().then(() => { raf = requestAnimationFrame(follow); }).catch(() => { show(true); });
    }
    onShow(world, play, 0.5);
    replay(frame, play);
  })();

  // ---------------------------------------------------------------- 4. Parque: la cámara se aleja y caen los pines
  (function park() {
    const sec = document.getElementById("parque");
    const frame = sec.querySelector(".b-frame");
    const world = sec.querySelector(".b-world");
    const v = sec.querySelector(".b-video");
    const poster = sec.querySelector(".b-poster");
    const pins = [...sec.querySelectorAll(".b-pin")];
    const route = sec.querySelector(".b-route");
    const drop = () => {
      pins.forEach((p, i) => setTimeout(() => p.classList.add("on"), reduce ? 0 : i * 230));
      route.classList.add("on");
    };
    if (reduce) { poster.src = "img/parque-ini.webp"; drop(); }
    else {
      near(sec, v);
      let run = 0;
      const play = async () => {
        const id = ++run;
        prep(v);
        pins.forEach((p) => p.classList.remove("on")); route.classList.remove("on");
        v.currentTime = 0;
        await ready(v);
        if (id !== run) return;
        v.addEventListener("playing", () => v.classList.add("is-on"), { once: true });
        v.onended = () => id === run && drop();
        v.play().catch(drop);
      };
      onShow(world, play, 0.5);
      replay(frame, play);
    }
    onShow(sec.querySelector(".b-cards"), () => fall(sec.querySelector(".b-cards"), 100), 0.25);
  })();

  // ---------------------------------------------------------------- 5. Proceso: plano sobre el terreno, video y línea de tiempo
  (function build() {
    const sec = document.getElementById("proceso");
    const frame = sec.querySelector(".b-frame");
    const world = sec.querySelector(".b-world");
    const v = sec.querySelector(".b-video");
    const plan = sec.querySelector(".b-plan");
    const time = sec.querySelector(".b-time");
    const line = sec.querySelector(".b-time__line");
    const steps = [...sec.querySelectorAll(".b-step")];
    const AT = [0, 0.9, 1.9, 2.9, 4.4];
    const paint = (t, d) => {
      line.style.setProperty("--p", clamp01(t / d).toFixed(4));
      steps.forEach((s, i) => s.classList.toggle("on", t >= AT[i]));
    };
    if (reduce) { paint(5, 5); plan.classList.add("on"); }
    else {
      near(sec, v);
      let run = 0, raf = 0;
      const play = async () => {
        const id = ++run;
        prep(v);
        paint(-1, 5); v.classList.remove("is-on"); v.pause(); v.currentTime = 0;
        plan.classList.remove("on", "fuera"); void plan.offsetWidth; plan.classList.add("on");
        await Promise.all([ready(v), wait(1300)]);
        if (id !== run) return;
        const follow = () => {
          if (id !== run) return;
          const d = v.duration || 5;
          paint(v.currentTime, d);
          if (v.currentTime > 0.6) plan.classList.add("fuera");
          if (v.ended) { paint(d, d); return; }
          raf = requestAnimationFrame(follow);
        };
        v.addEventListener("playing", () => v.classList.add("is-on"), { once: true });
        cancelAnimationFrame(raf);
        v.play().then(() => { raf = requestAnimationFrame(follow); }).catch(() => paint(5, 5));
      };
      onShow(world, play, 0.5);
      replay(frame, play);
      // Los pasos caen (apagados) y se encienden con el video
      onShow(time, () => steps.forEach((s, i) => s.animate([
        { transform: "translateY(-50vh) rotate(-4deg)" },
        { transform: "translateY(0) scaleY(.96)", offset: 0.62 },
        { transform: "translateY(-12px)", offset: 0.8 },
        { transform: "none" },
      ], { duration: 900, delay: 60 + i * 100, easing: "cubic-bezier(.45,0,.55,1)", fill: "backwards" })), 0.2);
    }

    // Tres tiempos: dos cortes que se abren solos y luego se pueden arrastrar
    const tt = sec.querySelector(".b-tt");
    const grips = [...tt.querySelectorAll(".b-tt__grip")];
    const c = [100, 100];
    const set = (i, val) => {
      c[i] = Math.max(0, Math.min(100, val));
      if (i === 0 && c[0] > c[1]) c[1] = c[0];
      if (i === 1 && c[1] < c[0]) c[0] = c[1];
      tt.style.setProperty("--c1", c[0] + "%"); tt.style.setProperty("--c2", c[1] + "%");
      grips[0].setAttribute("aria-valuenow", Math.round(c[0])); grips[1].setAttribute("aria-valuenow", Math.round(c[1]));
    };
    if (reduce) set(1, 66.6), set(0, 33.3);
    else onShow(tt, () => {
      const t0 = performance.now();
      const step = (t) => {
        const k = clamp01((t - t0) / 1600), e = 1 - Math.pow(1 - k, 3);
        set(1, 100 - 33.4 * clamp01(e * 1.25));
        set(0, 100 - 66.7 * e);
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, 0.5);
    grips.forEach((g, i) => {
      g.addEventListener("pointerdown", (e) => {
        g.setPointerCapture(e.pointerId);
        const move = (ev) => { const r = tt.getBoundingClientRect(); set(i, ((ev.clientX - r.left) / r.width) * 100); };
        const up = () => { g.removeEventListener("pointermove", move); g.removeEventListener("pointerup", up); };
        g.addEventListener("pointermove", move); g.addEventListener("pointerup", up);
      });
      g.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); set(i, c[i] + (e.key === "ArrowRight" ? 3 : -3)); }
      });
    });
  })();

  // ---------------------------------------------------------------- 6. Nuestras obras: caen y cada video real corre en bucle mientras se ve
  (function obras() {
    const wall = document.querySelector(".b-wall");
    onShow(wall, () => fall(wall, 90), 0.15);
    const vio = new IntersectionObserver((es) => es.forEach((e) => {
      const v = e.target;
      if (e.isIntersecting) {
        if (!v.src) { v.muted = true; v.playsInline = true; v.src = v.dataset.src; v.addEventListener("playing", () => v.classList.add("is-on"), { once: true }); }
        if (!reduce) v.play().catch(() => {});
      } else v.pause();
    }), { rootMargin: "100px 0px" });
    wall.querySelectorAll("video").forEach((v) => vio.observe(v));
  })();

  // ---------------------------------------------------------------- 7. Preguntas
  const faq = document.querySelector(".b-faq");
  onShow(faq, () => fall(faq, 80), 0.15);
})();
