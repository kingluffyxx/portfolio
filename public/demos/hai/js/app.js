(() => {
  const D = window.HAI;
  const $ = (s, r = document) => r.querySelector(s);
  const h = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const eur = (n) => n.toLocaleString("fr-FR") + " €";
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const phone = () => innerWidth <= 760;
  const byId = Object.fromEntries(D.dishes.map((d) => [d.id, d]));

  /* ---------- images : petite version d'abord, grande une fois décodée ---------- */
  const ext = () => "webp";
  function pic(name, { alt = "", cls = "", eager = false, big = true } = {}) {
    const img = new Image();
    img.alt = alt;
    if (cls) img.className = cls;
    img.decoding = "async";
    if (!eager) img.loading = "lazy";
    wire(img, name, big);
    return img;
  }
  function wire(img, name, big = true) {
    const full = `img/${name}.${ext(name)}`;
    img.src = `img/s/${name}.${ext(name)}`;
    const up = () => {
      img.removeEventListener("load", up);
      if (!big) return;
      // la grande version seulement si l'image est affichée plus grande que la petite, et après le chargement de la page
      const go = () => {
        const ratio = img.naturalWidth / (img.naturalHeight || 1);
        const need = Math.max(img.clientWidth, img.clientHeight * ratio) * Math.min(devicePixelRatio || 1, 2);
        if (!need || need <= img.naturalWidth * 1.1) return;
        const b = new Image();
        b.src = full;
        b.decode().then(() => { img.src = full; }).catch(() => {});
      };
      if (document.readyState === "complete") go(); else addEventListener("load", go, { once: true });
    };
    img.addEventListener("load", up);
    img.addEventListener("error", () => {
      if (img.src.includes("/s/")) { img.removeEventListener("load", up); img.src = full; return; }
      img.style.visibility = "hidden";
      img.parentElement?.classList.add(name.startsWith("dish-") ? "ph" : "ph-photo");
    });
  }
  document.querySelectorAll("img[data-src]").forEach((img) => wire(img, img.dataset.src));

  /* ---------- boucle d'animation partagée : tourne seulement quand quelque chose bouge ---------- */
  const loops = new Set();
  let running = false;
  const kick = () => { if (!running) { running = true; requestAnimationFrame(frame); } };
  function frame(t) {
    let busy = false;
    for (const fn of loops) busy = fn(t) || busy;
    if (busy) requestAnimationFrame(frame); else running = false;
  }
  addEventListener("scroll", kick, { passive: true });
  const visible = new Map();
  const io = new IntersectionObserver((es) => { es.forEach((e) => visible.set(e.target, e.isIntersecting)); kick(); }, { rootMargin: "200px 0px" });

  /* ---------- horaires : « Ouvert · jusqu'à 23:30 » ---------- */
  const toMin = (s) => { const [a, b] = s.split(":").map(Number); return a * 60 + b; };
  const JOURS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
  function parisNow() {
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Paris", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date()).map((x) => [x.type, x.value]));
    return { day: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday), min: +p.hour * 60 + +p.minute };
  }
  function openState() {
    const { day, min } = parisNow();
    const slots = (d) => (D.hours[d] || []).map(([a, b]) => { const s = toMin(a); let e = toMin(b); if (e <= s) e += 1440; return [s, e, b]; });
    for (const [s, e, b] of slots((day + 6) % 7)) if (min + 1440 < e) return { open: true, until: b };
    for (const [s, e, b] of slots(day)) if (min >= s && min < e) return { open: true, until: b };
    for (let k = 0; k < 7; k++) {
      const d = (day + k) % 7;
      const j = slots(d).findIndex(([s]) => k > 0 || s > min);
      if (j >= 0) { const t = D.hours[d][j][0]; return { open: false, next: k === 0 ? t : k === 1 ? `demain ${t}` : `${JOURS[d]} ${t}` }; }
    }
    return { open: false, next: "" };
  }
  const st = openState();
  const pill = $("#openPill");
  pill.innerHTML = st.open ? `Ouvert <span>· jusqu'à ${st.until}</span>` : `Fermé <span>· ouvre ${st.next}</span>`;
  pill.classList.toggle("is-closed", !st.open);
  $("#footPhone").textContent = D.phone;

  /* ---------- 1. la table qui tourne ---------- */
  const hero = $(".hero");
  const table = $("#heroTable");
  const ring = $("#heroRing");
  const N = D.dishes.length;
  const STEP = 360 / N;
  const PROPS = { xlb: [5, 6, 2, 7, 4], wontons: [0, 3, 9, 6, 7], kungpao: [0, 1, 10, 9, 3, 6], paksoi: [3, 8, 0, 5], canard: [2, 6, 5, 3, 4], loup: [5, 6, 4, 7, 1], dandan: [0, 9, 6, 10, 8], mangue: [13, 12, 11, 4] };
  let cur = 0, rot = 0, lastUser = 0, dragMoved = false;
  // police des caractères chinois, limitée aux caractères du site (quelques Ko au lieu de plusieurs Mo)
  const zhChars = [...new Set([D.zh, ...D.dishes.map((d) => d.zh)].join(""))].join("");
  const zhFont = document.createElement("link");
  zhFont.rel = "stylesheet";
  zhFont.href = `https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@700&text=${encodeURIComponent(zhChars)}&display=swap`;
  document.head.append(zhFont);
  // trait de pinceau ouvert autour du plat : épais au départ, effilé à la fin, un peu irrégulier
  function enso(i) {
    const c = 128, R = 90, W = 12, a0 = -2.3 + i * 0.37, span = Math.PI * 1.8, n = 120;
    const at = (r, a) => `${(c + r * Math.cos(a)).toFixed(1)},${(c + r * Math.sin(a)).toFixed(1)}`;
    const out = [], inn = [], mid = [], dry1 = [], dry2 = [];
    for (let k = 0; k <= n; k++) {
      const t = k / n, a = a0 + span * t;
      const w = W * (t < 0.05 ? 0.4 + 0.6 * (t / 0.05) : 1 - 0.85 * Math.pow((t - 0.05) / 0.95, 1.7));
      const r = R + Math.sin(t * 6 + i) * 2 + Math.sin(t * 17 + i * 1.7) * 0.7 + t * 3;
      out.push(at(r + w / 2, a)); inn.push(at(r - w / 2, a)); mid.push(at(r, a));
      if (t > 0.5) { dry1.push(at(r + w * 0.55 + 1.5, a + 0.02)); dry2.push(at(r - w * 0.5 - 1.2, a + 0.05)); }
    }
    return `<svg class="enso" viewBox="0 0 256 256" aria-hidden="true"><mask id="enso${i}"><path class="enso__reveal" pathLength="1" d="M${mid.join("L")}"/></mask><g mask="url(#enso${i})"><path class="enso__ink" d="M${out.join("L")}L${inn.reverse().join("L")}Z"/><path class="enso__dry" d="M${dry1.join("L")}"/><path class="enso__dry" d="M${dry2.join("L")}"/></g></svg>`;
  }
  const seats = D.dishes.map((d, i) => {
    const seat = h("div", "seat");
    seat.style.setProperty("--a", `${i * STEP}deg`);
    const b = h("button", "seat__dish");
    b.type = "button";
    b.setAttribute("aria-label", d.name);
    b.innerHTML = `${enso(i)}<span class="seal" aria-hidden="true"><span>${d.zh}</span></span>`;
    b.prepend(pic(d.img, { alt: "", eager: true }));
    b.addEventListener("click", () => { if (dragMoved) return; lastUser = Date.now(); if (i === cur) toggleDish(); else go(i); });
    seat.append(b);
    ring.append(seat);
    return seat;
  });
  const dots = D.dishes.map((d, i) => {
    const b = h("button");
    b.type = "button";
    b.setAttribute("aria-label", d.name);
    b.addEventListener("click", () => { lastUser = Date.now(); go(i); });
    $("#heroDots").append(b);
    return b;
  });
  function go(i) {
    cur = ((i % N) + N) % N;
    const base = -cur * STEP;
    rot = base + 360 * Math.round((rot - base) / 360);
    table.style.setProperty("--ring", `${rot}deg`);
    seats.forEach((s, k) => s.classList.toggle("is-on", k === cur));
    dots.forEach((b, k) => b.classList.toggle("is-on", k === cur));
    const d = D.dishes[cur];
    const w = d.name.split(" ");
    const cut = Math.ceil(w.length / 2);
    const name = $("#heroName");
    name.innerHTML = `${esc(w.slice(0, cut).join(" "))}<span class="l2">${esc(w.slice(cut).join(" "))}</span>`;
    name.classList.remove("swap"); void name.offsetWidth; name.classList.add("swap");
    $("#heroIdx").textContent = String(cur + 1).padStart(2, "0");
    $("#heroCat").textContent = D.categories.find((c) => c.id === d.cat).label;
    $("#heroDesc").textContent = d.desc;
    $("#heroPrice").textContent = eur(d.price);
    closeDish();
  }
  function closeDish() { hero.classList.remove("is-open"); $("#heroView").textContent = "Voir le plat"; }
  function toggleDish() {
    if (hero.classList.contains("is-open")) return closeDish();
    const box = $("#heroProps");
    box.textContent = "";
    const r = seats[cur].querySelector(".seat__dish").getBoundingClientRect();
    const hr = box.getBoundingClientRect();
    const cx = r.left + r.width / 2 - hr.left, cy = r.top + r.height / 2 - hr.top;
    const list = PROPS[D.dishes[cur].id] || [0, 2, 5];
    list.forEach((k, j) => {
      const p = h("span", "prop");
      p.style.left = `${cx}px`;
      p.style.top = `${cy}px`;
      p.style.backgroundImage = `url(img/props/p${k}.webp)`;
      box.append(p);
      const a = (j / list.length) * Math.PI * 2 - Math.PI / 2;
      const R = r.width * (0.62 + (j % 2) * 0.14);
      requestAnimationFrame(() => requestAnimationFrame(() => {
        p.style.transform = `translate(calc(-50% + ${Math.cos(a) * R}px), calc(-50% + ${Math.sin(a) * R}px)) rotate(${(j * 47) % 70 - 35}deg) scale(1)`;
      }));
    });
    hero.classList.add("is-open");
    $("#heroView").textContent = "Refermer";
  }
  $("#heroView").addEventListener("click", () => { lastUser = Date.now(); toggleDish(); });
  $("#heroPrev").addEventListener("click", () => { lastUser = Date.now(); go(cur - 1); });
  $("#heroNext").addEventListener("click", () => { lastUser = Date.now(); go(cur + 1); });
  // glisser pour faire tourner, relâcher pour s'arrêter sur le plat le plus proche
  let drag = null;
  table.addEventListener("pointerdown", (e) => {
    const r = table.getBoundingClientRect();
    const c = [r.left + r.width / 2, r.top + r.height / 2];
    drag = { c, a0: Math.atan2(e.clientY - c[1], e.clientX - c[0]), r0: rot, id: e.pointerId };
    dragMoved = false;
  });
  addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const da = ((Math.atan2(e.clientY - drag.c[1], e.clientX - drag.c[0]) - drag.a0) * 180) / Math.PI;
    const d = ((da + 540) % 360) - 180;
    if (!dragMoved && Math.abs(d) > 3) { dragMoved = true; table.classList.add("is-drag"); closeDish(); }
    if (dragMoved) { rot = drag.r0 + d; table.style.setProperty("--ring", `${rot}deg`); }
  });
  const endDrag = () => {
    if (!drag) return;
    drag = null;
    if (dragMoved) { table.classList.remove("is-drag"); lastUser = Date.now(); go(Math.round(-rot / STEP)); setTimeout(() => { dragMoved = false; }, 50); }
  };
  addEventListener("pointerup", endDrag);
  addEventListener("pointercancel", endDrag);
  io.observe(hero);
  setInterval(() => {
    if (reduce || document.hidden || !visible.get(hero) || drag || hero.classList.contains("is-open") || Date.now() - lastUser < 12000) return;
    go(cur + 1);
  }, 5200);
  go(0);

  /* ---------- bandeau ---------- */
  const tk = $("#ticker");
  tk.innerHTML = [...D.ticker, ...D.ticker].map((t) => `<span>${esc(t)}</span>`).join("");

  /* ---------- 2. composez votre table ---------- */
  const order = new Map();
  const spotOf = new Map();
  const SPOTS = [[50, 50], ...Array.from({ length: 8 }, (_, k) => { const a = (k * 45 - 90) * (Math.PI / 180); return [50 + Math.cos(a) * 33, 50 + Math.sin(a) * 33]; })];
  const tabsEl = $("#buildTabs"), listEl = $("#buildList"), buildTable = $("#buildTable");
  let tab = D.categories[0].id;
  D.categories.forEach((c) => {
    const b = h("button", "tab", esc(c.label));
    b.type = "button";
    b.setAttribute("role", "tab");
    b.dataset.cat = c.id;
    b.addEventListener("click", () => { tab = c.id; renderList(); });
    tabsEl.append(b);
  });
  function renderList() {
    tabsEl.querySelectorAll(".tab").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.cat === tab)));
    listEl.textContent = "";
    D.dishes.filter((d) => d.cat === tab).forEach((d) => {
      const li = h("li", "dishrow");
      li.append(pic(d.img, { cls: "dishrow__img", big: false }));
      li.append(h("div", null, `<h3>${esc(d.name)}</h3><p>${esc(d.desc)}</p>`));
      const side = h("div", "dishrow__side", `<span class="dishrow__price">${eur(d.price)}</span>`);
      const q = h("div", "qty");
      const minus = h("button", "minus", "−"); minus.type = "button"; minus.setAttribute("aria-label", `Retirer ${d.name}`);
      const out = h("output", null, String(order.get(d.id) || 0));
      const plus = h("button", "plus", "+"); plus.type = "button"; plus.setAttribute("aria-label", `Ajouter ${d.name}`);
      minus.addEventListener("click", () => setQty(d.id, (order.get(d.id) || 0) - 1, out));
      plus.addEventListener("click", () => setQty(d.id, (order.get(d.id) || 0) + 1, out));
      q.append(minus, out, plus);
      side.append(q);
      li.append(side);
      listEl.append(li);
    });
  }
  function setQty(id, n, out) {
    n = clamp(n, 0, 9);
    const before = order.get(id) || 0;
    if (n === 0) order.delete(id); else order.set(id, n);
    if (out) out.textContent = String(n);
    if (n > 0 && !spotOf.has(id)) {
      const used = new Set(spotOf.values());
      const free = SPOTS.findIndex((_, k) => !used.has(k));
      if (free === -1) { order.set(id, before); if (out) out.textContent = String(before); return; }
      spotOf.set(id, free);
      const [x, y] = SPOTS[free];
      const s = h("div", "spot");
      s.dataset.id = id;
      s.style.left = `${x}%`;
      s.style.top = `${y}%`;
      s.append(pic(byId[id].img, { alt: byId[id].name }));
      buildTable.append(s);
    }
    if (n === 0 && spotOf.has(id)) { buildTable.querySelector(`.spot[data-id="${id}"]`)?.remove(); spotOf.delete(id); }
    const s = buildTable.querySelector(`.spot[data-id="${id}"]`);
    if (s) {
      let badge = s.querySelector(".spot__n");
      if (n > 1) { if (!badge) { badge = h("span", "spot__n"); s.append(badge); } badge.textContent = `×${n}`; } else badge?.remove();
    }
    renderTicket();
  }
  function orderSummary() {
    let total = 0;
    const lines = [...order].map(([id, q]) => { total += byId[id].price * q; return { q, d: byId[id] }; });
    return { total, lines };
  }
  function renderTicket() {
    const { total, lines } = orderSummary();
    $("#buildEmpty").hidden = lines.length > 0;
    $("#ticketLines").innerHTML = lines.length ? lines.map(({ q, d }) => `<li><span>${q} × ${esc(d.name)}</span><b>${eur(d.price * q)}</b></li>`).join("") : `<li class="ticket__none">Rien pour l'instant</li>`;
    $("#ticketTotal").textContent = eur(total);
    $("#ticketGo").disabled = !lines.length;
    syncPreorder();
  }
  $("#ticketGo").addEventListener("click", () => { $("#reserver").scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); });
  renderList();

  /* ---------- 3. cuisine : formules ---------- */
  $("#combos").innerHTML = "";
  D.combos.forEach((c) => {
    const a = h("article", "combo");
    const im = h("div", "combo__img", `<span class="pill combo__tag">${esc(c.tag)}</span>`);
    im.append(pic(c.img, { alt: "" }));
    a.append(im);
    a.append(h("div", "combo__body", `<span class="combo__rate">★ ${c.rating.toLocaleString("fr-FR")}</span><h3>${esc(c.name)}</h3><p class="combo__items">${esc(c.items)}</p><p class="combo__foot"><span class="combo__price">${eur(c.price)}</span><span class="combo__was">${eur(c.was)}</span><span class="combo__save">− ${eur(c.was - c.price)}</span></p>`));
    $("#combos").append(a);
  });

  /* ---------- 4. dîner chez HAI : bandes ---------- */
  const stripsEl = $("#strips");
  const strips = D.strips.map((s, i) => {
    const el = h("div", `strip${s.plate ? " strip--plate" : ""}`);
    el.tabIndex = 0;
    el.setAttribute("role", "button");
    el.setAttribute("aria-label", s.name);
    el.append(pic(s.img, { alt: "" }));
    el.append(h("span", "strip__v", esc(s.name)));
    el.append(h("p", "strip__name", `<span>${s.zh}</span>${esc(s.name)}`));
    stripsEl.append(el);
    return el;
  });
  let stripOn = -1, tapY = null;
  const openStrip = (i) => {
    if (i === stripOn) return;
    stripOn = i;
    strips.forEach((s, k) => s.classList.toggle("is-on", k === i));
    stripsEl.style.setProperty("--tracks", strips.map((_, k) => (k === i ? "6fr" : "1fr")).join(" "));
    stripsEl.style.setProperty("--tracks-m", strips.map((_, k) => (k === i ? "360px" : "74px")).join(" "));
  };
  strips.forEach((s, i) => {
    s.addEventListener("mouseenter", () => { if (!phone()) openStrip(i); });
    s.addEventListener("click", () => { openStrip(i); tapY = scrollY; });
    s.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openStrip(i); } });
  });
  openStrip(0);
  io.observe(stripsEl);
  loops.add(() => {
    // sur téléphone, le défilement ouvre la bande placée à 55 % de l'écran ; un toucher garde la main pendant un tiers d'écran
    if (!phone() || !visible.get(stripsEl)) return false;
    if (tapY != null && Math.abs(scrollY - tapY) < innerHeight / 3) return false;
    tapY = null;
    const y = innerHeight * 0.55;
    const i = strips.findIndex((s) => { const r = s.getBoundingClientRect(); return r.top <= y && r.bottom >= y; });
    if (i >= 0) openStrip(i);
    return false;
  });

  /* ---------- 5. cocktails : défilement vertical, cartes à l'horizontale ---------- */
  const reel = $("#cocktails"), track = $("#reelTrack"), pin = $(".reel__pin");
  D.cocktails.forEach((c, i) => {
    const card = h("article", "ck");
    card.append(pic(c.img, { alt: c.name }));
    card.insertAdjacentHTML("beforeend", `<span class="ck__n">${String(i + 1).padStart(2, "0")}</span><span class="ck__price">${eur(c.price)}</span><div class="ck__body"><h3>${esc(c.name)}</h3><p>${esc(c.notes)}</p></div>`);
    track.append(card);
  });
  const cards = [...track.children];
  let reelTop = 0, reelSpan = 1, maxX = 0, hold = 0, rx = 0, rp = -1;
  function measureReel() {
    maxX = Math.max(0, track.scrollWidth - innerWidth);
    hold = innerHeight * 0.2;
    reel.style.height = `${innerHeight + maxX + hold * 2}px`;
    reelTop = reel.getBoundingClientRect().top + scrollY;
    reelSpan = Math.max(1, reel.offsetHeight - innerHeight);
  }
  io.observe(reel);
  loops.add(() => {
    if (!visible.get(reel)) return false;
    const p = clamp((scrollY - reelTop - hold) / Math.max(1, reelSpan - 2 * hold), 0, 1);
    const target = -p * maxX;
    const dx = target - rx;
    rx = Math.abs(dx) < 0.3 ? target : rx + dx * 0.12;
    track.style.transform = `translate3d(${rx.toFixed(1)}px,0,0)`;
    const tilt = clamp(dx * 0.025, -7, 7);
    cards.forEach((c, k) => c.style.setProperty("--tilt", `${(tilt * (k % 2 ? 1 : 0.7)).toFixed(2)}deg`));
    if (p !== rp) {
      rp = p;
      $("#reelNum").textContent = `${String(Math.round(p * (cards.length - 1)) + 1).padStart(2, "0")} / ${String(cards.length).padStart(2, "0")}`;
      $("#reelBar").style.transform = `scaleX(${p})`;
    }
    return Math.abs(dx) > 0.3;
  });
  // titre qui s'écrit et s'efface
  const WORDS = ["Follement", "Vraiment", "Terriblement", "Absolument"];
  const typeEl = $("#typeWord");
  if (!reduce) {
    let w = 0, n = WORDS[0].length, del = true;
    (function typing() {
      const word = WORDS[w];
      n += del ? -1 : 1;
      typeEl.textContent = word.slice(0, n);
      let wait = del ? 45 : 85;
      if (!del && n === word.length) { del = true; wait = 1600; }
      if (del && n === 0) { del = false; w = (w + 1) % WORDS.length; wait = 300; }
      setTimeout(typing, wait);
    })();
  }
  // ruban « gelée » : le nom des cocktails suit une vague que la souris déforme
  const jelly = $("#jelly"), jPath = $("#jellyPath"), jText = $("#jellyText");
  const names = D.cocktails.map((c) => c.name.toUpperCase()).join("  ✦  ") + "  ✦  ";
  jText.textContent = names.repeat(4);
  let unit = 0, mouse = null;
  jelly.addEventListener("pointermove", (e) => { const r = jelly.getBoundingClientRect(); mouse = [((e.clientX - r.left) / r.width) * 1600, ((e.clientY - r.top) / r.height) * 160]; });
  jelly.addEventListener("pointerleave", () => { mouse = null; });
  const jPts = Array.from({ length: 14 }, (_, i) => ({ x: -120 + i * 140, y: 80, vy: 0 }));
  loops.add((t) => {
    if (!visible.get(reel)) return false;
    jPts.forEach((p, i) => {
      let target = 80 + Math.sin(t / 900 + i * 0.7) * 16;
      if (mouse) { const d = Math.abs(mouse[0] - p.x); if (d < 260) target += ((mouse[1] - 80) * 0.9 + (p.x < mouse[0] ? -14 : 14)) * (1 - d / 260); }
      p.vy = (p.vy + (target - p.y) * 0.08) * 0.82;
      p.y += p.vy;
    });
    let d = `M${jPts[0].x},${jPts[0].y.toFixed(1)}`;
    for (let i = 1; i < jPts.length; i++) { const a = jPts[i - 1], b = jPts[i]; const mx = (a.x + b.x) / 2; d += ` Q${a.x},${a.y.toFixed(1)} ${mx},${((a.y + b.y) / 2).toFixed(1)}`; }
    jPath.setAttribute("d", d);
    if (!unit) { try { unit = jText.getComputedTextLength() / 4; } catch { unit = 0; } }
    if (unit && !reduce) jText.setAttribute("startOffset", String(-((t * 0.06) % unit)));
    return true;
  });

  /* ---------- 6. la carte en livre ---------- */
  const C = D.menu.length;
  const bookEl = $("#book"), bookSec = $("#carte");
  const pageNo = (n) => String(n).padStart(2, "0");
  const photoPage = (ch, idx, no) => `<div class="page page--l"><div class="pg-photo${ch.plate ? " pg-photo--plate" : ""}" data-img="${ch.img}"></div><p class="pg-zh">${ch.zh}</p><h3 class="pg-title">${esc(ch.title)}</h3><p class="pg-text">${esc(ch.note)}.</p><span class="page__no">${pageNo(no)}</span></div>`;
  const pages = {
    cover: `<div class="cover"><span class="cover__zh">海</span><span class="cover__name">HAI</span><span class="cover__sub">Cuisine chinoise face à la mer</span><span class="cover__open">Faites défiler pour ouvrir</span></div>`,
    welcome: `<div class="page page--l"><div class="pg-photo" data-img="amb-salle"></div><p class="pg-zh">海味</p><h3 class="pg-title">Bienvenue <em>chez HAI</em></h3><p class="pg-text">Hai veut dire la mer. Tout ici est cuisiné à la commande, au feu du wok ou dans la vapeur du bambou.</p><ul class="toc">${D.menu.map((m, i) => `<li><span>${m.zh}</span><span>${esc(m.title)}</span><i></i><span>${pageNo(3 + i * 2)}</span></li>`).join("")}</ul><span class="page__no">02</span></div>`,
    list: (ch, i) => `<div class="page page--r"><div class="ch-head"><p class="pg-zh">${ch.zh}</p><div><span class="ch-label">Chapitre ${i + 1}</span><h3 class="pg-title">${esc(ch.title)}</h3></div></div><p class="ch-note">${esc(ch.note)}</p>${ch.items.map(([n, d, p, tag]) => `<div class="mi"><div class="mi__top"><b>${esc(n)}${tag ? `<span class="mi__tag mi__tag--${tag}">${tag}</span>` : ""}</b><i></i><span>${eur(p)}</span></div><p>${esc(d)}</p></div>`).join("")}<span class="page__no">${pageNo(3 + i * 2)}</span></div>`,
    end: `<div class="cover"><span class="cover__zh">海</span><span class="cover__sub">Merci, à bientôt face à la mer</span></div>`,
  };
  const leaves = [];
  for (let i = 0; i <= C; i++) {
    const front = i === 0 ? pages.cover : pages.list(D.menu[i - 1], i - 1);
    const back = i === 0 ? pages.welcome : i < C ? photoPage(D.menu[i], i, 2 + i * 2) : pages.end;
    const leaf = h("div", "leaf", `<div class="leaf__face leaf__face--front">${front}<span class="leaf__shade"></span></div><div class="leaf__face leaf__face--back">${back}<span class="leaf__shade"></span></div>`);
    bookEl.append(leaf);
    leaves.push({ el: leaf, shades: leaf.querySelectorAll(".leaf__shade"), last: "" });
  }
  bookEl.querySelectorAll("[data-img]").forEach((box) => box.append(pic(box.dataset.img, { alt: "" })));
  const chips = ["Couverture", ...D.menu.map((m) => m.title)].map((label, k) => {
    const b = h("button", null, esc(label));
    b.type = "button";
    b.addEventListener("click", () => scrollTo({ top: bookScrollFor(k), behavior: reduce ? "auto" : "smooth" }));
    $("#bookChips").append(b);
    return b;
  });
  let bookTop = 0, bookSpan = 1, bp = 0, bookChip = -1;
  const bookScrollFor = (k) => bookTop + ((k / C) * 0.92 + 0.04) * bookSpan;
  function measureBook() {
    bookSec.style.height = `${Math.round(innerHeight * (1 + C * 0.8))}px`;
    bookTop = bookSec.getBoundingClientRect().top + scrollY;
    bookSpan = Math.max(1, bookSec.offsetHeight - innerHeight);
  }
  io.observe(bookSec);
  let lastBookKey = "";
  loops.add(() => {
    if (!visible.get(bookSec)) return false;
    const raw = (scrollY - bookTop) / bookSpan;
    const target = clamp((raw - 0.04) / 0.92, 0, 1) * C;
    const dp = target - bp;
    bp = Math.abs(dp) < 0.0008 ? target : bp + dp * 0.09;
    const key = bp.toFixed(4);
    if (key === lastBookKey) return false;
    lastBookKey = key;
    const ts = leaves.map((_, i) => (i === C ? 0 : ease(clamp((bp - i - 0.1) / 0.8, 0, 1))));
    const rightTop = ts.findIndex((t) => t === 0);
    let leftTop = -1;
    ts.forEach((t, i) => { if (t === 1) leftTop = i; });
    leaves.forEach((L, i) => {
      const t = ts[i];
      const moving = t > 0 && t < 1;
      const show = moving || i === rightTop || i === leftTop;
      let tf = "none";
      if (t === 1) tf = "rotateY(-180deg)";
      else if (moving) { const lift = Math.sin(Math.PI * t); tf = `translateZ(${(lift * 60).toFixed(1)}px) rotateY(${(-180 * t).toFixed(2)}deg) skewY(${(lift * -1.5).toFixed(2)}deg)`; }
      const sig = `${show}|${tf}`;
      if (sig !== L.last) {
        L.last = sig;
        L.el.style.visibility = show ? "visible" : "hidden";
        L.el.style.transform = tf;
        L.shades[0].style.opacity = moving ? (Math.min(t, 0.5) * 0.5).toFixed(3) : "0";
        L.shades[1].style.opacity = moving ? (Math.min(1 - t, 0.5) * 0.5).toFixed(3) : "0";
      }
    });
    // livre fermé : la couverture au centre ; ouvert : la double page au centre (pixels entiers)
    const pw = bookEl.offsetWidth / 2;
    const shift = phone() ? 0 : Math.round((-pw / 2) * (1 - clamp(bp, 0, 1)));
    bookEl.style.transform = shift ? `translateX(${shift}px)` : "";
    const chipNow = Math.round(bp);
    if (chipNow !== bookChip) { bookChip = chipNow; chips.forEach((b, k) => b.classList.toggle("is-on", k === chipNow)); }
    return Math.abs(dp) >= 0.0008;
  });

  /* ---------- 7. feu & vapeur ---------- */
  const fsFrame = $("#fsFrame");
  let fsTouched = false, fsDrag = false;
  const setX = (x) => fsFrame.style.setProperty("--x", `${clamp(x, 4, 96).toFixed(2)}%`);
  const fromEvent = (e) => { const r = fsFrame.getBoundingClientRect(); setX(((e.clientX - r.left) / r.width) * 100); };
  fsFrame.addEventListener("pointerdown", (e) => { fsTouched = true; fsDrag = true; fsFrame.setPointerCapture(e.pointerId); fromEvent(e); });
  fsFrame.addEventListener("pointermove", (e) => { if (fsDrag) fromEvent(e); });
  fsFrame.addEventListener("pointerup", () => { fsDrag = false; });
  $("#fsHandle").addEventListener("keydown", (e) => {
    const cur = parseFloat(getComputedStyle(fsFrame).getPropertyValue("--x")) || 50;
    if (e.key === "ArrowLeft") { fsTouched = true; setX(cur - 5); }
    if (e.key === "ArrowRight") { fsTouched = true; setX(cur + 5); }
  });
  io.observe(fsFrame);
  loops.add((t) => {
    if (fsTouched || reduce || !visible.get(fsFrame)) return false;
    setX(50 + Math.sin(t / 1500) * 24);
    return true;
  });

  /* ---------- 8. chaque soir son ambiance ---------- */
  const nTrack = $("#nightsTrack");
  const makeNight = (n, clone) => {
    const b = h("button", "night");
    b.type = "button";
    if (clone) { b.tabIndex = -1; b.setAttribute("aria-hidden", "true"); }
    const ph = h("div", `night__photo${n.plate ? " plate" : ""}`, `<span class="pill night__day">${esc(n.day)}</span>`);
    ph.prepend(pic(n.img, { alt: "" }));
    b.append(ph);
    b.append(h("div", "night__bar", `<h3>${esc(n.name)}</h3><span class="night__arrow">→</span>`));
    b.append(h("div", "night__more", `<div><dl><dt>${esc(n.cat)}</dt><dd>${esc(n.value)}</dd></dl><p style="margin-top:8px">${esc(n.desc)}</p></div>`));
    b.addEventListener("click", () => {
      const on = !b.classList.contains("is-on");
      nTrack.querySelectorAll(".night.is-on").forEach((x) => x.classList.remove("is-on"));
      b.classList.toggle("is-on", on);
      nTrack.classList.toggle("is-paused", on);
    });
    return b;
  };
  D.nights.forEach((n) => nTrack.append(makeNight(n, false)));
  D.nights.forEach((n) => nTrack.append(makeNight(n, true)));
  // la description passe dans le texte : on la remet dans le dl pour garder un seul bloc sombre
  nTrack.querySelectorAll(".night__more > div").forEach((d) => { const p = d.querySelector("p"); d.querySelector("dl").append(p); });

  /* ---------- 9. réservation ---------- */
  const bookPhotos = $("#bookPhotos");
  const zoneImgs = D.zones.map((z, i) => { const im = pic(z.img, { alt: "" }); if (i === 0) im.classList.add("is-on"); bookPhotos.append(im); return im; });
  let photoIdx = 0, zonePicked = false;
  const showPhoto = (i) => { photoIdx = i; zoneImgs.forEach((im, k) => im.classList.toggle("is-on", k === i)); };
  setInterval(() => { if (!zonePicked && !document.hidden) showPhoto((photoIdx + 1) % zoneImgs.length); }, 4200);
  const sel = { day: null, time: null, zone: null, guests: 2 };
  const setT = (id, txt) => { const el = $(id); el.textContent = txt; el.classList.add("is-set"); };
  const dayChips = $("#dayChips"), timeChips = $("#timeChips");
  const today = new Date();
  for (let k = 0; k < 14; k++) {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + k);
    const closed = !D.hours[d.getDay()];
    const top = k === 0 ? "Auj." : k === 1 ? "Demain" : d.toLocaleDateString("fr-FR", { weekday: "short" });
    const b = h("button", "chip", `<small>${esc(top)}</small>${d.toLocaleDateString("fr-FR", { day: "numeric", month: "short" })}`);
    b.type = "button";
    b.disabled = closed;
    if (closed) b.title = "Fermé";
    b.setAttribute("aria-pressed", "false");
    b.addEventListener("click", () => {
      dayChips.querySelectorAll(".chip").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      sel.day = d; sel.time = null;
      setT("#tDate", d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }));
      $("#tTime").textContent = "À choisir"; $("#tTime").classList.remove("is-set");
      renderTimes(d, k === 0);
    });
    dayChips.append(b);
  }
  function renderTimes(d, isToday) {
    timeChips.textContent = "";
    const now = parisNow().min;
    const slots = [];
    for (const [a, b] of D.hours[d.getDay()] || []) {
      let s = toMin(a), e = toMin(b); if (e <= s) e += 1440;
      for (let m = s; m <= e - 90; m += 30) if (!isToday || m > now + 60) slots.push(m);
    }
    if (!slots.length) { timeChips.innerHTML = `<span class="muted">Plus de créneau ce jour-là</span>`; return; }
    slots.forEach((m) => {
      const label = `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
      const b = h("button", "chip", label);
      b.type = "button";
      b.setAttribute("aria-pressed", "false");
      b.addEventListener("click", () => { timeChips.querySelectorAll(".chip").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); sel.time = label; setT("#tTime", label); });
      timeChips.append(b);
    });
  }
  D.zones.forEach((z, i) => {
    const b = h("button", "zone", `<span>${esc(z.label)}</span>`);
    b.type = "button";
    b.setAttribute("aria-pressed", "false");
    b.prepend(pic(z.img, { alt: "", big: false }));
    b.addEventListener("click", () => {
      $("#zoneChips").querySelectorAll(".zone").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      sel.zone = z.label; zonePicked = true; showPhoto(i); setT("#tZone", z.label);
    });
    $("#zoneChips").append(b);
  });
  const gOut = $("#gOut");
  const setG = (n) => { sel.guests = clamp(n, 1, 20); gOut.textContent = String(sel.guests); setT("#tGuests", String(sel.guests)); };
  $("#gMinus").addEventListener("click", () => setG(sel.guests - 1));
  $("#gPlus").addEventListener("click", () => setG(sel.guests + 1));
  function syncPreorder() {
    const { total, lines } = orderSummary();
    const el = $("#tPre");
    el.hidden = !lines.length;
    el.textContent = lines.length ? `Précommande · ${eur(total)} · ${lines.map(({ q, d }) => `${q} × ${d.name}`).join(", ")}` : "";
  }
  $("#bookForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#fName"), tel = $("#fPhone");
    const okName = name.value.trim().length > 1;
    const okTel = tel.value.replace(/\D/g, "").length >= 10;
    name.setAttribute("aria-invalid", String(!okName));
    tel.setAttribute("aria-invalid", String(!okTel));
    const miss = [!sel.day && "le jour", !sel.time && "l'heure", !sel.zone && "la place", !okName && "votre nom", !okTel && "un téléphone valide"].filter(Boolean);
    $("#formErr").textContent = miss.length ? `Il manque ${miss.join(", ")}.` : "";
    if (miss.length) return;
    $("#stub").classList.add("is-sent");
    const btn = e.submitter || $("#bookForm button[type=submit]");
    btn.textContent = "Demande envoyée · on vous rappelle";
    btn.disabled = true;
  });

  /* ---------- navigation : section en cours ---------- */
  const navLinks = [...document.querySelectorAll(".nav__links a")];
  const navIo = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${e.target.id}`));
  }), { rootMargin: "-45% 0px -50% 0px" });
  ["top", "cocktails", "carte", "cuisine"].forEach((id) => navIo.observe(document.getElementById(id)));

  /* ---------- mesures : une fois, puis seulement quand la taille de la page change ---------- */
  function measure() { measureReel(); measureBook(); lastBookKey = ""; kick(); }
  let rz;
  addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(measure, 150); });
  measure();
  document.fonts?.ready.then(measure);
  addEventListener("load", measure);
})();
