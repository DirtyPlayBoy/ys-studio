(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  const header = document.getElementById("header");
  const burger = document.getElementById("burger");
  const nav = document.getElementById("nav");
  const year = document.getElementById("year");
  const heroContent = document.querySelector(".hero-content");
  const heroNails = document.getElementById("heroNails");
  const progress = document.getElementById("scrollProgress");
  const floatBook = document.querySelector(".float-book");

  if (year) year.textContent = String(new Date().getFullYear());

  document.body.classList.add("is-ready");


  /* Scroll: header, progress, hero fade — rAF throttled */
  let scrollRaf = 0;
  const onScroll = () => {
    if (scrollRaf) return;
    scrollRaf = requestAnimationFrame(() => {
      scrollRaf = 0;
      const y = window.scrollY;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      header?.classList.toggle("is-scrolled", y > 24);

      if (progress && docH > 0) {
        progress.style.width = `${Math.min(100, (y / docH) * 100)}%`;
      }

      if (!reduced && heroContent) {
        if (y < 8) {
          heroContent.style.transform = "";
          heroContent.style.opacity = "";
        } else {
          const p = Math.min(1, y / (window.innerHeight * 0.85));
          heroContent.style.transform = `translate3d(0, ${y * 0.08}px, 0)`;
          heroContent.style.opacity = String(Math.max(0, 1 - p * 1.25));
        }
      }
    });
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* Mobile nav */
  burger?.addEventListener("click", () => {
    const open = !nav?.classList.contains("is-open");
    nav?.classList.toggle("is-open", open);
    burger.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("nav-open", open);
    document.body.style.overflow = open ? "hidden" : "";
  });

  nav?.querySelectorAll("a[href]").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      burger?.classList.remove("is-open");
      burger?.setAttribute("aria-expanded", "false");
      document.body.classList.remove("nav-open");
      document.body.style.overflow = "";
    });
  });

  /* Service tiles -> portfolio filter */
  document.querySelectorAll("[data-works-filter]").forEach((link) => {
    link.addEventListener("click", () => {
      const filter = link.getAttribute("data-works-filter");
      if (!filter) return;
      requestAnimationFrame(() => {
        const tab = document.querySelector('.tab[data-filter="' + filter + '"]');
        tab?.click();
      });
    });
  });

  /* Portfolio filter */
  const tabs = document.querySelectorAll(".tab");
  const items = document.querySelectorAll(".work-item");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.getAttribute("data-filter") || "all";
      tabs.forEach((t) => {
        t.classList.toggle("is-active", t === tab);
        t.setAttribute("aria-selected", String(t === tab));
      });
      let shown = 0;
      items.forEach((item) => {
        const cat = item.getAttribute("data-cat");
        const show = filter === "all" || cat === filter;
        item.classList.toggle("is-hidden", !show);
        if (show && !reduced) {
          item.style.animation = "none";
          void item.offsetWidth;
          item.style.animation = `workIn 0.55s cubic-bezier(0.22, 1, 0.36, 1) ${Math.min(shown * 0.045, 0.3)}s both`;
          shown += 1;
        }
      });
    });
  });

  /* Services price catalog tabs */
  const priceTabs = document.querySelectorAll("[data-price-tab]");
  const pricePanels = document.querySelectorAll("[data-price-panel]");

  priceTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const id = tab.getAttribute("data-price-tab");
      if (!id) return;
      priceTabs.forEach((t) => {
        const on = t === tab;
        t.classList.toggle("is-active", on);
        t.setAttribute("aria-selected", String(on));
      });
      pricePanels.forEach((panel) => {
        const on = panel.getAttribute("data-price-panel") === id;
        panel.classList.toggle("is-active", on);
        panel.hidden = !on;
        if (on && !reduced) {
          panel.style.animation = "none";
          void panel.offsetWidth;
          panel.style.animation = "";
          panel.querySelectorAll(".price-card").forEach((card, i) => {
            card.style.animation = "none";
            void card.offsetWidth;
            card.style.animation = "";
            card.style.animationDelay = `${Math.min(i, 7) * 0.04}s`;
          });
        }
      });
    });
  });

  /* Mark media for clip reveal */
  document
    .querySelectorAll(
      ".service-visual, .about-img, .training-visual, .vacancies-visual, .work-item"
    )
    .forEach((el) => el.classList.add("media-reveal"));


  /* serviceTiles stagger */
  document.querySelectorAll(".service-grid .reveal").forEach((el, i) => {
    el.style.setProperty("--d", `${(i % 6) * 0.08}s`);
  });
  document.querySelectorAll(".podology-grid .reveal, .courses .reveal").forEach((el, i) => {
    el.style.setProperty("--d", `${(i % 6) * 0.07}s`);
  });

  /* Reveal + draw accents */
  const reveals = document.querySelectorAll(".reveal");
  const drawables = document.querySelectorAll(".section-head, .promo-block, .course, .training-copy, .about-copy");

  const markDrawn = (el) => {
    el.classList.add("is-drawn");
    el.classList.add("is-in");
  };

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          el.classList.add("is-in");
          el.querySelectorAll(".media-reveal").forEach((m) => m.classList.add("is-shown"));
          if (el.classList.contains("media-reveal")) el.classList.add("is-shown");
          io.unobserve(el);
        });
      },
      { threshold: 0.08, rootMargin: "80px 0px" }
    );

    reveals.forEach((el, i) => {
      el.style.setProperty("--d", `${(i % 6) * 0.07}s`);
      io.observe(el);
    });
    document.querySelectorAll(".media-reveal").forEach((el) => io.observe(el));

    const drawIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          markDrawn(entry.target);
          drawIo.unobserve(entry.target);
        });
      },
      { threshold: 0.05, rootMargin: "120px 0px" }
    );
    drawables.forEach((el) => drawIo.observe(el));

    const syncVisible = () => {
      const vh = window.innerHeight;
      drawables.forEach((el) => {
        if (el.classList.contains("is-drawn")) return;
        const r = el.getBoundingClientRect();
        if (r.top < vh * 0.95 && r.bottom > 40) {
          markDrawn(el);
          drawIo.unobserve(el);
        }
      });
    };

    requestAnimationFrame(syncVisible);
    window.addEventListener("scroll", syncVisible, { passive: true });
    setTimeout(syncVisible, 400);
    setTimeout(() => {
      drawables.forEach((el) => {
        if (!el.classList.contains("is-drawn")) markDrawn(el);
      });
    }, 2500);
  } else {
    reveals.forEach((el) => el.classList.add("is-in"));
    document.querySelectorAll(".media-reveal").forEach((el) => el.classList.add("is-shown"));
    drawables.forEach(markDrawn);
  }

  /* Float CTA nudge after idle */
  if (floatBook && !reduced) {
    let idle;
    const arm = () => {
      floatBook.classList.remove("is-nudge");
      clearTimeout(idle);
      idle = setTimeout(() => floatBook.classList.add("is-nudge"), 6500);
    };
    ["scroll", "pointerdown", "keydown"].forEach((ev) =>
      window.addEventListener(ev, arm, { passive: true })
    );
    arm();
  }

  /* Yandex Maps reviews */
  let reviewsBooted = false;
  const initYandexReviews = () => {
    const root = document.querySelector("[data-reviews-root]");
    if (!root || reviewsBooted) return;
    reviewsBooted = true;

    const grid = document.getElementById("reviewsGrid");
    const empty = document.getElementById("reviewsEmpty");
    const moreWrap = document.getElementById("reviewsMoreWrap");
    const moreBtn = document.getElementById("reviewsMore");
    const countEl = document.getElementById("reviewsCount");
    const aspectsEl = document.getElementById("reviewsAspects");
    const searchInput = document.getElementById("reviewsSearch");
    const sortSelect = document.getElementById("reviewsSort");
    const topicFilters = document.getElementById("reviewsTopicFilters");
    const ratingFilters = document.getElementById("reviewsRatingFilters");
    const resetBtn = document.getElementById("reviewsReset");

    const TOPIC_LABELS = {
      nails: "Маникюр",
      pedicure: "Педикюр",
      podology: "Подология",
      brows: "Брови",
      lashes: "Ресницы",
      massage: "Массаж",
      atmosphere: "Атмосфера",
      staff: "Персонал",
      general: "Общее",
    };

    const PAGE_SIZE = 4;
    const state = {
      topic: "all",
      rating: "all",
      sort: "newest",
      query: "",
      visible: PAGE_SIZE,
      reviews: [],
      filtered: [],
      metaReviewsCount: 0,
    };

    const escapeHtml = (str) =>
      String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");

    const stars = (n) => {
      const v = Math.max(0, Math.min(5, Number(n) || 0));
      return "★".repeat(v) + "☆".repeat(5 - v);
    };

    const formatDate = (iso) => {
      if (!iso) return "";
      const d = new Date(iso);
      if (Number.isNaN(d.getTime())) return "";
      return d.toLocaleDateString("ru-RU", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
    };

    const initial = (name) => (name || "?").trim().charAt(0).toUpperCase();

    const applyFilters = () => {
      const q = state.query.trim().toLowerCase();
      let list = state.reviews.slice();

      if (state.topic !== "all") {
        list = list.filter((r) => (r.topics || []).includes(state.topic));
      }

      if (state.rating === "5") list = list.filter((r) => r.rating === 5);
      else if (state.rating === "4") list = list.filter((r) => r.rating >= 4);
      else if (state.rating === "low")
        list = list.filter((r) => r.rating > 0 && r.rating <= 3);
      else if (state.rating === "photo")
        list = list.filter((r) => (r.photos || []).length > 0);

      if (q) {
        list = list.filter((r) => {
          const hay = [
            r.author,
            r.text,
            r.level,
            ...(r.topics || []).map((t) => TOPIC_LABELS[t] || t),
          ]
            .join(" ")
            .toLowerCase();
          return hay.includes(q);
        });
      }

      list.sort((a, b) => {
        const da = new Date(a.date || 0).getTime();
        const db = new Date(b.date || 0).getTime();
        if (state.sort === "oldest") return da - db;
        if (state.sort === "rating-desc")
          return (b.rating || 0) - (a.rating || 0) || db - da;
        if (state.sort === "rating-asc")
          return (a.rating || 0) - (b.rating || 0) || db - da;
        if (state.sort === "longest")
          return (b.text || "").length - (a.text || "").length;
        return db - da;
      });

      state.filtered = list;
      state.visible = PAGE_SIZE;
      render();
    };

    const renderAspects = (aspects) => {
      if (!aspectsEl) return;
      const top = (aspects || []).slice(0, 4);
      aspectsEl.innerHTML = top
        .map(
          (a) => `
        <div class="reviews-aspect" role="listitem">
          <div class="reviews-aspect-top">
            <span>${escapeHtml(a.name)}</span>
            <span>${a.positivePct}%</span>
          </div>
          <div class="reviews-aspect-bar" aria-hidden="true"><i style="width:${Math.min(100, a.positivePct)}%"></i></div>
          <div class="reviews-aspect-count">${a.count} упоминаний</div>
        </div>`
        )
        .join("");
    };

    const cardHtml = (r, idx) => {
      const long = (r.text || "").length > 180;
      const topics = (r.topics || [])
        .filter((t) => t !== "general")
        .slice(0, 4)
        .map(
          (t) =>
            `<span class="review-topic">${escapeHtml(TOPIC_LABELS[t] || t)}</span>`
        )
        .join("");

      const photoList = (r.photos || []).slice(0, 3);
      const photos = photoList
        .map((src, i) => {
          const full = String(src).replace(/\/M$/, "/XXXL");
          return `
          <button type="button" class="review-photo" data-lightbox-open data-full="${escapeHtml(full)}" aria-label="Открыть фото ${i + 1} из ${photoList.length}">
            <img src="${escapeHtml(src)}" alt="Фото из отзыва" loading="lazy" />
          </button>`;
        })
        .join("");

      const avatar = r.avatar
        ? `<img class="review-avatar" src="${escapeHtml(r.avatar)}" alt="" width="44" height="44" loading="lazy" />`
        : `<span class="review-avatar is-fallback" aria-hidden="true">${escapeHtml(initial(r.author))}</span>`;

      const level = r.level
        ? `<span>${escapeHtml(r.level)}</span>`
        : "";

      const reply = r.reply
        ? `<div class="review-reply"><strong>Ответ студии</strong><p>${escapeHtml(r.reply.text)}</p></div>`
        : "";

      const toggle = long
        ? `<button type="button" class="review-toggle" data-expand>Читать полностью</button>`
        : "";

      const topicsBlock = topics
        ? `<div class="review-topics">${topics}</div>`
        : "";
      const photosBlock = photos
        ? `<div class="review-photos">${photos}</div>`
        : "";

      return `
        <article class="review is-entering" style="animation-delay:${Math.min(idx, 7) * 0.05}s">
          <div class="review-head">
            ${avatar}
            <div class="review-author">
              <strong>${escapeHtml(r.author)}</strong>
              ${level}
            </div>
          </div>
          <div class="review-meta">
            <div class="stars" aria-label="${r.rating} из 5">${stars(r.rating)}</div>
            <time class="review-date" datetime="${escapeHtml(r.date)}">${escapeHtml(formatDate(r.date))}</time>
          </div>
          <div class="review-body${long ? " is-collapsed" : ""}" data-review-body>
            <p>${escapeHtml(r.text)}</p>
            ${toggle}
          </div>
          ${topicsBlock}
          ${photosBlock}
          ${reply}
          <a class="review-link" href="${escapeHtml(r.url)}" target="_blank" rel="noopener">Отзыв на Яндекс Картах</a>
        </article>`;
    };

    const render = () => {
      if (!grid) return;
      const total = state.filtered.length;
      const slice = state.filtered.slice(0, state.visible);

      grid.innerHTML = slice.map((r, i) => cardHtml(r, i)).join("");

      if (countEl) {
        const shown = slice.length;
        countEl.textContent = total
          ? `Показано ${shown} из ${total} · на Картах всего ${state.metaReviewsCount || total}`
          : "Ничего не найдено";
      }

      if (empty) empty.hidden = total > 0;
      if (moreWrap) moreWrap.hidden = !(total > state.visible);
      root.classList.remove("is-loading");
    };

    const lightbox = document.getElementById("reviewLightbox");
    const lightboxImg = document.getElementById("reviewLightboxImg");
    const lightboxCaption = document.getElementById("reviewLightboxCaption");
    const lightboxDialog = lightbox?.querySelector(".review-lightbox-dialog");
    const lightboxPrev = lightbox?.querySelector("[data-lightbox-prev]");
    const lightboxNext = lightbox?.querySelector("[data-lightbox-next]");
    const lightboxState = { items: [], index: 0, lastFocus: null };

    const syncLightboxNav = () => {
      const multi = lightboxState.items.length > 1;
      if (lightboxPrev) lightboxPrev.hidden = !multi;
      if (lightboxNext) lightboxNext.hidden = !multi;
      if (lightboxCaption) {
        lightboxCaption.textContent = multi
          ? `${lightboxState.index + 1} / ${lightboxState.items.length}`
          : "";
      }
    };

    const showLightboxImage = () => {
      const src = lightboxState.items[lightboxState.index];
      if (!lightboxImg || !src) return;
      lightboxImg.src = src;
      lightboxImg.alt = `Фото из отзыва ${lightboxState.index + 1}`;
      syncLightboxNav();
    };

    const openLightbox = (items, index) => {
      if (!lightbox || !items.length) return;
      lightboxState.items = items;
      lightboxState.index = Math.max(0, Math.min(index, items.length - 1));
      lightboxState.lastFocus = document.activeElement;
      lightbox.hidden = false;
      requestAnimationFrame(() => lightbox.classList.add("is-open"));
      document.body.classList.add("is-lightbox-open");
      showLightboxImage();
      (lightboxDialog || lightbox.querySelector("[data-lightbox-close]"))?.focus();
    };

    const closeLightbox = () => {
      if (!lightbox || lightbox.hidden) return;
      lightbox.classList.remove("is-open");
      document.body.classList.remove("is-lightbox-open");
      const finish = () => {
        if (lightbox.classList.contains("is-open")) return;
        lightbox.hidden = true;
        if (lightboxImg) lightboxImg.removeAttribute("src");
        lightboxState.items = [];
        lightboxState.index = 0;
        if (
          lightboxState.lastFocus &&
          typeof lightboxState.lastFocus.focus === "function"
        ) {
          lightboxState.lastFocus.focus();
        }
        lightboxState.lastFocus = null;
      };
      if (reduced) finish();
      else setTimeout(finish, 280);
    };

    const stepLightbox = (delta) => {
      const total = lightboxState.items.length;
      if (total < 2) return;
      lightboxState.index = (lightboxState.index + delta + total) % total;
      showLightboxImage();
    };

    grid?.addEventListener("click", (e) => {
      const photoBtn = e.target.closest("[data-lightbox-open]");
      if (photoBtn) {
        const group = photoBtn.closest(".review-photos");
        const items = group
          ? [...group.querySelectorAll("[data-lightbox-open]")]
              .map((el) => el.getAttribute("data-full"))
              .filter(Boolean)
          : [photoBtn.getAttribute("data-full")].filter(Boolean);
        const index = Math.max(
          0,
          items.indexOf(photoBtn.getAttribute("data-full"))
        );
        openLightbox(items, index);
        return;
      }

      const btn = e.target.closest("[data-expand]");
      if (!btn) return;
      const body = btn.closest("[data-review-body]");
      if (!body) return;
      const collapsed = body.classList.toggle("is-collapsed");
      btn.textContent = collapsed ? "Читать полностью" : "Свернуть";
    });

    lightbox?.addEventListener("click", (e) => {
      if (e.target.closest("[data-lightbox-close]")) {
        closeLightbox();
        return;
      }
      if (e.target.closest("[data-lightbox-prev]")) {
        stepLightbox(-1);
        return;
      }
      if (e.target.closest("[data-lightbox-next]")) {
        stepLightbox(1);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (!lightbox || lightbox.hidden) return;
      if (e.key === "Escape") {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepLightbox(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        stepLightbox(1);
      }
    });

    let touchX = null;
    lightbox?.addEventListener(
      "touchstart",
      (e) => {
        touchX = e.changedTouches[0]?.clientX ?? null;
      },
      { passive: true }
    );
    lightbox?.addEventListener(
      "touchend",
      (e) => {
        if (touchX == null) return;
        const dx = (e.changedTouches[0]?.clientX ?? touchX) - touchX;
        touchX = null;
        if (Math.abs(dx) < 48) return;
        stepLightbox(dx > 0 ? -1 : 1);
      },
      { passive: true }
    );

    topicFilters?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-topic]");
      if (!btn) return;
      state.topic = btn.getAttribute("data-topic") || "all";
      topicFilters.querySelectorAll("[data-topic]").forEach((el) => {
        const on = el === btn;
        el.classList.toggle("is-active", on);
        el.setAttribute("aria-selected", String(on));
      });
      applyFilters();
    });

    ratingFilters?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-rating]");
      if (!btn) return;
      state.rating = btn.getAttribute("data-rating") || "all";
      ratingFilters.querySelectorAll("[data-rating]").forEach((el) => {
        el.classList.toggle("is-active", el === btn);
      });
      applyFilters();
    });

    sortSelect?.addEventListener("change", () => {
      state.sort = sortSelect.value || "newest";
      applyFilters();
    });

    let searchTimer;
    searchInput?.addEventListener("input", () => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        state.query = searchInput.value || "";
        applyFilters();
      }, 180);
    });

    moreBtn?.addEventListener("click", () => {
      state.visible += PAGE_SIZE;
      render();
    });

    resetBtn?.addEventListener("click", () => {
      state.topic = "all";
      state.rating = "all";
      state.sort = "newest";
      state.query = "";
      if (searchInput) searchInput.value = "";
      if (sortSelect) sortSelect.value = "newest";
      topicFilters?.querySelectorAll("[data-topic]").forEach((el, i) => {
        const on = i === 0;
        el.classList.toggle("is-active", on);
        el.setAttribute("aria-selected", String(on));
      });
      ratingFilters?.querySelectorAll("[data-rating]").forEach((el, i) => {
        el.classList.toggle("is-active", i === 0);
      });
      applyFilters();
    });

    root.classList.add("is-loading");
    if (moreWrap) moreWrap.hidden = true;
    if (empty) empty.hidden = true;
    if (grid) grid.innerHTML = "";

    const reviewsUrl = new URL("data/reviews.json", document.baseURI).href;
    const mapsUrl = "https://yandex.ru/maps/org/ys/141096527602/reviews/";

    const failReviews = (msg) => {
      root.classList.remove("is-loading");
      if (moreWrap) moreWrap.hidden = true;
      if (countEl) countEl.textContent = msg;
      if (empty) {
        empty.hidden = false;
        const p = empty.querySelector("p");
        if (p) {
          p.innerHTML =
            'Отзывы временно недоступны. <a href="' +
            mapsUrl +
            '" target="_blank" rel="noopener">Смотреть на Яндекс Картах</a>';
        }
      }
    };

    const applyReviewsData = (data) => {
      if (root.dataset.reviewsReady === "1") return;
      if (!data || typeof data !== "object") throw new Error("bad reviews payload");
      state.reviews = Array.isArray(data.reviews) ? data.reviews : [];
      state.metaReviewsCount = data.reviewsCount || state.reviews.length;

      if (!state.reviews.length) {
        failReviews("Отзывы пока не загружены");
        return;
      }

      root.dataset.reviewsReady = "1";
      root.classList.add("is-ready");

      const ratingEl = document.getElementById("reviewsRating");
      const starsEl = document.getElementById("reviewsStars");
      const ratingsCountEl = document.getElementById("reviewsRatingsCount");
      const totalCountEl = document.getElementById("reviewsTotalCount");
      const writeLink = document.getElementById("reviewsWriteLink");
      const allLink = document.getElementById("reviewsAllLink");

      if (ratingEl) ratingEl.textContent = Number(data.rating || 5).toFixed(1);
      if (starsEl) {
        const rounded = Math.round(Number(data.rating) || 5);
        starsEl.textContent = stars(rounded);
        starsEl.setAttribute("aria-label", `${rounded} из 5`);
      }
      if (ratingsCountEl) ratingsCountEl.textContent = String(data.ratingsCount || 0);
      if (totalCountEl)
        totalCountEl.textContent = String(
          data.reviewsCount || state.reviews.length
        );
      if (writeLink && data.orgUrl) writeLink.href = data.orgUrl;
      if (allLink && data.orgUrl) allLink.href = data.orgUrl;

      renderAspects(data.aspects || []);
      applyFilters();
    };

    const bootFromWindow = () => {
      if (window.__YS_REVIEWS__) {
        applyReviewsData(window.__YS_REVIEWS__);
        return true;
      }
      return false;
    };

    // Prefer embedded payload (works on file:// and is fastest)
    if (bootFromWindow()) {
      /* already applied */
    } else {
      // brief retry if reviews-data.js is still parsing
      let tries = 0;
      const retryBoot = () => {
        if (bootFromWindow()) return true;
        if (tries++ < 8) {
          setTimeout(retryBoot, 40);
          return false;
        }
        return false;
      };

      fetch(reviewsUrl, { cache: "force-cache" })
        .then((res) => {
          if (!res.ok) throw new Error("reviews fetch failed " + res.status);
          return res.json();
        })
        .then(applyReviewsData)
        .catch(() => {
          if (!retryBoot()) {
            failReviews("Не удалось загрузить отзывы. Откройте их на Яндекс Картах.");
          }
        });

      // Parallel: if embedded arrives while fetch is in flight
      setTimeout(retryBoot, 0);
    }
  };

  /* Reviews: load ASAP */
  initYandexReviews();

  /* Lazy iframes (reviews widget + map) — big win for first paint */
  const hydrateIframe = (frame) => {
    if (!frame || frame.src || !frame.dataset.src) return;
    frame.src = frame.dataset.src;
  };

  const reviewsWidget = document.getElementById("reviewsWidget");
  const widgetFrame = reviewsWidget?.querySelector("iframe[data-src]");
  reviewsWidget?.addEventListener("toggle", () => {
    if (reviewsWidget.open) hydrateIframe(widgetFrame);
  });

  const mapFrame = document.querySelector(".map-frame iframe[data-src]");
  if (mapFrame && "IntersectionObserver" in window) {
    const mapIo = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        mapIo.disconnect();
        hydrateIframe(mapFrame);
      },
      { rootMargin: "200px 0px" }
    );
    mapIo.observe(mapFrame.closest(".contacts-map") || mapFrame);
  } else {
    hydrateIframe(mapFrame);
  }

  if (reduced || !finePointer) {
    /* Skip desktop-only effects */
  } else {

  /* 3D tilt — deep layers + intense mode */
  const attachTilt = (el) => {
    let raf = 0;
    let rx = 0;
    let ry = 0;
    let trx = 0;
    let tryv = 0;
    let hovering = false;
    const intense = el.hasAttribute("data-tilt-intense");
    const maxY = intense ? 18 : 12;
    const maxX = intense ? 14 : 10;
    const lift = intense ? 18 : 8;
    const layers = [...el.querySelectorAll("[data-tilt-z]")];

    const loop = () => {
      rx += (trx - rx) * 0.16;
      ry += (tryv - ry) * 0.16;
      el.style.transform = `perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(${lift}px)`;
      el.style.setProperty("--mx", `${50 + ry * 3.2}%`);
      el.style.setProperty("--my", `${50 - rx * 3.2}%`);
      layers.forEach((layer) => {
        const z = Number(layer.getAttribute("data-tilt-z") || 20);
        const px = ry * (z / 40);
        const py = -rx * (z / 40);
        layer.style.transform = `translate3d(${px.toFixed(2)}px, ${py.toFixed(2)}px, ${z}px)`;
      });
      if (hovering || Math.abs(rx) > 0.04 || Math.abs(ry) > 0.04) {
        raf = requestAnimationFrame(loop);
      } else {
        el.style.transform = "";
        el.classList.remove("tilt-active");
        layers.forEach((layer) => {
          layer.style.transform = "";
        });
      }
    };

    el.addEventListener("pointerenter", () => {
      hovering = true;
      el.classList.add("tilt-active");
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(loop);
    });

    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      tryv = (x - 0.5) * maxY;
      trx = (0.5 - y) * maxX;
    });

    el.addEventListener("pointerleave", () => {
      hovering = false;
      trx = 0;
      tryv = 0;
    });
  };

  if ("IntersectionObserver" in window) {
    const tiltIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          attachTilt(entry.target);
          tiltIo.unobserve(entry.target);
        });
      },
      { rootMargin: "120px 0px" }
    );
    document.querySelectorAll("[data-tilt]").forEach((el) => tiltIo.observe(el));
  } else {
    document.querySelectorAll("[data-tilt]").forEach(attachTilt);
  }

  } /* end finePointer desktop effects */


  /* Magnetic buttons */
  if (finePointer && !reduced) {
    document.querySelectorAll(".btn-magnetic").forEach((btn) => {
      let raf = 0;
      let cx = 0;
      let cy = 0;
      let tx = 0;
      let ty = 0;
      let hovering = false;

      const loop = () => {
        cx += (tx - cx) * 0.18;
        cy += (ty - cy) * 0.18;
        btn.style.setProperty("--mx", `${cx.toFixed(2)}px`);
        btn.style.setProperty("--my", `${cy.toFixed(2)}px`);
        if (hovering || Math.abs(cx) > 0.15 || Math.abs(cy) > 0.15) {
          raf = requestAnimationFrame(loop);
        } else {
          btn.style.setProperty("--mx", "0px");
          btn.style.setProperty("--my", "0px");
        }
      };

      btn.addEventListener("pointerenter", () => {
        hovering = true;
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(loop);
      });

      btn.addEventListener(
        "pointermove",
        (e) => {
          const r = btn.getBoundingClientRect();
          const x = e.clientX - (r.left + r.width / 2);
          const y = e.clientY - (r.top + r.height / 2);
          tx = Math.max(-14, Math.min(14, x * 0.28));
          ty = Math.max(-10, Math.min(10, y * 0.28));
        },
        { passive: true }
      );

      btn.addEventListener("pointerleave", () => {
        hovering = false;
        tx = 0;
        ty = 0;
      });
    });
  }

  /* Active nav by section */
  const navLinks = [...document.querySelectorAll('.nav > a[href^="#"]')];
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  let navRaf = 0;
  const setActiveNav = () => {
    if (navRaf) return;
    navRaf = requestAnimationFrame(() => {
      navRaf = 0;
      if (window.scrollY < 64) {
        navLinks.forEach((a) => a.classList.remove("is-active"));
        return;
      }
      const y = window.scrollY + window.innerHeight * 0.28;
      let current = null;
      sections.forEach((sec) => {
        if (sec.offsetTop <= y) current = sec;
      });
      navLinks.forEach((a) => {
        const on = current && a.getAttribute("href") === `#${current.id}`;
        a.classList.toggle("is-active", !!on);
      });
    });
  };

  setActiveNav();
  window.addEventListener("scroll", setActiveNav, { passive: true });


  /* Experience gallery — light world tilt */
  const expStage = document.getElementById("expStage");
  const expWorld = document.getElementById("expWorld");
  const expCards = document.querySelectorAll("[data-exp-card]");
  if (expStage && expWorld && expCards.length) {
    let ex = 0;
    let ey = 0;
    let tx = 0;
    let ty = 0;
    let raf = 0;
    let hovering = false;

    const tick = () => {
      ex += (tx - ex) * 0.12;
      ey += (ty - ey) * 0.12;
      expWorld.style.transform = `rotateX(${(-ey * 6).toFixed(2)}deg) rotateY(${(ex * 10).toFixed(2)}deg)`;
      if (hovering || Math.abs(ex) > 0.008 || Math.abs(ey) > 0.008) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
        expWorld.style.transform = "";
      }
    };

    if (finePointer && !reduced) {
      expStage.addEventListener(
        "pointermove",
        (e) => {
          const r = expStage.getBoundingClientRect();
          tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
          ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
          hovering = true;
          if (!raf) raf = requestAnimationFrame(tick);
        },
        { passive: true }
      );

      expStage.addEventListener(
        "pointerleave",
        () => {
          hovering = false;
          tx = 0;
          ty = 0;
        },
        { passive: true }
      );
    }

    expCards.forEach((card) => {
      card.addEventListener("pointerenter", () => {
        expCards.forEach((c) => c.classList.toggle("is-active", c === card));
      });

      card.addEventListener("click", () => {
        const filter = card.getAttribute("data-exp-filter");
        if (filter) document.querySelector(`.tab[data-filter="${filter}"]`)?.click();
        const href = card.getAttribute("data-exp-href");
        if (href) document.querySelector(href)?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
      });
    });
  }


  /* Hero nails 3D parallax — sharp MVP depth */
  if (heroNails && finePointer && !reduced) {
    const hero = document.querySelector(".hero") || heroNails;
    const nails = [...heroNails.querySelectorAll(".hero-nail")];
    let raf = 0;
    let mx = 0;
    let my = 0;
    let tx = 0;
    let ty = 0;
    let active = false;

    const base = {
      "hero-nail--1": { rot: -16, scale: 0.96, z: 48 },
      "hero-nail--2": { rot: 11, scale: 1.06, z: 140 },
      "hero-nail--3": { rot: 6, scale: 0.9, z: 8 },
    };

    const apply = () => {
      mx += (tx - mx) * 0.28;
      my += (ty - my) * 0.28;
      const rotY = mx * 32;
      const rotX = -my * 22;
      heroNails.style.transform = `perspective(680px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;

      nails.forEach((nail) => {
        const depth = Number(nail.getAttribute("data-depth") || 0.4);
        const key = [...nail.classList].find((c) => base[c]);
        const conf = key ? base[key] : { rot: 0, scale: 1, z: 40 };
        const px = mx * depth * 110;
        const py = my * depth * 78;
        const pz = conf.z + depth * 36;
        const rY = mx * depth * 28;
        const rX = -my * depth * 20;
        const rZ = conf.rot + mx * depth * 10;
        const sc = conf.scale + Math.abs(mx) * depth * 0.04;
        nail.style.transform =
          `translate3d(${px}px, ${py}px, ${pz}px) rotateX(${rX}deg) rotateY(${rY}deg) rotateZ(${rZ}deg) scale(${sc})`;
      });

      if (active || Math.abs(mx) > 0.006 || Math.abs(my) > 0.006) {
        raf = requestAnimationFrame(apply);
      } else {
        heroNails.classList.remove("is-tilting");
        heroNails.style.transform = "";
        nails.forEach((nail) => {
          nail.style.transform = "";
        });
      }
    };

    const arm = () => {
      if (active) return;
      active = true;
      heroNails.classList.add("is-tilting");
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(apply);
    };

    const onMove = (e) => {
      const r = hero.getBoundingClientRect();
      const cx = r.left + r.width * 0.58;
      const cy = r.top + r.height * 0.42;
      tx = Math.max(-1.25, Math.min(1.25, (e.clientX - cx) / (r.width * 0.42)));
      ty = Math.max(-1.25, Math.min(1.25, (e.clientY - cy) / (r.height * 0.42)));
      arm();
    };

    hero.addEventListener("pointermove", onMove, { passive: true });
    hero.addEventListener(
      "pointerleave",
      () => {
        active = false;
        tx = 0;
        ty = 0;
      },
      { passive: true }
    );
  }



  /* ---- Animated stats ---- */
  const statsRoot = document.querySelector("[data-stats]");
  if (statsRoot) {
    const counters = [...statsRoot.querySelectorAll("[data-count]")];
    const run = () => {
      counters.forEach((el) => {
        const target = Number(el.getAttribute("data-count") || 0);
        const decimals = Number(el.getAttribute("data-decimals") || 0);
        if (reduced) {
          el.textContent = decimals ? target.toFixed(decimals) : String(Math.round(target));
          return;
        }
        const start = performance.now();
        const dur = 1400;
        const step = (now) => {
          const p = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          const val = target * eased;
          el.textContent = decimals ? val.toFixed(decimals) : String(Math.round(val));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    };
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          if (!entries.some((e) => e.isIntersecting)) return;
          io.disconnect();
          run();
        },
        { threshold: 0.35 }
      );
      io.observe(statsRoot);
    } else {
      run();
    }
  }

  /* ---- Price card shine ---- */
  if (finePointer && !reduced) {
    document.querySelectorAll(".price-card").forEach((card) => {
      card.setAttribute("data-shine", "");
      card.addEventListener(
        "pointermove",
        (e) => {
          const r = card.getBoundingClientRect();
          card.style.setProperty("--sx", `${((e.clientX - r.left) / r.width) * 100}%`);
          card.style.setProperty("--sy", `${((e.clientY - r.top) / r.height) * 100}%`);
        },
        { passive: true }
      );
    });
  }

  /* ---- Button ripples ---- */
  if (!reduced) {
    document.querySelectorAll(".btn").forEach((btn) => {
      btn.addEventListener("pointerdown", (e) => {
        if (e.button !== 0) return;
        const r = btn.getBoundingClientRect();
        const size = Math.max(r.width, r.height);
        const ripple = document.createElement("span");
        ripple.className = "btn-ripple";
        ripple.style.width = ripple.style.height = `${size}px`;
        ripple.style.left = `${e.clientX - r.left - size / 2}px`;
        ripple.style.top = `${e.clientY - r.top - size / 2}px`;
        btn.appendChild(ripple);
        setTimeout(() => ripple.remove(), 700);
      });
    });
  }

  /* ---- Works lightbox ---- */
  (() => {
    const lightbox = document.getElementById("worksLightbox");
    const img = document.getElementById("worksLightboxImg");
    const cap = document.getElementById("worksLightboxCaption");
    const dialog = lightbox?.querySelector(".works-lightbox-dialog");
    if (!lightbox || !img) return;

    const items = [...document.querySelectorAll("[data-works-open]")];
    const state = { index: 0, lastFocus: null };

    const visibleItems = () =>
      items.filter((el) => !el.classList.contains("is-hidden") && el.offsetParent !== null);

    const render = () => {
      const list = visibleItems();
      const el = list[state.index];
      if (!el) return;
      const photo = el.querySelector("img");
      const label = el.querySelector("figcaption")?.textContent || photo?.alt || "";
      img.src = photo?.currentSrc || photo?.src || "";
      img.alt = photo?.alt || "";
      if (cap) cap.textContent = `${label} · ${state.index + 1} / ${list.length}`;
    };

    const open = (el) => {
      const list = visibleItems();
      state.index = Math.max(0, list.indexOf(el));
      state.lastFocus = document.activeElement;
      lightbox.hidden = false;
      document.body.classList.add("is-lightbox-open");
      requestAnimationFrame(() => lightbox.classList.add("is-open"));
      render();
      (dialog || lightbox.querySelector("[data-works-close]"))?.focus();
    };

    const close = () => {
      lightbox.classList.remove("is-open");
      document.body.classList.remove("is-lightbox-open");
      setTimeout(() => {
        if (lightbox.classList.contains("is-open")) return;
        lightbox.hidden = true;
        img.removeAttribute("src");
        if (state.lastFocus && typeof state.lastFocus.focus === "function") {
          state.lastFocus.focus();
        }
      }, 320);
    };

    const nav = (delta) => {
      const list = visibleItems();
      if (!list.length) return;
      state.index = (state.index + delta + list.length) % list.length;
      render();
    };

    items.forEach((el) => {
      el.addEventListener("click", () => open(el));
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open(el);
        }
      });
    });

    lightbox.addEventListener("click", (e) => {
      if (e.target.closest("[data-works-close]")) close();
      if (e.target.closest("[data-works-prev]")) nav(-1);
      if (e.target.closest("[data-works-next]")) nav(1);
    });

    window.addEventListener("keydown", (e) => {
      if (lightbox.hidden) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") nav(-1);
      if (e.key === "ArrowRight") nav(1);
    });
  })();

  /* ---- Service tile click -> works filter ---- */
  document.querySelectorAll(".service-tile[data-works-filter]").forEach((tile) => {
    tile.style.cursor = "pointer";
    tile.addEventListener("click", () => {
      const filter = tile.getAttribute("data-works-filter");
      if (!filter) return;
      const tab = document.querySelector(`.tab[data-filter="${filter}"]`);
      tab?.click();
      document.getElementById("works")?.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "start",
      });
    });
  });


})();
