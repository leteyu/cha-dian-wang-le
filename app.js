/* ==========================================================================
   差点忘了 · 官网交互脚本（HarmonyOS NEXT v3.4.2 / Android v5.0.1）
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
    const themeColorMeta = document.getElementById("themeColorMeta");
    if (themeColorMeta) {
      themeColorMeta.setAttribute("content", theme === "dark" ? "#121417" : "#ECEFF2");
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
  const siteHeader = document.querySelector(".site-header");

  function closeMobileMenu() {
    if (!mobileMenu || !menuToggle || mobileMenu.hidden) return;
    mobileMenu.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", function (e) {
      e.stopPropagation();
      const isOpen = !mobileMenu.hidden;
      mobileMenu.hidden = isOpen;
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
    });

    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMobileMenu);
    });

    document.addEventListener("click", function (e) {
      if (!mobileMenu.hidden && siteHeader && !siteHeader.contains(e.target)) {
        closeMobileMenu();
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMobileMenu();
    });
  }

  /* ------------------------------------------------------------------------
     3. Interactive Phone Mockup（对齐 HarmonyOS NEXT v3.4.2 / Android v5 新界面）
        卡包 · 清单 · 全部（状态菜单）· 工具（快捷操作）
     ------------------------------------------------------------------------ */
  const initialTasks = [
    {
      id: "t-exam-principle",
      title: "原理单选练习",
      kind: "exam",
      kindLabel: "考试",
      course: "学习通考试",
      status: "未完成",
      stateText: "考试进行中",
      detail: "开考 12月3日 20:30 · 交卷 12月29日 08:00",
      dueShort: "考试进行中",
      frame: "sky",
      urgent: false,
      pinned: true,
      progress: 25,
      bucket: "exam",
      done: false,
    },
    {
      id: "t-hw-case",
      title: "案例分析报告",
      kind: "homework",
      kindLabel: "作业",
      course: "品牌与营销管理实务",
      status: "未提交",
      stateText: "已逾期 11 天",
      detail: "截止 12月11日 09:52",
      dueShort: "已逾期 11 天",
      frame: "coral",
      urgent: true,
      pinned: false,
      progress: 0,
      bucket: "overdue",
      done: false,
    },
    {
      id: "t-hw-lab",
      title: "新建作业 20261201113251",
      kind: "homework",
      kindLabel: "作业",
      course: "品牌与营销管理实务",
      status: "待核对",
      stateText: "已逾期 5 天",
      detail: "截止 12月17日 11:34",
      dueShort: "已逾期 5 天",
      frame: "cream",
      urgent: true,
      pinned: false,
      progress: 50,
      bucket: "overdue",
      done: false,
    },
    {
      id: "t-hw-net",
      title: "计算机网络章节测验",
      kind: "homework",
      kindLabel: "作业",
      course: "计算机网络",
      status: "未完成",
      stateText: "今日到期",
      detail: "今天 23:59 截止 · 第五章 传输层",
      dueShort: "剩 3 小时",
      frame: "lavender",
      urgent: true,
      pinned: false,
      progress: 75,
      bucket: "today",
      done: false,
    },
    {
      id: "t-done-chapter",
      title: "操作系统 · 第三章 进程同步",
      kind: "homework",
      kindLabel: "作业",
      course: "操作系统",
      status: "已完成",
      stateText: "已归档",
      detail: "12月19日 23:59 已提交",
      dueShort: "已完成",
      frame: "mint",
      urgent: false,
      pinned: false,
      bucket: "done",
      done: true,
    },
    {
      id: "t-done-quiz",
      title: "数据库原理 · 章节测验",
      kind: "exam",
      kindLabel: "考试",
      course: "数据库原理",
      status: "已完成",
      stateText: "已归档",
      detail: "12月20日 20:00 已交卷",
      dueShort: "已完成",
      frame: "cream",
      urgent: false,
      pinned: false,
      bucket: "done",
      done: true,
    },
  ];

  const STATUS_MENU = [
    { key: "pinned", label: "已置顶", sub: "优先关注的重要票卡" },
    { key: "overdue", label: "已逾期", sub: "急需立即处理的事项" },
    { key: "exam", label: "考试日程", sub: "近期测验与考场安排" },
    { key: "soon", label: "即将截止", sub: "48 小时内到期的任务" },
    { key: "today", label: "今日到期", sub: "今天必须完成的清单" },
    { key: "all", label: "全部状态", sub: "显示全部进行中票卡" },
  ];

  const TOOL_MENU = [
    { key: "sync", label: "同步学习通", sub: "拉取最新课程任务与通知" },
    { key: "add", label: "新建卡片", sub: "添加作业、考试或自定义提醒" },
    { key: "stats", label: "7 日趋势", sub: "查看完成率与分类统计" },
    { key: "focus", label: "25m 专注", sub: "开启沉浸番茄倒计时" },
  ];

  let tasks = cloneTasks(initialTasks);
  let activeTab = "carousel"; // "carousel" | "list"
  let currentCardIndex = 0;
  let activeFilter = "all"; // all | today | soon | exam | overdue | pinned
  let activeKind = "all"; // all | exam | homework
  let searchQuery = "";
  let openMenu = null; // null | "status" | "tools"
  let lastCompletedTaskId = null;
  let undoTimer = null;
  let hintTimer = null;

  const phoneAppTitle = document.getElementById("phoneAppTitle");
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
  const phoneKindRow = document.getElementById("phoneKindRow");
  const phoneListCount = document.getElementById("phoneListCount");
  const phoneTaskList = document.getElementById("phoneTaskList");

  const phoneUndoToast = document.getElementById("phoneUndoToast");
  const undoToastText = document.getElementById("undoToastText");
  const undoToastBtn = document.getElementById("undoToastBtn");

  const glassDock = document.querySelector(".glass-dock");
  const dockTabs = document.querySelectorAll(".dock-tab");
  const dockStatusBtn = document.getElementById("dockStatusBtn");
  const dockToolsBtn = document.getElementById("dockToolsBtn");
  const statusMenu = document.getElementById("statusMenu");
  const toolsMenu = document.getElementById("toolsMenu");
  const statusMenuList = document.getElementById("statusMenuList");
  const toolsMenuList = document.getElementById("toolsMenuList");
  const dockScrim = document.getElementById("dockScrim");

  const phoneSheetBackdrop = document.getElementById("phoneSheetBackdrop");
  const closeSheetBtn = document.getElementById("closeSheetBtn");
  const quickAddForm = document.getElementById("quickAddForm");
  const quickAddTitle = document.getElementById("quickAddTitle");
  const quickAddCategory = document.getElementById("quickAddCategory");
  const quickAddDue = document.getElementById("quickAddDue");

  const phoneDetailOverlay = document.getElementById("phoneDetailOverlay");
  const phoneDetailBody = document.getElementById("phoneDetailBody");
  const detailBackBtn = document.getElementById("detailBackBtn");
  let activeDetailTaskId = null;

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

  function computeCounts() {
    const pending = getPendingTasks();
    const counts = { all: pending.length, today: 0, soon: 0, exam: 0, overdue: 0, pinned: 0 };
    pending.forEach(function (t) {
      if (t.bucket === "today") counts.today += 1;
      if (t.bucket === "today" || t.bucket === "soon") counts.soon += 1;
      if (t.kind === "exam") counts.exam += 1;
      if (t.bucket === "overdue") counts.overdue += 1;
      if (t.pinned) counts.pinned += 1;
    });
    return counts;
  }

  function matchFilter(t, filter) {
    if (filter === "all") return true;
    if (filter === "today") return t.bucket === "today";
    if (filter === "soon") return t.bucket === "today" || t.bucket === "soon";
    if (filter === "exam") return t.kind === "exam";
    if (filter === "overdue") return t.bucket === "overdue";
    if (filter === "pinned") return !!t.pinned;
    return true;
  }

  function heroHeadline(pending) {
    if (pending.length === 0) return "今日全部清零";
    const overdue = pending.filter(function (t) {
      return t.bucket === "overdue";
    }).length;
    if (overdue > 0) return "优先处理逾期任务";
    return "今日学习卡包";
  }

  function getCarouselCards() {
    const pending = getPendingTasks();
    const total = tasks.length;
    const done = total - pending.length;
    const rate = total > 0 ? Math.round((done / total) * 100) : 0;

    const heroCard = {
      isHero: true,
      id: "hero-deck",
      headline: heroHeadline(pending),
      sub:
        pending.length > 0
          ? "已完成 " + done + " 项 · 达成率 " + rate + "%"
          : "已完成 " + done + " 项 · 今日进度",
      hint: pending.length > 0 ? "左滑浏览卡片" : "点右上角 + 新建卡片",
      pendingCount: pending.length,
    };

    return [heroCard].concat(pending);
  }

  function updateSubtitle() {
    if (phoneSubTitle) {
      phoneSubTitle.classList.remove("is-warn");
      if (activeTab === "list") {
        phoneSubTitle.textContent = "学习通需安全验证 · 点此处理";
        phoneSubTitle.classList.add("is-warn");
      } else {
        phoneSubTitle.textContent = heroHeadline(getPendingTasks());
      }
    }
    if (phoneAppTitle) {
      phoneAppTitle.textContent = activeTab === "list" ? "全部卡片" : "差点忘了";
    }
  }

  function showUndoToast(taskTitle, taskId) {
    if (!phoneUndoToast || !undoToastText) return;
    lastCompletedTaskId = taskId;
    undoToastText.textContent = "已完成「" + taskTitle + "」";
    if (undoToastBtn) undoToastBtn.hidden = false;
    phoneUndoToast.hidden = false;

    if (undoTimer) clearTimeout(undoTimer);
    undoTimer = setTimeout(function () {
      phoneUndoToast.hidden = true;
      lastCompletedTaskId = null;
    }, 4500);
  }

  function showHintToast(text) {
    if (!phoneUndoToast || !undoToastText) return;
    lastCompletedTaskId = null;
    undoToastText.textContent = text;
    if (undoToastBtn) undoToastBtn.hidden = true;
    phoneUndoToast.hidden = false;
    if (hintTimer) clearTimeout(hintTimer);
    hintTimer = setTimeout(function () {
      phoneUndoToast.hidden = true;
    }, 2600);
  }

  function hideUndoToast() {
    if (!phoneUndoToast) return;
    phoneUndoToast.hidden = true;
    lastCompletedTaskId = null;
    if (undoTimer) {
      clearTimeout(undoTimer);
      undoTimer = null;
    }
    if (hintTimer) {
      clearTimeout(hintTimer);
      hintTimer = null;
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

  /* -------- 3.1 卡包轮播 -------- */
  function renderCarousel() {
    if (!carouselStage || !carouselDots) return;

    const cards = getCarouselCards();
    if (currentCardIndex >= cards.length) {
      currentCardIndex = Math.max(0, cards.length - 1);
    }
    const card = cards[currentCardIndex];

    if (gestureHint) {
      gestureHint.textContent = card.isHero
        ? "左右切换查看卡片 · 轻点任务卡 90° 展开详情"
        : "轻点卡片 90° 展开详情 · 上滑即可完成";
    }

    if (card.isHero) {
      const allDone = card.pendingCount === 0;
      carouselStage.innerHTML =
        '<article class="pass-card is-hero is-entering" data-card-id="' +
        escapeHtml(card.id) +
        '">' +
        '<div class="pass-meta">' +
        '<span class="pass-tag tag-local">本机</span>' +
        '<span class="pass-spark" aria-hidden="true">✦</span>' +
        "</div>" +
        '<div class="pass-body">' +
        '<h3 class="pass-title pass-hero-title">' +
        escapeHtml(card.headline) +
        "</h3>" +
        '<p class="pass-detail pass-hero-sub">' +
        escapeHtml(card.sub) +
        "</p>" +
        "</div>" +
        '<p class="pass-hero-hint">' +
        escapeHtml(card.hint) +
        "</p>" +
        (allDone
          ? '<button class="phone-ink-btn" type="button" data-action="open-add">新建卡片</button>'
          : '<button class="phone-ink-btn" type="button" data-action="open-list">查看全部票卡</button>') +
        "</article>";
    } else {
      carouselStage.innerHTML =
        '<article class="pass-card is-frame frame-' +
        escapeHtml(card.frame) +
        (card.urgent ? " is-urgent" : "") +
        ' is-entering" data-card-id="' +
        escapeHtml(card.id) +
        '">' +
        '<div class="pass-meta">' +
        '<span class="pass-tag tag-' +
        escapeHtml(card.kind) +
        '">' +
        escapeHtml(card.kindLabel + " · " + card.status) +
        "</span>" +
        '<span class="pass-spark" aria-hidden="true">✦</span>' +
        "</div>" +
        '<div class="pass-body">' +
        '<p class="pass-course">' +
        escapeHtml(card.course) +
        "</p>" +
        '<h3 class="pass-title">' +
        escapeHtml(card.title) +
        "</h3>" +
        '<p class="pass-detail">' +
        escapeHtml(card.detail) +
        "</p>" +
        "</div>" +
        '<div class="pass-foot">' +
        '<div class="pass-progress-track"><div class="pass-progress-fill" style="width:' +
        (typeof card.progress === "number" ? card.progress : 25) +
        '%"></div></div>' +
        '<div class="pass-foot-row">' +
        '<span class="pass-countdown">' +
        escapeHtml(card.dueShort) +
        "</span>" +
        '<span class="pass-tap-hint">轻点详情 · ↑完成</span>' +
        "</div>" +
        "</div>" +
        '<div class="pass-complete-overlay" aria-hidden="true">' +
        '<svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"></path></svg>' +
        "<span>已完成</span>" +
        "</div>" +
        "</article>";
    }

    const cardEl = carouselStage.querySelector(".pass-card");
    bindCardInteractions(cardEl, card, cards.length);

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
        if (act === "open-add") {
          openQuickAddSheet();
        } else if (act === "open-list") {
          switchTab("list");
        } else if (act === "complete-card" && !card.isHero) {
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

      if (!card.isHero && dy < -10 && Math.abs(dy) > Math.abs(dx)) {
        const clampedY = Math.max(-120, dy);
        cardEl.style.transform = "translateY(" + clampedY + "px) scale(" + (1 + clampedY / 1600) + ")";
        if (clampedY < -58) {
          cardEl.classList.add("show-emerald");
        } else {
          cardEl.classList.remove("show-emerald");
        }
      } else if (Math.abs(dx) > Math.abs(dy)) {
        const clampedX = Math.max(-90, Math.min(90, dx));
        cardEl.style.transform = "translateX(" + clampedX + "px) rotate(" + clampedX / 45 + "deg)";
      }
    });

    function finishDrag() {
      if (!dragging) return;
      dragging = false;
      cardEl.classList.remove("is-dragging");

      if (!card.isHero && dy < -64 && Math.abs(dy) > Math.abs(dx)) {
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
      } else if (!card.isHero && Math.abs(dx) < 10 && Math.abs(dy) < 10) {
        openCardDetail(card.id);
      }
    }

    cardEl.addEventListener("pointerup", finishDrag);
    cardEl.addEventListener("pointercancel", finishDrag);
  }

  /* -------- 3.1b 90° 卡片详情展开演示 -------- */
  function renderCardDetail() {
    if (!phoneDetailBody || !activeDetailTaskId) return;
    const task = tasks.find(function (t) {
      return t.id === activeDetailTaskId;
    });
    if (!task) {
      closeCardDetail();
      return;
    }
    const prog = typeof task.progress === "number" ? task.progress : 0;
    const stops = [0, 25, 50, 75, 100];
    phoneDetailBody.innerHTML =
      '<div class="detail-hero-card frame-' +
      escapeHtml(task.frame || "sky") +
      '">' +
      '<div class="detail-hero-top">' +
      '<span class="detail-hero-pill">' +
      escapeHtml(task.kindLabel + " · " + task.course) +
      "</span>" +
      '<span class="pass-spark" aria-hidden="true">✦</span>' +
      "</div>" +
      '<h3 class="detail-hero-title">' +
      escapeHtml(task.title) +
      "</h3>" +
      '<div class="pass-progress-track"><div class="pass-progress-fill" style="width:' +
      prog +
      '%"></div></div>' +
      '<div class="detail-hero-foot"><span>' +
      escapeHtml(task.detail) +
      "</span><span>" +
      prog +
      "%</span></div>" +
      "</div>" +
      '<div class="detail-status-heading">' +
      escapeHtml(task.stateText) +
      "</div>" +
      '<div class="detail-hub-grid">' +
      '<button class="detail-hub-btn" type="button" data-detail-act="info"><span class="detail-hub-ico">i</span><span>卡片信息</span></button>' +
      '<button class="detail-hub-btn" type="button" data-detail-act="focus"><span class="detail-hub-ico ico-blue">⏱</span><span>专注 25m</span></button>' +
      '<button class="detail-hub-btn' +
      (task.pinned ? " is-active" : "") +
      '" type="button" data-detail-act="pin"><span class="detail-hub-ico ico-amber">★</span><span>' +
      (task.pinned ? "已置顶" : "置顶") +
      "</span></button>" +
      '<button class="detail-hub-btn" type="button" data-detail-act="done"><span class="detail-hub-ico ico-teal">✓</span><span>标记完成</span></button>' +
      "</div>" +
      '<div class="detail-progress-pills">' +
      stops
        .map(function (v) {
          return (
            '<button class="detail-prog-pill' +
            (prog === v ? " is-active" : "") +
            '" type="button" data-prog="' +
            v +
            '">' +
            v +
            "%</button>"
          );
        })
        .join("") +
      "</div>" +
      '<div class="detail-ops-card">' +
      '<div class="detail-ops-row"><span>课程来源</span><strong>' +
      escapeHtml(task.course) +
      "</strong></div>" +
      '<div class="detail-ops-row"><span>当前状态</span><strong>' +
      escapeHtml(task.status) +
      " · " +
      escapeHtml(task.dueShort) +
      "</strong></div>" +
      '<div class="detail-ops-row"><span>防误操作保护</span><strong>仅在详情页修改</strong></div>' +
      "</div>";

    phoneDetailBody.querySelectorAll("[data-prog]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        task.progress = Number(btn.getAttribute("data-prog"));
        renderCardDetail();
        renderCarousel();
      });
    });

    phoneDetailBody.querySelectorAll("[data-detail-act]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const act = btn.getAttribute("data-detail-act");
        if (act === "pin") {
          task.pinned = !task.pinned;
          renderCardDetail();
          renderAll();
        } else if (act === "focus") {
          showHintToast("已开启「" + task.title + "」25 分钟专注");
        } else if (act === "info") {
          showHintToast("学习通只读同步 · 数据仅存于本机");
        } else if (act === "done") {
          closeCardDetail();
          completeTask(task.id);
        }
      });
    });
  }

  function openCardDetail(taskId) {
    if (!phoneDetailOverlay) return;
    closeMenus();
    activeDetailTaskId = taskId;
    renderCardDetail();
    phoneDetailOverlay.hidden = false;
  }

  function closeCardDetail() {
    if (!phoneDetailOverlay) return;
    phoneDetailOverlay.hidden = true;
    activeDetailTaskId = null;
  }

  if (detailBackBtn) {
    detailBackBtn.addEventListener("click", closeCardDetail);
  }

  /* -------- 3.2 清单（全部卡片） -------- */
  function renderList() {
    if (!phoneTaskList) return;
    const q = searchQuery.trim().toLowerCase();

    const filtered = tasks.filter(function (t) {
      const matchFilterKey = matchFilter(t, activeFilter);
      const matchKind = activeKind === "all" || t.kind === activeKind;
      const matchQuery =
        !q ||
        t.title.toLowerCase().indexOf(q) !== -1 ||
        t.course.toLowerCase().indexOf(q) !== -1 ||
        t.kindLabel.toLowerCase().indexOf(q) !== -1;
      return matchFilterKey && matchKind && matchQuery;
    });

    const activeList = filtered.filter(function (t) {
      return !t.done;
    });
    const doneList = filtered.filter(function (t) {
      return t.done;
    });

    if (phoneListCount) {
      phoneListCount.textContent = activeList.length + " 条待办 · " + doneList.length + " 条已归档";
    }

    if (filtered.length === 0) {
      phoneTaskList.innerHTML = '<div class="empty-state">没有符合条件的票卡</div>';
      return;
    }

    phoneTaskList.innerHTML = filtered
      .map(function (t) {
        return (
          '<div class="task-row' +
          (t.done ? " is-done" : "") +
          '">' +
          '<span class="task-avatar avatar-' +
          escapeHtml(t.kind) +
          '" aria-hidden="true">' +
          (t.kind === "exam" ? "考" : "作") +
          "</span>" +
          '<div class="task-row-info">' +
          '<div class="task-row-tags">' +
          '<span class="mini-tag tag-' +
          escapeHtml(t.kind) +
          '">' +
          escapeHtml(t.kindLabel) +
          "</span>" +
          '<span class="mini-tag">' +
          escapeHtml(t.status) +
          "</span>" +
          '<span class="mini-tag mini-tag-state">' +
          escapeHtml(t.stateText) +
          "</span>" +
          "</div>" +
          '<div class="task-row-title">' +
          escapeHtml(t.title) +
          "</div>" +
          '<div class="task-row-meta">' +
          escapeHtml(t.course) +
          "</div>" +
          '<div class="task-row-due' +
          (t.urgent ? " is-urgent" : "") +
          '">' +
          escapeHtml(t.done ? "已完成" : t.detail) +
          "</div>" +
          "</div>" +
          '<button class="task-check' +
          (t.done ? " is-checked" : "") +
          '" type="button" data-check-id="' +
          escapeHtml(t.id) +
          '" aria-label="切换完成状态：' +
          escapeHtml(t.title) +
          '">' +
          (t.done
            ? '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"></path></svg>'
            : "") +
          "</button>" +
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

  /* -------- 3.3 底部四槽胶囊 Dock 与弹出菜单 -------- */
  function renderMenus() {
    const counts = computeCounts();
    const statusMenuTotal = document.getElementById("statusMenuTotal");
    if (statusMenuTotal) statusMenuTotal.textContent = "共 " + counts.all + " 项";

    if (statusMenuList) {
      statusMenuList.innerHTML = STATUS_MENU.map(function (item) {
        return (
          '<button class="dock-menu-item' +
          (item.key === activeFilter ? " is-active" : "") +
          '" type="button" data-status-key="' +
          item.key +
          '">' +
          '<span class="dmi-copy">' +
          '<span class="dmi-title">' +
          escapeHtml(item.label) +
          "</span>" +
          '<span class="dmi-sub">' +
          escapeHtml(item.sub) +
          "</span>" +
          "</span>" +
          '<span class="dmi-count">' +
          (counts[item.key] || 0) +
          "</span>" +
          "</button>"
        );
      }).join("");
    }

    if (toolsMenuList) {
      toolsMenuList.innerHTML = TOOL_MENU.map(function (item) {
        return (
          '<button class="dock-menu-item" type="button" data-tool-key="' +
          item.key +
          '">' +
          '<span class="dmi-copy">' +
          '<span class="dmi-title">' +
          escapeHtml(item.label) +
          "</span>" +
          '<span class="dmi-sub">' +
          escapeHtml(item.sub) +
          "</span>" +
          "</span>" +
          "</button>"
        );
      }).join("");
    }

    if (statusMenuList) {
      statusMenuList.querySelectorAll("[data-status-key]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const key = btn.getAttribute("data-status-key");
          activeFilter = key;
          activeKind = "all";
          syncFilterChips();
          closeMenus();
          switchTab("list");
          renderList();
          renderMenus();
        });
      });
    }

    if (toolsMenuList) {
      toolsMenuList.querySelectorAll("[data-tool-key]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const key = btn.getAttribute("data-tool-key");
          closeMenus();
          if (key === "add") {
            openQuickAddSheet();
          } else if (key === "sync") {
            showHintToast("同步学习通 · 演示环境不联网");
          } else if (key === "stats") {
            showHintToast("7 日趋势 · 完整版在应用内打开");
          } else if (key === "focus") {
            showHintToast("25m 专注 · 完整版在应用内打开");
          }
        });
      });
    }
  }

  function openMenuByName(name) {
    openMenu = name;
    if (statusMenu) statusMenu.hidden = name !== "status";
    if (toolsMenu) toolsMenu.hidden = name !== "tools";
    if (dockScrim) dockScrim.hidden = !name;
    if (dockStatusBtn) {
      dockStatusBtn.classList.toggle("is-menu-open", name === "status");
      dockStatusBtn.setAttribute("aria-expanded", String(name === "status"));
    }
    if (dockToolsBtn) {
      dockToolsBtn.classList.toggle("is-menu-open", name === "tools");
      dockToolsBtn.setAttribute("aria-expanded", String(name === "tools"));
    }
    if (glassDock) {
      glassDock.classList.toggle("is-status", name === "status");
      glassDock.classList.toggle("is-tools", name === "tools");
      glassDock.classList.toggle("is-list", !name && activeTab === "list");
    }
  }

  function closeMenus() {
    if (!openMenu) return;
    openMenuByName(null);
  }

  function toggleMenu(name) {
    if (openMenu === name) {
      closeMenus();
    } else {
      openMenuByName(name);
    }
  }

  function syncDock() {
    dockTabs.forEach(function (btn) {
      const tab = btn.getAttribute("data-tab");
      const isActive = tab === activeTab;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });
    if (glassDock) {
      glassDock.classList.toggle("is-list", activeTab === "list");
    }
  }

  function syncFilterChips() {
    if (phoneFilterRow) {
      phoneFilterRow.querySelectorAll(".filter-chip").forEach(function (chip) {
        chip.classList.toggle("is-active", chip.getAttribute("data-filter") === activeFilter);
      });
    }
    if (phoneKindRow) {
      phoneKindRow.querySelectorAll(".kind-chip").forEach(function (chip) {
        chip.classList.toggle("is-active", chip.getAttribute("data-kind") === activeKind);
      });
    }
  }

  function switchTab(tab) {
    activeTab = tab;
    if (phoneCarouselView) phoneCarouselView.hidden = tab !== "carousel";
    if (phoneListView) phoneListView.hidden = tab !== "list";
    closeMenus();
    syncDock();
    updateSubtitle();
  }

  /* -------- 3.4 新建卡片面板 -------- */
  function openQuickAddSheet() {
    if (!phoneSheetBackdrop) return;
    closeMenus();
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
    renderMenus();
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
      activeKind = "all";
      searchQuery = "";
      if (phoneSearchInput) phoneSearchInput.value = "";
      syncFilterChips();
      hideUndoToast();
      closeMenus();
      switchTab("carousel");
      renderAll();
    });
  }

  dockTabs.forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      const tab = btn.getAttribute("data-tab");
      if (tab === "status") {
        e.stopPropagation();
        toggleMenu("status");
      } else if (tab === "tools") {
        e.stopPropagation();
        toggleMenu("tools");
      } else {
        switchTab(tab);
      }
    });
  });

  if (dockScrim) {
    dockScrim.addEventListener("click", closeMenus);
  }

  document.addEventListener("click", function (e) {
    if (!openMenu) return;
    if (e.target.closest(".dock-menu") || e.target.closest(".dock-tab")) return;
    closeMenus();
  });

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
        kind: cat,
        kindLabel: cat === "exam" ? "考试" : "作业",
        course: "本机新建",
        status: "未完成",
        stateText: due.indexOf("小时") !== -1 ? "今日到期" : "待推进",
        detail: "手动添加的演示卡片 · 支持上滑完成与撤销",
        dueShort: due,
        frame: cat === "exam" ? "lavender" : "mint",
        urgent: due.indexOf("小时") !== -1,
        pinned: false,
        bucket: due.indexOf("小时") !== -1 ? "today" : "soon",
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
        syncFilterChips();
        renderList();
        renderMenus();
      });
    });
  }

  if (phoneKindRow) {
    phoneKindRow.querySelectorAll(".kind-chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        activeKind = chip.getAttribute("data-kind");
        syncFilterChips();
        renderList();
      });
    });
  }

  syncFilterChips();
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
    if (e.key === "Escape") {
      if (lightbox && !lightbox.hidden) {
        closeLightbox();
      } else if (phoneDetailOverlay && !phoneDetailOverlay.hidden) {
        closeCardDetail();
      } else if (openMenu) {
        closeMenus();
      }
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

  /* ------------------------------------------------------------------------
     5. Fieldnote Console Rail Wayfinding (Active Section Sync)
     ------------------------------------------------------------------------ */
  const railBtns = document.querySelectorAll(".console-rail .rail-btn");
  if (railBtns.length > 0 && "IntersectionObserver" in window) {
    const railMap = new Map();
    railBtns.forEach(function (btn) {
      const href = btn.getAttribute("href") || "";
      if (href.startsWith("#")) {
        const target = document.querySelector(href);
        if (target) railMap.set(target, btn);
      }
    });
    const setActiveRail = function (activeBtn) {
      railBtns.forEach(function (b) {
        b.classList.toggle("is-active", b === activeBtn);
      });
    };
    const railObs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && railMap.has(entry.target)) {
            setActiveRail(railMap.get(entry.target));
          }
        });
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0.01 }
    );
    railMap.forEach(function (_btn, el) {
      railObs.observe(el);
    });
    railBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        setActiveRail(btn);
      });
    });
  }
})();
