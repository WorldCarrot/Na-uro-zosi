/* =========================================================
   USTAWIENIA – tutaj zmieniasz treści kartki
   ========================================================= */
const CONFIG = {
  name: "Zosiu!",

  message:
`Kochana Zosiu,

osiemnastka to wyjątkowy moment – drzwi do dorosłości właśnie się otwierają, a przed Tobą mnóstwo nowych dróg, spotkań i przygód.

Chcę, żebyś wiedziała, że jestem z Ciebie dumny/dumna i że zawsze możesz na mnie liczyć. Życzę Ci, byś odważnie spełniała marzenia, śmiała się każdego dnia i otaczała się ludźmi, przy których możesz być sobą.

Wszystkiego, co najlepsze!`,

  signature: "— Ulubiony 'kuzyn' Jakub",

  // Wrzuć zdjęcia do folderu /photos i podaj ich nazwy (możesz dodać więcej lub mniej)
  photos: [
    { src: "photos/1.jpg", caption: "Pamiętasz to?" },
    { src: "photos/2.jpg", caption: "Najlepszy dzień" },
    { src: "photos/3.jpg", caption: "Uśmiech Zosi" },
    { src: "photos/4.jpg", caption: "Razem" },
    { src: "photos/5.jpg", caption: "Wakacje" },
    { src: "photos/6.jpg", caption: "Zawsze w formie" }
  ],

  wishes: [
    "Spełnienia wszystkich marzeń",
    "Mnóstwa szczerych uśmiechów",
    "Odwagi do podejmowania decyzji",
    "Przyjaciół na dobre i na złe",
    "Zdrowia na każdy dzień",
    "Miłości, która da skrzydła",
    "Samych szczęśliwych przypadków",
    "Podróży w najpiękniejsze miejsca",
    "Wiary w siebie bez względu na wszystko",
    "Pasji, która nigdy nie gaśnie",
    "Egzaminów zdanych bez stresu",
    "Spokoju w głowie i w sercu",
    "Dużo śmiechu do łez",
    "Pięknych wspomnień na całe życie",
    "Sił do realizacji planów",
    "Ludzi, którzy Cię doceniają",
    "Lekkości w trudnych chwilach",
    "I żebyś zawsze była sobą!"
  ],

  wishNote: "Pomyśl życzenie… ✨"
};

/* =========================================================
   Pomocnicze
   ========================================================= */
const $ = (s) => document.querySelector(s);
const rand = (a, b) => Math.random() * (b - a) + a;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Gwiazdki i balony w tle ---------- */
(function bg() {
  const stars = $("#stars");
  for (let i = 0; i < 90; i++) {
    const s = document.createElement("i");
    s.className = "star";
    s.style.left = rand(0, 100) + "%";
    s.style.top = rand(0, 100) + "%";
    s.style.setProperty("--d", rand(2, 5) + "s");
    s.style.setProperty("--delay", rand(0, 4) + "s");
    stars.appendChild(s);
  }
  const colors = ["#ff9ec7", "#f6d98b", "#8fd3ff", "#c17bff", "#ff8a8a"];
  const balloons = $("#balloons");
  for (let i = 0; i < 9; i++) {
    const b = document.createElement("div");
    b.className = "balloon";
    b.style.left = rand(2, 94) + "%";
    b.style.setProperty("--c", colors[i % colors.length]);
    b.style.setProperty("--t", rand(16, 28) + "s");
    b.style.setProperty("--delay", rand(0, 18) + "s");
    balloons.appendChild(b);
  }
})();

/* =========================================================
   Konfetti (canvas)
   ========================================================= */
const cv = $("#confetti");
const ctx = cv.getContext("2d");
let W = 0, H = 0, parts = [], running = false;
const CONF_COLORS = ["#f6d98b", "#ff9ec7", "#8fd3ff", "#c17bff", "#ffffff", "#ff8a8a"];

function resize() { W = cv.width = innerWidth; H = cv.height = innerHeight; }
addEventListener("resize", resize);
resize();

function burst(x, y, n = 120) {
  if (reduceMotion) n = 30;
  for (let i = 0; i < n; i++) {
    const a = rand(0, Math.PI * 2), v = rand(4, 13);
    parts.push({
      x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 4,
      w: rand(6, 11), h: rand(4, 7), rot: rand(0, 6.3), vr: rand(-.3, .3),
      c: CONF_COLORS[(Math.random() * CONF_COLORS.length) | 0], life: rand(90, 170)
    });
  }
  loop();
}
function rain(ms = 4000) {
  const end = performance.now() + ms;
  (function drop() {
    for (let i = 0; i < 6; i++) {
      parts.push({
        x: rand(0, W), y: -10, vx: rand(-1.5, 1.5), vy: rand(2, 5),
        w: rand(6, 11), h: rand(4, 7), rot: rand(0, 6.3), vr: rand(-.2, .2),
        c: CONF_COLORS[(Math.random() * CONF_COLORS.length) | 0], life: rand(160, 260)
      });
    }
    loop();
    if (performance.now() < end) requestAnimationFrame(drop);
  })();
}
function loop() {
  if (running) return;
  running = true;
  (function frame() {
    ctx.clearRect(0, 0, W, H);
    parts = parts.filter((p) => p.life > 0 && p.y < H + 20);
    for (const p of parts) {
      p.vy += .18; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life--;
      ctx.save();
      ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      ctx.fillStyle = p.c; ctx.globalAlpha = Math.min(1, p.life / 40);
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }
    if (parts.length) requestAnimationFrame(frame);
    else { running = false; ctx.clearRect(0, 0, W, H); }
  })();
}

