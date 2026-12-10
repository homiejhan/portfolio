/* ======================================================================
   Starfield background
   - twinkling stars at three depths with scroll + pointer parallax
   - an occasional shooting star
   - draws a single static frame when reduced motion is requested
   ====================================================================== */
(function () {
  "use strict";

  var canvas = document.getElementById("starfield");
  if (!canvas || !canvas.getContext) return;

  var ctx = canvas.getContext("2d");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var dpr = 1, w = 0, h = 0;
  var stars = [];
  var shooters = [];
  var nextShooter = 0;
  var pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  var color = "255, 255, 255";
  var alphaScale = 1;
  var running = false;
  var rafId = 0;

  function readTheme() {
    var cs = getComputedStyle(document.documentElement);
    color = (cs.getPropertyValue("--star-rgb") || "255, 255, 255").trim();
    alphaScale = parseFloat(cs.getPropertyValue("--star-alpha")) || 1;
  }

  function rand(a, b) { return a + Math.random() * (b - a); }

  function build() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    var count = Math.round(Math.min(420, (w * h) / 4200));
    stars = [];
    for (var i = 0; i < count; i++) {
      var depth = Math.random();             // 0 = far, 1 = near
      var layer = depth < 0.6 ? 0.25 : depth < 0.9 ? 0.55 : 1;
      stars.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: layer === 1 ? rand(0.9, 1.6) : layer > 0.5 ? rand(0.6, 1.1) : rand(0.3, 0.8),
        depth: layer,
        base: layer === 1 ? rand(0.55, 0.95) : rand(0.18, 0.6),
        speed: rand(0.4, 1.6),
        phase: Math.random() * Math.PI * 2,
        glow: layer === 1 && Math.random() < 0.35,
      });
    }
  }

  function spawnShooter(now) {
    var fromLeft = Math.random() < 0.5;
    var angle = rand(0.35, 0.6);               // radians below horizontal
    var speed = rand(0.9, 1.4);                // px per ms
    shooters.push({
      x: fromLeft ? rand(-50, w * 0.5) : rand(w * 0.5, w + 50),
      y: rand(-20, h * 0.35),
      vx: Math.cos(angle) * speed * (fromLeft ? 1 : -1),
      vy: Math.sin(angle) * speed,
      life: 0,
      ttl: rand(700, 1100),
      len: rand(90, 160),
    });
    nextShooter = now + rand(5000, 12000);
  }

  function draw(now, dt) {
    ctx.clearRect(0, 0, w, h);
    var scrollY = window.scrollY || 0;
    var scrollFactor = reduceMotion.matches ? 0 : 0.12;
    pointer.x += (pointer.tx - pointer.x) * 0.05;
    pointer.y += (pointer.ty - pointer.y) * 0.05;

    for (var i = 0; i < stars.length; i++) {
      var s = stars[i];
      var twinkle = reduceMotion.matches ? 1 : 0.65 + 0.35 * Math.sin(now * 0.001 * s.speed + s.phase);
      var a = s.base * twinkle * alphaScale;
      var px = s.x - pointer.x * 14 * s.depth;
      var py = s.y - scrollY * scrollFactor * s.depth - pointer.y * 14 * s.depth;
      px = ((px % w) + w) % w;
      py = ((py % h) + h) % h;

      if (s.glow) {
        var g = ctx.createRadialGradient(px, py, 0, px, py, s.r * 5);
        g.addColorStop(0, "rgba(" + color + "," + (a * 0.5).toFixed(3) + ")");
        g.addColorStop(1, "rgba(" + color + ",0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(px, py, s.r * 5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = "rgba(" + color + "," + a.toFixed(3) + ")";
      ctx.beginPath();
      ctx.arc(px, py, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    if (reduceMotion.matches) return;

    if (now > nextShooter) spawnShooter(now);
    for (var j = shooters.length - 1; j >= 0; j--) {
      var m = shooters[j];
      m.life += dt;
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      var t = m.life / m.ttl;
      if (t >= 1) { shooters.splice(j, 1); continue; }
      var fade = Math.sin(Math.PI * t) * alphaScale;
      var norm = Math.hypot(m.vx, m.vy);
      var tx = m.x - (m.vx / norm) * m.len;
      var ty = m.y - (m.vy / norm) * m.len;
      var grad = ctx.createLinearGradient(m.x, m.y, tx, ty);
      grad.addColorStop(0, "rgba(" + color + "," + (0.9 * fade).toFixed(3) + ")");
      grad.addColorStop(1, "rgba(" + color + ",0)");
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.4;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(m.x, m.y);
      ctx.lineTo(tx, ty);
      ctx.stroke();
    }
  }

  var last = 0;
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
    nextShooter = performance.now() + 2500;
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
