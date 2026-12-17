/* ---------- Spendly screenshots (moving strip). Add more files here ---------- */
const SHOTS = [
  "images/spendly-1.jpg",
  "images/spendly-2.jpg",
  "images/spendly-3.jpg",
  "images/spendly-4.jpg",
  "images/spendly-5.jpg",
  "images/spendly-6.jpg",
];
const PSHOTS = [
  "images/padhaku-1.jpg",
  "images/padhaku-2.jpg",
  "images/padhaku-3.jpg",
  "images/padhaku-4.jpg",
  "images/padhaku-5.jpg",
];
const STICKERS = [
  "images/sticker-calc.png",
  "images/sticker-piggy.png",
  "images/sticker-jar.png",
  "images/sticker-money.png",
];
function shotsHTML(list = SHOTS) {
  let set = "";
  list.forEach((s, i) => {
    set += `<img src="${s}" alt="Spendly screen" draggable="false">`;
  });
  return `<div class="shots"><div class="stk">${set}${set}</div></div>`;
}

const GITHUB = "https://github.com/disha689";

const projects = {
  spendly: {
    title: "Spendly",
    cat: "Personal Expense Tracker · Full Stack Web Application",
    img: "images/spendly-hero.jpg",
    shots: true,
    theme: "spendly",
    overview:
      "Spendly is a full-stack personal expense tracker built to simplify financial management. It lets users track income, manage daily expenses, organize transactions into categories and monitor spending patterns through an intuitive dashboard.",
    features: [
      "Expense management for daily spending",
      "Income and transaction tracking",
      "Expense categories",
      "Spending analysis and habits",
      "Dashboard with summaries in one place",
      "Responsive user interface",
    ],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs"],
    role:
      "I built it as a full-stack project: frontend development, backend integration, REST API implementation, database operations, testing, debugging and deployment.",
    live: "https://spendly-2bkp.onrender.com",
    code: "https://github.com/disha689/expense_tracker",
  },
  padhaku: {
    title: "Padhaku Planet",
    cat: "AI-Powered EdTech Platform · Full Stack",
    tagline: "Learn. Explore. Play. Grow.",
    img: "images/padhaku-cover.jpg",
    theme: "padhaku",
    shots: PSHOTS,
    overview:
      "A gamified, multilingual learning platform for children aged 7–18, making education interactive, accessible and enjoyable. Kids learn through puzzles in Hinglish, Hindi or English, and can try it without logging in.",
    problem: [
      "Many Indian students come from Hindi-medium or Hinglish backgrounds.",
      "Parents often find English hard to follow, and children struggle to understand school homework.",
      "Traditional learning apps can feel boring.",
      "Students rarely get instant, easy-to-understand help with doubts.",
    ],
    goal: "Make learning so simple and interactive that children learn on their own, explore, and feel comfortable asking questions.",
    features: [
      "Puzzle-based learning across Maths, Science, Logic and GK",
      "AI voice learning: record a 30-second voice note and an avatar explains on a whiteboard",
      "Doubt Puchho: upload a photo of a question for a step-by-step explanation, read aloud",
      "Safe peer feed where voice notes appear only after approval",
      "Daily and weekly challenges, rewards and gamification",
      "Mitra, a friendly learning companion",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase Auth", "Supabase PostgreSQL", "Supabase RLS", "Supabase Storage", "Gemini API", "Web Audio API", "MediaRecorder", "Canvas"],
    role:
      "I designed and developed the platform end to end: the learning experience, AI-powered explanations, voice-based interactions, and the secure data layer, built to make education more accessible and engaging for children.",
    live: "https://teachcraft-blond.vercel.app/",
    code: "https://github.com/disha689/teachcraft",
  },
};

/* ---------- Loader ---------- */
const pct = document.getElementById("pct");
const load = document.getElementById("load");
let n = 0;
const t = setInterval(() => {
  n = Math.min(100, n + Math.ceil(Math.random() * 9));
  pct.textContent = n + "%";
  if (n === 100) {
    clearInterval(t);
    setTimeout(() => load.classList.add("done"), 250);
  }
}, 50);

/* ---------- Theme switch ---------- */
const root = document.documentElement;
document.getElementById("theme").onclick = () => {
  root.setAttribute("data-theme", root.getAttribute("data-theme") === "light" ? "dark" : "light");
};

/* ---------- Full-screen menu ---------- */
const menu = document.getElementById("menu");
const openBtn = document.getElementById("open");
function setMenu(v) {
  menu.classList.toggle("open", v);
  openBtn.setAttribute("aria-expanded", v);
}
openBtn.onclick = () => setMenu(true);
document.getElementById("close").onclick = () => setMenu(false);
menu.querySelectorAll("a").forEach((a) => (a.onclick = () => setMenu(false)));

/* ---------- Skills accordion ---------- */
document.querySelectorAll(".sk").forEach((s) => {
  s.onclick = () => {
    const wasOpen = s.classList.contains("open");
    document.querySelectorAll(".sk").forEach((x) => x.classList.remove("open"));
    if (!wasOpen) s.classList.add("open");
  };
});

/* ---------- Project modal ---------- */
const modal = document.getElementById("modal");
const body = document.getElementById("mbody");

function openProject(id) {
  const p = projects[id];
  const sp = p.theme === "spendly";
  const pd = p.theme === "padhaku";
  modal.classList.toggle("spendly", sp);
  modal.classList.toggle("padhaku", pd);
  body.innerHTML = `
    ${sp ? '<div class="pbg" aria-hidden="true"><img class="lap l1" src="images/sticker-calc.png" alt=""><img class="lap l2" src="images/sticker-calc.png" alt=""></div>' : ""}
    ${pd ? '<div class="pbg" aria-hidden="true"><img class="lap l1" src="images/sticker-laptop.png" alt=""><img class="lap l2" src="images/sticker-laptop.png" alt=""></div><i class="pcloud c1"></i><i class="pcloud c2"></i><i class="psun"></i>' : ""}
    ${p.shots ? shotsHTML(Array.isArray(p.shots) ? p.shots : SHOTS) : p.img ? `<img class="shot" src="${p.img}" alt="${p.title} screenshot">` : ""}
    <h3 id="mt">${p.title}</h3>
    <p class="cat">${p.cat}</p>
    ${p.tagline ? `<p class="tag">${p.tagline}</p>` : ""}
    <p>${p.overview}</p>
    ${p.problem ? `<h4>Why I built it</h4><ul>${p.problem.map((x) => `<li>${x}</li>`).join("")}</ul><p><b>Goal:</b> ${p.goal}</p>` : ""}
    <h4>Key features</h4>
    <ul>${p.features.map((f) => `<li>${f}</li>`).join("")}</ul>
    <h4>Technology stack</h4>
    <div class="chips">${p.stack.map((s) => `<span>${s}</span>`).join("")}</div>
    <h4>My role</h4>
    <p>${p.role}</p>
    <div class="links">
      ${p.live ? `<a href="${p.live}" target="_blank" rel="noopener">Live demo ↗</a>` : ""}
      <a class="o" href="${p.code}" target="_blank" rel="noopener">GitHub ↗</a>
    </div>
    ${sp ? '<div class="mstick"><img src="images/sticker-jar.png" alt=""><img src="images/sticker-piggy.png" alt=""><img src="images/sticker-money.png" alt=""></div>' : ""}
    ${pd ? '<img class="pfun" src="images/sticker-fun.png" alt=""><div class="pground"></div>' : ""}`;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}
function closeProject() {
  modal.hidden = true;
  document.body.style.overflow = "";
}
document.querySelectorAll(".card").forEach((c) => (c.onclick = () => openProject(c.dataset.id)));
document.getElementById("mclose").onclick = closeProject;
modal.onclick = (e) => { if (e.target === modal) closeProject(); };
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { setMenu(false); closeProject(); }
});

