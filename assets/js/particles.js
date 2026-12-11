/* ======================================================================
   Background: particles floating upward
   - small dots drift up at different speeds with a gentle sideways sway
   - they fade in near the bottom and out near the top, then recycle
   - a share of them are tinted with the theme's two accent colours
   - draws a single static frame when reduced motion is requested
   ====================================================================== */
(function () {
  "use strict";

  var canvas = document.getElementById("particles");
  if (!canvas || !canvas.getContext) return;

  var ctx = canvas.getContext("2d");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var dpr = 1, w = 0, h = 0;
  var parts = [];
  var pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  var neutral = "255, 255, 255";
  var accent = "70, 232, 176";
  var accent2 = null;                        // second accent colour, if the theme has one
  var neutralT = null, accentT = null, accent2T = null;        // those colours, as numbers
  var neutralLow = null, accentLow = null, accent2Low = null;   // colours over the light half of a gradient backdrop
  var toneLine = 0;                          // where the backdrop turns light (fraction of the height); 0 = it doesn't
  var alphaScale = 1;
  var running = false;
  var rafId = 0;
  var last = 0;

  function rand(a, b) { return a + Math.random() * (b - a); }

  function triple(v) {
    var p = String(v || "").split(",").map(function (n) { return parseFloat(n); });
    return p.length === 3 && p.every(function (n) { return n === n; }) ? p : null;
  }
  // The colour at height y: the usual one above the tone line, the "low" one
  // below it, blended across a short band so a rising particle doesn't blink.
  function colourAt(rgb, from, low, y) {
    if (!low || !from) return rgb;
    var m = (y / h - (toneLine - 0.05)) / 0.1;
    if (m <= 0) return rgb;
    if (m > 1) m = 1;
    return Math.round(from[0] + (low[0] - from[0]) * m) + "," + Math.round(from[1] + (low[1] - from[1]) * m) + "," + Math.round(from[2] + (low[2] - from[2]) * m);
  }

  function readTheme() {
    var cs = getComputedStyle(document.documentElement);
    neutral = (cs.getPropertyValue("--particle-rgb") || neutral).trim();
    accent = (cs.getPropertyValue("--particle-accent-rgb") || accent).trim();
    accent2 = (cs.getPropertyValue("--particle-accent2-rgb") || "").trim() || accent;
    alphaScale = parseFloat(cs.getPropertyValue("--particle-alpha")) || 1;
    toneLine = parseFloat(cs.getPropertyValue("--tone-line")) || 0;
    neutralT = triple(neutral);
    accentT = triple(accent);
    accent2T = triple(accent2);
    neutralLow = toneLine ? triple(cs.getPropertyValue("--particle-rgb-low")) : null;
    accentLow = toneLine ? triple(cs.getPropertyValue("--particle-accent-rgb-low")) : null;
    accent2Low = toneLine ? (triple(cs.getPropertyValue("--particle-accent2-rgb-low")) || accentLow) : null;
  }

  function spawn(p, anywhere) {
    var depth = Math.random();                    // 0 = far, 1 = near
    p.depth = 0.35 + depth * 0.65;
    p.r = 0.5 + depth * depth * 1.9;              // far ones are tiny
    p.vy = 7 + depth * 22 + rand(0, 6);           // px per second, upward
    p.x = Math.random() * w;
    p.y = anywhere ? Math.random() * h : h + rand(4, 40);
    p.amp = rand(6, 26) * p.depth;                // sideways sway in px
    p.freq = rand(0.15, 0.55);
    p.phase = Math.random() * Math.PI * 2;
    p.base = 0.16 + depth * 0.46;
    p.accent = Math.random() < 0.55 ? (Math.random() < 0.5 ? 1 : 2) : 0;   // 0 neutral, 1 first accent, 2 second
    p.glow = p.r > 1.8;
    return p;
  }

  function build() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var count = Math.round(Math.max(36, Math.min(150, (w * h) / 11000)));
    parts = [];
    for (var i = 0; i < count; i++) parts.push(spawn({}, true));
  }

  // 0 at the very bottom/top edge, 1 through the middle of the screen
  function edgeFade(y) {
    var fromBottom = (h - y) / (h * 0.14);
    var fromTop = y / (h * 0.22);
    return Math.max(0, Math.min(1, fromBottom, fromTop));
  }

  function draw(now, dt) {
    ctx.clearRect(0, 0, w, h);
    var still = reduceMotion.matches;
    var t = now * 0.001;
    pointer.x += (pointer.tx - pointer.x) * 0.04;
    pointer.y += (pointer.ty - pointer.y) * 0.04;

    for (var i = 0; i < parts.length; i++) {
      var p = parts[i];
      if (!still) {
        p.y -= p.vy * dt * 0.001;
        if (p.y < -12) spawn(p, false);
      }
      var x = p.x + Math.sin(t * p.freq + p.phase) * p.amp - pointer.x * 18 * p.depth;
      var y = p.y - pointer.y * 10 * p.depth;
      var a = p.base * edgeFade(p.y) * alphaScale;
      if (a <= 0.004) continue;
      var rgb = p.accent === 1 ? colourAt(accent, accentT, accentLow, y)
        : p.accent === 2 ? colourAt(accent2, accent2T, accent2Low, y)
        : colourAt(neutral, neutralT, neutralLow, y);

      if (p.glow) {
        var g = ctx.createRadialGradient(x, y, 0, x, y, p.r * 3);
        g.addColorStop(0, "rgba(" + rgb + "," + (a * 0.28).toFixed(3) + ")");
        g.addColorStop(1, "rgba(" + rgb + ",0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, p.r * 3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = "rgba(" + rgb + "," + a.toFixed(3) + ")";
      ctx.beginPath();
      ctx.arc(x, y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function loop(now) {
    var dt = Math.min(now - (last || now), 50);
    last = now;
    draw(now, dt);
    rafId = requestAnimationFrame(loop);
  }

  function start() {
    if (running || reduceMotion.matches) return;
    running = true;
    last = 0;
    rafId = requestAnimationFrame(loop);
  }

  function stop() {
    running = false;
    cancelAnimationFrame(rafId);
  }

  function redrawStatic() { draw(performance.now(), 0); }

  var resizeTimer;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      build();
      if (!running) redrawStatic();
    }, 120);
  });

  window.addEventListener("pointermove", function (e) {
    if (e.pointerType !== "mouse") return;
    pointer.tx = e.clientX / w - 0.5;
    pointer.ty = e.clientY / h - 0.5;
  }, { passive: true });

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stop(); else start();
  });

  reduceMotion.addEventListener && reduceMotion.addEventListener("change", function () {
    if (reduceMotion.matches) { stop(); redrawStatic(); } else start();
  });

  // Theme changes (app.js dispatches this)
  document.addEventListener("themechange", function () {
    readTheme();
    if (!running) redrawStatic();
  });

  readTheme();
  build();
  redrawStatic();
  start();
})();
