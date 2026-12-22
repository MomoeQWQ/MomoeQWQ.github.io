/* ==========================================================================
   Momoe's Blog — Tactile Interactions, Hero Slideshow & Rhodes Motion (v3)
   Zero dependencies, 60fps GPU-composited, respects prefers-reduced-motion.
   ========================================================================== */
(function () {
  "use strict";

  var prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var hasFinePointer =
    window.matchMedia && window.matchMedia("(pointer: fine)").matches;

  var HERO_SLIDES = [
    {
      src: "/img/img1.jpg",
      pos: "center 26%",
      title: "Cat & Solitude",
      artist: "Cover Illustration",
      source: ""
    },
    {
      src: "/img/banners/01-exusiai-night.webp",
      pos: "center 30%",
      title: "能天使",
      artist: "鬼针草",
      source: "https://www.pixiv.net/artworks/143016603"
    },
    {
      src: "/img/banners/02-amiya-monitor.webp",
      pos: "center 32%",
      title: "阿米娅",
      artist: "野生麦片xk",
      source: "https://x.com/i/status/1859422817533702270"
    },
    {
      src: "/img/banners/03-amiya-garden.webp",
      pos: "center 28%",
      title: "花圃来信",
      artist: "若干爪",
      source: "https://x.com/i/status/1918956498170024152"
    },
    {
      src: "/img/banners/07-miyabi-backlit.webp",
      pos: "center 25%",
      title: "雅 どうか…恐れず…生きて",
      artist: "雨様",
      source: "https://www.pixiv.net/artworks/125894631"
    },
    {
      src: "/img/banners/08-rain-street.webp",
      pos: "center 35%",
      title: "雨のように絶え間ない想い",
      artist: "Saclia",
      source: "https://www.pixiv.net/artworks/145910364"
    },
    {
      src: "/img/banners/09-rain-umbrella.webp",
      pos: "center 28%",
      title: "雨で誤魔化したい",
      artist: "MISSILE228",
      source: "https://www.pixiv.net/artworks/139397736"
    },
    {
      src: "/img/banners/12-observation-tower.webp",
      pos: "center 45%",
      title: "観測",
      artist: "クメキ",
      source: "https://x.com/i/status/1971496073534505449"
    },
    {
      src: "/img/banners/13-night-city.webp",
      pos: "center 42%",
      title: "夜光都市",
      artist: "防人",
      source: "https://www.pixiv.net/artworks/137475945"
    },
    {
      src: "/img/banners/04-crescent-heart.webp",
      pos: "center 38%",
      title: "crescent heart",
      artist: "防人",
      source: "https://www.pixiv.net/artworks/129737392"
    },
    {
      src: "/img/banners/06-starlight-field.webp",
      pos: "center 48%",
      title: "幻想水鏡田",
      artist: "smile",
      source: "https://www.pixiv.net/artworks/127564234"
    },
    {
      src: "/img/banners/10-star-lullaby.webp",
      pos: "center 42%",
      title: "ほしのこもりうた",
      artist: "makoron117",
      source: "https://www.pixiv.net/artworks/130331977"
    },
    {
      src: "/img/banners/11-dusk-carousel.webp",
      pos: "center 24%",
      title: "睦头",
      artist: "咸水长虫",
      source: "https://www.pixiv.net/artworks/126496198"
    },
    {
      src: "/img/banners/14-autumn-river.webp",
      pos: "center 46%",
      title: "拾秋",
      artist: "鬼针草",
      source: "https://www.pixiv.net/artworks/137722971"
    },
    {
      src: "/img/banners/15-night-train.webp",
      pos: "center 26%",
      title: "祥子 初华",
      artist: "咸水长虫",
      source: "https://www.pixiv.net/artworks/126362478"
    },
    {
      src: "/img/banners/16-lonely-universe.webp",
      pos: "center 42%",
      title: "Lonely Universe",
      artist: "Cosine Gallery",
      source: "https://x.com/i/status/1928043213526356268"
    }
  ];

  var FEATURED_PROJECTS = [
    {
      title: "《烟雨渡》",
      subtitle: "UE5 机关伞 ARPG 战斗 demo · 个人项目，AI 辅助开发 · 2026.12",
      badge: "UE5 Demo",
      poster: "/portfolio/yanyudu-poster.jpg",
      desc: "整套技能围绕“伞是否在手”设计：投出去、突进接回来、再投出去。每种敌人对应一项技能，数值可在游戏里实时调。",
      metrics: [
        { val: "5 + 2", label: "五段普攻与两种派生", amber: false },
        { val: "4 + 2", label: "四种小怪与两场 BOSS", amber: true },
        { val: "1 周", label: "做出可通关流程", amber: false }
      ],
      tags: ["UE5", "战斗设计", "敌人设计", "数值调优"],
      detailUrl: "/portfolio/#yanyudu",
      extUrl: "https://www.bilibili.com/video/BV1qHUCzoEqP/",
      extLabel: "B 站视频"
    },
    {
      title: "Dungeon Adventure",
      subtitle: "C++ 无引擎俯视角地牢动作游戏 · 华威大学课程项目 · 2026.10 – 2026.11",
      badge: "C++ Demo",
      poster: "/portfolio/dungeon-adventure-poster.jpg",
      desc: "基于像素级绘制接口从零搭建渲染、Tilemap、位图字体与自研动态数组，并完成分层架构重构；含三名英雄、无尽地图与存读档。",
      metrics: [
        { val: "~3600 行", label: "无引擎 C++ 实现", amber: false },
        { val: "16 → 2 ms", label: "2000 敌人逻辑帧", amber: true },
        { val: "43 → 150 FPS", label: "均匀网格加速", amber: false }
      ],
      tags: ["C++", "DirectX 11", "空间划分", "分层架构"],
      detailUrl: "/portfolio/#dungeon-adventure",
      extUrl: "https://github.com/MomoeQWQ/Dungeon-Adventure",
      extLabel: "GitHub"
    }
  ];

  function isHomepagePath() {
    var path = window.location.pathname.replace(/index\.html$/, "");
    return path === "/" || path.indexOf("/page/") === 0;
  }

  function isFirstHomePage() {
    var path = window.location.pathname.replace(/index\.html$/, "");
    return path === "/";
  }

  /* 1. Active Nav Link, Brand Accent Mark & Search Keyboard Shortcut */
  function initNavHighlights() {
    var path = window.location.pathname.replace(/index\.html$/, "");
    var links = document.querySelectorAll("#navbar .navbar-nav .nav-link");
    links.forEach(function (link) {
      var href = link.getAttribute("href");
      if (!href || href === "javascript:;") return;

      var normalized = href.replace(/index\.html$/, "");
      if (normalized === "/portfolio/") {
        link.classList.add("mm-nav-featured");
      }

      var isHome =
        normalized === "/" && (path === "/" || path.indexOf("/page/") === 0);
      var isExact =
        normalized !== "/" &&
        (path === normalized || path.indexOf(normalized) === 0);

      if (isHome || isExact) {
        link.classList.add("mm-nav-active");
      }
    });

    /* Commercial geometric brand mark + amber period on Momoe. */
    var brand = document.querySelector("#navbar .navbar-brand");
    if (brand && !brand.querySelector(".mm-brand-mark")) {
      var mark = document.createElement("span");
      mark.className = "mm-brand-mark";
      mark.setAttribute("aria-hidden", "true");
      brand.insertBefore(mark, brand.firstChild);

      var strong = brand.querySelector("strong");
      if (strong && strong.textContent.trim() === "Momoe.") {
        strong.innerHTML = 'Momoe<span class="mm-brand-dot">.</span>';
      }
    }

    /* Subtle '/' keycap hint & Ctrl+K / '/' search shortcut */
    var searchLink = document.querySelector("#search-btn .nav-link");
    if (searchLink && !searchLink.querySelector(".mm-kbd-hint")) {
      var kbd = document.createElement("span");
      kbd.className = "mm-kbd-hint";
      kbd.setAttribute("aria-hidden", "true");
      kbd.textContent = "/";
      searchLink.appendChild(kbd);
    }

    document.addEventListener("keydown", function (e) {
      var tag = (e.target && e.target.tagName) || "";
      var isTyping =
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        (e.target && e.target.isContentEditable);

      var openSearch =
        ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") ||
        (!isTyping && !e.ctrlKey && !e.metaKey && !e.altKey && e.key === "/");

      if (!openSearch) return;
      var modal = document.getElementById("modalSearch");
      if (!modal) return;

      e.preventDefault();
      if (window.jQuery) {
        window.jQuery(modal).modal("show");
      } else if (searchLink) {
        searchLink.click();
      }
      setTimeout(function () {
        var input = document.getElementById("local-search-input");
        if (input) input.focus();
      }, 220);
    });
  }

  /* 1b. Subtle Architectural Viewfinder Frame on Banner & Industrial Board Header Strip */
  function initIndustrialChrome() {
    var banner = document.getElementById("banner");
    if (banner && !banner.querySelector(".mm-banner-frame")) {
      var frame = document.createElement("div");
      frame.className = "mm-banner-frame";
      frame.setAttribute("aria-hidden", "true");
      banner.appendChild(frame);
    }

    var board = document.getElementById("board");
    if (!board || board.querySelector(".mm-board-strip")) return;

    var path = window.location.pathname.replace(/index\.html$/, "");
    var moduleLabel = "POST";

    if (path === "/" || path.indexOf("/page/") === 0) {
      moduleLabel = "INDEX";
    } else if (path.indexOf("/portfolio") === 0) {
      moduleLabel = "PORTFOLIO";
    } else if (path.indexOf("/archives") === 0) {
      moduleLabel = "ARCHIVE";
    } else if (path.indexOf("/categories") === 0) {
      moduleLabel = "CATEGORIES";
    } else if (path.indexOf("/tags") === 0) {
      moduleLabel = "TAGS";
    } else if (path.indexOf("/about") === 0) {
      moduleLabel = "ABOUT";
    } else if (document.querySelector(".post-content")) {
      moduleLabel = document.getElementById("hexo-blog-encrypt")
        ? "POST · LOCKED"
        : "POST";
    }

    var strip = document.createElement("div");
    strip.className = "mm-board-strip";
    strip.setAttribute("aria-hidden", "true");
    strip.innerHTML =
      '<span class="mm-board-strip-l">' +
      '<span class="mm-board-strip-pip"></span>' +
      '<span>MOMOE <span class="mm-board-strip-amber">/</span> ' +
      moduleLabel +
      "</span>" +
      "</span>";

    /* Insert neatly inside the main inner content column so widths stay aligned */
    var target =
      board.querySelector(".post-content") ||
      board.querySelector(".about-content") ||
      board.querySelector(".col-12.col-md-10");

    if (target) {
      target.insertBefore(strip, target.firstChild);
    }
  }

  /* 2. Homepage Hero Identity Pill & Quick Portfolio/Resume Actions */
  function initHomepageHero() {
    if (!isHomepagePath()) return;
    document.body.classList.add("mm-is-home");

    var bannerText = document.querySelector("#banner .banner-text");
    if (!bannerText || bannerText.querySelector(".mm-hero-actions")) return;

    var sub = document.createElement("div");
    sub.className = "mm-hero-sub";
    sub.innerHTML =
      '<span class="mm-hero-sub-dot" aria-hidden="true"></span>' +
      "<span>Momoe · MSc Games Engineering @ Warwick · Game Dev &amp; Design</span>";

    var actions = document.createElement("div");
    actions.className = "mm-hero-actions";
    actions.innerHTML =
      '<a class="mm-hero-btn mm-hero-btn--primary mm-magnetic" href="/portfolio/">' +
      '<span>查看作品集</span><span class="mm-arrow" aria-hidden="true">→</span>' +
      "</a>" +
      '<a class="mm-hero-btn mm-hero-btn--ghost mm-magnetic" href="/portfolio/resume.pdf" target="_blank" rel="noopener">' +
      "<span>简历 PDF</span>" +
      "</a>";

    bannerText.appendChild(sub);
    bannerText.appendChild(actions);
  }

  /* 3. Homepage Hero Slideshow */
  function initHeroSlideshow() {
    if (!isHomepagePath() || HERO_SLIDES.length < 2) return;
    var banner = document.getElementById("banner");
    if (!banner || banner.querySelector(".mm-slide-layer")) return;

    var layerA = document.createElement("div");
    layerA.className = "mm-slide-layer is-active";
    var layerB = document.createElement("div");
    layerB.className = "mm-slide-layer";

    banner.insertBefore(layerB, banner.firstChild);
    banner.insertBefore(layerA, banner.firstChild);

    var hud = document.createElement("div");
    hud.className = "mm-slide-hud";

    var creditLink = document.createElement("a");
    creditLink.className = "mm-slide-credit";
    creditLink.target = "_blank";
    creditLink.rel = "noopener noreferrer";

    var controls = document.createElement("div");
    controls.className = "mm-slide-controls";

    var prevBtn = document.createElement("button");
    prevBtn.type = "button";
    prevBtn.className = "mm-slide-btn";
    prevBtn.setAttribute("aria-label", "上一张插画");
    prevBtn.textContent = "‹";

    var counterBtn = document.createElement("button");
    counterBtn.type = "button";
    counterBtn.className = "mm-slide-counter";
    counterBtn.title = "点击暂停 / 继续播放";

    var nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "mm-slide-btn";
    nextBtn.setAttribute("aria-label", "下一张插画");
    nextBtn.textContent = "›";

    controls.appendChild(prevBtn);
    controls.appendChild(counterBtn);
    controls.appendChild(nextBtn);
    hud.appendChild(creditLink);
    hud.appendChild(controls);
    banner.appendChild(hud);

    var index = 0;
    var activeLayer = layerA;
    var idleLayer = layerB;
    var paused = false;
    var inView = true;
    var timer = null;
    var INTERVAL_MS = 8000;

    function pad2(n) {
      return n < 10 ? "0" + n : String(n);
    }

    function preload(idx) {
      var target = HERO_SLIDES[(idx + HERO_SLIDES.length) % HERO_SLIDES.length];
      var img = new Image();
      img.src = target.src;
    }

    function updateHud() {
      var s = HERO_SLIDES[index];
      counterBtn.textContent =
        pad2(index + 1) +
        " / " +
        pad2(HERO_SLIDES.length) +
        (paused ? " ❚❚" : "");

      creditLink.innerHTML =
        '<span class="mm-slide-credit-dot" aria-hidden="true"></span>' +
        "<span>" +
        s.title +
        " · " +
        s.artist +
        (s.source ? " ↗" : "") +
        "</span>";

      if (s.source) {
        creditLink.href = s.source;
        creditLink.style.pointerEvents = "auto";
      } else {
        creditLink.removeAttribute("href");
        creditLink.style.pointerEvents = "none";
      }
    }

    function applyToLayer(layer, slide, animateZoom) {
      layer.style.backgroundImage = 'url("' + slide.src + '")';
      layer.style.backgroundPosition = slide.pos || "center 32%";
      layer.classList.remove("is-kenburns");
      if (animateZoom && !prefersReducedMotion) {
        void layer.offsetWidth;
        layer.classList.add("is-kenburns");
      }
    }

    function goTo(nextIdx) {
      var targetIdx = (nextIdx + HERO_SLIDES.length) % HERO_SLIDES.length;
      var slide = HERO_SLIDES[targetIdx];

      var loader = new Image();
      loader.onload = function () {
        applyToLayer(idleLayer, slide, true);
        idleLayer.classList.add("is-active");
        activeLayer.classList.remove("is-active");

        var prev = activeLayer;
        activeLayer = idleLayer;
        idleLayer = prev;
        index = targetIdx;
        updateHud();
        preload(index + 1);
      };
      loader.src = slide.src;
    }

    function restartTimer() {
      if (timer) clearInterval(timer);
      timer = null;
      if (paused || !inView || document.hidden) return;
      timer = setInterval(function () {
        goTo(index + 1);
      }, INTERVAL_MS);
    }

    applyToLayer(activeLayer, HERO_SLIDES[0], !prefersReducedMotion);
    updateHud();
    preload(1);
    restartTimer();

    prevBtn.addEventListener("click", function () {
      goTo(index - 1);
      restartTimer();
    });

    nextBtn.addEventListener("click", function () {
      goTo(index + 1);
      restartTimer();
    });

    counterBtn.addEventListener("click", function () {
      paused = !paused;
      updateHud();
      restartTimer();
    });

    document.addEventListener("visibilitychange", restartTimer);

    if ("IntersectionObserver" in window) {
      var obs = new IntersectionObserver(
        function (entries) {
          inView = entries[0] && entries[0].isIntersecting;
          restartTimer();
        },
        { threshold: 0.05 }
      );
      obs.observe(banner);
    }
  }

  /* 4. Homepage Featured Project Section (Dungeon Adventure + Telemetry Strip) */
  function initFeaturedProjects() {
    if (!isFirstHomePage() || !FEATURED_PROJECTS.length) return;
    var firstCard = document.querySelector("#board .index-card");
    if (!firstCard || document.querySelector(".mm-featured-wrap")) return;

    var container = firstCard.parentNode;
    var wrap = document.createElement("section");
    wrap.className = "mm-featured-wrap";

    var headHtml =
      '<div class="mm-home-section-head">' +
      '<div class="mm-home-section-title">' +
      '<span class="mm-home-section-mark" aria-hidden="true"></span>' +
      '<span class="mm-home-section-cn">精选项目</span>' +
      '<span class="mm-home-section-en">Featured</span>' +
      "</div>" +
      '<a class="mm-home-section-more" href="/portfolio/">全部作品集 →</a>' +
      "</div>";

    var cardsHtml = FEATURED_PROJECTS.map(function (p) {
      var metricsHtml = (p.metrics || [])
        .map(function (m) {
          return (
            '<div class="mm-metric-cell">' +
            '<span class="mm-metric-val' +
            (m.amber ? " mm-metric-val--amber" : "") +
            '">' +
            m.val +
            "</span>" +
            '<span class="mm-metric-label">' +
            m.label +
            "</span>" +
            "</div>"
          );
        })
        .join("");

      var tagsHtml = p.tags
        .map(function (t) {
          return "<span>" + t + "</span>";
        })
        .join("");

      return (
        '<div class="mm-featured-card">' +
        '<a class="mm-featured-media mm-tilt-target" href="' +
        p.detailUrl +
        '">' +
        '<img src="' +
        p.poster +
        '" alt="' +
        p.title +
        '">' +
        '<span class="mm-featured-badge">' +
        p.badge +
        "</span>" +
        "</a>" +
        '<div class="mm-featured-body">' +
        '<h3 class="mm-featured-title">' +
        p.title +
        "</h3>" +
        '<p class="mm-featured-sub">' +
        p.subtitle +
        "</p>" +
        '<p class="mm-featured-desc">' +
        p.desc +
        "</p>" +
        (metricsHtml
          ? '<div class="mm-metrics-strip">' + metricsHtml + "</div>"
          : "") +
        '<div class="mm-featured-tags">' +
        tagsHtml +
        "</div>" +
        '<div class="mm-featured-links">' +
        '<a class="mm-featured-link mm-featured-link--primary" href="' +
        p.detailUrl +
        '">演示与详情 →</a>' +
        '<a class="mm-featured-link" href="' +
        p.extUrl +
        '" target="_blank" rel="noopener">' +
        p.extLabel +
        ' ↗</a>' +
        "</div>" +
        "</div>" +
        "</div>"
      );
    }).join("");

    var postsHeadHtml =
      '<div class="mm-home-section-head mm-home-section-head--posts">' +
      '<div class="mm-home-section-title">' +
      '<span class="mm-home-section-mark" aria-hidden="true"></span>' +
      '<span class="mm-home-section-cn">近期记录</span>' +
      '<span class="mm-home-section-en">Recent Posts</span>' +
      "</div>" +
      '<a class="mm-home-section-more" href="/archives/">归档 →</a>' +
      "</div>";

    wrap.innerHTML = headHtml + cardsHtml + postsHeadHtml;
    container.insertBefore(wrap, firstCard);
  }

  /* 5. Editorial Date Rail + Hover Read Cue on Homepage Article Cards */
  function initPostDateRails() {
    var cards = document.querySelectorAll("#board .index-card");
    if (!cards.length) return;

    cards.forEach(function (card) {
      if (card.querySelector(".mm-card-rail")) return;

      var timeEl = card.querySelector(".index-btm time");
      var dateText = timeEl ? timeEl.textContent.trim() : "";
      var match = dateText.match(/(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);

      if (match) {
        var year = match[1];
        var mm = match[2].length === 1 ? "0" + match[2] : match[2];
        var dd = match[3].length === 1 ? "0" + match[3] : match[3];

        var rail = document.createElement("div");
        rail.className = "mm-card-rail";
        rail.setAttribute("aria-hidden", "true");
        rail.innerHTML =
          '<span class="mm-rail-md">' +
          mm +
          "." +
          dd +
          "</span>" +
          '<span class="mm-rail-year">' +
          year +
          "</span>" +
          '<span class="mm-rail-dot"></span>';

        card.classList.add("mm-has-rail");
        card.insertBefore(rail, card.firstChild);
      }

      var btm = card.querySelector(".index-btm");
      if (btm && !btm.querySelector(".mm-card-cue")) {
        var cue = document.createElement("span");
        cue.className = "mm-card-cue";
        cue.setAttribute("aria-hidden", "true");
        cue.textContent = "阅读 →";
        btm.appendChild(cue);
      }
    });
  }

  /* 6. Instant Client-Side Tag Filter Bar on Homepage */
  function initHomepageFilters() {
    if (!isHomepagePath()) return;
    var cards = Array.prototype.slice.call(
      document.querySelectorAll("#board .index-card")
    );
    if (cards.length < 3 || document.querySelector(".mm-filter-bar")) return;

    var tagCounts = {};
    var tagOrder = [];

    cards.forEach(function (card) {
      var cardTags = [];
      var links = card.querySelectorAll('.index-btm a[href*="/tags/"]');
      links.forEach(function (a) {
        var raw = (a.textContent || "").replace(/^#/, "").trim();
        if (!raw) return;
        raw.split(/[，,]/).forEach(function (part) {
          var t = part.trim();
          if (!t || cardTags.indexOf(t) !== -1) return;
          cardTags.push(t);
          if (!tagCounts[t]) {
            tagCounts[t] = 0;
            tagOrder.push(t);
          }
          tagCounts[t]++;
        });
      });
      card.setAttribute("data-mm-tags", cardTags.join("|"));
    });

    if (tagOrder.length < 2) return;

    tagOrder.sort(function (a, b) {
      return tagCounts[b] - tagCounts[a];
    });
    var visibleTags = tagOrder.slice(0, 7);

    var bar = document.createElement("div");
    bar.className = "mm-filter-bar";
    bar.setAttribute("role", "tablist");
    bar.setAttribute("aria-label", "按标签筛选文章");

    function createPill(label, key, count, active) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mm-filter-pill" + (active ? " is-active" : "");
      btn.setAttribute("data-filter", key);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
      btn.innerHTML =
        label + '<span class="mm-filter-count">' + count + "</span>";
      return btn;
    }

    bar.appendChild(createPill("全部", "__all__", cards.length, true));
    visibleTags.forEach(function (t) {
      bar.appendChild(createPill(t, t, tagCounts[t], false));
    });

    var firstCard = cards[0];
    firstCard.parentNode.insertBefore(bar, firstCard);

    bar.addEventListener("click", function (e) {
      var btn = e.target.closest(".mm-filter-pill");
      if (!btn) return;
      var key = btn.getAttribute("data-filter");

      bar.querySelectorAll(".mm-filter-pill").forEach(function (p) {
        var active = p === btn;
        p.classList.toggle("is-active", active);
        p.setAttribute("aria-pressed", active ? "true" : "false");
      });

      cards.forEach(function (card) {
        var tags = (card.getAttribute("data-mm-tags") || "").split("|");
        var show = key === "__all__" || tags.indexOf(key) !== -1;
        card.classList.remove("mm-filter-enter");
        card.style.transitionDelay = "";
        if (show) {
          card.classList.remove("mm-filter-hidden");
          card.classList.add("mm-revealed");
          if (!prefersReducedMotion) {
            void card.offsetWidth;
            card.classList.add("mm-filter-enter");
          }
        } else {
          card.classList.add("mm-filter-hidden");
        }
      });
    });
  }

  /* 7. Cursor-Following Glass Specular Sheen, Tactical Reticles & Micro-Tilt */
  function initCardGlassSheen() {
    var cards = document.querySelectorAll(
      ".index-card, .mm-featured-card, .pf-item"
    );
    cards.forEach(function (card) {
      card.classList.add("mm-sheen-card");
      if (!card.querySelector(":scope > .mm-reticle")) {
        var reticle = document.createElement("span");
        reticle.className = "mm-reticle";
        reticle.setAttribute("aria-hidden", "true");
        card.appendChild(reticle);
      }

      if (!hasFinePointer || prefersReducedMotion) return;

      var raf = null;
      card.addEventListener("pointermove", function (e) {
        if (raf) return;
        raf = window.requestAnimationFrame(function () {
          var rect = card.getBoundingClientRect();
          var x = e.clientX - rect.left;
          var y = e.clientY - rect.top;
          card.style.setProperty("--mx", x.toFixed(1) + "px");
          card.style.setProperty("--my", y.toFixed(1) + "px");
          raf = null;
        });
      });
    });

    /* Subtle 3D micro-tilt only on static preview image frames (never videos/iframes) */
    if (!hasFinePointer || prefersReducedMotion) return;
    var tiltTargets = document.querySelectorAll(
      ".mm-tilt-target, .pf-frame--tilt"
    );
    tiltTargets.forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        var rect = el.getBoundingClientRect();
        var nx = (e.clientX - rect.left) / rect.width - 0.5;
        var ny = (e.clientY - rect.top) / rect.height - 0.5;
        var rx = (-ny * 4.2).toFixed(2);
        var ry = (nx * 4.2).toFixed(2);
        el.style.transform =
          "perspective(700px) rotateX(" +
          rx +
          "deg) rotateY(" +
          ry +
          "deg) translateY(-2px)";
      });
      el.addEventListener("pointerleave", function () {
        el.style.transform = "";
      });
    });
  }

  /* 8. Subtle Magnetic Tactile Pull on Primary CTA Buttons */
  function initMagneticPills() {
    if (!hasFinePointer || prefersReducedMotion) return;
    var btns = document.querySelectorAll(".mm-magnetic, .pf-btn-primary");
    btns.forEach(function (btn) {
      btn.addEventListener("pointermove", function (e) {
        var rect = btn.getBoundingClientRect();
        var dx = ((e.clientX - rect.left) / rect.width - 0.5) * 7;
        var dy = ((e.clientY - rect.top) / rect.height - 0.5) * 5;
        btn.style.transform =
          "translate(" + dx.toFixed(1) + "px, " + (dy - 1.5).toFixed(1) + "px)";
      });
      btn.addEventListener("pointerleave", function () {
        btn.style.transform = "";
      });
    });
  }

  /* 9. Clean Lock Badge for Encrypted Posts on Homepage */
  function initEncryptedPostBadges() {
    var cards = document.querySelectorAll(".index-card");
    cards.forEach(function (card) {
      var tagLinks = card.querySelectorAll('.index-btm a[href*="/tags/"]');
      var isEncrypted = false;
      tagLinks.forEach(function (a) {
        if (a.textContent && a.textContent.indexOf("加密") !== -1) {
          isEncrypted = true;
        }
      });
      if (!isEncrypted) return;

      card.classList.add("mm-encrypted-card");
      var excerpt = card.querySelector(".index-excerpt");
      if (excerpt && !excerpt.textContent.trim()) {
        var pill = document.createElement("div");
        pill.className = "mm-encrypted-pill";
        pill.innerHTML =
          '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<rect x="5" y="11" width="14" height="10" rx="2"></rect>' +
          '<path d="M8 11V7a4 4 0 0 1 8 0v4"></path>' +
          "</svg>" +
          "<span>私密文章 · 需输入密码查看</span>";
        excerpt.replaceWith(pill);
      }
    });
  }

  /* 10. Gentle Scroll-Triggered Reveal */
  function initScrollReveal() {
    var targets = document.querySelectorAll(
      ".index-card, .pf-item, .mm-featured-card"
    );
    if (!targets.length) return;
    if (prefersReducedMotion || !("IntersectionObserver" in window)) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var el = entry.target;
            el.classList.add("mm-revealed");
            observer.unobserve(el);
            /* Drop the stagger delay once shown, so hover transitions are not delayed too */
            setTimeout(function () {
              el.style.transitionDelay = "";
            }, 600);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px 80px 0px" }
    );

    targets.forEach(function (el, idx) {
      el.classList.add("mm-reveal");
      el.style.transitionDelay = Math.min(idx % 3, 2) * 40 + "ms";
      observer.observe(el);
    });
  }

  /* 11. Article Reading Progress Bar */
  function initReadProgress() {
    if (!document.querySelector(".post-content")) return;

    var bar = document.createElement("div");
    bar.className = "mm-read-progress";
    bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);

    var ticking = false;
    function update() {
      var scrollTop = window.scrollY || document.documentElement.scrollTop;
      var docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      var ratio =
        docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;
      bar.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
      ticking = false;
    }

    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
    update();
  }

  /* 12. Minimalist Black-Cat Silhouette Peeking on Back-to-Top Button */
  function initCatBackToTop() {
    var btn = document.getElementById("scroll-top-button");
    if (!btn || btn.querySelector(".mm-cat-peek")) return;

    var svgNS = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("class", "mm-cat-peek");
    svg.setAttribute("viewBox", "0 0 36 24");
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML =
      '<path class="mm-cat-ear-l" d="M7 16 L5 4 L15 11 Z" fill="#1b2028"/>' +
      '<path class="mm-cat-ear-r" d="M29 16 L31 4 L21 11 Z" fill="#1b2028"/>' +
      '<path d="M6 24 C6 13, 12 9, 18 9 C24 9, 30 13, 30 24 Z" fill="#1b2028"/>' +
      '<circle cx="13.5" cy="17" r="1.9" fill="#e8ecf1"/>' +
      '<circle cx="22.5" cy="17" r="1.9" fill="#e8ecf1"/>' +
      '<circle cx="13.7" cy="17" r="0.95" fill="#d9893d"/>' +
      '<circle cx="22.7" cy="17" r="0.95" fill="#d9893d"/>';
    btn.appendChild(svg);
  }

  /* 13. Restrained Ambient Motes on Hero Banner Only */
  function initBannerAmbient() {
    if (prefersReducedMotion) return;
    var banner = document.getElementById("banner");
    if (!banner || banner.querySelector(".mm-ambient-canvas")) return;

    var canvas = document.createElement("canvas");
    canvas.className = "mm-ambient-canvas";
    canvas.setAttribute("aria-hidden", "true");
    banner.appendChild(canvas);

    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var width = 0;
    var height = 0;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var particles = [];
    var isVisible = true;
    var rafId = null;

    function resize() {
      width = banner.clientWidth;
      height = banner.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function createParticles() {
      var count = width < 768 ? 10 : 18;
      particles = [];
      for (var i = 0; i < count; i++) {
        var isPetal = i % 3 === 0;
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: isPetal ? 2.5 + Math.random() * 2.2 : 1.1 + Math.random() * 1.5,
          vx: -0.14 - Math.random() * 0.22,
          vy: 0.16 + Math.random() * 0.26,
          phase: Math.random() * Math.PI * 2,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.012,
          alpha: isPetal
            ? 0.22 + Math.random() * 0.2
            : 0.16 + Math.random() * 0.22,
          isPetal: isPetal
        });
      }
    }

    function draw() {
      if (!isVisible) {
        rafId = null;
        return;
      }
      ctx.clearRect(0, 0, width, height);

      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.phase += 0.012;
        p.x += p.vx + Math.sin(p.phase) * 0.16;
        p.y += p.vy;
        p.rot += p.vrot;

        if (p.y > height + 12) {
          p.y = -10;
          p.x = Math.random() * width;
        }
        if (p.x < -12) {
          p.x = width + 10;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);

        if (p.isPetal) {
          ctx.fillStyle = "rgba(232, 244, 248, " + p.alpha + ")";
          ctx.beginPath();
          ctx.ellipse(0, 0, p.r * 1.35, p.r * 0.65, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = "rgba(246, 248, 250, " + p.alpha + ")";
          ctx.beginPath();
          ctx.arc(0, 0, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(draw);
    }

    resize();
    createParticles();

    window.addEventListener("resize", function () {
      resize();
      createParticles();
    });

    if ("IntersectionObserver" in window) {
      var bannerObs = new IntersectionObserver(
        function (entries) {
          isVisible = entries[0] && entries[0].isIntersecting;
          if (isVisible && !rafId) {
            draw();
          }
        },
        { threshold: 0.02 }
      );
      bannerObs.observe(banner);
    }

    draw();
  }

  /* Portfolio video cover: load the player only when the cover is clicked */
  function initVideoCovers() {
    document.querySelectorAll(".pf-cover[data-player]").forEach(function (cover) {
      cover.addEventListener("click", function (e) {
        if (e.ctrlKey || e.metaKey || e.shiftKey) return;
        e.preventDefault();
        var frame = document.createElement("iframe");
        frame.src = cover.getAttribute("data-player");
        frame.title = cover.getAttribute("data-title") || "";
        frame.allow = "autoplay; fullscreen";
        frame.allowFullscreen = true;
        frame.setAttribute("scrolling", "no");
        cover.replaceWith(frame);
        frame.focus();
      });
    });
  }

  function boot() {
    initNavHighlights();
    initIndustrialChrome();
    initHomepageHero();
    initHeroSlideshow();
    initFeaturedProjects();
    initPostDateRails();
    initHomepageFilters();
    initEncryptedPostBadges();
    initCardGlassSheen();
    initMagneticPills();
    initScrollReveal();
    initReadProgress();
    initCatBackToTop();
    initBannerAmbient();
    initVideoCovers();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
