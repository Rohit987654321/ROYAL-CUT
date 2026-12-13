/* =========================================================
   ROYAL CUT — main.js
   1. Navbar (scrolled state + mobile menu)
   2. Hero: scroll-driven 3D video card + video scrubbing
   ========================================================= */

/* ---------- Hero tunables ---------- */
const EXPAND_END  = 0.35;  // fraction of hero scroll where card reaches full screen
const CTA_START   = 0.85;  // fraction where the end CTA starts fading in
const START_SCALE = 0.58;  // card scale at the top
const START_TILT  = 32;    // card rotateX (deg) at the top
const SMOOTH      = 0.12;  // 0–1, lower = smoother/laggier video scrub

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const range = (v, a, b) => clamp((v - a) / (b - a));           // map v in [a,b] → [0,1]
const easeOut = t => 1 - Math.pow(1 - t, 3);

/* === 1. NAVBAR === */
const nav = document.getElementById("nav");
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", open);
  navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  document.body.style.overflow = open ? "hidden" : "";
});
navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
}));

/* === 2. HERO === */
const hero     = document.querySelector(".hero");
const card     = document.getElementById("heroCard");
const video    = document.getElementById("heroVideo");
const intro    = document.getElementById("heroIntro");
const cta      = document.getElementById("heroCta");
const hint     = document.getElementById("scrollHint");
const progBar  = document.getElementById("heroProgress");

let targetTime = 0;
let shownTime  = 0;
let duration   = 0;

// Unlock video seeking (needed on iOS/Safari) without visibly playing it
video.addEventListener("loadedmetadata", () => {
  duration = video.duration || 0;
  const p = video.play();
  if (p && p.then) p.then(() => video.pause()).catch(() => {});
});
if (video.readyState >= 1) duration = video.duration;

function heroProgress() {
  const rect = hero.getBoundingClientRect();
  const total = hero.offsetHeight - window.innerHeight;
  return clamp(-rect.top / total);
}

function render() {
  const p = heroProgress();
  const vw = window.innerWidth, vh = window.innerHeight;

  // Navbar background
  nav.classList.toggle("scrolled", window.scrollY > 20);

  // --- Card: tilted small → flat full screen ---
  const e = easeOut(range(p, 0, EXPAND_END));
  if (reduceMotion) {
    card.style.transform = "none";
    card.style.setProperty("--p", 1);
  } else {
    // On narrow screens start a bit bigger so the card is readable
    const startScale = vw < 700 ? 0.7 : START_SCALE;
    const scale = startScale + (1 - startScale) * e;
    const tilt  = START_TILT * (1 - e);
    // push the card down at the start so the intro headline has room above it
    const shiftY = (vh * 0.15) * (1 - e);
    card.style.transform =
      `perspective(1400px) translateY(${shiftY}px) rotateX(${tilt}deg) scale(${scale})`;
    card.style.setProperty("--p", e);
  }

  // --- Intro text out ---
  const io = range(p, 0, EXPAND_END * 0.6);
  intro.style.opacity = 1 - io;
  intro.style.transform = `translateY(${-60 * io}px)`;
  hint.style.opacity = 1 - range(p, 0, 0.05);

  // --- End CTA in ---
  const c = easeOut(range(p, CTA_START, 0.98));
  cta.style.opacity = c;
  cta.style.transform = `translateY(${30 * (1 - c)}px)`;
  cta.classList.toggle("show", c > 0.5);

  progBar.style.transform = `scaleY(${p})`;

  // --- Video scrub (whole hero scroll = whole video) ---
  if (duration) {
    targetTime = p * (duration - 0.05);
    shownTime += (targetTime - shownTime) * SMOOTH;
    if (Math.abs(targetTime - shownTime) < 0.001) shownTime = targetTime;
    // only seek when the change is visible (≈ one frame at 30fps)
    if (Math.abs(video.currentTime - shownTime) > 1 / 60 && !video.seeking) {
      video.currentTime = shownTime;
    }
  }

  requestAnimationFrame(render);
}

requestAnimationFrame(render);
