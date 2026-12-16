/* ======================================================================
   Slideshow
   - auto-advances every `interval` ms (default 3000) with a swipe animation
   - seamless infinite loop, swipe/drag, arrow keys, progress bars
   - pauses on hover, keyboard focus, when off-screen, or via its button
   - click a slide (or its expand button) to see it full size in a lightbox
   - no auto-advance when the visitor prefers reduced motion
   ====================================================================== */
window.Slideshow = (function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var instances = [];
  var observer = null;
  var uid = 0;

  var ICON_PREV = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var ICON_NEXT = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var ICON_PAUSE = '<svg class="i-pause" viewBox="0 0 12 12" aria-hidden="true"><rect x="2" y="1.5" width="2.6" height="9" rx=".6" fill="currentColor"/><rect x="7.4" y="1.5" width="2.6" height="9" rx=".6" fill="currentColor"/></svg>';
  var ICON_PLAY = '<svg class="i-play" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 1.8v8.4c0 .4.4.6.7.4l6.6-4.2c.3-.2.3-.6 0-.8L3.7 1.4c-.3-.2-.7 0-.7.4z" fill="currentColor"/></svg>';

  var ICON_ZOOM = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M9.5 2.5h4v4M13.5 2.5 9 7M6.5 13.5h-4v-4M2.5 13.5 7 9" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var ICON_CLOSE = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 4 8 8M12 4l-8 8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';

  function esc(v) {
    return String(v == null ? "" : v)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function pad(n) { return n < 10 ? "0" + n : String(n); }

  function isVideo(src) { return /\.(mp4|webm|mov|m4v)(\?|#|$)/i.test(src); }

  function mediaHtml(slide) {
    var src = esc(slide.src);
    var alt = esc(slide.alt || slide.caption || "");
    if (slide.type === "video" || isVideo(slide.src)) {
      return '<video src="' + src + '" muted loop playsinline preload="metadata"' +
        (slide.poster ? ' poster="' + esc(slide.poster) + '"' : "") +
        (alt ? ' aria-label="' + alt + '"' : "") + "></video>";
    }
    // Optional per-slide `position`: which part of the picture to keep when the frame crops it.
    var pos = slide.position ? ' style="--pos:' + String(slide.position).replace(/[^a-z0-9 %.-]/gi, "") + '"' : "";
    return '<img src="' + src + '" alt="' + alt + '"' + pos + ' loading="lazy" decoding="async" draggable="false" />';
  }

  /** Build the markup for one slideshow definition from content.js */
  function html(show, ownerLabel) {
    var slides = (show && show.slides ? show.slides : []).filter(function (s) { return s && s.src; });
    if (!slides.length) return "";
    var n = slides.length;
    var interval = Number(show.interval) > 0 ? Number(show.interval) : 3000;
    var id = "ss-" + ++uid;
    var label = [ownerLabel, show.title].filter(Boolean).join(" — ") || "Slideshow";
    var style = "--interval:" + interval + "ms;" +
      (show.aspect ? "--aspect:" + esc(String(show.aspect).replace(/:/, "/")) + ";" : "") +
      (Number(show.width) > 0 ? "--ss-width:" + Number(show.width) + "px;" : "") +
      (show.fit === "contain" ? "--fit:contain;" : "") +
      (show.position ? "--pos:" + String(show.position).replace(/[^a-z0-9 %.-]/gi, "") + ";" : "");

    var out = '<div class="slideshow" data-interval="' + interval + '" style="' + style + '" ' +
      'role="region" aria-roledescription="carousel" aria-label="' + esc(label) + '">';

    if (show.title || n > 1) {
      out += '<div class="slideshow__head">' +
        (show.title ? '<span class="label slideshow__title">' + esc(show.title) + "</span>" : "") +
        (n > 1 ? '<span class="slideshow__count"><b data-ss-current>01</b> / ' + pad(n) + "</span>" : "") +
        "</div>";
    }

    out += '<div class="slideshow__viewport">' +
      '<div class="slideshow__track" id="' + id + '" aria-live="off">';
    slides.forEach(function (s, i) {
      out += '<div class="slide' + (i === 0 ? " is-current" : "") + '" role="group" aria-roledescription="slide" aria-label="' +
        (i + 1) + " of " + n + '" data-caption="' + esc(s.caption || "") + '">' + mediaHtml(s) + "</div>";
    });
    out += "</div>" +
      '<button class="ss-zoom" type="button" data-ss-zoom aria-label="Enlarge">' + ICON_ZOOM + "</button>";

    if (n > 1) {
      out += '<button class="ss-btn ss-btn--prev" type="button" data-ss-prev aria-controls="' + id + '" aria-label="Previous slide">' + ICON_PREV + "</button>" +
        '<button class="ss-btn ss-btn--next" type="button" data-ss-next aria-controls="' + id + '" aria-label="Next slide">' + ICON_NEXT + "</button>" +
        '<button class="ss-pause" type="button" data-ss-pause aria-label="Pause slideshow">' + ICON_PAUSE + ICON_PLAY + "</button>";
    }
    out += "</div>";

    var first = slides[0].caption || "";
    if (first || n > 1) {
      out += '<div class="slideshow__foot"><p class="slideshow__caption" data-ss-caption>' + esc(first) + "</p>";
      if (n > 1) {
        out += '<div class="slideshow__bars">';
        for (var i = 0; i < n; i++) {
          out += '<button class="bar' + (i === 0 ? " is-active" : "") + '" type="button" data-ss-goto="' + i +
            '" aria-label="Go to slide ' + (i + 1) + '"' + (i === 0 ? ' aria-current="true"' : "") +
            '><span class="bar__fill"></span></button>';
        }
        out += "</div>";
      }
      out += "</div>";
    }
    return out + "</div>";
  }

  /* ---------------------------------------------------------------- */

  function Show(el) {
    this.el = el;
    this.viewport = el.querySelector(".slideshow__viewport");
    this.track = el.querySelector(".slideshow__track");
    this.slides = Array.prototype.slice.call(this.track.children);
    this.n = this.slides.length;
    this.bars = Array.prototype.slice.call(el.querySelectorAll(".bar"));
    this.caption = el.querySelector("[data-ss-caption]");
    this.counter = el.querySelector("[data-ss-current]");
    this.pauseBtn = el.querySelector("[data-ss-pause]");
    this.pos = 0;
    this.real = 0;
    this.flags = { hover: false, focus: false, offscreen: true, user: false, drag: false, zoom: false };
    this.bindZoom();

    if (this.n < 2) return;

    // Clone of the first slide at the end makes the loop seamless.
    this.clone = this.slides[0].cloneNode(true);
    this.clone.setAttribute("aria-hidden", "true");
    this.clone.removeAttribute("role");
    this.clone.classList.remove("is-current");
    this.track.appendChild(this.clone);

    this.autoplay = !reduceMotion.matches;
    el.classList.toggle("is-autoplay", this.autoplay);
    this.bind();
    this.sync();
  }

  Show.prototype.setPos = function (p, animate) {
    this.track.classList.toggle("no-anim", !animate);
    this.track.style.transform = "translate3d(" + -p * 100 + "%,0,0)";
    if (!animate) void this.track.offsetWidth; // flush so the next change animates
  };

  Show.prototype.goTo = function (i) {
    var n = this.n;
    if (n < 2) return;
    if (this.pos >= n) { this.pos -= n; this.setPos(this.pos, false); i -= n; }
    if (i < 0) { this.setPos(n, false); i = n - 1; }
    this.pos = i;
    this.setPos(i, true);
    this.update(i % n);
  };

  Show.prototype.next = function () { this.goTo(this.pos + 1); };
  Show.prototype.prev = function () { this.goTo(this.pos - 1); };

  Show.prototype.update = function (real) {
    var self = this;
    this.real = real;
    this.slides.forEach(function (s, i) { s.classList.toggle("is-current", i === real); });
    this.clone.classList.toggle("is-current", real === 0);

    this.bars.forEach(function (b, i) {
      b.classList.toggle("is-active", i === real);
      b.classList.toggle("is-done", i < real);
      if (i === real) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current");
    });
    if (this.counter) this.counter.textContent = pad(real + 1);

    if (this.caption) {
      var text = this.slides[real].getAttribute("data-caption") || "";
      this.caption.classList.add("is-changing");
      clearTimeout(this.captionTimer);
      this.captionTimer = setTimeout(function () {
        self.caption.textContent = text;
        self.caption.classList.remove("is-changing");
      }, 180);
    }

    this.syncVideos();
  };

  // Only the visible, on-screen video plays.
  Show.prototype.syncVideos = function () {
    var self = this;
    this.track.querySelectorAll("video").forEach(function (v) {
      var slide = v.closest(".slide");
      // With "reduce motion" on, videos wait on their poster; the enlarged view has play controls.
      var on = (self.n < 2 || slide.classList.contains("is-current")) && !self.flags.offscreen && !reduceMotion.matches;
      if (on) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause();
    });
  };

  Show.prototype.sync = function () {
    var f = this.flags;
    var paused = f.hover || f.focus || f.offscreen || f.user || f.drag || f.zoom || document.hidden;
    this.el.classList.toggle("is-paused", paused);
    this.el.classList.toggle("is-user-paused", f.user);
    this.track.setAttribute("aria-live", this.autoplay && !paused ? "off" : "polite");
    if (this.pauseBtn) {
      this.pauseBtn.setAttribute("aria-label", f.user || !this.autoplay ? "Play slideshow" : "Pause slideshow");
    }
  };

  Show.prototype.bind = function () {
    var self = this, el = this.el, vp = this.viewport;

    this.track.addEventListener("transitionend", function (e) {
      if (e.target !== self.track || e.propertyName !== "transform") return;
      if (self.pos >= self.n) { self.pos = 0; self.setPos(0, false); }
    });

    // Progress bar finishing = time to advance.
    this.bars.forEach(function (b) {
      b.querySelector(".bar__fill").addEventListener("animationend", function () {
        if (self.autoplay && b.classList.contains("is-active")) self.next();
      });
    });

    el.addEventListener("click", function (e) {
      var t = e.target.closest("button");
      if (!t || !el.contains(t)) return;
      if (t.hasAttribute("data-ss-prev")) self.prev();
      else if (t.hasAttribute("data-ss-next")) self.next();
      else if (t.hasAttribute("data-ss-goto")) self.goTo(+t.getAttribute("data-ss-goto"));
      else if (t.hasAttribute("data-ss-pause")) {
        if (!self.autoplay) { self.autoplay = true; self.flags.user = false; el.classList.add("is-autoplay"); }
        else self.flags.user = !self.flags.user;
        if (!self.flags.user) self.restartBar();
        self.sync();
      }
    });

    vp.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") { self.flags.hover = true; self.sync(); } });
    vp.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") { self.flags.hover = false; self.sync(); } });
    // Pause for keyboard focus only (a mouse click shouldn't leave it paused).
    function focusCheck() {
      var f = null;
      try { f = el.querySelector(":focus-visible"); } catch (err) { f = null; }
      self.flags.focus = !!f;
      self.sync();
    }
    el.addEventListener("focusin", focusCheck);
    el.addEventListener("focusout", function () { setTimeout(focusCheck, 0); });

    el.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); self.next(); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); self.prev(); }
    });

    // Swipe / drag
    var start = null;
    vp.addEventListener("pointerdown", function (e) {
      if (e.button !== 0 || e.target.closest("button")) return;
      start = { x: e.clientX, y: e.clientY, t: performance.now(), w: vp.clientWidth, id: e.pointerId, active: false };
    });
    vp.addEventListener("pointermove", function (e) {
      if (!start || e.pointerId !== start.id) return;
      var dx = e.clientX - start.x, dy = e.clientY - start.y;
      if (!start.active) {
        if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(dy)) return;
        start.active = true;
        el.classList.add("is-dragging");
        self.flags.drag = true; self.sync();
        try { vp.setPointerCapture(e.pointerId); } catch (err) {}
        if (self.pos >= self.n) { self.pos -= self.n; }
        if (dx > 0 && self.pos === 0) self.pos = self.n; // drag right from first → use the clone
      }
      self.track.classList.add("no-anim");
      self.track.style.transform = "translate3d(calc(" + -self.pos * 100 + "% + " + dx + "px),0,0)";
    });
    function end(e) {
      if (!start || e.pointerId !== start.id) return;
      var s = start; start = null;
      if (!s.active) return;
      el.classList.remove("is-dragging");
      self.dragged = true;                      // the click that ends a swipe opens nothing
      setTimeout(function () { self.dragged = false; }, 80);
      self.flags.drag = false;
      var dx = e.clientX - s.x;
      var fast = Math.abs(dx) / (performance.now() - s.t) > 0.5;
      if (Math.abs(dx) > s.w * 0.18 || (fast && Math.abs(dx) > 30)) {
        if (dx < 0) self.next(); else self.prev();
      } else {
        self.setPos(self.pos, true);
      }
      self.restartBar();
      self.sync();
    }
    vp.addEventListener("pointerup", end);
    vp.addEventListener("pointercancel", end);
  };

  // Click a slide, or its expand button, to open it full size.
  Show.prototype.bindZoom = function () {
    var self = this;
    this.dragged = false;
    this.viewport.addEventListener("click", function (e) {
      if (self.dragged) return;
      var btn = e.target.closest("button");
      if (btn && !btn.hasAttribute("data-ss-zoom")) return;   // arrows and pause do their own thing
      Lightbox.open(self);
    });
  };

  // Restart the active progress bar so a manual action gives a full interval.
  Show.prototype.restartBar = function () {
    var b = this.bars[this.real];
    if (!b) return;
    var fill = b.querySelector(".bar__fill");
    fill.style.animation = "none";
    void fill.offsetWidth;
    fill.style.animation = "";
  };

  /* ----------------------------------------------------------------
     Lightbox: one shared <dialog> that shows a slideshow's media full
     size, with its caption and arrows through that slideshow. A modal
     dialog gives focus trapping and Escape-to-close for free.
     ---------------------------------------------------------------- */
  var Lightbox = (function () {
    var dlg = null, media, captionEl, countEl, prevBtn, nextBtn;
    var show = null, index = 0, swiped = false;

    function lockScroll(on) {
      var root = document.documentElement;
      if (on) {
        var bar = window.innerWidth - root.clientWidth;
        root.style.overflow = "hidden";
        if (bar > 0) root.style.paddingRight = bar + "px";
      } else {
        root.style.overflow = "";
        root.style.paddingRight = "";
      }
    }

    function render() {
      var slide = show.slides[index];
      var src = slide.querySelector("img, video");
      var item;
      if (src.tagName === "VIDEO") {
        item = document.createElement("video");
        item.controls = true; item.autoplay = !reduceMotion.matches; item.muted = true; item.loop = true; item.playsInline = true;
        if (src.poster) item.poster = src.poster;
      } else {
        item = document.createElement("img");
        item.alt = src.alt || "";
        item.decoding = "async";
      }
      item.src = src.currentSrc || src.src;
      media.textContent = "";
      media.appendChild(item);
      captionEl.textContent = slide.getAttribute("data-caption") || "";
      countEl.textContent = show.n > 1 ? pad(index + 1) + " / " + pad(show.n) : "";
      prevBtn.hidden = nextBtn.hidden = show.n < 2;
    }

    function step(d) {
      if (!show || show.n < 2) return;
      index = (index + d + show.n) % show.n;
      render();
    }

    function close() {
      if (dlg && dlg.open) dlg.close();
    }

    function onClose() {
      media.textContent = "";                      // stops any video
      lockScroll(false);
      var inst = show;
      show = null;
      if (!inst) return;
      inst.flags.zoom = false;
      if (inst.n > 1) {
        if (index !== inst.real) inst.goTo(index);  // leave the slideshow on what was last viewed
        inst.restartBar();
        inst.sync();
      }
    }

    function build() {
      dlg = document.createElement("dialog");
      dlg.className = "lightbox";
      dlg.setAttribute("aria-label", "Enlarged view");
      dlg.innerHTML =
        '<div class="lightbox__bar"><span class="lightbox__count" aria-live="polite"></span>' +
        '<button class="lightbox__btn" type="button" data-lb-close aria-label="Close">' + ICON_CLOSE + "</button></div>" +
        '<button class="lightbox__btn lightbox__nav lightbox__nav--prev" type="button" data-lb-prev aria-label="Previous">' + ICON_PREV + "</button>" +
        '<figure class="lightbox__figure"><div class="lightbox__media"></div><figcaption class="lightbox__caption"></figcaption></figure>' +
        '<button class="lightbox__btn lightbox__nav lightbox__nav--next" type="button" data-lb-next aria-label="Next">' + ICON_NEXT + "</button>";
      document.body.appendChild(dlg);
      media = dlg.querySelector(".lightbox__media");
      captionEl = dlg.querySelector(".lightbox__caption");
      countEl = dlg.querySelector(".lightbox__count");
      prevBtn = dlg.querySelector("[data-lb-prev]");
      nextBtn = dlg.querySelector("[data-lb-next]");

      dlg.addEventListener("click", function (e) {
        if (swiped) return;
        if (e.target.closest("[data-lb-prev]")) step(-1);
        else if (e.target.closest("[data-lb-next]")) step(1);
        else if (e.target.closest("[data-lb-close]")) close();
        else if (!e.target.closest(".lightbox__media > *, .lightbox__caption, .lightbox__count")) close();   // anywhere off the picture
      });
      dlg.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
        else if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
      });
      dlg.addEventListener("close", onClose);

      // Swipe left / right on touch screens
      var from = null;
      dlg.addEventListener("pointerdown", function (e) { from = { x: e.clientX, y: e.clientY }; });
      dlg.addEventListener("pointerup", function (e) {
        if (!from) return;
        var dx = e.clientX - from.x, dy = e.clientY - from.y;
        from = null;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
          swiped = true;
          setTimeout(function () { swiped = false; }, 80);
          step(dx < 0 ? 1 : -1);
        }
      });
    }

    function open(inst) {
      if (!inst || !inst.slides.length) return;
      if (!dlg) build();
      if (dlg.open) return;
      show = inst;
      index = inst.real || 0;
      inst.flags.zoom = true;
      if (inst.n > 1) inst.sync();
      render();
      lockScroll(true);
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
    }

    return { open: open, close: close };
  })();

  /* ---------------------------------------------------------------- */

  function mount(root) {
    if (!observer && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          var inst = entry.target._show;
          if (!inst) return;
          inst.flags.offscreen = !entry.isIntersecting;
          if (entry.isIntersecting && !inst.loaded) {
            inst.loaded = true;
            entry.target.querySelectorAll("img[loading=lazy]").forEach(function (img) { img.loading = "eager"; });
          }
          if (inst.n > 1) inst.sync();
          inst.syncVideos();
        });
      }, { threshold: 0.25 });
    }
    root.querySelectorAll(".slideshow").forEach(function (el) {
      var inst = new Show(el);
      el._show = inst;
      instances.push(inst);
      if (observer) observer.observe(el); else inst.flags.offscreen = false;
    });
  }

  function destroyAll() {
    Lightbox.close();
    if (observer) observer.disconnect();
    instances.forEach(function (i) { if (i.el) i.el._show = null; });
    instances = [];
  }

  document.addEventListener("visibilitychange", function () {
    instances.forEach(function (i) { if (i.n > 1) i.sync(); });
  });

  return { html: html, mount: mount, destroyAll: destroyAll };
})();
