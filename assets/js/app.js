/* ======================================================================
   App: hash router + page rendering from content.js (window.PORTFOLIO)
   Routes:
     #/                     Home / About me
     #/about                Home, scrolled to About
     #/education
     #/experience
     #/projects/school | software | embedded
     #/additional-experiences   (#/teaching still works and lands here)
   ====================================================================== */
(function () {
  "use strict";

  var DATA = window.PORTFOLIO || {};
  var SITE = DATA.site || {};
  var PAGES = DATA.pages || {};
  var BRAND = SITE.brand || "Portfolio";
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  var app = document.getElementById("app");
  var nav = document.getElementById("nav");
  var footer = document.getElementById("footer");
  var menu = document.getElementById("mobile-menu");
  var menuBtn = document.querySelector("[data-menu-toggle]");
  var dropdown = document.querySelector("[data-dropdown]");
  var indicator = document.querySelector(".nav__indicator");
  var navLinks = document.querySelector(".nav__links");

  var PROJECT_TABS = ["school", "software", "embedded"];
  var DEFAULT_TAB_LABELS = { school: "For School", software: "Personal Software", embedded: "Personal Embedded" };
  // Tabs shown on the site: a tab with  hidden: true  in content.js
  // (pages.projects.tabs) is left out of the tab bar, the menus, the
  // project count and the routes.
  function shownTabs() {
    var cfg = ((window.PORTFOLIO || {}).pages || {}).projects || {};
    return PROJECT_TABS.filter(function (k) { return !((cfg.tabs || {})[k] || {}).hidden; });
  }

  /* ------------------------------------------------------------------
     Small helpers
     ------------------------------------------------------------------ */
  function esc(v) {
    return String(v == null ? "" : v)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function pad(n) { return n < 10 ? "0" + n : String(n); }
  function slug(v) { return String(v || "").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
  function range(a, b) { return [a, b].filter(Boolean).map(esc).join(" — "); }
  function safeUrl(u) {
    u = String(u || "").trim();
    return /^(javascript|data|vbscript):/i.test(u) ? "#" : u;
  }
  function isExternal(u) { return /^https?:\/\//i.test(u); }

  // Stable, well-spread avatar colour per name (FNV-1a hash → golden-angle hue)
  function hue(name) {
    var h = 2166136261;
    for (var i = 0; i < name.length; i++) { h ^= name.charCodeAt(i); h = Math.imul(h, 16777619); }
    return Math.round(((h >>> 0) % 1000) * 137.508) % 360;
  }
  function initials(name) {
    var parts = String(name).replace(/^(dr|prof|mr|ms|mrs)\.?\s+/i, "").trim().split(/\s+/);
    return ((parts[0] || "")[0] || "").concat(parts.length > 1 ? parts[parts.length - 1][0] : "").toUpperCase();
  }

  var ICON = {
    arrow: '<svg class="arrow" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    arrowUpRight: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 11 11 5M6 5h5v5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    chevronDown: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    pin: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 14s4.5-4.2 4.5-7.5a4.5 4.5 0 0 0-9 0C3.5 9.8 8 14 8 14z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="6.5" r="1.6" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',
    calendar: '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2.5" y="3.5" width="11" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M2.5 7h11M5.5 2v3M10.5 2v3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
    target: '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="8" cy="8" r="2" fill="currentColor"/></svg>',
    up: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 13V3M4 7l4-4 4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  };

  /* ------------------------------------------------------------------
     Shared building blocks
     ------------------------------------------------------------------ */
  /* A visible notice for parts of the site that still hold placeholder content.
     Set  template: true  (or a sentence of your own) in content.js on a page,
     a project tab, home.about or site; delete the line once the content is real. */
  function templateNote(flag, fallback) {
    if (!flag) return "";
    return (
      '<div class="template-note reveal" role="note"><span class="template-note__tag">Template</span>' +
      "<span>" + esc(typeof flag === "string" ? flag : fallback) + "</span></div>"
    );
  }

  function pageHead(key, extra) {
    var p = PAGES[key] || {};
    var heading = p.heading || p.eyebrow || key;
    // The small label only shows when it says something the heading doesn't.
    var label = p.eyebrow && String(p.eyebrow).toLowerCase() !== String(heading).toLowerCase() ? p.eyebrow : "";
    return (
      '<header class="page-head container">' +
      (label ? '<p class="eyebrow reveal">' + esc(label) + "</p>" : "") +
      '<h1 class="page-title split" data-split>' + esc(heading) + "</h1>" +
      (p.intro ? '<p class="page-sub reveal" style="--d:3">' + esc(p.intro) + "</p>" : "") +
      (extra || "") +
      "</header>"
    );
  }

  function contributions(list, label) {
    list = arr(list).filter(Boolean);
    if (!list.length) return "";
    return (
      '<div class="entry__block"><span class="label">' + esc(label || "Personal contributions") + "</span>" +
      '<ul class="contrib">' + list.map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("") + "</ul></div>"
    );
  }

  function people(list, label) {
    list = arr(list).filter(function (p) { return p && p.name; });
    if (!list.length) return "";
    return (
      '<div class="entry__block"><span class="label">' + esc(label || "People involved") + "</span>" +
      '<ul class="people">' +
      list.map(function (p) {
        var inner =
          '<span class="avatar" style="--h:' + hue(p.name) + '" aria-hidden="true">' + esc(initials(p.name)) + "</span>" +
          '<span><span class="person__name">' + esc(p.name) + "</span>" +
          (p.role ? '<span class="person__role">' + esc(p.role) + "</span>" : "") + "</span>";
        if (p.url) {
          var u = safeUrl(p.url);
          return '<li><a class="person" href="' + esc(u) + '"' + (isExternal(u) ? ' target="_blank" rel="noopener"' : "") + ">" + inner + "</a></li>";
        }
        return '<li class="person">' + inner + "</li>";
      }).join("") +
      "</ul></div>"
    );
  }

  function tags(list) {
    list = arr(list).filter(Boolean);
    if (!list.length) return "";
    return '<div class="tags">' + list.map(function (t) { return '<span class="tag">' + esc(t) + "</span>"; }).join("") + "</div>";
  }

  function links(list) {
    list = arr(list).filter(function (l) { return l && l.url && l.label; });
    if (!list.length) return "";
    return (
      '<div class="project-links">' +
      list.map(function (l) {
        var u = safeUrl(l.url);
        return '<a class="btn btn--ghost" href="' + esc(u) + '"' + (isExternal(u) ? ' target="_blank" rel="noopener"' : "") + ">" +
          esc(l.label) + " " + ICON.arrow + "</a>";
      }).join("") +
      "</div>"
    );
  }

  function slideshows(list, owner) {
    var html = arr(list).map(function (s) { return window.Slideshow.html(s, owner); }).join("");
    return html ? '<div class="project__media">' + html + "</div>" : "";
  }

  function empty(msg) {
    return '<p class="empty reveal">' + esc(msg) + "</p>";
  }

  /* ------------------------------------------------------------------
     HOME
     ------------------------------------------------------------------ */
  /* About intro. With photos: the quick facts and the paragraphs stack on the
     left and the photos sit on the right. Without photos: paragraphs on the
     left, facts on the right. */
  function aboutIntro(about, facts) {
    var copy = '<div class="about-copy reveal">' + arr(about.paragraphs).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + "</div>";
    var factsHtml = facts ? '<dl class="card facts reveal" style="--d:1">' + facts + "</dl>" : "";
    if (!arr(about.slideshows).length) return '<div class="about-grid">' + copy + factsHtml + "</div>";
    return (
      '<div class="about-grid about-grid--photos">' +
      '<div class="about-main">' + factsHtml + copy + "</div>" +
      '<div class="about-photos reveal" style="--d:2">' + slideshows(about.slideshows, about.heading || "About me") + "</div>" +
      "</div>"
    );
  }

  function viewHome() {
    var home = DATA.home || {};
    var about = home.about || {};
    var lines = arr(home.headline).length ? arr(home.headline) : [SITE.name || BRAND];

    var title = lines.map(function (l, i) {
      var text = esc(l);
      if (i === lines.length - 1) text += '<span class="accent-dot">.</span>';
      return '<span class="line">' + text + "</span>";
    }).join(" ");

    var ctas = arr(home.ctas).map(function (c, i) {
      var href = c.href === "#about" ? "#/about" : safeUrl(c.href);
      return '<a class="btn ' + (c.primary ? "btn--primary" : "btn--ghost") + '" href="' + esc(href) + '">' +
        esc(c.label) + (c.primary ? " " + ICON.arrow : "") + "</a>";
    }).join("");

    var facts = arr(about.facts).map(function (f) {
      return '<div class="fact"><dt class="label">' + esc(f.label) + "</dt><dd>" + esc(f.value) + "</dd></div>";
    }).join("");

    // About sub-sections: a heading, a paragraph or two, and optional pictures.
    var aboutSections = arr(about.sections).filter(function (x) { return x && (x.title || arr(x.paragraphs).length); });
    var aboutSectionsHtml = aboutSections.length
      ? '<div class="about-sections">' + aboutSections.map(function (x, i) {
          return (
            '<article class="card about-section reveal" style="--d:' + (i % 2) + '">' +
            (x.title ? '<h3 class="about-section__title">' + esc(x.title) + "</h3>" : "") +
            arr(x.paragraphs).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") +
            (arr(x.slideshows).length ? '<div class="about-section__media">' + slideshows(x.slideshows, x.title) + "</div>" : "") +
            "</article>"
          );
        }).join("") + "</div>"
      : "";

    var projects = DATA.projects || {};
    var projectCount = shownTabs().reduce(function (n, k) { return n + arr(projects[k]).length; }, 0);
    var edu = DATA.education || {};
    // Line under each card title: pages.<tab>.card, else the page heading when
    // it differs from the title, else a default.
    function cardText(page, title, fallback) {
      page = page || {};
      if (page.card) return page.card;
      return page.heading && page.heading.toLowerCase() !== title.toLowerCase() ? page.heading : fallback;
    }
    var cards = [
      { href: "#/education", title: "Education", text: cardText(PAGES.education, "Education", "Academic background"), count: arr(edu.semesters).length, unit: "semester" },
      { href: "#/experience", title: "Experience", text: cardText(PAGES.experience, "Experience", "Roles and impact"), count: arr(DATA.experience).length, unit: "role" },
      { href: "#/projects/school", title: "Projects", text: cardText(PAGES.projects, "Projects", "School and personal projects"), count: projectCount, unit: "project" },
      { href: "#/additional-experiences", title: "Additional Experiences", text: cardText(additionalPage(), "Additional Experiences", "Teaching, mentorship and more"), count: additionalList().length, unit: "experience" },
    ].map(function (c, i) {
      return (
        '<a class="card explore-card reveal" style="--d:' + i + '" href="' + c.href + '">' +
        '<span class="explore-card__num">' + pad(i + 1) + "</span>" +
        "<h3>" + esc(c.title) + "</h3><p>" + esc(c.text) + "</p>" +
        '<span class="explore-card__foot"><span class="label">' + c.count + " " + c.unit + (c.count === 1 ? "" : "s") + "</span>" +
        '<span class="explore-card__arrow">' + ICON.arrowUpRight + "</span></span></a>"
      );
    }).join("");

    return (
      '<section class="hero">' +
      '<h1 class="hero__title split" data-split data-split-base="150">' + title + "</h1>" +
      (home.badge ? '<p class="badge reveal" style="--d:6"><span class="dot dot--live"></span>' + esc(home.badge) + "</p>" : "") +
      (home.intro ? '<p class="hero__intro reveal" style="--d:7">' + esc(home.intro) + "</p>" : "") +
      (ctas ? '<div class="hero__ctas reveal" style="--d:8">' + ctas + "</div>" : "") +
      '<a class="scroll-cue" href="#/about" aria-label="Scroll to about">' + ICON.chevronDown + "</a>" +
      "</section>" +

      '<section class="section container" id="about">' +
      '<div class="section-head"><p class="eyebrow reveal">About me</p>' +
      '<h2 class="section-title reveal" style="--d:1">' + esc(about.heading || "About me") + "</h2></div>" +
      templateNote(about.template, "This section hasn't been filled in yet. The text below is placeholder content.") +
      aboutIntro(about, facts) +
      aboutSectionsHtml +
      "</section>" +

      '<section class="section section--tight container">' +
      '<div class="section-head"><p class="eyebrow reveal">Explore</p>' +
      '<h2 class="section-title reveal" style="--d:1">Everything, one click away</h2></div>' +
      '<div class="explore-grid">' + cards + "</div></section>"
    );
  }

  /* ------------------------------------------------------------------
     EDUCATION
     ------------------------------------------------------------------ */
  function viewEducation() {
    var edu = DATA.education || {};
    var schools = arr(edu.schools).map(function (s, i) {
      var stats = arr(s.stats).map(function (st) {
        return '<div class="stat"><span class="stat__value" data-count="' + esc(st.value) + '">' + esc(st.value) + '</span><span class="label">' + esc(st.label) + "</span></div>";
      }).join("");
      return (
        '<article class="card school reveal" style="--d:' + i + '">' +
        "<div>" +
        '<span class="label">Summary</span>' +
        '<h2 class="school__name">' + esc(s.name) + "</h2>" +
        (s.degree ? '<p class="school__degree">' + esc(s.degree) + (s.minor ? ' <span class="school__minor">· ' + esc(s.minor) + "</span>" : "") + "</p>" : "") +
        '<div class="school__meta">' +
        (s.start || s.end ? '<span class="meta-item">' + ICON.calendar + range(s.start, s.end) + "</span>" : "") +
        (s.location ? '<span class="meta-item">' + ICON.pin + esc(s.location) + "</span>" : "") +
        "</div>" +
        (s.summary ? '<p class="school__summary">' + esc(s.summary) + "</p>" : "") +
        tags(s.highlights) +
        "</div>" +
        (stats ? '<div class="stats">' + stats + "</div>" : "") +
        "</article>"
      );
    }).join("");

    var sems = arr(edu.semesters).slice();
    if (edu.newestFirst) sems.reverse();
    var timeline = sems.map(function (s, i) {
      var id = "sem-" + i;
      var skillsLabel = s.upcoming ? "Skills I'll build" : s.inProgress ? "Skills I'm building" : "Skills I gained";
      var courses = arr(s.courses).map(function (c, k) {
        var cid = id + "-c" + k;
        var skills = arr(c.skills).filter(Boolean);
        var domains = arr(c.domains).filter(Boolean);
        var domainAttr = ' data-domains="' + esc(domains.join("|")) + '"';
        var hasHours = c.hours != null && c.hours !== "";
        var head =
          '<span class="course__code">' + esc(c.code) + "</span>" +
          '<span class="course__name">' + esc(c.name) + "</span>" +
          '<span class="course__meta">' +
          (c.note ? '<span class="course__note">' + esc(c.note) + "</span>" : "") +
          (hasHours ? "<span>" + esc(c.hours) + " hr" + (Number(c.hours) === 1 ? "" : "s") + "</span>" : "") +
          "</span>";
        // No description or skills → a plain, non-clickable row.
        if (!c.description && !skills.length) {
          return '<li class="course"' + domainAttr + '><div class="course__head">' + head + "<span></span></div></li>";
        }
        return (
          '<li class="course"' + domainAttr + ">" +
          '<button class="course__head" type="button" aria-expanded="false" aria-controls="' + cid + '">' + head +
          '<span class="toggle-icon toggle-icon--sm" aria-hidden="true"></span></button>' +
          '<div class="course__body" id="' + cid + '" inert><div class="course__inner"><div class="course__content">' +
          "<div>" +
          (c.description ? '<span class="label">What it covers</span><p class="course__desc">' + esc(c.description) + "</p>" : "") +
          (domains.length
            ? '<div class="course__domains">' + domains.map(function (d) {
                return '<button class="tag" type="button" data-domain-jump="' + esc(d) + '" aria-label="Show all ' + esc(d) + ' courses">' + esc(d) + "</button>";
              }).join("") + "</div>"
            : "") +
          "</div>" +
          (skills.length
            ? '<div><span class="label">' + skillsLabel + '</span><ul class="skills">' +
              skills.map(function (k2) { return '<li class="skill">' + esc(k2) + "</li>"; }).join("") + "</ul></div>"
            : "") +
          "</div></div></div></li>"
        );
      }).join("");
      return (
        '<li class="semester card is-open reveal">' +
        '<span class="semester__node" aria-hidden="true"></span>' +
        '<button class="semester__head" type="button" aria-expanded="true" aria-controls="' + id + '">' +
        '<span><span class="semester__term">' + esc(s.term) + "</span>" +
        (s.label ? '<span class="label semester__label">' + esc(s.label) + "</span>" : "") + "</span>" +
        '<span class="semester__chips">' +
        (s.inProgress ? '<span class="chip chip--live"><span class="dot dot--live"></span>In progress</span>' : "") +
        (s.upcoming ? '<span class="chip chip--upcoming">Upcoming</span>' : "") +
        (arr(s.courses).length ? '<span class="chip" data-course-count><b>' + arr(s.courses).length + "</b> course" + (arr(s.courses).length === 1 ? "" : "s") + "</span>" : "") +
        (s.hours ? '<span class="chip" data-hours-chip><b>' + esc(s.hours) + "</b> hrs</span>" : "") +
        (s.gpa ? '<span class="chip">GPA <b>' + esc(s.gpa) + "</b></span>" : "") +
        "</span>" +
        '<span class="toggle-icon" aria-hidden="true"></span>' +
        "</button>" +
        '<div class="semester__body" id="' + id + '"><div class="semester__inner"><div class="semester__content">' +
        (s.summary ? '<p class="semester__summary">' + esc(s.summary) + "</p>" : "") +
        (courses ? '<ul class="courses">' + courses + "</ul>" : "") +
        tags(s.highlights) +
        "</div></div></div></li>"
      );
    }).join("");

    // Filter chips: one per domain that has at least one course, in content.js order.
    var counts = {};
    var totalCourses = 0;
    activeDomain = "";
    sems.forEach(function (sm) {
      arr(sm.courses).forEach(function (c) {
        totalCourses++;
        arr(c.domains).forEach(function (d) { if (d) counts[d] = (counts[d] || 0) + 1; });
      });
    });
    var order = arr(edu.domains).filter(function (d) { return counts[d]; });
    Object.keys(counts).forEach(function (d) { if (order.indexOf(d) < 0) order.push(d); });
    var filterBar = order.length < 2 ? "" :
      '<div class="filter reveal" role="group" aria-label="Filter courses by domain">' +
      '<span class="label">Filter by domain</span>' +
      '<div class="filter__chips">' +
      '<button class="filter-chip is-active" type="button" data-domain="" aria-pressed="true">All<span class="filter-chip__count">' + totalCourses + "</span></button>" +
      order.map(function (d) {
        return '<button class="filter-chip" type="button" data-domain="' + esc(d) + '" aria-pressed="false">' + esc(d) +
          '<span class="filter-chip__count">' + counts[d] + "</span></button>";
      }).join("") +
      "</div>" +
      '<p class="filter__status" data-filter-status aria-live="polite"></p>' +
      "</div>";

    return (
      pageHead("education") +
      '<section class="container">' +
      (schools || empty("Add a school in content.js → education.schools")) +
      '<div class="subhead reveal"><h2>Semester by semester</h2><span class="label">' + sems.length + " semester" + (sems.length === 1 ? "" : "s") + "</span></div>" +
      filterBar +
      (timeline
        ? '<div class="timeline"><span class="timeline__track"></span><span class="timeline__progress"></span><ol>' + timeline + "</ol></div>"
        : empty("Add semesters in content.js → education.semesters")) +
      "</section>"
    );
  }

  /* ------------------------------------------------------------------
     EXPERIENCE & ADDITIONAL EXPERIENCES (shared entry layout)
     ------------------------------------------------------------------ */
  /* Dates are free text ("Oct 2026", "September 2026", "Fall 2025", "2024",
     "Present"). when() turns one into a number that can be compared:
     months since year 0, or Infinity for an ongoing role. */
  var MONTHS = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11,
                 spring: 1, summer: 5, fall: 8, autumn: 8, winter: 11 };
  function when(s) {
    var t = String(s || "").toLowerCase();
    if (!t) return null;
    if (/\b(present|current|ongoing|now)\b/.test(t)) return Infinity;
    var y = t.match(/\b(19|20)\d{2}\b/);
    if (!y) return null;
    var words = t.match(/[a-z]+/g) || [], m = 0;
    for (var i = 0; i < words.length; i++) {
      var k = MONTHS[words[i]] !== undefined ? words[i] : words[i].slice(0, 3);
      if (MONTHS[k] !== undefined) { m = MONTHS[k]; break; }
    }
    return +y[0] * 12 + m;
  }
  function isCurrent(e) { return when(e.end) === Infinity; }
  // Newest first: by end date (ongoing roles first), then by start date.
  // Entries with no readable date go last, in the order they were written.
  function byRecency(list) {
    function cmp(a, b) {
      a = a === null ? -Infinity : a; b = b === null ? -Infinity : b;
      return a === b ? 0 : a > b ? 1 : -1;
    }
    return list
      .map(function (e, i) { return { e: e, i: i, end: when(e.end || e.start), start: when(e.start) }; })
      .sort(function (a, b) { return cmp(b.end, a.end) || cmp(b.start, a.start) || a.i - b.i; })
      .map(function (x) { return x.e; });
  }

  // "The Global Career Accelerator" → "GCA", "ChurchSearch" → "CS"
  function monogram(name) {
    var words = String(name || "").replace(/([a-z])([A-Z])/g, "$1 $2").split(/[^A-Za-z0-9]+/)
      .filter(function (w) { return w && !/^(the|of|and|for|a|an|at)$/i.test(w); });
    return words.slice(0, 3).map(function (w) { return w.charAt(0).toUpperCase(); }).join("") || "?";
  }
  // Square logo tile. With no `logo` it shows the name's initials instead.
  function logoTile(e, name) {
    if (!e.logo) {
      var letters = String(e.initials || monogram(name)).slice(0, 4);
      return '<span class="entry__logo entry__logo--mono' + (letters.length > 3 ? " entry__logo--long" : "") + '" aria-hidden="true">' + esc(letters) + "</span>";
    }
    var bg = /^[#a-z0-9(),.%\s-]+$/i.test(e.logoBg || "") ? ' style="--logo-bg:' + esc(e.logoBg) + '"' : "";
    var src = /^\s*(javascript|vbscript):/i.test(e.logo) ? "" : String(e.logo);   // image paths and data: images are fine
    return '<span class="entry__logo"' + bg + '><img src="' + esc(src) + '" alt="' + esc(name) + ' logo" loading="lazy" decoding="async" /></span>';
  }

  /* One compact, click-to-open card (Experience and Additional Experiences).
     Always shown: logo, name, role, dates and tags. The rest opens on click.
     opts: titleKey / roleKey / contribLabel / peopleLabel, and h, the heading
     tag for the title (default "h2"). */
  var foldId = 0;
  function entry(e, opts) {
    var name = e[opts.titleKey];
    var h = opts.h || "h2";
    var id = "entry-" + (++foldId);
    var detail =
      (e.type || e.location
        ? '<div class="entry__meta">' +
          (e.type ? '<span class="type-badge type--' + slug(e.type) + '"><span class="dot"></span>' + esc(e.type) + "</span>" : "") +
          (e.location ? '<span class="entry__loc meta-item">' + ICON.pin + esc(e.location) + "</span>" : "") +
          "</div>"
        : "") +
      (e.description ? '<p class="entry__desc">' + esc(e.description) + "</p>" : "") +
      contributions(e.contributions, opts.contribLabel) +
      people(e.people, opts.peopleLabel) +
      links(e.links) +
      (arr(e.slideshows).length ? '<div class="entry__block">' + slideshows(e.slideshows, name) + "</div>" : "");
    return (
      '<article class="card entry reveal">' +
      '<div class="entry__head"' + (detail ? " data-entry-toggle" : "") + ">" +
      logoTile(e, name) +
      '<div class="entry__heading">' +
      "<" + h + ' class="entry__title">' + esc(name) + "</" + h + ">" +
      (e[opts.roleKey] ? '<p class="entry__role">' + esc(e[opts.roleKey]) + "</p>" : "") +
      "</div>" +
      (e.start || e.end ? '<span class="entry__dates">' + range(e.start, e.end) + "</span>" : "") +
      (detail
        ? '<button class="entry__toggle" type="button" aria-expanded="false" aria-controls="' + id + '" aria-label="Details for ' + esc(name) + '">' +
          '<span class="toggle-icon" aria-hidden="true"></span></button>'
        : "") +
      tags(e.tags) +
      "</div>" +
      (detail
        ? '<div class="entry__body" id="' + id + '" inert><div class="entry__inner"><div class="entry__content">' + detail + "</div></div></div>"
        : "") +
      "</article>"
    );
  }

  /* Experience and Additional Experiences share one layout, and both sort
     themselves: entries whose end is "Present" come first, side by side
     under the "current" heading; the rest follow newest first. Set  sort: false
     on the page (in content.js → pages) to keep the written order.
     o: titleKey, contribLabel, currentLabel, previousLabel, count(n), empty */
  function viewEntries(key, list, o) {
    var page = PAGES[key] || {};
    var auto = page.sort !== false;
    if (auto) list = byRecency(list);
    var current = auto ? list.filter(isCurrent) : [];
    var past = auto ? list.filter(function (e) { return !isCurrent(e); }) : list;
    var sectioned = current.length > 0 && past.length > 0;
    function card(e) {
      return entry(e, { titleKey: o.titleKey, roleKey: "role", contribLabel: o.contribLabel, peopleLabel: "Worked with", h: sectioned ? "h3" : "h2" });
    }
    var head = pageHead(key, links(page.links).replace("project-links", "project-links page-links reveal"));
    if (!list.length) return head + '<section class="container"><div class="entries">' + empty(o.empty) + "</div></section>";

    var out = head;
    if (page.template) out += '<div class="container">' + templateNote(page.template, "This page hasn't been filled in yet. The entries below are placeholders.") + "</div>";
    if (current.length) {
      out +=
        '<section class="container">' +
        (sectioned
          ? '<div class="subhead subhead--first reveal"><h2><span class="dot dot--live"></span>' + esc(page.currentLabel || o.currentLabel) + "</h2>" +
            '<span class="label">' + esc(o.count(current.length)) + "</span></div>"
          : "") +
        '<div class="entries' + (current.length > 1 ? " entries--side" : "") + '">' + current.map(card).join("") + "</div></section>";
    }
    if (past.length) {
      out +=
        '<section class="container">' +
        (sectioned
          ? '<div class="subhead reveal"><h2>' + esc(page.previousLabel || o.previousLabel) + '</h2><span class="label">Newest first</span></div>'
          : "") +
        '<div class="entries">' + past.map(card).join("") + "</div></section>";
    }
    return out;
  }

  function viewExperience() {
    return viewEntries("experience", arr(DATA.experience), {
      titleKey: "company", contribLabel: "My impact",
      currentLabel: "Current roles", previousLabel: "Previous roles",
      count: function (n) { return n + " role" + (n === 1 ? "" : "s"); },
      empty: "Add roles in content.js → experience",
    });
  }

  // "additional" in content.js; the older "teaching" name is still read.
  function additionalList() { return arr(DATA.additional || DATA.teaching); }
  function additionalPage() { return PAGES.additional || PAGES.teaching || {}; }

  function viewAdditional() {
    if (!PAGES.additional && PAGES.teaching) PAGES.additional = PAGES.teaching;
    return viewEntries("additional", additionalList(), {
      titleKey: "organization", contribLabel: "Personal contributions",
      currentLabel: "Current", previousLabel: "Previous",
      count: function (n) { return n + " ongoing"; },
      empty: "Add entries in content.js → additional",
    });
  }

  /* ------------------------------------------------------------------
     PROJECTS
     ------------------------------------------------------------------ */
  function tabConfig() { return (PAGES.projects || {}).tabs || {}; }

  function projectTabs(active) {
    var cfg = tabConfig();
    var projects = DATA.projects || {};
    return (
      '<nav class="tabs reveal" style="--d:4" aria-label="Project categories"><span class="tabs__thumb" aria-hidden="true"></span>' +
      shownTabs().map(function (k) {
        var label = (cfg[k] && cfg[k].label) || DEFAULT_TAB_LABELS[k];
        return '<a class="tab' + (k === active ? " is-active" : "") + '" href="#/projects/' + k + '" data-tab="' + k + '"' +
          (k === active ? ' aria-current="page"' : "") + ">" + esc(label) +
          '<span class="tab__count">' + arr(projects[k]).length + "</span></a>";
      }).join("") +
      "</nav>" +
      '<p class="tab-blurb reveal" style="--d:5" data-tab-blurb>' + esc((cfg[active] || {}).blurb || "") + "</p>"
    );
  }

  function projectList(tab) {
    var list = arr((DATA.projects || {})[tab]);
    if (!list.length) return empty("Add projects in content.js → projects." + tab);
    var note = templateNote((tabConfig()[tab] || {}).template, "This tab hasn't been filled in yet. The projects below are placeholders.");
    return note + list.map(function (p, i) {
      var media = slideshows(p.slideshows, p.name);
      return (
        // Projects with no visuals use a single text column.
        '<article class="card project' + (media ? "" : " project--text") + ' reveal">' +
        '<div class="project__info">' +
        '<div class="project__meta"><span class="project__index">' + pad(i + 1) + "</span>" +
        (p.start || p.end ? '<span class="project__dates">' + range(p.start, p.end) + "</span>" : "") + "</div>" +
        '<h2 class="project__name">' + esc(p.name) + "</h2>" +
        (p.for ? '<p class="project__for">' + ICON.target + esc(p.for) + "</p>" : "") +
        (p.description ? '<p class="project__desc">' + esc(p.description) + "</p>" : "") +
        contributions(p.contributions, "Personal contributions") +
        tags(p.tags) +
        people(p.people, "People involved") +
        links(p.links) +
        "</div>" +
        media +
        "</article>"
      );
    }).join("");
  }

  function viewProjects(tab) {
    return (
      pageHead("projects", projectTabs(tab)) +
      '<section class="container"><div class="project-list" data-project-list>' + projectList(tab) + "</div></section>"
    );
  }

  /* ------------------------------------------------------------------
     404
     ------------------------------------------------------------------ */
  function viewLost() {
    return (
      '<section class="lost"><div>' +
      '<p class="eyebrow reveal">404</p>' +
      '<h1 class="page-title split" data-split>Lost in space</h1>' +
      '<p class="page-sub reveal" style="--d:3">That page drifted out of orbit.</p>' +
      '<a class="btn btn--primary reveal" style="--d:4" href="#/">Back home ' + ICON.arrow + "</a>" +
      "</div></section>"
    );
  }

  /* ------------------------------------------------------------------
     FOOTER
     ------------------------------------------------------------------ */
  function renderFooter() {
    var linksHtml = arr(SITE.links).map(function (l) {
      var u = safeUrl(l.url);
      return '<a href="' + esc(u) + '"' + (isExternal(u) ? ' target="_blank" rel="noopener"' : "") + ">" + esc(l.label) + "</a>";
    }).join("");
    footer.innerHTML =
      '<div class="container">' +
      '<div class="card cta reveal">' +
      '<div class="cta__orbit" aria-hidden="true"><span></span></div>' +
      '<p class="eyebrow">Contact</p>' +
      '<h2 class="section-title" style="margin-top:18px">Let\'s build something<span class="accent-dot">.</span></h2>' +
      '<p class="section-sub">' + esc(SITE.contactLine || "Open to internships, research, and interesting projects.") + "</p>" +
      '<div class="hero__ctas">' +
      (SITE.email ? '<a class="btn btn--primary" href="mailto:' + esc(SITE.email) + '">Email me ' + ICON.arrow + "</a>" : "") +
      (arr(SITE.links)[0] ? '<a class="btn btn--ghost" href="' + esc(safeUrl(SITE.links[0].url)) + '" target="_blank" rel="noopener">' + esc(SITE.links[0].label) + "</a>" : "") +
      "</div>" +
      templateNote(SITE.template, "These contact details are placeholders.") +
      "</div>" +
      '<div class="footer__bottom">' +
      '<a class="footer__brand" href="#/">' + esc(BRAND) + "</a>" +
      '<nav class="footer__links" aria-label="Footer">' + linksHtml + "</nav>" +
      '<span>© ' + new Date().getFullYear() + " " + esc(SITE.name || "") + "</span>" +
      '<button class="to-top" type="button" data-to-top>Back to top ' + ICON.up + "</button>" +
      "</div></div>";
  }

  /* ------------------------------------------------------------------
     ROUTER
     ------------------------------------------------------------------ */
  function parse(hash) {
    var path = (hash || "").replace(/^#\/?/, "").replace(/\/+$/, "");
    var parts = path ? path.split("/") : [];
    var page = parts[0] || "home";
    if (page === "about") return { page: "home", anchor: "about" };
    if (page === "projects") {
      var tabs = shownTabs();
      var tab = tabs.indexOf(parts[1]) >= 0 ? parts[1] : tabs[0];
      // A hidden or unknown tab falls back to the first tab, and the address follows.
      return { page: "projects", tab: tab, fixHash: parts[1] !== undefined && parts[1] !== tab };
    }
    if (page === "additional-experiences" || page === "additional" || page === "teaching") return { page: "additional" };
    if (["home", "education", "experience"].indexOf(page) >= 0) return { page: page };
    return { page: "404" };
  }

  var TITLES = { home: "", education: "Education", experience: "Experience", projects: "Projects", additional: "Additional Experiences", "404": "Not found" };
  var current = null;
  var firstRender = true;
  var leaveTimer = 0;

  function route() {
    var hash = location.hash;
    // Plain in-page anchors (e.g. #main from the skip link) are not routes.
    if (hash && hash.indexOf("#/") !== 0 && !firstRender) return;

    var r = parse(hash.indexOf("#/") === 0 ? hash : "");
    if (r.fixHash && history.replaceState) history.replaceState(null, "", "#/projects/" + r.tab);
    closeMenu();
    closeDropdown();

    // Switching between project tabs: swap only the list.
    if (current && current.page === "projects" && r.page === "projects") {
      if (current.tab !== r.tab) switchProjectTab(r.tab);
      current = r;
      updateChrome(r);
      return;
    }

    // Same page, only scrolling to an anchor.
    if (current && current.page === r.page && r.page === "home") {
      current = r;
      scrollToAnchor(r.anchor);
      updateChrome(r);
      return;
    }

    var swap = function () {
      window.Slideshow.destroyAll();
      app.innerHTML = r.page === "home" ? viewHome()
        : r.page === "education" ? viewEducation()
        : r.page === "experience" ? viewExperience()
        : r.page === "projects" ? viewProjects(r.tab)
        : r.page === "additional" ? viewAdditional()
        : viewLost();
      app.classList.remove("is-leaving");
      current = r;
      updateChrome(r);
      if (r.anchor) {
        enhance(app);
        scrollToAnchor(r.anchor, true);
      } else {
        window.scrollTo(0, 0);
        enhance(app);
      }
      // Move focus to the new content for keyboard / screen-reader users.
      if (!firstRender) document.getElementById("main").focus({ preventScroll: true });
      firstRender = false;
    };

    clearTimeout(leaveTimer);
    if (firstRender || reduceMotion.matches) swap();
    else {
      app.classList.add("is-leaving");
      leaveTimer = setTimeout(swap, 260);
    }
  }

  function scrollToAnchor(id, instant) {
    var el = id && document.getElementById(id);
    if (!el) { window.scrollTo({ top: 0, behavior: instant || reduceMotion.matches ? "auto" : "smooth" }); return; }
    requestAnimationFrame(function () {
      el.scrollIntoView({ behavior: instant || reduceMotion.matches ? "auto" : "smooth", block: "start" });
    });
  }

  function updateChrome(r) {
    var title = TITLES[r.page];
    if (r.page === "projects") {
      var label = (tabConfig()[r.tab] || {}).label || DEFAULT_TAB_LABELS[r.tab];
      title = label + " · Projects";
    }
    document.title = title ? title + " — " + BRAND : BRAND;

    document.querySelectorAll("[data-nav]").forEach(function (a) {
      var on = a.getAttribute("data-nav") === r.page;
      a.classList.toggle("is-active", on);
      if (on && a.tagName === "A") a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    document.querySelectorAll("[data-subnav]").forEach(function (a) {
      var on = r.page === "projects" && a.getAttribute("data-subnav") === r.tab;
      a.classList.toggle("is-active", on);
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    moveIndicator();
  }

  function switchProjectTab(tab) {
    var list = app.querySelector("[data-project-list]");
    var blurb = app.querySelector("[data-tab-blurb]");
    app.querySelectorAll(".tab").forEach(function (t) {
      var on = t.getAttribute("data-tab") === tab;
      t.classList.toggle("is-active", on);
      if (on) t.setAttribute("aria-current", "page"); else t.removeAttribute("aria-current");
    });
    moveTabThumb();
    if (!list) return;
    list.classList.add("is-switching");
    if (blurb) blurb.style.opacity = "0";
    setTimeout(function () {
      window.Slideshow.destroyAll();
      list.innerHTML = projectList(tab);
      list.classList.remove("is-switching");
      if (blurb) {
        blurb.textContent = (tabConfig()[tab] || {}).blurb || "";
        blurb.style.opacity = "";
      }
      enhance(list);
    }, reduceMotion.matches ? 0 : 230);
  }

  /* ------------------------------------------------------------------
     ENHANCEMENTS (run after each render)
     ------------------------------------------------------------------ */
  var revealObserver = null;

  function splitWords(el) {
    if (el.dataset.splitDone) return;
    el.dataset.splitDone = "1";
    var base = parseInt(el.getAttribute("data-split-base") || "0", 10);
    el.style.setProperty("--base", base + "ms");
    var i = 0;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (child) {
        if (child.nodeType === 3) {
          var frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            var span = document.createElement("span");
            span.className = "w";
            span.style.setProperty("--i", i++);
            span.textContent = part;
            frag.appendChild(span);
          });
          node.replaceChild(frag, child);
        } else if (child.nodeType === 1) {
          if (child.classList.contains("accent-dot")) {
            child.classList.add("w");
            child.style.setProperty("--i", i++);
          } else walk(child);
        }
      });
    })(el);
    el.setAttribute("aria-label", el.textContent.replace(/\s+/g, " ").trim());
  }

  function countUp(el) {
    var raw = el.getAttribute("data-count") || "";
    if (!/^\d+(\.\d+)?$/.test(raw) || reduceMotion.matches) return;
    var target = parseFloat(raw);
    var decimals = (raw.split(".")[1] || "").length;
    var startT = performance.now();
    var dur = 1400;
    (function tick(now) {
      var t = Math.min(1, (now - startT) / dur);
      var eased = 1 - Math.pow(1 - t, 4);
      el.textContent = (target * eased).toFixed(decimals);
      if (t < 1) requestAnimationFrame(tick); else el.textContent = raw;
    })(startT);
  }

  function enhance(root) {
    root.querySelectorAll("[data-split]").forEach(splitWords);

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          el.classList.add("is-in");
          el.querySelectorAll("[data-count]").forEach(countUp);
          revealObserver.unobserve(el);
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    }
    var targets = root.querySelectorAll(".reveal, [data-split]");
    if (!("IntersectionObserver" in window) || reduceMotion.matches) {
      targets.forEach(function (el) { el.classList.add("is-in"); });
    } else {
      targets.forEach(function (el) { revealObserver.observe(el); });
    }

    window.Slideshow.mount(root);
    moveTabThumb();
    updateTimeline();
    collectToneUnits();
  }

  /* ------------------------------------------------------------------
     NAV behaviour
     ------------------------------------------------------------------ */
  /* ------------------------------------------------------------------
     TONE — keeping text readable on the black-to-white backdrop
     Blocks of text that sit straight on the backdrop (not inside a card) get
     data-tone="dark" while above the backdrop's mid-grey line and "light" below
     it; styles.css swaps their colours. Only the dark theme has the gradient.
     ------------------------------------------------------------------ */
  var TONE_UNITS = [
    ".hero__title .line", ".badge", ".hero__intro", ".hero__ctas", ".scroll-cue",
    ".eyebrow", ".page-title", ".page-sub", ".tabs", ".tab-blurb", ".page-links",
    ".section-title", ".section-sub", ".about-copy p", ".subhead",
    ".filter > .label", ".filter__chips", ".filter__status",
    ".footer__bottom", ".empty", ".lost .btn",
    ".about-photos .slideshow__head", ".about-photos .slideshow__foot",
  ].join(",");
  var toneUnits = [];
  var toneLine = 0.5;

  function collectToneUnits() {
    toneLine = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--tone-line")) || 0;
    toneUnits = Array.prototype.filter.call(document.querySelectorAll(TONE_UNITS), function (el) {
      return !el.closest(".card");
    });
    updateTones();
  }

  function updateTones() {
    var line = window.innerHeight * toneLine;
    for (var i = 0; i < toneUnits.length; i++) {
      var el = toneUnits[i];
      var r = el.getBoundingClientRect();
      var tone = toneLine && r.top + r.height / 2 > line ? "light" : "dark";
      if (el._tone !== tone) { el._tone = tone; el.setAttribute("data-tone", tone); }
    }
  }

  function onScroll() {
    nav.classList.toggle("is-scrolled", window.scrollY > 24);
    updateTimeline();
    updateTones();
  }

  var hoverTarget = null;
  function moveIndicator(target) {
    if (!indicator || !navLinks || getComputedStyle(navLinks).display === "none") return;
    var el = target || hoverTarget || navLinks.querySelector(".nav__link.is-active");
    if (!el) { indicator.classList.remove("is-visible"); return; }
    var base = navLinks.getBoundingClientRect();
    var r = el.getBoundingClientRect();
    indicator.style.width = r.width + "px";
    indicator.style.setProperty("--x", r.left - base.left + "px");
    indicator.classList.add("is-visible");
  }

  function moveTabThumb() {
    var tabs = app.querySelector(".tabs");
    if (!tabs) return;
    var active = tabs.querySelector(".tab.is-active");
    var thumb = tabs.querySelector(".tabs__thumb");
    if (!active || !thumb) return;
    thumb.style.width = active.offsetWidth + "px";
    thumb.style.setProperty("--x", active.offsetLeft - 5 + "px");
    thumb.style.left = "5px";
  }

  function updateTimeline() {
    var tl = app.querySelector(".timeline");
    if (!tl) return;
    var prog = tl.querySelector(".timeline__progress");
    var rect = tl.getBoundingClientRect();
    var mark = window.innerHeight * 0.55;
    var pct = Math.max(0, Math.min(1, (mark - rect.top) / rect.height));
    prog.style.height = pct * (rect.height - 16) + "px";
    tl.querySelectorAll(".semester").forEach(function (s) {
      var node = s.querySelector(".semester__node").getBoundingClientRect();
      s.classList.toggle("is-lit", node.top + node.height / 2 < mark);
    });
  }

  // Show only the courses in one domain ("" = all). A course can sit in several
  // domains. Semesters with no matching course are hidden.
  var activeDomain = "";
  var filterTimer = 0;
  function applyCourseFilter(scrollToBar) {
    var tl = app.querySelector(".timeline");
    var bar = app.querySelector(".filter");
    if (!tl || !bar) return;
    var domain = activeDomain;
    bar.querySelectorAll(".filter-chip").forEach(function (b) {
      var on = b.getAttribute("data-domain") === domain;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    var filtering = !!domain;
    var run = function () {
      var shown = 0, total = 0, semShown = 0;
      tl.querySelectorAll(".semester").forEach(function (sem) {
        var n = 0, all = 0;
        sem.querySelectorAll(".course").forEach(function (c) {
          all++;
          var match = !domain || (c.getAttribute("data-domains") || "").split("|").indexOf(domain) >= 0;
          c.hidden = !match;
          if (match) n++;
        });
        sem.hidden = n === 0;
        // Matches may have just moved into view: show them now rather than
        // leaving them waiting for their scroll-in animation.
        sem.classList.add("is-in");
        if (n) semShown++;
        shown += n;
        total += all;
        var count = sem.querySelector("[data-course-count]");
        if (count) count.innerHTML = filtering ? "<b>" + n + "</b> of " + all + " courses" : "<b>" + all + "</b> course" + (all === 1 ? "" : "s");
        var hrs = sem.querySelector("[data-hours-chip]");
        if (hrs) hrs.hidden = filtering; // semester hours would mislead next to a partial list
      });
      var status = bar.querySelector("[data-filter-status]");
      if (status) {
        status.textContent = filtering
          ? "Showing " + shown + " of " + total + " courses in " + domain + ", across " + semShown + " semester" + (semShown === 1 ? "" : "s") + "."
          : "";
      }
      tl.classList.remove("is-filtering");
      updateTimeline();
      updateTones();
      if (scrollToBar) bar.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "start" });
    };
    clearTimeout(filterTimer);
    if (reduceMotion.matches) { run(); return; }
    tl.classList.add("is-filtering");
    filterTimer = setTimeout(run, 180);
  }

  // Collapsed panels are inert so hidden content is skipped by keyboard and screen readers.
  function setInert(el, on) {
    if (!el) return;
    if (on) el.setAttribute("inert", ""); else el.removeAttribute("inert");
  }

  // Keep the timeline line in step while a panel animates open or closed.
  function trackTimeline(ms) {
    var until = performance.now() + ms;
    (function tick(now) {
      updateTimeline();
      updateTones();
      if (now < until) requestAnimationFrame(tick);
    })(performance.now());
  }

  function openDropdown() {
    dropdown.classList.add("is-open");
    dropdown.querySelector("button").setAttribute("aria-expanded", "true");
  }
  function closeDropdown() {
    if (!dropdown) return;
    dropdown.classList.remove("is-open");
    dropdown.querySelector("button").setAttribute("aria-expanded", "false");
  }

  var menuTimer = 0;
  function openMenu() {
    clearTimeout(menuTimer);
    menu.hidden = false;
    menu.querySelectorAll("a, .mobile-menu__label").forEach(function (a, i) { a.style.setProperty("--i", i); });
    requestAnimationFrame(function () { requestAnimationFrame(function () { menu.classList.add("is-open"); }); });
    menuBtn.setAttribute("aria-expanded", "true");
    menuBtn.setAttribute("aria-label", "Close menu");
    document.body.style.overflow = "hidden";
    nav.classList.add("is-menu-open");
  }
  function closeMenu() {
    if (!menu || menu.hidden) return;
    menu.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Open menu");
    document.body.style.overflow = "";
    nav.classList.remove("is-menu-open");
    menuTimer = setTimeout(function () { menu.hidden = true; }, 350);
  }

  /* ------------------------------------------------------------------
     THEME
     ------------------------------------------------------------------ */
  function setTheme(next, origin) {
    var root = document.documentElement;
    var apply = function () {
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
      var btn = document.querySelector("[data-theme-toggle]");
      btn.setAttribute("aria-label", next === "dark" ? "Switch to light theme" : "Switch to dark theme");
      document.dispatchEvent(new CustomEvent("themechange"));
      collectToneUnits();
    };
    if (!document.startViewTransition || reduceMotion.matches || !origin) { apply(); return; }
    var x = origin.left + origin.width / 2;
    var y = origin.top + origin.height / 2;
    var r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    var vt = document.startViewTransition(apply);
    vt.ready.then(function () {
      document.documentElement.animate(
        { clipPath: ["circle(0px at " + x + "px " + y + "px)", "circle(" + r + "px at " + x + "px " + y + "px)"] },
        { duration: 650, easing: "cubic-bezier(0.65, 0, 0.35, 1)", pseudoElement: "::view-transition-new(root)" }
      );
    }).catch(function () {});
  }

  /* ------------------------------------------------------------------
     EVENTS
     ------------------------------------------------------------------ */
  // Cursor spotlight on cards
  document.addEventListener("pointermove", function (e) {
    var card = e.target.closest && e.target.closest(".card");
    if (!card) return;
    var r = card.getBoundingClientRect();
    card.style.setProperty("--mx", e.clientX - r.left + "px");
    card.style.setProperty("--my", e.clientY - r.top + "px");
  }, { passive: true });

  document.addEventListener("click", function (e) {
    var t = e.target;

    var filterChip = t.closest(".filter-chip");
    if (filterChip) {
      activeDomain = filterChip.getAttribute("data-domain") || "";
      applyCourseFilter();
      return;
    }
    var domainJump = t.closest("[data-domain-jump]");
    if (domainJump) {
      activeDomain = domainJump.getAttribute("data-domain-jump");
      applyCourseFilter(true);
      return;
    }

    var courseHead = t.closest("button.course__head");
    if (courseHead) {
      var course = courseHead.closest(".course");
      var courseOpen = course.classList.toggle("is-open");
      courseHead.setAttribute("aria-expanded", String(courseOpen));
      setInert(course.querySelector(".course__body"), !courseOpen);
      trackTimeline(520);
      return;
    }

    // Experience cards: anywhere on the compact part opens or closes the details.
    var entryHead = t.closest("[data-entry-toggle]");
    if (entryHead) {
      var card = entryHead.closest(".entry");
      var entryOpen = card.classList.toggle("is-open");
      entryHead.querySelector(".entry__toggle").setAttribute("aria-expanded", String(entryOpen));
      setInert(card.querySelector(".entry__body"), !entryOpen);
      return;
    }

    var semHead = t.closest(".semester__head");
    if (semHead) {
      var sem = semHead.closest(".semester");
      var open = sem.classList.toggle("is-open");
      semHead.setAttribute("aria-expanded", String(open));
      setInert(sem.querySelector(".semester__body"), !open);
      trackTimeline(620);
      return;
    }

    if (t.closest("[data-to-top]")) {
      window.scrollTo({ top: 0, behavior: reduceMotion.matches ? "auto" : "smooth" });
      return;
    }

    var themeBtn = t.closest("[data-theme-toggle]");
    if (themeBtn) {
      var cur = document.documentElement.getAttribute("data-theme");
      setTheme(cur === "dark" ? "light" : "dark", themeBtn.getBoundingClientRect());
      return;
    }

    if (t.closest("[data-menu-toggle]")) {
      if (menu.hidden) openMenu(); else closeMenu();
      return;
    }

    // Dropdown toggle (click / tap)
    var ddBtn = t.closest(".nav__dropdown > button");
    if (ddBtn) {
      if (dropdown.classList.contains("is-open")) closeDropdown(); else openDropdown();
      return;
    }
    if (dropdown && !t.closest("[data-dropdown]")) closeDropdown();

    // Re-clicking the current route link scrolls to top.
    var link = t.closest('a[href^="#/"]');
    if (link && link.getAttribute("href") === location.hash && !link.closest(".tabs")) {
      scrollToAnchor(parse(location.hash).anchor);
    }
  });

  // Dropdown hover (desktop)
  if (dropdown) {
    var ddTimer = 0;
    dropdown.addEventListener("pointerenter", function (e) {
      if (e.pointerType !== "mouse") return;
      clearTimeout(ddTimer);
      openDropdown();
    });
    dropdown.addEventListener("pointerleave", function (e) {
      if (e.pointerType !== "mouse") return;
      ddTimer = setTimeout(closeDropdown, 180);
    });
    dropdown.addEventListener("focusout", function () {
      setTimeout(function () { if (!dropdown.contains(document.activeElement)) closeDropdown(); }, 0);
    });
  }

  // Nav indicator follows hover, returns to the active link.
  if (navLinks) {
    navLinks.addEventListener("pointerover", function (e) {
      var l = e.target.closest(".nav__link");
      if (l) { hoverTarget = l; moveIndicator(l); }
    });
    navLinks.addEventListener("pointerleave", function () { hoverTarget = null; moveIndicator(); });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeDropdown();
      closeMenu();
    }
  });

  var resizeRaf = 0;
  window.addEventListener("resize", function () {
    cancelAnimationFrame(resizeRaf);
    resizeRaf = requestAnimationFrame(function () {
      moveIndicator();
      moveTabThumb();
      updateTimeline();
      if (window.innerWidth > 860) closeMenu();
    });
  });

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("hashchange", route);

  /* ------------------------------------------------------------------
     BOOT
     ------------------------------------------------------------------ */
  document.querySelectorAll("[data-brand]").forEach(function (el) { el.textContent = BRAND; });
  // Drop menu links to hidden project tabs.
  document.querySelectorAll("[data-subnav]").forEach(function (a) {
    if (shownTabs().indexOf(a.getAttribute("data-subnav")) < 0) a.remove();
  });
  var themeBtn = document.querySelector("[data-theme-toggle]");
  if (themeBtn) {
    themeBtn.setAttribute("aria-label",
      document.documentElement.getAttribute("data-theme") === "dark" ? "Switch to light theme" : "Switch to dark theme");
  }
  renderFooter();
  enhance(footer);
  route();
  onScroll();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { moveIndicator(); moveTabThumb(); });
  }
})();
