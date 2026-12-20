// XGO-Duck showcase: diagrams, reserved video slots, scroll effects, hero terminal.

// ── Mermaid (vendored, works offline) ────────────────────────────────
mermaid.initialize({
  startOnLoad: false,
  theme: "base",
  securityLevel: "loose",
  fontFamily: '"SF Mono", Menlo, "PingFang SC", monospace',
  themeVariables: {
    darkMode: true,
    background: "#0d1117",
    primaryColor: "#16202e",
    primaryTextColor: "#e6edf3",
    primaryBorderColor: "#ffd21f",
    secondaryColor: "#111823",
    tertiaryColor: "#0d1117",
    lineColor: "#2ef2ff",
    textColor: "#e6edf3",
    mainBkg: "#16202e",
    nodeBorder: "#ffd21f",
    clusterBkg: "rgba(46,242,255,0.04)",
    clusterBorder: "#233044",
    titleColor: "#ffd21f",
    edgeLabelBackground: "#0d1117",
    actorBkg: "#16202e",
    actorBorder: "#ffd21f",
    actorTextColor: "#e6edf3",
    actorLineColor: "#233044",
    signalColor: "#2ef2ff",
    signalTextColor: "#e6edf3",
    labelBoxBkgColor: "#16202e",
    labelBoxBorderColor: "#ff3d9a",
    labelTextColor: "#e6edf3",
    loopTextColor: "#ff3d9a",
    noteBkgColor: "#2a2410",
    noteTextColor: "#ffe68a",
    noteBorderColor: "#ffd21f",
    activationBkgColor: "#233044",
    activationBorderColor: "#2ef2ff",
    sequenceNumberColor: "#07090d",
    fontSize: "14px",
  },
  flowchart: { curve: "basis", padding: 14, htmlLabels: true },
  sequence: { showSequenceNumbers: true, mirrorActors: false, messageMargin: 32, boxMargin: 8, noteMargin: 10 },
});
mermaid.run({ querySelector: ".mermaid" });

// ── Reserved video slots ──────────────────────────────────────────────
// <div class="video-slot" data-src="assets/videos/01-demo.mp4"> shows the video once the file
// exists, otherwise a placeholder telling you which file to drop in.
document.querySelectorAll(".video-slot").forEach((slot) => {
  const src = slot.dataset.src;
  const video = document.createElement("video");
  video.controls = true;
  video.playsInline = true;
  video.preload = "metadata";
  if (slot.dataset.poster) video.poster = slot.dataset.poster;
  video.addEventListener("loadedmetadata", () => slot.classList.add("loaded"));
  video.addEventListener("error", () => slot.classList.remove("loaded"));
  video.src = src;
  slot.prepend(video);
  const hint = slot.querySelector(".placeholder code");
  if (hint && !hint.textContent) hint.textContent = src;
});

// ── Scroll: reveal, progress bar, active chapter ───────────────────────
// ?static shows everything at once (screenshots, printing); elements already on screen at
// load are shown even if IntersectionObserver never fires.
const revealables = document.querySelectorAll(".reveal");
const showAll = new URLSearchParams(location.search).has("static") || !("IntersectionObserver" in window);
if (showAll) {
  revealables.forEach((el) => el.classList.add("in"));
} else {
  const reveal = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); reveal.unobserve(e.target); } });
  }, { threshold: 0.12 });
  revealables.forEach((el) => reveal.observe(el));
  addEventListener("load", () => revealables.forEach((el) => {
    if (el.getBoundingClientRect().top < innerHeight) el.classList.add("in");
  }));
}

const links = [...document.querySelectorAll(".nav ol a")];
const chapters = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
const bar = document.querySelector(".progress");
function onScroll() {
  const h = document.documentElement;
  bar.style.width = (100 * h.scrollTop / (h.scrollHeight - h.clientHeight)) + "%";
  let current = chapters[0];
  for (const c of chapters) if (c.getBoundingClientRect().top < 140) current = c;
  links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + current.id));
}
document.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ── Hero terminal: an illustrative interaction (field names follow the real protocol) ──
const script = [
  ["t-user", "主人 ▸ 小鸭小鸭，帮我找一下红色的杯子"],
  ["t-sys", "  [vad] 语音结束 · [asr] final 0.21 s"],
  ["t-sys", "  [router] 闸门 ‖ 意图 → start_find(\"红色的杯子\")"],
  ["t-duck", "小鸭 ▸ 好，我找找  (预录应答)"],
  ["t-tool", "  → duck.rotate {deg: 180, lease_ms: 3000}"],
  ["t-sys", "  [spotter] F7 看到了 → 视觉刹车"],
  ["t-tool", "  → duck.update {deg: 64}   ← result done"],
  ["t-sys", "  [planner] seen F8 target #1 红色马克杯 · approach @1"],
  ["t-tool", "  → duck.walk {distance_m: 0.9, turn_rate_deg_s: 6}"],
  ["t-sys", "  [planner] found @1"],
  ["t-duck", "小鸭 ▸ 找到啦！杯子就在我正前方～"],
];
const term = document.getElementById("term");
if (term) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let line = 0, col = 0;
  const cursor = '<span class="cursor"></span>';
  const done = [];
  const render = (partial) => { term.innerHTML = done.join("\n") + (partial !== undefined ? (done.length ? "\n" : "") + partial : "") + cursor; };
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  function tick() {
    if (line >= script.length) {
      setTimeout(() => { done.length = 0; line = 0; col = 0; tick(); }, 5000);
      return;
    }
    const [cls, text] = script[line];
    if (reduced || cls !== "t-user") col = text.length; else col += 1;
    const shown = `<span class="${cls}">${esc(text.slice(0, col))}</span>`;
    if (col >= text.length) {
      done.push(shown); line += 1; col = 0; render();
      setTimeout(tick, cls === "t-user" ? 700 : 520);
    } else {
      render(shown);
      setTimeout(tick, 38);
    }
  }
  tick();
}

// ── Click a diagram to view it at full size (wide ones are unreadable when shrunk) ──
const zoom = document.createElement("div");
zoom.className = "zoom";
zoom.innerHTML = '<div class="close">ESC / 点击任意处关闭</div>';
document.body.appendChild(zoom);
const closeZoom = () => { zoom.classList.remove("open"); zoom.querySelector("svg")?.remove(); document.body.style.overflow = ""; };
zoom.addEventListener("click", closeZoom);
addEventListener("keydown", (e) => { if (e.key === "Escape") closeZoom(); });
document.querySelectorAll(".diagram .mermaid").forEach((box) => box.addEventListener("click", () => {
  const svg = box.querySelector("svg");
  if (!svg) return;
  const copy = svg.cloneNode(true);
  const [, , w] = (svg.getAttribute("viewBox") || "").split(/\s+/).map(Number);
  copy.removeAttribute("style");
  copy.setAttribute("width", Math.max(w || 0, Math.min(innerWidth - 80, (w || 0) * 2)));
  zoom.appendChild(copy);
  zoom.classList.add("open");
  document.body.style.overflow = "hidden";
}));
