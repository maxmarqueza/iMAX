// Opción C · «Revista gigante». Nada va ligado al scroll: cada sección se anima sola al aparecer.
(function () {
  const R = FX.reduce;
  const narrow = () => innerWidth <= 860;
  const clamp01 = FX.clamp01;
  document.documentElement.classList.add("js");

  // ---------- Datos de contacto (los mismos de script.js)
  const CONFIG = { whatsapp: "523314671188", whatsappText: "33 1467 1188", phone: "", email: "", address: "" };
  document.querySelectorAll("[data-cfg]").forEach((el) => {
    const value = CONFIG[el.dataset.cfg];
    if (!value) { el.closest("div").hidden = true; return; }
    el.textContent = value;
    if (el.dataset.cfg === "whatsappText") { el.href = "https://wa.me/" + CONFIG.whatsapp; el.target = "_blank"; el.rel = "noopener"; }
  });
  document.getElementById("anio").textContent = new Date().getFullYear();

  // ---------- Menú
  const topBar = document.getElementById("top");
  const mega = document.getElementById("mega");
  const triggers = topBar.querySelectorAll("[aria-controls='mega']");
  const items = [...mega.querySelectorAll(".mega__item:not(.mega__item--mobile)")];
  const imgs = [...mega.querySelectorAll(".mega__preview img")];
  const setMenu = (open) => { mega.hidden = !open; topBar.classList.toggle("is-open", open); triggers.forEach((t) => t.setAttribute("aria-expanded", String(open))); };
  const preview = (k) => { items.forEach((it, i) => it.classList.toggle("is-on", i === k)); imgs.forEach((im, i) => im.classList.toggle("is-on", i === k)); };
  items.forEach((it, i) => { it.addEventListener("mouseenter", () => preview(i)); it.addEventListener("focus", () => preview(i)); });
  preview(0);
  triggers.forEach((t) => t.addEventListener("click", () => setMenu(mega.hidden)));
  mega.addEventListener("click", (e) => e.target.closest("a") && setMenu(false));
  document.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));
  document.addEventListener("click", (e) => !topBar.contains(e.target) && setMenu(false));
  addEventListener("scroll", () => topBar.classList.toggle("is-solid", scrollY > 40), { passive: true });
  document.querySelectorAll("[data-interes]").forEach((a) => a.addEventListener("click", () => { document.getElementById("f-interes").value = a.dataset.interes; }));

  // ---------- Formulario → WhatsApp
  const form = document.getElementById("form-contacto");
  const status = form.querySelector(".form__status");
  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    status.textContent = "";
    const req = [form.nombre, form.telefono];
    req.forEach((i) => i.setAttribute("aria-invalid", String(!i.value.trim())));
    const empty = req.find((i) => !i.value.trim());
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

  // ---------- Al aparecer (una vez)
  const onShow = (el, fn, margin) => {
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); fn(); } }, { rootMargin: margin || "0px 0px -18% 0px" });
    io.observe(el);
  };

  // ---------- Títulos gigantes: renglones con máscara; el tamaño se ajusta para que el renglón más largo llene el ancho
  const giants = [...document.querySelectorAll(".c-giant")];
  let modo = null;
  function build() {
    const m = narrow();
    if (m === modo) return;
    modo = m;
    giants.forEach((h) => {
      const lines = (m ? h.dataset.m : h.dataset.d).split("|");
      const mark = h.dataset.mark;
      let used = false;
      h.setAttribute("aria-label", lines.join(" "));
      h.innerHTML = lines.map((l, k) => {
        let html = l;
        if (mark && !used && l.includes(mark)) { html = l.replace(mark, '<em class="c-mark">' + mark + "</em>"); used = true; }
        return '<span class="c-l" aria-hidden="true"><span class="c-li" style="--k:' + k + '">' + html + "</span></span>";
      }).join("");
    });
  }
  function fit() {
    build();
    giants.forEach((h) => {
      const max = parseFloat(getComputedStyle(h).getPropertyValue("--max")) || 160;
      h.classList.add("c-measure");
      h.style.fontSize = "100px";
      const w = h.clientWidth;
      const lw = Math.max(...[...h.querySelectorAll(".c-li")].map((s) => s.getBoundingClientRect().width));
      h.classList.remove("c-measure");
      h.style.fontSize = Math.min(max, (100 * w) / lw * 0.97).toFixed(1) + "px";
    });
    // Servicios: la palabra sobre cada foto, todas del mismo tamaño y sin salirse de la tarjeta
    const words = [...document.querySelectorAll(".c-word")];
    if (!words.length) return;
    document.body.classList.add("c-measure");
    words.forEach((w) => (w.style.fontSize = "100px"));
    let k = Infinity;
    words.forEach((w) => {
      const box = w.parentElement.clientWidth * 0.84;
      const r = document.createRange(); r.selectNodeContents(w);
      const lines = [...r.getClientRects()].map((q) => q.width);
      const longest = Math.max(...lines);
      k = Math.min(k, box / longest);
    });
    document.body.classList.remove("c-measure");
    const fs = Math.min(narrow() ? 40 : 78, 100 * k);
    words.forEach((w) => (w.style.fontSize = fs.toFixed(1) + "px"));
  }
  build();
  const fontOk = document.fonts ? Promise.race([document.fonts.load("880 100px Archivo"), new Promise((r) => setTimeout(r, 1500))]) : Promise.resolve();
  fontOk.then(fit);
  if (document.fonts) document.fonts.ready.then(fit);
  let rt = 0;
  addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { build(); fit(); }, 120); });

  document.querySelectorAll("[data-in]").forEach((el) => onShow(el, () => el.classList.add("is-in")));

  // ---------- Tarjetas que caen una tras otra, un poco giradas, y rebotan
  function caer(list, delay) {
    list.forEach((el, i) => {
      el.style.setProperty("--i", i);
      if (R) return;
      const rot = (Math.random() * 2 - 1) * 8;
      el.animate([
        { opacity: 0, transform: `translateY(-62vh) rotate(${rot}deg)` },
        { opacity: 1, transform: `translateY(0) rotate(${rot * 0.15}deg) scaleY(.96)`, offset: 0.62 },
        { transform: "translateY(-14px) rotate(0deg) scaleY(1.01)", offset: 0.8 },
        { opacity: 1, transform: "none" },
      ], { duration: 950, delay: (delay || 60) + i * 95, easing: "cubic-bezier(.45,0,.55,1)", fill: "backwards" });
    });
  }
  document.querySelectorAll(".c-fall").forEach((g) => onShow(g, () => { g.classList.add("cayo"); caer([...g.children]); }, "0px 0px -12% 0px"));

  // Proceso: los números 01–05 suben uno tras otro y las tarjetas caen debajo
  const steps = document.querySelector(".c-steps");
  steps.querySelectorAll(".c-step__n span").forEach((s, i) => s.style.setProperty("--i", i));
  onShow(steps, () => { steps.classList.add("is-in", "cayo"); caer([...steps.querySelectorAll(".c-step__card")], 260); }, "0px 0px -12% 0px");

  // ---------- Videos
  const src = (v) => FX.videoSrc(v.dataset.src, v.dataset.srcM, v.dataset.src4k);
  const ready = (v) => new Promise((res) => {
    if (v.readyState >= 4) return res();
    const t = setTimeout(res, 2500);
    v.addEventListener("canplaythrough", () => { clearTimeout(t); res(); }, { once: true });
  });
  function once(v) {
    v.muted = true; v.playsInline = true;
    v.addEventListener("playing", () => v.classList.add("is-on"));
    return async () => {
      if (R) return;
      if (!v.src) { v.preload = "auto"; v.src = src(v); }
      v.currentTime = 0;
      await ready(v);
      v.play().catch(() => {});
    };
  }

  // 03 De polvo a nave: las etapas se marcan solas al ritmo del video
  const polvo = document.getElementById("anatomia");
  const pv = polvo.querySelector("video");
  const lis = [...polvo.querySelectorAll(".c-etapas li")];
  const beats = [...polvo.querySelectorAll(".c-beat")];
  const again = polvo.querySelector(".c-again");
  polvo.querySelectorAll(".c-chips li").forEach((c, i) => c.style.setProperty("--i", i));
  const A = [0, 0.085, 0.205, 0.33, 0.56, 0.9, 1];
  let cur = -1;
  function paint(p) {
    let k = 0;
    for (let i = 0; i < 6; i++) if (p >= A[i]) k = i;
    lis.forEach((li, i) => {
      li.style.setProperty("--f", clamp01((p - A[i]) / (A[i + 1] - A[i])).toFixed(3));
      li.classList.toggle("is-on", i <= k);
      li.classList.toggle("is-cur", i === k);
    });
    if (k !== cur) { cur = k; beats.forEach((b, i) => b.classList.toggle("is-on", i === k)); }
  }
  if (R) paint(1);
  else {
    paint(0);
    let raf = 0;
    const follow = () => { if (pv.duration) paint(pv.currentTime / pv.duration); raf = pv.paused || pv.ended ? 0 : requestAnimationFrame(follow); };
    pv.addEventListener("playing", () => { if (!raf) raf = requestAnimationFrame(follow); });
    pv.addEventListener("ended", () => { paint(1); again.hidden = false; });
    const play = once(pv);
    onShow(polvo, play, "0px 0px -30% 0px");
    again.addEventListener("click", () => { again.hidden = true; cur = -1; paint(0); play(); });
  }

  // 04 Parque y 05 Proceso: el video corre una vez al aparecer y se queda en su último cuadro
  const parque = document.querySelector(".c-parque__stage");
  onShow(parque, once(parque.querySelector("video")), "0px 0px -30% 0px");
  const band = document.querySelector(".c-proc__band");
  onShow(band, once(band.querySelector("video")), "0px 0px -25% 0px");

  // 06 Nuestras obras: cada toma real corre en bucle mientras se ve
  document.querySelectorAll(".c-tile video").forEach((v) => {
    v.muted = true; v.playsInline = true;
    v.addEventListener("playing", () => v.classList.add("is-on"), { once: true });
    if (R) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { if (!v.src) v.src = narrow() ? v.dataset.srcM : v.dataset.src; v.play().catch(() => {}); } else if (v.src) v.pause();
    }), { threshold: 0.2 });
    io.observe(v);
  });
})();