/* ---------- Skills marquee + keep demo videos playing ---------- */
document.querySelectorAll("video").forEach((v) => { v.muted = true; v.play().catch(() => {}); });

/* ---------- Header turns white while over the photo hero ---------- */
const hdr = document.querySelector("header");
new IntersectionObserver(([e]) => hdr.classList.toggle("over", e.isIntersecting), { threshold: 0.15 })
  .observe(document.querySelector(".hero"));

/* ---------- Spendly card strip ---------- */
document.getElementById("cardShots").innerHTML = '<img class="hero-shot" src="images/spendly-hero.jpg" alt="Spendly expense tracker cover">';

/* ---------- Pinned horizontal skills: vertical scroll moves cards sideways ---------- */
const hs = document.querySelector(".hs"), ht = document.getElementById("hsTrack");
function hsMove() {
  const r = hs.getBoundingClientRect();
  const p = Math.min(1, Math.max(0, -r.top / (hs.offsetHeight - innerHeight)));
  ht.style.transform = `translateX(${-p * Math.max(0, ht.scrollWidth - innerWidth)}px)`;
}
addEventListener("scroll", hsMove, { passive: true });
addEventListener("resize", hsMove);
hsMove();

/* ---------- Reveal on scroll ---------- */
const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))), { threshold: 0.15 });
document.querySelectorAll("h2.t,.card,.tl .row,#contact>*").forEach((el) => { el.classList.add("rv"); io.observe(el); });

