/* ==========================================================
   iyel portfolio script (runs on every page)
   1. Theme switch   2. Loader   3. Scroll reveals
   4. Start-up sequence
   ========================================================== */

const root = document.documentElement;
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- 1. Theme switch ---------- */
function initThemeToggle() {
  const toggle = document.getElementById("themeToggle");

  function applyTheme(theme, remember) {
    root.dataset.theme = theme;
    toggle.setAttribute("aria-checked", String(theme === "dark"));
    if (remember) { try { localStorage.setItem("iyel-theme", theme); } catch (e) {} }
  }

  applyTheme(root.dataset.theme, false); // sync the switch with the theme chosen in theme-init.js

  toggle.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";

    if (!document.startViewTransition || prefersReducedMotion) {
      applyTheme(next, true);
      return;
    }

    // Freeze CSS transitions so the new theme is captured cleanly (no mid-fade grays).
    root.classList.add("theme-switching");

    const rect = toggle.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    const transition = document.startViewTransition(() => applyTheme(next, true));

    transition.ready.then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 900, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" }
      );
    });

    transition.finished.finally(() => root.classList.remove("theme-switching"));
  });
}

/* ---------- 2. Wheel scrolling ---------- */
function initSmoothWheel() {
  if (prefersReducedMotion) return;

  const WHEEL_SPEED = 0.8;     // below 1 = slightly slower than the browser default
  const LERP_SECONDS = 0.12;   // glide time: higher = softer, longer settle
  const MAX_FRAME_SECONDS = 0.05;
  let current = window.scrollY;
  let target = current;
  let previousTime = 0;
  let frame = 0;
  let scrollLimit = 0;

  function updateScrollLimit() {
    scrollLimit = Math.max(0, Math.max(
      document.documentElement.scrollHeight,
      document.body.scrollHeight
    ) - window.innerHeight);
  }

  updateScrollLimit();
  const dimensionsObserver = new ResizeObserver(updateScrollLimit);
  dimensionsObserver.observe(document.documentElement);
  dimensionsObserver.observe(document.body);
  window.addEventListener("resize", updateScrollLimit, { passive: true });

  const clamp = (value) => Math.max(0, Math.min(value, scrollLimit));

  function stopSmoothing() {
    if (!frame) return;
    cancelAnimationFrame(frame);
    frame = 0;
    previousTime = 0;
    root.classList.remove("is-wheel-smoothing");
    current = target = window.scrollY;
  }

  function step(time) {
    const elapsed = previousTime
      ? Math.min((time - previousTime) / 1000, MAX_FRAME_SECONDS)
      : 1 / 60;
    previousTime = time;

    const progress = 1 - Math.exp(-elapsed / LERP_SECONDS);
    current += (target - current) * progress;

    if (Math.abs(target - current) < 0.5) {
      current = target;
      window.scrollTo(0, current);
      frame = 0;
      previousTime = 0;
      root.classList.remove("is-wheel-smoothing");
      return;
    }

    window.scrollTo(0, current);
    frame = requestAnimationFrame(step);
  }

  window.addEventListener("wheel", (event) => {
    if (event.ctrlKey || event.metaKey || root.classList.contains("is-loading")) return;
    if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
    if (!event.cancelable) {
      stopSmoothing();
      return;
    }

    const unit = event.deltaMode === 1
      ? 100 / 6
      : event.deltaMode === 2 ? window.innerHeight : 1;
    const delta = event.deltaY * unit * WHEEL_SPEED;

    event.preventDefault();
    if (!event.defaultPrevented) {
      stopSmoothing();
      return;
    }
    if (!frame) {
      current = target = window.scrollY;
      previousTime = 0;
      root.classList.add("is-wheel-smoothing");
    }
    target = clamp(target + delta);
    if (!frame) frame = requestAnimationFrame(step);
  }, { passive: false });

  window.addEventListener("pointerdown", stopSmoothing, { passive: true });
  window.addEventListener("touchstart", stopSmoothing, { passive: true });
  window.addEventListener("keydown", (event) => {
    if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(event.key)) {
      stopSmoothing();
    }
  });
}

/* ---------- 3. Loader: the logo's own ring is the progress bar ---------- */
function runLoader() {
  const RING_DURATION = prefersReducedMotion ? 600 : 2400; // ms from 0% to 100%
  const FADE_DURATION = prefersReducedMotion ? 10 : 900;
  const loader = document.getElementById("loader");
  const sweep = document.getElementById("loaderSweep");

  // The sweep mask is an ellipse stroke; its dash offset decides how much of the ring is visible.
  const length = sweep.getTotalLength();
  sweep.style.strokeDasharray = length;
  sweep.style.strokeDashoffset = length;

  const assetsLoaded = Promise.all([
    document.fonts ? document.fonts.ready : Promise.resolve(),
    new Promise((resolve) => {
      if (document.readyState === "complete") resolve();
      else window.addEventListener("load", resolve, { once: true });
    })
  ]);
  // Safety net: a stalled asset must never leave visitors stuck on the loader.
  const assetsReady = Promise.race([assetsLoaded, new Promise((resolve) => setTimeout(resolve, 8000))]);
  let loaded = false;
  assetsReady.then(() => { loaded = true; });

  const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
  const startTime = performance.now();

  // The ring waits at 92% until everything is really loaded, then completes.
  const ringDone = new Promise((resolve) => {
    function tick(now) {
      const progress = Math.min((now - startTime) / RING_DURATION, 1);
      const shown = Math.min(easeInOut(progress), loaded ? 1 : 0.92);
      sweep.style.strokeDashoffset = length * (1 - shown);
      if (shown < 1) requestAnimationFrame(tick);
      else resolve();
    }
    requestAnimationFrame(tick);
  });

  return ringDone.then(() => new Promise((resolve) => {
    setTimeout(() => {
      loader.classList.add("is-done");
      setTimeout(() => loader.remove(), FADE_DURATION + 50);
      setTimeout(resolve, FADE_DURATION);
    }, 300);
  }));
}

/* ---------- 4. Scroll reveals ---------- */
function initReveals() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  const motionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle("is-in-view", entry.isIntersecting);
    });
  });
  document.querySelectorAll(".viewfinder, .project-animation").forEach((el) => motionObserver.observe(el));
}

/* ---------- 5. Start-up sequence ----------
   loader (first visit or reload) -> loader fades -> header and page content enter.
   Everything starts hidden by CSS (.js), and .is-ready is added only after two
   painted frames, so the entrance transitions always have a starting state. */
function playEntrance() {
  root.classList.remove("is-loading");
  requestAnimationFrame(() => requestAnimationFrame(() => {
    root.classList.add("is-ready");
    initReveals(); // observers start only now, so nothing is marked visible behind the loader
  }));
}

initThemeToggle();
initSmoothWheel();

if (root.classList.contains("is-loading")) {
  window.scrollTo(0, 0);
  runLoader().then(playEntrance);
} else {
  playEntrance();
}
