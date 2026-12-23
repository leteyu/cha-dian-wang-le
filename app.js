/* ==========================================================================
   差点忘了 · Fieldnote Machined-Ceramic Console Script
   100% Vanilla JS · Zero Dependencies
   ========================================================================== */
(function () {
  "use strict";

  const root = document.documentElement;

  /* ------------------------------------------------------------------------
     1. Theme Toggle + Dynamic Status Bar theme-color
     ------------------------------------------------------------------------ */
  function getTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function applyTheme(theme, persist) {
    if (theme === "dark") {
      root.setAttribute("data-theme", "dark");
    } else {
      root.removeAttribute("data-theme");
    }
    const meta = document.getElementById("themeColorMeta");
    if (meta) {
      meta.setAttribute("content", theme === "dark" ? "#101215" : "#E3E7EC");
    }
    if (persist) {
      try { localStorage.setItem("cdwl-theme", theme); } catch (_) {}
    }
  }

  applyTheme(getTheme(), false);

  ["themeToggleTop", "themeToggleRail"].forEach(function (id) {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener("click", function () {
        applyTheme(getTheme() === "dark" ? "light" : "dark", true);
      });
    }
  });

  /* ------------------------------------------------------------------------
     2. Mobile Sidebar Drawer
     ------------------------------------------------------------------------ */
  const sidebar = document.getElementById("workspaceSidebar");
  const scrim = document.getElementById("sidebarScrim");
  const menuBtn = document.getElementById("mobileSidebarToggle");

  function setSidebarOpen(open) {
    if (!sidebar || !scrim || !menuBtn) return;
    sidebar.classList.toggle("is-open", open);
    scrim.hidden = !open;
    menuBtn.setAttribute("aria-expanded", String(open));
  }

  if (menuBtn && sidebar && scrim) {
    menuBtn.addEventListener("click", function () {
      setSidebarOpen(!sidebar.classList.contains("is-open"));
    });
    scrim.addEventListener("click", function () {
      setSidebarOpen(false);
    });
  }

  /* ------------------------------------------------------------------------
     3. Platform Segmented Switcher (双端 / Android / 鸿蒙)
     ------------------------------------------------------------------------ */
  const PLATFORM_STATS = {
    all: {
      num: "174",
      unit: "KB",
      badge: "无自建服务器",
      note: "离线打包静态资源，直连学习通官方接口",
      desc: "解决学习通消息分散、容易漏交作业和考试的问题。只读拉取各科截止时间，用系统闹钟和日历在本地提醒。",
      ctaText: "一键加速下载",
      ctaHref: "https://gh-proxy.com/https://github.com/leteyu/cha-dian-wang-le-app/releases/download/v5.0.5/chadianwangle-v5.0.5-signed.apk",
      calloutIco: "⚡",
      calloutHtml: "<strong>Android v5.0.5（174 KB）：</strong>修复同内核同步空响应与多方式登录 Cookie 同步；国内网络可用 gh-proxy.com 节点加速下载，直接覆盖旧版即可升级。",
      calloutPText: "一键加速下载",
      calloutPHref: "https://gh-proxy.com/https://github.com/leteyu/cha-dian-wang-le-app/releases/download/v5.0.5/chadianwangle-v5.0.5-signed.apk",
      calloutSText: "GitHub 直链 →",
      calloutSHref: "https://github.com/leteyu/cha-dian-wang-le-app/releases/download/v5.0.5/chadianwangle-v5.0.5-signed.apk",
    },
    android: {
      num: "5.0.5",
      unit: "APK",
      badge: "174 KB · v2/v3 签名",
      note: "原生 Java + 离线 WebView · Android 8.0+",
      desc: "同步与验证页共用同一 Chromium WebView，修复同内核响应读取与扫码/密码/短信 Cookie 同步；AlarmManager 定时提醒 + VibrationEffect 线性马达震动。",
      ctaText: "加速下载 APK",
      ctaHref: "https://gh-proxy.com/https://github.com/leteyu/cha-dian-wang-le-app/releases/download/v5.0.5/chadianwangle-v5.0.5-signed.apk",
      calloutIco: "⚡",
      calloutHtml: "<strong>Android v5.0.5（174 KB）：</strong>SHA-256 <code>326e522d…ecaa</code>，可直接覆盖旧版安装，保留本地任务与设置。",
      calloutPText: "一键加速下载",
      calloutPHref: "https://gh-proxy.com/https://github.com/leteyu/cha-dian-wang-le-app/releases/download/v5.0.5/chadianwangle-v5.0.5-signed.apk",
      calloutSText: "查看 Release →",
      calloutSHref: "https://github.com/leteyu/cha-dian-wang-le-app/releases/tag/v5.0.5",
    },
    harmony: {
      num: "3.4.5",
      unit: "NEXT",
      badge: "ArkTS / ArkUI · API 24+",
      note: "源码自构 · 华为应用市场筹备中",
      desc: "常驻隐藏 ArkWeb 按 host 隔离路由 Cookie 并防子资源误判状态码；ReminderAgent 本地提醒、CalendarManager 写入考试日历、AssetStoreKit 加密存会话。",
      ctaText: "获取鸿蒙源码",
      ctaHref: "https://github.com/leteyu/cha-dian-wang-le-app/tree/main/harmonyos",
      calloutIco: "◇",
      calloutHtml: "<strong>HarmonyOS NEXT v3.4.5：</strong>不分发预签名 HAP，需用 DevEco Studio 拉取 <code>harmonyos/</code> 源码自行签名构建，华为应用市场筹备上架中。",
      calloutPText: "获取鸿蒙源码",
      calloutPHref: "https://github.com/leteyu/cha-dian-wang-le-app/tree/main/harmonyos",
      calloutSText: "反馈与建议 →",
      calloutSHref: "https://github.com/leteyu/cha-dian-wang-le-app/issues",
    },
  };

  const segBtns = document.querySelectorAll(".seg-btn[data-platform]");
  const heroNum = document.getElementById("heroStatNum");
  const heroUnit = document.getElementById("heroStatUnit");
  const heroBadge = document.getElementById("heroStatBadge");
  const heroNote = document.getElementById("heroStatNote");
  const heroDesc = document.getElementById("heroStatDesc");
  const headerCta = document.getElementById("headerPrimaryCta");
  const headerCtaText = document.getElementById("headerPrimaryCtaText");
  const calloutIco = document.getElementById("calloutIco");
  const calloutCopy = document.getElementById("calloutCopy");
  const calloutP = document.getElementById("calloutPrimaryBtn");
  const calloutS = document.getElementById("calloutSecondaryBtn");

  segBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const key = btn.getAttribute("data-platform") || "all";
      const data = PLATFORM_STATS[key] || PLATFORM_STATS.all;
      segBtns.forEach(function (b) {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      if (heroNum) heroNum.textContent = data.num;
      if (heroUnit) heroUnit.textContent = data.unit;
      if (heroBadge) heroBadge.textContent = data.badge;
      if (heroNote) heroNote.textContent = data.note;
      if (heroDesc) heroDesc.textContent = data.desc;
      if (headerCta) headerCta.href = data.ctaHref;
      if (headerCtaText) headerCtaText.textContent = data.ctaText;
      if (calloutIco) calloutIco.textContent = data.calloutIco;
      if (calloutCopy) calloutCopy.innerHTML = data.calloutHtml;
      if (calloutP) { calloutP.textContent = data.calloutPText; calloutP.href = data.calloutPHref; }
      if (calloutS) { calloutS.textContent = data.calloutSText; calloutS.href = data.calloutSHref; }
    });
  });

  /* ------------------------------------------------------------------------
     4. Unified Tab Navigation (Rail + Sidebar + Inline Tabs)
     ------------------------------------------------------------------------ */
  const TAB_TITLES = {
    features: "技术实现与解决的问题",
    screens: "真机界面截图",
    releases: "双端更新日志",
    faq: "常见问题",
  };
  const panelHeading = document.getElementById("panelHeading");
  const panes = {
    features: document.getElementById("pane-features"),
    screens: document.getElementById("pane-screens"),
    releases: document.getElementById("pane-releases"),
    faq: document.getElementById("pane-faq"),
  };

  function activateTab(tabKey, scrollToPanel) {
    if (!panes[tabKey]) return;
    Object.keys(panes).forEach(function (k) {
      if (panes[k]) panes[k].hidden = k !== tabKey;
    });
    if (panelHeading && TAB_TITLES[tabKey]) {
      panelHeading.textContent = TAB_TITLES[tabKey];
    }
    document.querySelectorAll(".itab[data-tab]").forEach(function (b) {
      const on = b.getAttribute("data-tab") === tabKey;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", String(on));
    });
    document.querySelectorAll(".ws-item[data-nav-tab], .rail-ico[data-nav-tab]").forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-nav-tab") === tabKey);
    });
    document.querySelectorAll(".rail-ico[data-nav-view]").forEach(function (b) {
      b.classList.toggle("is-active", tabKey === "features");
    });
    setSidebarOpen(false);
    if (scrollToPanel) {
      const panel = document.getElementById("mainTabsPanel");
      if (panel) panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  document.querySelectorAll(".itab[data-tab]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      activateTab(btn.getAttribute("data-tab"), false);
    });
  });

  document.querySelectorAll(".ws-item[data-nav-tab], .rail-ico[data-nav-tab]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      activateTab(btn.getAttribute("data-nav-tab"), true);
    });
  });

  document.querySelectorAll(".rail-ico[data-nav-view='overview']").forEach(function (btn) {
    btn.addEventListener("click", function () {
      activateTab("features", false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  document.querySelectorAll(".ws-stat-btn[data-jump-faq]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const idx = Number(btn.getAttribute("data-jump-faq"));
      activateTab("faq", true);
      const faqItems = document.querySelectorAll("#pane-faq .faq-row");
      faqItems.forEach(function (el, i) {
        el.open = i === idx;
      });
    });
  });

  /* ------------------------------------------------------------------------
     5. Live Console Search (⌘K — Searches Features + FAQ with Smart Switch)
     ------------------------------------------------------------------------ */
  const searchInput = document.getElementById("consoleSearch");
  const featureRows = document.querySelectorAll("#featureRows .wf-row");
  const featureEmpty = document.getElementById("featureSearchEmpty");
  const faqRows = document.querySelectorAll("#pane-faq .faq-row");

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      const q = searchInput.value.trim().toLowerCase();
      let featMatches = 0;
      let faqMatches = 0;

      featureRows.forEach(function (row) {
        const hay = ((row.getAttribute("data-search") || "") + " " + row.textContent).toLowerCase();
        const match = !q || hay.indexOf(q) !== -1;
        row.classList.toggle("is-hidden", !match);
        if (match) featMatches += 1;
      });

      faqRows.forEach(function (row) {
        const match = !q || row.textContent.toLowerCase().indexOf(q) !== -1;
        row.hidden = !match;
        if (match && q) row.open = true;
        if (match) faqMatches += 1;
      });

      if (featureEmpty) featureEmpty.hidden = !(q && featMatches === 0);

      if (q) {
        if (featMatches > 0) activateTab("features", false);
        else if (faqMatches > 0) activateTab("faq", false);
        else activateTab("features", false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. Interactive "Needs you" Task Queue Demo
     ------------------------------------------------------------------------ */
  const INITIAL_QUEUE = [
    {
      id: "CX-EXAM",
      due: "剩 3 小时",
      urgent: true,
      title: "原理单选练习",
      sub: "学习通考试 · 12月29日 08:00 交卷",
      detail: "来源：学习通只读同步 · 已自动加入系统考试日历，支持 90° 展开调节进度。",
      done: false,
      open: false,
    },
    {
      id: "CX-HW-02",
      due: "今日 23:59",
      urgent: true,
      title: "计算机网络章节测验",
      sub: "计算机网络 · 第五章 传输层",
      detail: "来源：学习通作业 · 截止前 2 小时自动触发本机闹钟提醒。",
      done: false,
      open: false,
    },
    {
      id: "CX-HW-03",
      due: "剩 2 天",
      urgent: false,
      title: "案例分析报告",
      sub: "品牌与营销管理实务 · 进度 50%",
      detail: "来源：学习通收件箱 · 可从卡片直接启动 25 分钟番茄专注。",
      done: false,
      open: false,
    },
  ];

  let queue = INITIAL_QUEUE.map(function (x) { return Object.assign({}, x); });
  let lastDoneId = null;
  let toastTimer = null;

  const queueList = document.getElementById("queueList");
  const queueBadge = document.getElementById("queueCountBadge");
  const queueResetBtn = document.getElementById("queueResetBtn");
  const queueToast = document.getElementById("queueToast");
  const queueToastText = document.getElementById("queueToastText");
  const queueUndoBtn = document.getElementById("queueUndoBtn");
  const queueAddForm = document.getElementById("queueAddForm");
  const queueAddInput = document.getElementById("queueAddInput");
  const todayTrendBar = document.getElementById("todayTrendBar");
  const chartLivePill = document.getElementById("chartLivePill");

  function syncTrendChart() {
    const doneToday = 2 + queue.filter(function (x) { return x.done; }).length;
    const totalToday = 2 + queue.length;
    const pct = Math.min(96, Math.max(24, Math.round((doneToday / Math.max(1, totalToday)) * 92)));
    if (todayTrendBar) todayTrendBar.style.setProperty("--h", pct + "%");
    if (chartLivePill) chartLivePill.innerHTML = '<i class="dot dot-lime"></i> 今日完成 ' + doneToday + "/" + totalToday;
  }

  function escapeHtml(str) {
    return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function showQueueToast(title, id) {
    if (!queueToast || !queueToastText) return;
    lastDoneId = id;
    queueToastText.textContent = "已完成「" + title + "」";
    queueToast.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      queueToast.hidden = true;
      lastDoneId = null;
    }, 4500);
  }

  function renderQueue() {
    if (!queueList) return;
    const active = queue.filter(function (item) { return !item.done; });
    if (queueBadge) queueBadge.textContent = String(active.length);
    syncTrendChart();

    if (active.length === 0) {
      queueList.innerHTML = '<div class="q-empty">今日待办已全部清零 · 点右上角「重置」或下方新建体验</div>';
      return;
    }

    queueList.innerHTML = active.map(function (item) {
      return (
        '<article class="q-item">' +
          '<div class="q-top">' +
            '<span class="q-tag"><i class="dot ' + (item.urgent ? 'dot-coral' : 'dot-lime') + '"></i>' + escapeHtml(item.id) + '</span>' +
            '<span>' + escapeHtml(item.due) + '</span>' +
          '</div>' +
          '<div class="q-title">' + escapeHtml(item.title) + '</div>' +
          '<div class="q-sub">' + escapeHtml(item.sub) + '</div>' +
          (item.open ? '<div class="q-detail-note">' + escapeHtml(item.detail) + '</div>' : '') +
          '<div class="q-actions">' +
            '<button class="btn-obsidian-sm" type="button" data-q-done="' + escapeHtml(item.id) + '">完成 ✓</button>' +
            '<button class="q-btn-detail" type="button" data-q-detail="' + escapeHtml(item.id) + '">' + (item.open ? '收起' : '详情') + '</button>' +
          '</div>' +
        '</article>'
      );
    }).join("");

    queueList.querySelectorAll("[data-q-done]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const id = btn.getAttribute("data-q-done");
        const target = queue.find(function (x) { return x.id === id; });
        if (!target) return;
        target.done = true;
        showQueueToast(target.title, target.id);
        renderQueue();
      });
    });

    queueList.querySelectorAll("[data-q-detail]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const id = btn.getAttribute("data-q-detail");
        const target = queue.find(function (x) { return x.id === id; });
        if (!target) return;
        target.open = !target.open;
        renderQueue();
      });
    });
  }

  if (queueUndoBtn) {
    queueUndoBtn.addEventListener("click", function () {
      if (!lastDoneId) return;
      const target = queue.find(function (x) { return x.id === lastDoneId; });
      if (target) target.done = false;
      if (queueToast) queueToast.hidden = true;
      lastDoneId = null;
      renderQueue();
    });
  }

  if (queueResetBtn) {
    queueResetBtn.addEventListener("click", function () {
      queue = INITIAL_QUEUE.map(function (x) { return Object.assign({}, x); });
      if (queueToast) queueToast.hidden = true;
      lastDoneId = null;
      renderQueue();
    });
  }

  if (queueAddForm && queueAddInput) {
    queueAddForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const title = queueAddInput.value.trim();
      if (!title) return;
      queue.unshift({
        id: "LOCAL-" + String(queue.length + 1).padStart(2, "0"),
        due: "明日 23:59",
        urgent: false,
        title: title,
        sub: "本机新建 · 仅保存在当前设备",
        detail: "来源：本机创建 · 可设置截止前闹钟提醒与 25 分钟番茄专注。",
        done: false,
        open: false,
      });
      queueAddInput.value = "";
      renderQueue();
    });
  }

  renderQueue();

  /* ------------------------------------------------------------------------
     7. Screenshot Lightbox & Keyboard Shortcuts (⌘K / Esc)
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  function closeLightbox() {
    if (lightbox) lightbox.hidden = true;
  }

  document.querySelectorAll(".shot-trigger").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = btn.getAttribute("data-shot") || "";
      if (lightboxCaption) lightboxCaption.textContent = btn.getAttribute("data-caption") || "";
      lightbox.hidden = false;
      if (lightboxClose) lightboxClose.focus();
    });
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k" && searchInput) {
      e.preventDefault();
      setSidebarOpen(true);
      searchInput.focus();
    } else if (e.key === "Escape") {
      closeLightbox();
      setSidebarOpen(false);
    }
  });
})();