/* ---------- Code background: rotates as you scroll, and slowly on its own ---------- */
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const bgEl = document.getElementById("bg");
let spinA = 0;
function spin(t) {
  requestAnimationFrame(spin);
  if (root.getAttribute("data-theme") === "light") return;
  spinA += (scrollY * 0.03 - spinA) * 0.08;
  const deg = spinA + (calm ? 0 : t * 0.0015);
  bgEl.style.transform = `translate(-50%,-50%) rotate(${deg}deg)`;
}
requestAnimationFrame(spin);

/* ---------- Project slider arrows ---------- */
const strip = document.querySelector(".strip");
document.getElementById("prev").onclick = () => strip.scrollBy({ left: -strip.clientWidth * 0.8, behavior: "smooth" });
document.getElementById("next").onclick = () => strip.scrollBy({ left: strip.clientWidth * 0.8, behavior: "smooth" });

/* ---------- Footer: rises from below, grows flowers, live clock, copy email ---------- */
const foot = document.getElementById("foot"), fpanel = document.getElementById("fpanel");
function rise() {
  if (calm) { foot.classList.add("up"); return; }
  const r = foot.getBoundingClientRect(), vh = innerHeight;
  const p = Math.min(1, Math.max(0, (vh - r.top) / (Math.min(r.height, vh) * 0.75)));
  fpanel.style.transform = `translateY(${(1 - p) * 18}vh) scale(${0.94 + 0.06 * p})`;
  fpanel.style.opacity = 0.35 + 0.65 * p;
  foot.classList.toggle("up", p > 0.55);
}
addEventListener("scroll", rise, { passive: true });
addEventListener("resize", rise);
rise();

