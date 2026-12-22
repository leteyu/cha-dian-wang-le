/* ==========================================================================
   差点忘了 · 官网交互脚本（HarmonyOS NEXT v3.4.2 / Android v5.0.0）
   100% Vanilla JS · Zero Dependencies
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Theme Toggle (Light #F4F5F7 / Dark #0E1014)
     ------------------------------------------------------------------------ */
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const themeLabel = document.getElementById("themeLabel");

  function getTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function applyTheme(theme, persist) {
    if (theme === "dark") {
      root.setAttribute("data-theme", "dark");
    } else {
      root.removeAttribute("data-theme");
    }
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
    }
    if (themeLabel) {
      themeLabel.textContent = theme === "dark" ? "浅色" : "深色";
    }
    if (persist) {
      try {
        localStorage.setItem("cdwl-theme", theme);
      } catch (e) {
        // Ignore storage errors in restricted environments
      }
    }
  }

  applyTheme(getTheme(), false);

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      applyTheme(getTheme() === "dark" ? "light" : "dark", true);
    });
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Menu
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", function () {
      const isOpen = !mobileMenu.hidden;
      mobileMenu.hidden = isOpen;
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
    });

    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mobileMenu.hidden = true;
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Interactive Phone Mockup（对齐 HarmonyOS NEXT v3.4.2 真实界面文案）
     ------------------------------------------------------------------------ */
  const initialTasks = [
    {
      id: "t-exam-brand",
      title: "《品牌与营销管理实务》2026级专升本复习题",
      category: "exam",
      categoryLabel: "考试",
      dueShort: "剩 49 分钟",
      detail: "学习通考试 · 开考 2026-12-18 23:55 · 状态：未开始",
      source: "学习通 · 考试",
      accent: "accent-indigo",
      urgent: true,
      done: false,
    },
    {
      id: "t-hw-os",
      title: "操作系统实验报告（实验四）",
      category: "homework",
      categoryLabel: "作业",
      dueShort: "剩 3 小时",
      detail: "今日 18:00 截止 · 进程调度与内存分页",
      source: "学习通 · 作业",
      accent: "accent-amber",
      urgent: true,
      done: false,
    },
    {
      id: "t-hw-net",
      title: "计算机网络章节测验",
      category: "homework",
      categoryLabel: "作业",
      dueShort: "剩 1 天",
      detail: "明日 23:59 截止 · 第五章 传输层协议",
      source: "学习通 · 作业",
      accent: "accent-blue",
      urgent: false,
      done: false,
    },
  ];

  let tasks = cloneTasks(initialTasks);
  let activeTab = "carousel"; // "carousel" | "list"
  let currentCardIndex = 0;
  let activeFilter = "all";
  let searchQuery = "";
  let lastCompletedTaskId = null;
  let undoTimer = null;

  const phoneSubTitle = document.getElementById("phoneSubTitle");
  const phoneResetBtn = document.getElementById("phoneResetBtn");
  const phoneCarouselView = document.getElementById("phoneCarouselView");
  const phoneListView = document.getElementById("phoneListView");
  const carouselStage = document.getElementById("carouselStage");
  const carouselDots = document.getElementById("carouselDots");
  const prevCardBtn = document.getElementById("prevCardBtn");
  const nextCardBtn = document.getElementById("nextCardBtn");
  const gestureHint = document.getElementById("gestureHint");

  const phoneSearchInput = document.getElementById("phoneSearchInput");
  const phoneFilterRow = document.getElementById("phoneFilterRow");
  const phoneTaskList = document.getElementById("phoneTaskList");

  const phoneUndoToast = document.getElementById("phoneUndoToast");
  const undoToastText = document.getElementById("undoToastText");
  const undoToastBtn = document.getElementById("undoToastBtn");

  const glassDock = document.querySelector(".glass-dock");
  const dockTabs = document.querySelectorAll(".dock-tab");
  const dockPlusBtn = document.getElementById("dockPlusBtn");

  const phoneSheetBackdrop = document.getElementById("phoneSheetBackdrop");
  const closeSheetBtn = document.getElementById("closeSheetBtn");
  const quickAddForm = document.getElementById("quickAddForm");
  const quickAddTitle = document.getElementById("quickAddTitle");
  const quickAddCategory = document.getElementById("quickAddCategory");
  const quickAddDue = document.getElementById("quickAddDue");

  function cloneTasks(list) {
    return list.map(function (item) {
      return Object.assign({}, item);
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getPendingTasks() {
    return tasks.filter(function (t) {
      return !t.done;
    });
  }

  function getCarouselCards() {
    const pending = getPendingTasks();
    const urgentCount = pending.filter(function (t) {
      return t.urgent;
    }).length;

    const summaryCard = {
      isSummary: true,
      id: "summary-focus",
      title: pending.length > 0 ? "今日专注（本地）" : "今日待办已全部清空",
      dueShort: pending.length > 0 ? pending.length + " 项待办" : "全部完成",
      detail:
        pending.length > 0
          ? "节奏平稳，按序推进 · 其中 " + urgentCount + " 项临近截止"
          : "享受清净的一天，点击右下角 + 可随时添加新提醒",
      accent: pending.length > 0 ? "accent-blue" : "accent-teal",
      pendingCount: pending.length,
    };

    return [summaryCard].concat(pending);
  }

  function updateSubtitle() {
    if (!phoneSubTitle) return;
    const count = getPendingTasks().length;
    phoneSubTitle.textContent =
      count > 0
        ? count + " 项待办 · 上滑卡片即可完成"
        : "全部已完成 · 保持从容";
  }

  function showUndoToast(taskTitle, taskId) {
    if (!phoneUndoToast || !undoToastText) return;
    lastCompletedTaskId = taskId;
    undoToastText.textContent = "已完成「" + taskTitle + "」";
    phoneUndoToast.hidden = false;

    if (undoTimer) clearTimeout(undoTimer);
    undoTimer = setTimeout(function () {
      phoneUndoToast.hidden = true;
      lastCompletedTaskId = null;
    }, 4500);
  }

  function hideUndoToast() {
    if (!phoneUndoToast) return;
    phoneUndoToast.hidden = true;
    lastCompletedTaskId = null;
    if (undoTimer) {
      clearTimeout(undoTimer);
      undoTimer = null;
    }
  }

  function completeTask(taskId) {
    const target = tasks.find(function (t) {
      return t.id === taskId;
    });
    if (!target || target.done) return;
    target.done = true;
    showUndoToast(target.title, target.id);
    renderAll();
  }

  function toggleTaskDone(taskId) {
    const target = tasks.find(function (t) {
      return t.id === taskId;
    });
    if (!target) return;
    target.done = !target.done;
    if (target.done) {
      showUndoToast(target.title, target.id);
    } else {
      hideUndoToast();
    }
    renderAll();
  }

  function renderCarousel() {
    if (!carouselStage || !carouselDots) return;

    const cards = getCarouselCards();
    if (currentCardIndex >= cards.length) {
      currentCardIndex = Math.max(0, cards.length - 1);
    }
    const card = cards[currentCardIndex];

    if (gestureHint) {
      gestureHint.textContent = card.isSummary
        ? "左右切换查看任务卡片 · 支持上滑完成"
        : "向上拖动此卡片或点击按钮即可标记完成";
    }

    const tagClass = card.isSummary
      ? "tag-summary"
      : card.category === "exam"
      ? "tag-exam"
      : "tag-homework";

    const tagLabel = card.isSummary ? "每日概览" : card.categoryLabel;
    const metaRight = card.isSummary ? "HarmonyOS NEXT" : card.source;

    const btnHtml = card.isSummary
      ? card.pendingCount > 0
        ? '<button class="phone-ink-btn" type="button" data-action="focus-next">查看下一项任务</button>'
        : '<button class="phone-ink-btn" type="button" data-action="open-add">新建一条提醒</button>'
      : '<button class="phone-ink-btn" type="button" data-action="complete-card">标记完成</button>';

    carouselStage.innerHTML =
      '<article class="pass-card is-entering" data-card-id="' +
      escapeHtml(card.id) +
      '">' +
      '<div class="card-accent-bar ' +
      escapeHtml(card.accent) +
      '"></div>' +
      '<div class="pass-meta">' +
      '<span class="pass-tag ' +
      tagClass +
      '">' +
      escapeHtml(tagLabel) +
      "</span>" +
      "<span>" +
      escapeHtml(metaRight) +
      "</span>" +
      "</div>" +
      '<div class="pass-body">' +
      '<div class="pass-countdown' +
      (card.urgent ? " is-urgent" : "") +
      '">' +
      escapeHtml(card.dueShort) +
      "</div>" +
      '<h3 class="pass-title">' +
      escapeHtml(card.title) +
      "</h3>" +
      '<p class="pass-detail">' +
      escapeHtml(card.detail) +
      "</p>" +
      "</div>" +
      btnHtml +
      '<div class="pass-complete-overlay" aria-hidden="true">' +
      '<svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"></path></svg>' +
      "<span>已完成</span>" +
      "</div>" +
      "</article>";

    const cardEl = carouselStage.querySelector(".pass-card");
    bindCardInteractions(cardEl, card, cards.length);

    // Render pagination dots
    carouselDots.innerHTML = cards
      .map(function (c, idx) {
        return (
          '<button class="carousel-dot' +
          (idx === currentCardIndex ? " is-active" : "") +
          '" type="button" role="tab" aria-selected="' +
          String(idx === currentCardIndex) +
          '" aria-label="切换到卡片 ' +
          (idx + 1) +
          '" data-index="' +
          idx +
          '"></button>'
        );
      })
      .join("");

    carouselDots.querySelectorAll(".carousel-dot").forEach(function (dot) {
      dot.addEventListener("click", function () {
        currentCardIndex = Number(dot.getAttribute("data-index"));
        renderCarousel();
      });
    });
  }

  function triggerCardCompleteAnimation(cardEl, taskId) {
    if (!cardEl) {
      completeTask(taskId);
      return;
    }
    cardEl.classList.add("show-emerald");
    setTimeout(function () {
      cardEl.classList.add("is-completing");
    }, 150);
    setTimeout(function () {
      completeTask(taskId);
    }, 380);
  }

  function bindCardInteractions(cardEl, card, totalCards) {
    if (!cardEl) return;

    const actionBtn = cardEl.querySelector("[data-action]");
    if (actionBtn) {
      actionBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        const act = actionBtn.getAttribute("data-action");
        if (act === "focus-next" && totalCards > 1) {
          currentCardIndex = 1;
          renderCarousel();
        } else if (act === "open-add") {
          openQuickAddSheet();
        } else if (act === "complete-card" && !card.isSummary) {
          triggerCardCompleteAnimation(cardEl, card.id);
        }
      });
    }

    // Pointer drag gesture: swipe up to complete (task cards) or swipe left/right to switch
    let startX = 0;
    let startY = 0;
    let dragging = false;
    let dx = 0;
    let dy = 0;

    cardEl.addEventListener("pointerdown", function (e) {
      if (e.target.closest("button")) return;
      dragging = true;
      startX = e.clientX;
      startY = e.clientY;
      dx = 0;
      dy = 0;
      cardEl.classList.add("is-dragging");
      if (cardEl.setPointerCapture) {
        try {
          cardEl.setPointerCapture(e.pointerId);
        } catch (err) {}
      }
    });

    cardEl.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      dx = e.clientX - startX;
      dy = e.clientY - startY;

      if (!card.isSummary && dy < -10 && Math.abs(dy) > Math.abs(dx)) {
        const clampedY = Math.max(-120, dy);
        cardEl.style.transform = "translateY(" + clampedY + "px) scale(" + (1 + clampedY / 1600) + ")";
        if (clampedY < -58) {
          cardEl.classList.add("show-emerald");
        } else {
          cardEl.classList.remove("show-emerald");
        }
      } else if (Math.abs(dx) > Math.abs(dy)) {
        const clampedX = Math.max(-90, Math.min(90, dx));
        cardEl.style.transform = "translateX(" + clampedX + "px) rotate(" + (clampedX / 45) + "deg)";
      }
    });

    function finishDrag() {
      if (!dragging) return;
      dragging = false;
      cardEl.classList.remove("is-dragging");

      if (!card.isSummary && dy < -64 && Math.abs(dy) > Math.abs(dx)) {
        cardEl.style.transform = "";
        triggerCardCompleteAnimation(cardEl, card.id);
        return;
      }

      cardEl.classList.remove("show-emerald");
      cardEl.style.transform = "";

      if (Math.abs(dx) > 52 && totalCards > 1) {
        if (dx < 0) {
          currentCardIndex = (currentCardIndex + 1) % totalCards;
        } else {
          currentCardIndex = (currentCardIndex - 1 + totalCards) % totalCards;
        }
        renderCarousel();
      }
    }

    cardEl.addEventListener("pointerup", finishDrag);
    cardEl.addEventListener("pointercancel", finishDrag);
  }

  function renderList() {
    if (!phoneTaskList) return;
    const q = searchQuery.trim().toLowerCase();

    const filtered = tasks.filter(function (t) {
      const matchCat = activeFilter === "all" || t.category === activeFilter;
      const matchQuery =
        !q ||
        t.title.toLowerCase().indexOf(q) !== -1 ||
        t.detail.toLowerCase().indexOf(q) !== -1;
      return matchCat && matchQuery;
    });

    if (filtered.length === 0) {
      phoneTaskList.innerHTML = '<div class="empty-state">没有匹配的演示任务</div>';
      return;
    }

    phoneTaskList.innerHTML = filtered
      .map(function (t) {
        return (
          '<div class="task-row' +
          (t.done ? " is-done" : "") +
          '">' +
          '<button class="task-check' +
          (t.done ? " is-checked" : "") +
          '" type="button" data-check-id="' +
          escapeHtml(t.id) +
          '" aria-label="切换完成状态：' +
          escapeHtml(t.title) +
          '">' +
          (t.done
            ? '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"></path></svg>'
            : "") +
          "</button>" +
          '<div class="task-row-info">' +
          '<div class="task-row-title">' +
          escapeHtml(t.title) +
          "</div>" +
          '<div class="task-row-meta">' +
          escapeHtml(t.categoryLabel) +
          " · " +
          escapeHtml(t.source) +
          "</div>" +
          "</div>" +
          '<div class="task-row-due">' +
          escapeHtml(t.done ? "已完成" : t.dueShort) +
          "</div>" +
          "</div>"
        );
      })
      .join("");

    phoneTaskList.querySelectorAll("[data-check-id]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        toggleTaskDone(btn.getAttribute("data-check-id"));
      });
    });
  }

  function switchTab(tab) {
    activeTab = tab;
    if (phoneCarouselView) phoneCarouselView.hidden = tab !== "carousel";
    if (phoneListView) phoneListView.hidden = tab !== "list";
    if (glassDock) {
      glassDock.classList.toggle("is-list", tab === "list");
    }
    dockTabs.forEach(function (btn) {
      const isActive = btn.getAttribute("data-tab") === tab;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });
  }

  function openQuickAddSheet() {
    if (!phoneSheetBackdrop) return;
    phoneSheetBackdrop.hidden = false;
    if (quickAddTitle) {
      setTimeout(function () {
        quickAddTitle.focus();
      }, 60);
    }
  }

  function closeQuickAddSheet() {
    if (!phoneSheetBackdrop) return;
    phoneSheetBackdrop.hidden = true;
  }

  function renderAll() {
    updateSubtitle();
    renderCarousel();
    renderList();
  }

  // Event Bindings
  if (prevCardBtn) {
    prevCardBtn.addEventListener("click", function () {
      const total = getCarouselCards().length;
      if (total <= 1) return;
      currentCardIndex = (currentCardIndex - 1 + total) % total;
      renderCarousel();
    });
  }

  if (nextCardBtn) {
    nextCardBtn.addEventListener("click", function () {
      const total = getCarouselCards().length;
      if (total <= 1) return;
      currentCardIndex = (currentCardIndex + 1) % total;
      renderCarousel();
    });
  }

  if (undoToastBtn) {
    undoToastBtn.addEventListener("click", function () {
      if (!lastCompletedTaskId) return;
      const target = tasks.find(function (t) {
        return t.id === lastCompletedTaskId;
      });
      if (target) {
        target.done = false;
      }
      hideUndoToast();
      renderAll();
    });
  }

  if (phoneResetBtn) {
    phoneResetBtn.addEventListener("click", function () {
      tasks = cloneTasks(initialTasks);
      currentCardIndex = 0;
      activeFilter = "all";
      searchQuery = "";
      if (phoneSearchInput) phoneSearchInput.value = "";
      if (phoneFilterRow) {
        phoneFilterRow.querySelectorAll(".filter-chip").forEach(function (chip) {
          chip.classList.toggle("is-active", chip.getAttribute("data-filter") === "all");
        });
      }
      hideUndoToast();
      renderAll();
    });
  }

  dockTabs.forEach(function (btn) {
    btn.addEventListener("click", function () {
      switchTab(btn.getAttribute("data-tab"));
    });
  });

  if (dockPlusBtn) {
    dockPlusBtn.addEventListener("click", openQuickAddSheet);
  }

  if (closeSheetBtn) {
    closeSheetBtn.addEventListener("click", closeQuickAddSheet);
  }

  if (phoneSheetBackdrop) {
    phoneSheetBackdrop.addEventListener("click", function (e) {
      if (e.target === phoneSheetBackdrop) {
        closeQuickAddSheet();
      }
    });
  }

  if (quickAddForm) {
    quickAddForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const title = quickAddTitle ? quickAddTitle.value.trim() : "";
      if (!title) return;
      const cat = quickAddCategory ? quickAddCategory.value : "homework";
      const due = quickAddDue && quickAddDue.value.trim() ? quickAddDue.value.trim() : "剩 1 天";

      tasks.unshift({
        id: "t-custom-" + Date.now(),
        title: title,
        category: cat,
        categoryLabel: cat === "exam" ? "考试" : "作业",
        dueShort: due,
        detail: "手动添加的演示提醒 · 支持上滑完成与撤销",
        source: "本地新建",
        accent: cat === "exam" ? "accent-indigo" : "accent-blue",
        urgent: due.indexOf("小时") !== -1,
        done: false,
      });

      if (quickAddTitle) quickAddTitle.value = "";
      closeQuickAddSheet();
      currentCardIndex = 1;
      switchTab("carousel");
      renderAll();
    });
  }

  if (phoneSearchInput) {
    phoneSearchInput.addEventListener("input", function () {
      searchQuery = phoneSearchInput.value;
      renderList();
    });
  }

  if (phoneFilterRow) {
    phoneFilterRow.querySelectorAll(".filter-chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        activeFilter = chip.getAttribute("data-filter");
        phoneFilterRow.querySelectorAll(".filter-chip").forEach(function (c) {
          c.classList.toggle("is-active", c === chip);
        });
        renderList();
      });
    });
  }

  renderAll();

  /* ------------------------------------------------------------------------
     3.5 Screenshot Lightbox
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  function openLightbox(src, caption, alt) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt || caption || "应用截图";
    if (lightboxCaption) lightboxCaption.textContent = caption || "";
    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.classList.remove("lightbox-open");
  }

  document.querySelectorAll(".shot-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var img = btn.querySelector("img");
      openLightbox(
        btn.getAttribute("data-shot"),
        btn.getAttribute("data-caption"),
        img ? img.getAttribute("alt") : ""
      );
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && lightbox && !lightbox.hidden) {
      closeLightbox();
    }
  });

  /* ------------------------------------------------------------------------
     4. Scroll Reveal Animation
     ------------------------------------------------------------------------ */
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealItems.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealItems.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }
})();
