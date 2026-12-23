/* Momoe's Blog — behaviour on top of the Fluid theme.
   Page content is rendered at build time (layout-overrides/ and
   source/_data/home.yml); this file only adds interaction. */
(function () {
  "use strict";

  var prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasFinePointer =
    window.matchMedia && window.matchMedia("(pointer: fine)").matches;

  /* Home page artwork. Leave `source` empty when there is no page to link to. */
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

  function currentPath() {
    return window.location.pathname.replace(/index\.html$/, "");
  }

  function icon(paths) {
    return (
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      paths +
      "</svg>"
    );
  }

  /* Current page in the nav, brand mark, and the search shortcut */
  function initNav() {
    var path = currentPath();
    document.querySelectorAll("#navbar .navbar-nav .nav-link").forEach(function (link) {
      var href = link.getAttribute("href");
      if (!href || href === "javascript:;") return;
      var active =
        href === "/"
          ? path === "/" || path.indexOf("/page/") === 0
          : path.indexOf(href) === 0;
      if (active) {
        link.classList.add("mm-nav-active");
        link.setAttribute("aria-current", "page");
      }
    });

    var brand = document.querySelector("#navbar .navbar-brand");
    if (brand) {
      var mark = document.createElement("span");
      mark.className = "mm-brand-mark";
      mark.setAttribute("aria-hidden", "true");
      brand.insertBefore(mark, brand.firstChild);
      var strong = brand.querySelector("strong");
      if (strong && strong.textContent.trim() === "Momoe.") {
        strong.innerHTML = 'Momoe<span class="mm-brand-dot">.</span>';
      }
    }

    var searchLink = document.querySelector("#search-btn .nav-link");
    var modal = document.getElementById("modalSearch");
    if (!searchLink || !modal) return;

    var kbd = document.createElement("span");
    kbd.className = "mm-kbd-hint";
    kbd.setAttribute("aria-hidden", "true");
    kbd.textContent = "/";
    searchLink.appendChild(kbd);

    document.addEventListener("keydown", function (e) {
      var t = e.target || {};
      var typing =
        t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable;
      var plain = !e.ctrlKey && !e.metaKey && !e.altKey;
      var wanted =
        ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") ||
        (!typing && plain && e.key === "/");
      if (!wanted) return;
      e.preventDefault();
      if (window.jQuery) window.jQuery(modal).modal("show");
      else searchLink.click();
      setTimeout(function () {
        var input = document.getElementById("local-search-input");
        if (input) input.focus();
      }, 220);
    });
  }

  /* Slide the nav away while reading down, bring it back on the way up */
  function initNavAutoHide() {
    var nav = document.getElementById("navbar");
    if (!nav) return;
    var root = document.documentElement;
    var last = window.scrollY;
    window.addEventListener(
      "scroll",
      function () {
        var y = window.scrollY;
        if (y < 320 || nav.classList.contains("navbar-col-show")) {
          root.classList.remove("mm-nav-away");
          last = y;
          return;
        }
        if (Math.abs(y - last) < 8) return;
        root.classList.toggle("mm-nav-away", y > last);
        last = y;
      },
      { passive: true }
    );
  }

  /* Home page slideshow */
  function initSlideshow() {
    var banner = document.querySelector(".banner--home");
    if (!banner || HERO_SLIDES.length < 2) return;

    var front = document.createElement("div");
    var back = document.createElement("div");
    front.className = "mm-slide-layer is-active";
    back.className = "mm-slide-layer";
    banner.insertBefore(back, banner.firstChild);
    banner.insertBefore(front, banner.firstChild);

    var hud = document.createElement("div");
    hud.className = "mm-slide-hud";
    hud.innerHTML =
      '<a class="mm-slide-credit" target="_blank" rel="noopener noreferrer"></a>' +
      '<div class="mm-slide-controls">' +
      '<button type="button" class="mm-slide-btn" data-step="-1" aria-label="上一张插画">' +
      icon('<path d="M15 5l-7 7 7 7"/>') +
      "</button>" +
      '<button type="button" class="mm-slide-btn" data-toggle-play></button>' +
      '<button type="button" class="mm-slide-btn" data-step="1" aria-label="下一张插画">' +
      icon('<path d="M9 5l7 7-7 7"/>') +
      "</button>" +
      "</div>";
    banner.appendChild(hud);

    var credit = hud.querySelector(".mm-slide-credit");
    var playBtn = hud.querySelector("[data-toggle-play]");
    var index = 0;
    var request = 0;
    var paused = prefersReducedMotion;
    var inView = true;
    var timer = null;
    var INTERVAL_MS = 12000;

    function slideAt(i) {
      return HERO_SLIDES[(i + HERO_SLIDES.length) % HERO_SLIDES.length];
    }

    function preload(i) {
      new Image().src = slideAt(i).src;
    }

    function paint(layer, slide) {
      layer.style.backgroundImage = 'url("' + slide.src + '")';
      layer.style.backgroundPosition = slide.pos || "center 32%";
      layer.classList.remove("is-kenburns");
      if (!prefersReducedMotion) {
        void layer.offsetWidth;
        layer.classList.add("is-kenburns");
      }
    }

    function updateHud() {
      var s = HERO_SLIDES[index];
      if (s.source) {
        credit.href = s.source;
        credit.textContent = s.title + " / " + s.artist;
        credit.setAttribute("aria-label", "插画原作：" + credit.textContent);
      } else {
        credit.removeAttribute("href");
        credit.removeAttribute("aria-label");
        credit.textContent = s.title;
      }
    }

    function updatePlayBtn() {
      playBtn.setAttribute("aria-label", paused ? "继续轮播" : "暂停轮播");
      playBtn.innerHTML = paused
        ? icon('<path d="M8 5l11 7-11 7z" fill="currentColor"/>')
        : icon('<path d="M9 5v14M15 5v14"/>');
    }

    function goTo(i) {
      var target = (i + HERO_SLIDES.length) % HERO_SLIDES.length;
      var id = ++request;
      var loader = new Image();
      loader.onload = function () {
        if (id !== request) return; /* a newer click won */
        paint(back, HERO_SLIDES[target]);
        back.classList.add("is-active");
        front.classList.remove("is-active");
        var swap = front;
        front = back;
        back = swap;
        index = target;
        updateHud();
        preload(index + 1);
      };
      loader.src = HERO_SLIDES[target].src;
    }

    function schedule() {
      clearInterval(timer);
      timer = null;
      if (paused || !inView || document.hidden) return;
      timer = setInterval(function () {
        goTo(index + 1);
      }, INTERVAL_MS);
    }

    paint(front, HERO_SLIDES[0]);
    updateHud();
    updatePlayBtn();
    schedule();

    /* Fetch the next picture only after the page itself has finished loading */
    function preloadLater() {
      setTimeout(function () {
        preload(1);
      }, 2500);
    }
    if (document.readyState === "complete") preloadLater();
    else window.addEventListener("load", preloadLater);

    hud.addEventListener("click", function (e) {
      var btn = e.target.closest("button");
      if (!btn) return;
      if (btn === playBtn) {
        paused = !paused;
        updatePlayBtn();
      } else {
        goTo(index + Number(btn.getAttribute("data-step")));
      }
      schedule();
    });

    /* Swipe on touch screens */
    var startX = null;
    var startY = null;
    banner.addEventListener(
      "touchstart",
      function (e) {
        startX = e.touches.length === 1 ? e.touches[0].clientX : null;
        startY = startX === null ? null : e.touches[0].clientY;
      },
      { passive: true }
    );
    banner.addEventListener(
      "touchend",
      function (e) {
        if (startX === null) return;
        var dx = e.changedTouches[0].clientX - startX;
        var dy = e.changedTouches[0].clientY - startY;
        startX = null;
        if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
        goTo(index + (dx < 0 ? 1 : -1));
        schedule();
      },
      { passive: true }
    );

    document.addEventListener("visibilitychange", schedule);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(
        function (entries) {
          inView = entries[entries.length - 1].isIntersecting;
          schedule();
        },
        { threshold: 0.05 }
      ).observe(banner);
    }
  }

  /* Tag filter above the post list */
  function initPostFilter() {
    var bar = document.querySelector(".mm-filter-bar");
    var posts = Array.prototype.slice.call(document.querySelectorAll(".mm-post"));
    if (!bar || !posts.length) return;
    bar.hidden = false;
    var root = document.documentElement;
    var key = "";
    var run = 0;

    function apply() {
      posts.forEach(function (post) {
        var tags = (post.getAttribute("data-tags") || "").split("|");
        post.hidden = Boolean(key) && tags.indexOf(key) === -1;
      });
    }

    function nameRows(on) {
      root.classList.toggle("mm-filtering", on);
      posts.forEach(function (post, i) {
        post.style.viewTransitionName = on ? "post-" + i : "";
      });
    }

    bar.addEventListener("click", function (e) {
      var btn = e.target.closest(".mm-filter-pill");
      if (!btn || btn.classList.contains("is-active")) return;
      key = btn.getAttribute("data-filter");
      bar.querySelectorAll(".mm-filter-pill").forEach(function (pill) {
        var on = pill === btn;
        pill.classList.toggle("is-active", on);
        pill.setAttribute("aria-pressed", String(on));
      });

      if (!document.startViewTransition || prefersReducedMotion) {
        apply();
        return;
      }
      /* A quick second click replaces the running transition; only the
         latest one may clean up. */
      var id = ++run;
      nameRows(true);
      var applied = false;
      var transition = document.startViewTransition(function () {
        applied = true;
        apply();
      });
      transition.ready.catch(function () {});
      /* Never let a stalled frame hold back the result */
      setTimeout(function () {
        if (applied) return;
        apply();
        transition.skipTransition();
      }, 250);
      transition.finished.finally(function () {
        if (id === run) nameRows(false);
      });
    });
  }

  /* Portfolio tabs: mark the project on screen and keep its tab visible */
  function initPortfolioTabs() {
    var bar = document.querySelector(".pf-tabs");
    if (!bar) return;
    var links = Array.prototype.slice.call(bar.querySelectorAll("a"));
    var items = links.map(function (link) {
      return document.getElementById(link.getAttribute("href").slice(1));
    });
    var current = -1;

    function update() {
      var line = window.innerHeight * 0.35;
      var next = -1;
      items.forEach(function (item, i) {
        if (item && item.getBoundingClientRect().top <= line) next = i;
      });
      /* The last project is too short to reach that line */
      var bottom = document.documentElement.scrollHeight - window.innerHeight;
      if (window.scrollY > 0 && window.scrollY >= bottom - 4) next = items.length - 1;
      if (next === current) return;
      current = next;
      links.forEach(function (link, i) {
        if (i === next) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
      if (next < 0) return;
      bar.scrollTo({
        left: links[next].offsetLeft - (bar.clientWidth - links[next].offsetWidth) / 2,
        behavior: prefersReducedMotion ? "auto" : "smooth"
      });
    }

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  /* Video covers: load the player only when the cover is clicked */
  function initVideoCovers() {
    document.querySelectorAll(".pf-cover").forEach(function (cover) {
      cover.addEventListener("click", function (e) {
        if (e.ctrlKey || e.metaKey || e.shiftKey) return;
        e.preventDefault();
        var player;
        if (cover.dataset.video) {
          player = document.createElement("video");
          player.src = cover.dataset.video;
          player.controls = true;
          player.autoplay = true;
          player.tabIndex = 0;
        } else {
          player = document.createElement("iframe");
          player.src = cover.dataset.player;
          player.allow = "autoplay; fullscreen";
          player.allowFullscreen = true;
          player.setAttribute("scrolling", "no");
        }
        player.title = cover.dataset.title || "";
        cover.replaceWith(player);
        player.focus();
      });
    });
  }

  /* Primary buttons lean slightly towards the pointer */
  function initMagneticButtons() {
    if (!hasFinePointer || prefersReducedMotion) return;
    document.querySelectorAll(".mm-hero-btn--primary, .pf-btn--primary").forEach(function (btn) {
      btn.addEventListener("pointermove", function (e) {
        var rect = btn.getBoundingClientRect();
        var dx = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
        var dy = ((e.clientY - rect.top) / rect.height - 0.5) * 4;
        btn.style.transform = "translate(" + dx.toFixed(1) + "px, " + dy.toFixed(1) + "px)";
      });
      btn.addEventListener("pointerleave", function () {
        btn.style.transform = "";
      });
    });
  }

  /* Projects fade in once as they come into view */
  function initReveal() {
    if (prefersReducedMotion || !("IntersectionObserver" in window)) return;
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("mm-revealed");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px 120px 0px" }
    );
    document.querySelectorAll(".mm-reveal-block, .pf-item").forEach(function (el) {
      /* Anything already on screen stays put */
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      el.classList.add("mm-reveal");
      observer.observe(el);
    });
  }

  /* Article reading progress */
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

  /* The cat on the back-to-top button */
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

  /* Slow drifting motes over the banner; stops when it is off screen */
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

  function boot() {
    initNav();
    initNavAutoHide();
    initSlideshow();
    initPostFilter();
    initPortfolioTabs();
    initVideoCovers();
    initMagneticButtons();
    initReveal();
    initReadProgress();
    initCatBackToTop();
    initBannerAmbient();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