/* =========================================================
   Koperta -> kartka
   ========================================================= */
const envelope = $("#envelope");
let opened = false;

function openEnvelope() {
  if (opened) return;
  opened = true;
  envelope.classList.add("open");
  $(".hint").style.opacity = 0;

  setTimeout(() => {
    $("#intro").classList.add("done");
    $("#card").classList.remove("hidden");
    window.scrollTo(0, 0);
    startHero();
  }, 2300);
}
envelope.addEventListener("click", openEnvelope);
envelope.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openEnvelope(); }
});

/* ---------- Hero: licznik 0 -> 18 + konfetti ---------- */
function startHero() {
  $("#heroName").textContent = CONFIG.name;
  const el = $("#counter");
  const dur = 1800, t0 = performance.now();
  (function tick(t) {
    const k = Math.min(1, (t - t0) / dur);
    const eased = 1 - Math.pow(1 - k, 3);
    el.textContent = Math.round(18 * eased);
    if (k < 1) requestAnimationFrame(tick);
    else {
      burst(innerWidth / 2, innerHeight * 0.45, 160);
      rain(3500);
    }
  })(t0);
  setupReveal();
}

/* =========================================================
   Treść: galeria, życzenia
   ========================================================= */
(function buildGallery() {
  const g = $("#gallery");
  CONFIG.photos.forEach((p, i) => {
    const fig = document.createElement("figure");
    fig.className = "polaroid";
    fig.style.setProperty("--rot", ((i % 2 ? 1 : -1) * rand(1, 4)).toFixed(1) + "deg");
    fig.style.setProperty("--delay", (i % 3) * 0.12 + "s");
    const box = document.createElement("div");
    box.className = "ph";
    const img = new Image();
    img.alt = p.caption;
    img.onload = () => { box.textContent = ""; box.appendChild(img); };
    img.onerror = () => { box.textContent = "Dodaj zdjęcie: " + p.src; };
    img.src = p.src;
    box.textContent = "…";
    const cap = document.createElement("figcaption");
    cap.textContent = p.caption;
    fig.append(box, cap);
    fig.addEventListener("click", () => {
      if (!img.complete || !img.naturalWidth) return;
      $("#lbImg").src = p.src; $("#lbImg").alt = p.caption; $("#lbCap").textContent = p.caption;
      $("#lightbox").classList.add("show");
    });
    g.appendChild(fig);
  });
})();

(function buildWishes() {
  const w = $("#wishes");
  CONFIG.wishes.forEach((txt, i) => {
    const d = document.createElement("div");
    d.className = "wish";
    d.style.setProperty("--delay", (i % 6) * 0.08 + "s");
    d.innerHTML = '<span class="num">' + (i + 1) + "</span>" + txt;
    w.appendChild(d);
  });
})();

/* Lightbox */
function closeLB() { $("#lightbox").classList.remove("show"); }
$("#lbClose").addEventListener("click", closeLB);
$("#lightbox").addEventListener("click", (e) => { if (e.target.id === "lightbox") closeLB(); });
addEventListener("keydown", (e) => { if (e.key === "Escape") closeLB(); });

/* =========================================================
   Animacje przy przewijaniu + maszyna do pisania
   ========================================================= */
function setupReveal() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("in");
      if (en.target.classList.contains("letter")) typeWriter();
      io.unobserve(en.target);
    });
  }, { threshold: 0.18 });
  document.querySelectorAll(".reveal, .polaroid, .wish").forEach((el) => io.observe(el));
}

let typed = false;
function typeWriter() {
  if (typed) return;
  typed = true;
  const el = $("#typed");
  const text = CONFIG.message;
  if (reduceMotion) { el.textContent = text; $("#signature").textContent = CONFIG.signature; return; }
  el.classList.add("typing");
  let i = 0;
  (function step() {
    el.textContent = text.slice(0, ++i);
    if (i < text.length) setTimeout(step, 28);
    else {
      el.classList.remove("typing");
      $("#signature").textContent = CONFIG.signature;
    }
  })();
}

/* =========================================================
   Tort
   ========================================================= */
const cake = $("#cake");
$("#blowBtn").addEventListener("click", () => {
  const out = cake.classList.toggle("out");
  const rect = cake.getBoundingClientRect();
  if (out) {
    burst(rect.left + rect.width / 2, rect.top + 40, 220);
    $("#wishNote").textContent = CONFIG.wishNote;
    $("#blowBtn").textContent = "Zapal ponownie 🕯️";
  } else {
    $("#wishNote").textContent = "";
    $("#blowBtn").textContent = "Zdmuchnij świeczki 🎂";
  }
});
$("#partyBtn").addEventListener("click", () => {
  burst(innerWidth / 2, innerHeight / 2, 220);
  rain(4000);
});

/* Kliknięcie gdziekolwiek = mały wybuch konfetti */
document.addEventListener("click", (e) => {
  if (!opened || e.target.closest("button, a, .polaroid, .lightbox")) return;
  burst(e.clientX, e.clientY, 40);
});

/* Iskierki za kursorem */
if (!reduceMotion) {
  let last = 0;
  addEventListener("pointermove", (e) => {
    const now = performance.now();
    if (now - last < 45 || !opened) return;
    last = now;
    const s = document.createElement("i");
    s.className = "spark";
    s.style.left = e.clientX - 4 + "px";
    s.style.top = e.clientY - 4 + "px";
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 800);
  });
}
