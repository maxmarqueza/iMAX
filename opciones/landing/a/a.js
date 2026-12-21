// Opción A «Película»: cada escena arranca sola al aparecer (nada ligado al scroll) y luego la página se recorre normal.
(function () {
  const reduce = FX.reduce;
  const narrow = () => innerWidth <= 860;
  const EASE = "cubic-bezier(.22, 1, .36, 1)";
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)];

  // Llama fn una sola vez cuando el elemento aparece
  function once(el, fn, threshold, margin) {
    const io = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting)) { io.disconnect(); fn(); }
    }, { threshold: threshold == null ? 0.25 : threshold, rootMargin: margin || "0px" });
    io.observe(el);
  }
  const srcOf = (v) => FX.videoSrc(v.dataset.src, v.dataset.srcM, v.dataset.src4k);
  const load = (v) => { if (!v.getAttribute("src")) { v.preload = "auto"; v.src = srcOf(v); } };
  const ready = (v) => new Promise((res) => (v.readyState >= 3 ? res() : v.addEventListener("canplay", res, { once: true })));
  const play = (v) => { v.addEventListener("playing", () => v.classList.add("is-on"), { once: true }); return v.play().catch(() => {}); };

  // ---------- Títulos: palabra por palabra y la raya amarilla ----------
  $$("[data-t]").forEach((h) => {
    const words = h.textContent.trim().split(/\s+/);
    h.innerHTML = words.map((w) => `<span class="w"><span>${w}</span></span>`).join(" ");
    const raya = document.createElement("i");
    raya.className = "pa-raya";
    raya.setAttribute("aria-hidden", "true");
    h.after(raya);
    if (reduce) return;
    once(h, () => {
      const spans = $$(".w > span", h);
      spans.forEach((s, i) => s.animate(
        [{ opacity: 0, transform: "translate3d(0,110%,0) scaleX(.6) rotate(3deg)" }, { opacity: 1, offset: 0.25 }, { opacity: 1, transform: "none" }],
        { duration: 760, delay: 120 + i * 80, easing: EASE, fill: "both" }));
      raya.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],
        { duration: 700, delay: 200 + spans.length * 80 + 260, easing: EASE, fill: "both" });
    }, 0.4);
  });
  if (!reduce) $$(".pa-cap, .pa-in").forEach((el) => once(el, () => el.classList.add("is-vis"), 0.3));

  // ---------- Escenas que se abren como cortina ----------
  if (!reduce) $$(".pa-ap").forEach((st) => once(st, () => st.classList.add("is-open"), 0.3));

  // ---------- Tarjetas que caen una tras otra, giradas, con rebote ----------
  $$("[data-drop]").forEach((grid) => {
    if (reduce) { grid.classList.add("cayo"); return; }
    once(grid, () => {
      grid.classList.add("cayo");
      $$(":scope > .pa-slot", grid).forEach((slot, i) => {
        const r = (i % 2 ? 1 : -1) * (4 + (i % 3) * 2);
        slot.animate([
          { opacity: 0, transform: `translate3d(0,-150px,0) rotate(${r}deg)` },
          { opacity: 1, transform: `translate3d(0,16px,0) rotate(${-r * 0.15}deg)`, offset: 0.58 },
          { transform: `translate3d(0,-7px,0) rotate(${r * 0.06}deg)`, offset: 0.78 },
          { transform: "translate3d(0,2px,0)", offset: 0.9 },
          { opacity: 1, transform: "none" },
        ], { duration: 980, delay: i * 120, easing: "cubic-bezier(.3,.7,.4,1)", fill: "backwards" });
      });
      grid.dispatchEvent(new Event("cayo"));
    }, 0.15);
  });

  // ---------- Videos en bucle: corren solos mientras se ven ----------
  if (!reduce) $$("video[data-loop]").forEach((v) => {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { load(v); play(v); } else if (v.getAttribute("src")) v.pause();
    }), { threshold: 0.2 });
    io.observe(v);
  });

  // ---------- Parque: el dron recorre el parque una vez y se queda en el último cuadro ----------
  const tourV = $(".pa-tour video");
  if (!reduce && tourV) {
    once(tourV, () => load(tourV), 0, "600px 0px");
    once(tourV, () => setTimeout(() => ready(tourV).then(() => play(tourV)), 350), 0.5);
  }

  // ---------- De polvo a nave ----------
  const anat = $("#anatomia");
  if (anat) {
    const v = $("video", anat);
    const tags = $$(".pa-tag", anat);
    const rail = $(".pa-rail", anat);
    const lis = $$("li", rail);
    const say = $(".pa-anat__say", anat);
    const again = $(".pa-again", anat);
    const SAY = [
      "Así empieza: un terreno nivelado y viento.",
      "Primero se mueve la tierra: despalme, cortes y rellenos compactados por capas.",
      "Cimentación, piso y estructura: las columnas de acero se anclan y reciben las armaduras.",
      "Una nave, pieza por pieza. Cada pieza se fabrica a medida antes de montarse.",
      "Las armaduras bajan sobre las columnas y los paneles cierran las cuatro fachadas.",
      "Lista para operar: completa, probada y con su patio de maniobras.",
    ];
    const STOP = 2.1, HOLD = 3400, DUR = 5.4;
    const TOTAL = DUR + HOLD / 1000;
    const CUTS = [0, 0.5, 1.0, 1.7, STOP + HOLD / 1000, 4.3 + HOLD / 1000];
    let stage = -1, raf = 0, holdStart = 0, phase = "idle", timers = [];

    const setStage = (vt) => {
      let s = 0;
      CUTS.forEach((c, i) => { if (vt >= c) s = i; });
      rail.style.setProperty("--p", Math.min(1, vt / TOTAL).toFixed(4));
      if (s === stage) return;
      stage = s;
      lis.forEach((li, i) => { li.classList.toggle("is-done", i < s); li.classList.toggle("is-on", i === s); });
      say.classList.add("is-swap");
      setTimeout(() => { say.textContent = SAY[s]; say.classList.remove("is-swap"); }, 220);
    };
    const tick = () => {
      raf = 0;
      let vt;
      if (phase === "hold") vt = STOP + (performance.now() - holdStart) / 1000;
      else if (phase === "play1") vt = v.currentTime;
      else if (phase === "play2") vt = v.currentTime + HOLD / 1000;
      else return;
      if (phase === "play1" && v.currentTime >= STOP) {
        v.pause();
        phase = "hold";
        holdStart = performance.now();
        tags.forEach((t, i) => timers.push(setTimeout(() => t.classList.add("is-on"), 250 + i * 230)));
        timers.push(setTimeout(() => tags.forEach((t) => t.classList.remove("is-on")), HOLD - 350));
        timers.push(setTimeout(() => { phase = "play2"; v.play().catch(() => {}); }, HOLD));
      }
      setStage(vt);
      raf = requestAnimationFrame(tick);
    };
    v.addEventListener("ended", () => { phase = "idle"; setStage(TOTAL); again.classList.add("is-on"); });
    const run = () => {
      timers.forEach(clearTimeout); timers = [];
      tags.forEach((t) => t.classList.remove("is-on"));
      again.classList.remove("is-on");
      stage = -1;
      v.currentTime = 0;
      ready(v).then(() => {
        phase = "play1";
        play(v);
        if (!raf) raf = requestAnimationFrame(tick);
      });
    };
    again.addEventListener("click", run);
    if (reduce) {
      tags.forEach((t) => t.classList.add("is-on"));
      setStage(STOP + 0.5);
      $(".pa-stage__poster", anat).src = "../../../img/despiece-piezas.webp";
    } else {
      setStage(0);
      once(anat, () => load(v), 0, "600px 0px");
      once(anat, () => setTimeout(run, 450), 0.55);
    }
  }

  // ---------- Proceso: la obra corre y los cinco pasos se encienden solos ----------
  const build = $("#proceso");
  if (build) {
    const v = $("video", build);
    const steps = $$(".pa-step", build);
    const again = $(".pa-again", build);
    let timers = [];
    const light = (delay) => {
      timers.forEach(clearTimeout); timers = [];
      steps.forEach((s) => s.classList.remove("is-on"));
      steps.forEach((s, i) => timers.push(setTimeout(() => s.classList.add("is-on"), delay + i * 950)));
    };
    const run = () => {
      again.classList.remove("is-on");
      v.currentTime = 0;
      ready(v).then(() => play(v));
    };
    v.addEventListener("ended", () => again.classList.add("is-on"));
    again.addEventListener("click", () => { run(); light(300); });
    if (reduce) steps.forEach((s) => s.classList.add("is-on"));
    else {
      once(build, () => load(v), 0, "600px 0px");
      once($(".pa-build__stage", build), () => setTimeout(run, 400), 0.5);
      $(".pa-steps", build).addEventListener("cayo", () => light(900));
    }
  }

  // ---------- Pie: IMAX se abre letra por letra como cortina, con el parque dentro ----------
  const foot = $(".pa-foot__stage");
  if (foot) {
    const c = $(".pa-foot__plate", foot);
    const v = $("video", foot);
    const ctx = c.getContext("2d");
    const open = [0, 0, 0, 0];
    let g = null, m = null;
    const lay = () => {
      const { w, h, dpr } = FX.fit(c, 2);
      m = FX.plate.measure(ctx);
      const k = Math.min((w * 0.9) / m.width, (h * 0.74) / m.cap);
      const size = 100 * k;
      const left = (w - m.width * k) / 2;
      const baseline = h / 2 + (m.cap * k) / 2;
      g = { w, h, dpr, color: "#e9ebe8", size, left, baseline, ox: w / 2, oy: h / 2, scale: 1, open, metrics: m };
      draw();
    };
    const draw = () => g && FX.plate.draw(ctx, g);
    const fontReady = document.fonts ? Promise.race([document.fonts.load(FX.plate.font(100), "IMAX"), new Promise((r) => setTimeout(r, 1500))]) : Promise.resolve();
    fontReady.then(lay);
    addEventListener("resize", lay);
    if (reduce) { open.fill(1); v.poster = "../../../img/parque-poster.webp"; fontReady.then(lay); }
    else {
      const io = new IntersectionObserver((es) => es.forEach((e) => {
        if (e.isIntersecting) { load(v); v.play().catch(() => {}); } else if (v.getAttribute("src")) v.pause();
      }), { threshold: 0.1 });
      io.observe(foot);
      once(foot, () => {
        const t0 = performance.now();
        const step = (t) => {
          let done = true;
          for (let i = 0; i < 4; i++) {
            const p = FX.clamp01((t - t0 - 150 - i * 160) / 620);
            open[i] = 1 - Math.pow(1 - p, 3);
            if (p < 1) done = false;
          }
          draw();
          if (!done) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }, 0.5);
    }
  }
})();