const clock = document.getElementById("clock");
function tick() { clock.textContent = "Jaipur " + new Intl.DateTimeFormat("en-IN", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" }).format(new Date()); }
tick(); setInterval(tick, 20000);

const copyBtn = document.getElementById("copy"), copied = document.getElementById("copied");
copyBtn.onclick = async () => {
  try { await navigator.clipboard.writeText("dishasoni689@gmail.com"); copied.textContent = "Copied ✓"; }
  catch (e) { location.href = "mailto:dishasoni689@gmail.com"; }
  setTimeout(() => (copied.textContent = "Copy"), 1800);
};

/* big name: letters lift towards the mouse */
const fname = document.getElementById("fname");
fname.innerHTML = [...fname.textContent].map((ch) => (ch === " " ? '<span class="sp"> </span>' : `<span>${ch}</span>`)).join("");
const letters = [...fname.querySelectorAll("span:not(.sp)")];
fpanel.addEventListener("pointermove", (e) => {
  letters.forEach((l) => {
    const b = l.getBoundingClientRect();
    const s = Math.max(0, 1 - Math.abs(e.clientX - (b.left + b.width / 2)) / 240);
    l.style.transform = `translateY(${-s * 36}px) scale(${1 + s * 0.1})`;
    l.style.opacity = 0.75 + s * 0.25;
  });
});
fpanel.addEventListener("pointerleave", () => letters.forEach((l) => { l.style.transform = ""; l.style.opacity = ""; }));

/* magnetic buttons */
document.querySelectorAll(".mag").forEach((m) => {
  m.addEventListener("pointermove", (e) => {
    const b = m.getBoundingClientRect();
    m.style.transform = `translate(${(e.clientX - b.left - b.width / 2) * 0.22}px,${(e.clientY - b.top - b.height / 2) * 0.3}px)`;
  });
  m.addEventListener("pointerleave", () => (m.style.transform = ""));
});

/* ---------- Skills as strings: hover or tap to pluck (colour + optional sound) ---------- */
const NOTES = [261.63, 293.66, 329.63, 392, 440, 523.25, 587.33, 659.25]; // C major pentatonic
let aCtx = null, soundOn = false;
const live = new Set();
function pluckSound(i) {
  if (!soundOn || !aCtx) return;
  const t = aCtx.currentTime, o = aCtx.createOscillator(), g = aCtx.createGain(), f = aCtx.createBiquadFilter();
  o.type = "triangle"; o.frequency.value = NOTES[i % NOTES.length];
  f.type = "lowpass"; f.frequency.value = 2200;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.22, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0008, t + 1.4);
  o.connect(f); f.connect(g); g.connect(aCtx.destination);
  o.start(t); o.stop(t + 1.5);
}
const strings = [...document.querySelectorAll(".sc li")].map((li, i) => {
  const label = li.textContent;
  li.innerHTML = `<span>${label}</span><svg class="wire" viewBox="0 0 300 12" preserveAspectRatio="none" aria-hidden="true"><path d="M0 6H300"/></svg>`;
  li.tabIndex = 0;
  const s = { li, path: li.querySelector("path"), amp: 0, phase: 0, last: 0, hue: 170 + (i % 8) * 25 };
  const pluck = () => {
    const now = performance.now();
    if (now - s.last < 140) return;
    s.last = now; s.amp = 9; live.add(s);
    li.classList.add("on");
    li.style.setProperty("--c", `hsl(${s.hue} 95% 62%)`);
    s.path.style.stroke = `hsl(${s.hue} 95% 62%)`;
    s.path.style.filter = `drop-shadow(0 0 5px hsl(${s.hue} 95% 62%))`;
    pluckSound(i);
    if (live.size === 1) requestAnimationFrame(vibrate);
  };
  li.addEventListener("pointerenter", pluck);
  li.addEventListener("pointerdown", pluck);
  li.addEventListener("keydown", (e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), pluck()));
  return s;
});
function vibrate() {
  live.forEach((s) => {
    s.amp *= 0.955; s.phase += 1.2;
    if (s.amp < 0.25) {
      live.delete(s); s.path.setAttribute("d", "M0 6H300");
      s.path.style.stroke = ""; s.path.style.filter = ""; s.li.classList.remove("on");
      return;
    }
    const a = s.amp * Math.sin(s.phase);
    s.path.setAttribute("d", `M0 6C100 ${6 + a} 200 ${6 - a} 300 6`);
  });
  if (live.size) requestAnimationFrame(vibrate);
}
const sndBtn = document.getElementById("snd");
sndBtn.onclick = () => {
  soundOn = !soundOn;
  if (soundOn) { aCtx = aCtx || new (window.AudioContext || window.webkitAudioContext)(); aCtx.resume(); pluckSound(4); }
  sndBtn.setAttribute("aria-pressed", soundOn);
  sndBtn.textContent = soundOn ? "♪ Sound on · play the strings" : "♪ Sound off · hover the strings";
};

/* ---------- Footer fixes: fit the big name inside the panel, working "Back to top" ---------- */
function fitName() {
  fname.style.fontSize = "100px";
  const total = [...fname.children].reduce((w, c) => w + c.getBoundingClientRect().width, 0);
  if (total) fname.style.fontSize = Math.floor((100 * fname.clientWidth) / total * 0.97) + "px";
}
fitName();
addEventListener("resize", fitName);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitName);
document.getElementById("totop").addEventListener("click", (e) => {
  e.preventDefault();
  scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
});