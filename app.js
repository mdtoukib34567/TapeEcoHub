/* =====================================================================
   TapeEcoHub — app.js
   Renders the directory from projects.js. You normally don't need to
   edit this file — add or change projects in projects.js.
   ===================================================================== */
(function () {
  "use strict";

  var PROJECTS = Array.isArray(window.TAPEECO_PROJECTS) ? window.TAPEECO_PROJECTS : [];

  var VIEWS = ["all", "leaders", "ecosystem", "tapegame", "winners", "community"];
  var TABS = [["all", "tabHome"], ["leaders", "tabLeaders"], ["ecosystem", "tabEco"], ["tapegame", "tabGame"], ["winners", "tabWinners"], ["community", "tabCommunity"]];
  var WINNER_GROUPS = ["first", "second", "third", "cf", "builder1", "builder2"];
  var HOME_ORDER = ["ecosystem", "tapegame", "winners", "community"];

  function inTab(p, tab) {
    return p.section === tab || (Array.isArray(p.alsoIn) && p.alsoIn.indexOf(tab) >= 0);
  }
  function byTab(tab) { return PROJECTS.filter(function (p) { return inTab(p, tab); }); }

  var CATEGORIES = {
    Protocol:   { en: "Protocol",    zh: "协议" },
    Storage:    { en: "Storage",     zh: "存储" },
    DevTool:    { en: "Dev Tools",   zh: "开发工具" },
    Social:     { en: "Social",      zh: "社交" },
    Media:      { en: "Media",       zh: "媒体" },
    AI:         { en: "AI",          zh: "AI" },
    Game:       { en: "Game",        zh: "游戏" },
    DeFi:       { en: "DeFi",        zh: "DeFi" },
    Launchpad:  { en: "Launchpad",   zh: "发射平台" },
    Tool:       { en: "Tools",       zh: "工具" },
    Directory:  { en: "Directory",   zh: "目录" },
  };

  var T = {
    en: {
      title: "TapeEcoHub — TapeOut Ecosystem & Builder Directory",
      tabHome: "Home", tabLeaders: "Leaders", tabEco: "Ecosystem", tabGame: "TapeGame", tabWinners: "Hackathon Winners", tabCommunity: "Community Labs",
      heroEyebrow: "Community directory · TapeOut & X Layer",
      heroTitle1: "TapeOut ecosystem,",
      heroTitle2: "and Community builder.",
      heroSub: "Core protocols, award winners, great projects that missed the prizes, and builders shipping right now — all in one place.",
      promptTitle: "Building on TapeOut?",
      promptSub: "Submit your project to get listed on TapeEcoHub — no login needed.",
      submitBtn: "Submit Project", exploreBtn: "Explore Directory ↓",
      searchPh: "Search project name…",
      themeLabel: "Theme", navSections: "Sections", searchLabel: "Search", clearLabel: "Clear search", langLabel: "Language", themeDark: "Dark", themeLight: "Light", themeBlack: "Black", themeAuto: "Auto",
      catAll: "All categories",
      results: "{n} projects shown", resultsOne: "1 project shown",
      noResults: "No projects match your search.",
      resetBtn: "Reset filters",
      projects: "projects",
      secKicker: ["Section 01", "Section 02", "Section 03", "Section 04", "Section 05"],
      secTitle: {
        leaders: "Leaders",
        ecosystem: "TapeOut Ecosystem",
        tapegame: "TapeGame",
        winners: "Hackathon Winners",
        community: "Community Labs",
      },
      subGroup: { community: "Community Builders", building: "Currently Building" },
      secSub: {
        ecosystem: "The official core products of the TapeOut ecosystem.",
        leaders: "Key people behind TapeOut and its Community.",
        tapegame: "Games by TapeOut Labs, published by UStar: the SunCrown online game and TikTok LIVE interactive games.",
        winners: "X Layer TapeOut Accelerate (December 2026) — 100,000 USDT prize pool + 100 BEM each from @TapeOutCF, plus @TapeOutCF Special Grants and @Blonskr's 2,000 BEM TapeOut Ecosystem Builder Award.",
        community: "Community-built projects and labs on TapeOut and X Layer.",
      },
      grp: {
        first: "🥇 1st Prize — $20,000 USDT + 100 BEM",
        second: "🥈 2nd Prize — $10,000 USDT + 100 BEM each",
        third: "🥉 3rd Prize — $6,000 USDT + 100 BEM each",
        cf: "⭐ TapeOut Community Foundation (@TapeOutCF) Special Grants — 100 BEM each",
        builder1: "🏗️ @Blonskr TapeOut Ecosystem Builder Award — 1st Prize, 350 BEM each",
        builder2: "🏗️ @Blonskr TapeOut Ecosystem Builder Award — 2nd Prize, 100 BEM each",
      },
      badge: { first: "1st Prize", second: "2nd Prize", third: "3rd Prize", cf: "CF Grant", builder1: "Builder 1st Prize", builder2: "Builder 2nd Prize", community: "Community", leader: "Leader", eco: "Official", tool: "Ecosystem Tool", game: "TapeGame" },
      visit: "Website", website: "Website", github: "GitHub", onX: "X / Twitter", noLink: "No public link yet",
      ctaTitle: "Building something on TapeOut?",
      ctaText: "Add your project to the “Currently Building” list so the Community and judges can find it.",
      ctaBtn: "Submit Your Project →",
      more: "More", detailsClose: "Close", copyLink: "Copy Link", linkCopied: "Copied",
      footerNote: "A Community-built directory of the TapeOut ecosystem. Not an official TapeOut website.",
      modalTitle: "Submit Your Project",
      modalSub: "Submit your project in one click — free for every builder, no login needed.",
      banner: "Free for all builders. No login needed — after you submit, our auto-review automatically verifies launch date, reward status, and category within 1–3 minutes and publishes it to TapeEcoHub.",
      fName: "Project Name *", fNameZh: "Project Name (Chinese)", fSection: "Section", fCategory: "Category",
      fHandle: "X / Twitter Username *", fHandleHint: "@username, username or https://x.com/username all work", fUrl: "Website Link", fGithub: "GitHub Code Link (Optional)", fDesc: "Project Details", fDescPh: "Describe your project, its features, or recent updates…",
      submitProject: "Submit Project", submitting: "Submitting...",
      submitOk: "Submitted! Auto-review will check and list your project in 1–3 minutes.",
      submitFail: "Submission failed. Please check your connection and try again.",
      errUrl: "Links must start with http:// or https://.", fDescZh: "Description (Chinese)",
      secBuilding: "Currently Building", secCommunity: "Community Builders (Non-Winners)", secWinners: "Award Winners", secEco: "TapeOut Ecosystem",
      generateBtn: "Generate Entry",
      outputLabel: "Your submission as JSON",
      copyBtn: "Copy", copied: "Copied!", copyFail: "Copy failed — select the text and copy it manually.",
      errName: "Please enter the project name.",
      errHandleRequired: "Please enter your X / Twitter username.",
      errHandle: "Please enter a valid X handle, e.g. @yourhandle.",
      newLabel: "NEW", newLeft: "left", newTitle: "Added recently — the NEW badge stays for 24 hours",
      submitDoneText: "Submission received! Auto-review usually takes 1–2 minutes. Once approved, your project will appear near the top of Community Labs (#3) with a NEW badge.",
      goCommunity: "Go to Community Labs",
      submitAnother: "Submit another project",
      trackPending: "Reviewing {name}… checking live status",
      trackLive: "🎉 {name} is now live!",
      trackCommunity: "Community Labs",
      viewMine: "View My Project",
      trackClose: "Dismiss",
    },
    zh: {
      title: "TapeEcoHub — TapeOut 生态与建设者目录",
      tabHome: "首页", tabLeaders: "核心人物", tabEco: "核心生态", tabGame: "TapeGame", tabWinners: "黑客松获奖", tabCommunity: "社区实验室",
      heroEyebrow: "社区目录 · TapeOut 与 X Layer",
      heroTitle1: "TapeOut 生态，",
      heroTitle2: "与社区建设者。",
      heroSub: "核心协议、获奖项目、未获奖的优秀项目，以及正在开发中的建设者——全部汇聚于此。",
      promptTitle: "在 TapeOut 上构建项目？",
      promptSub: "提交你的项目加入 TapeEcoHub，无需登录。",
      submitBtn: "提交项目", exploreBtn: "浏览目录 ↓",
      searchPh: "搜索项目名称…",
      themeLabel: "主题", navSections: "板块", searchLabel: "搜索", clearLabel: "清除搜索", langLabel: "语言", themeDark: "深色", themeLight: "浅色", themeBlack: "纯黑", themeAuto: "自动",
      catAll: "全部分类",
      results: "显示 {n} 个项目",
      noResults: "没有找到匹配的项目。",
      resetBtn: "重置筛选",
      projects: "个项目",
      secKicker: ["板块 01", "板块 02", "板块 03", "板块 04", "板块 05"],
      secTitle: {
        leaders: "核心人物",
        ecosystem: "TapeOut 核心生态",
        tapegame: "TapeGame",
        winners: "黑客松获奖",
        community: "社区实验室",
      },
      subGroup: { community: "社区建设者", building: "正在建设" },
      secSub: {
        ecosystem: "TapeOut 生态的官方核心产品。",
        leaders: "TapeOut 及其社区背后的核心人物。",
        tapegame: "TapeOut Labs 研发、UStar 发行的游戏：网络游戏《烈日王城》与 TikTok 直播互动游戏。",
        winners: "X Layer TapeOut Accelerate（2026 年 12 月）——100,000 USDT 奖池，另由 @TapeOutCF 向每位获奖者发放 100 BEM，以及 @TapeOutCF 特别资助和 @Blonskr 的 2,000 BEM TapeOut 生态开发建设奖。",
        community: "TapeOut 与 X Layer 上的社区自建项目与实验室。",
      },
      grp: {
        first: "🥇 一等奖 — 20,000 USDT + 100 BEM",
        second: "🥈 二等奖 — 每队 10,000 USDT + 100 BEM",
        third: "🥉 三等奖 — 每队 6,000 USDT + 100 BEM",
        cf: "⭐ TapeOut 社区基金会（@TapeOutCF）特别资助 — 每队 100 BEM",
        builder1: "🏗️ @Blonskr TapeOut 生态开发建设奖 — 一等奖，每人 350 BEM",
        builder2: "🏗️ @Blonskr TapeOut 生态开发建设奖 — 二等奖，每人 100 BEM",
      },
      badge: { first: "一等奖", second: "二等奖", third: "三等奖", cf: "基金会资助", builder1: "建设奖一等奖", builder2: "建设奖二等奖", community: "社区项目", leader: "核心人物", eco: "官方", tool: "生态工具", game: "TapeGame" },
      visit: "官网", website: "官网", github: "GitHub", onX: "X / Twitter", noLink: "暂无公开链接",
      ctaTitle: "正在 TapeOut 上开发项目？",
      ctaText: "把你的项目加入「正在建设」列表，让社区与评审都能找到它。",
      ctaBtn: "提交你的项目 →",
      more: "更多", detailsClose: "关闭", copyLink: "复制链接", linkCopied: "已复制",
      footerNote: "由社区构建的 TapeOut 生态目录，并非 TapeOut 官方网站。",
      modalTitle: "提交你的项目",
      modalSub: "一键提交你的项目——面向每一位开发者免费开放，无需登录。",
      banner: "面向所有开发者免费开放，无需登录。提交后，自动审核将在 1–3 分钟内核验上线时间、获奖状态与分类，并发布到 TapeEcoHub。",
      fName: "项目名称 *", fNameZh: "项目名称（中文）", fSection: "板块", fCategory: "分类",
      fHandle: "X / Twitter 用户名 *", fHandleHint: "可填写 @username、username 或 https://x.com/username", fUrl: "项目网站链接", fGithub: "GitHub 代码链接（可选）", fDesc: "项目详细介绍", fDescPh: "详细介绍你的项目、功能或最新更新…",
      submitProject: "提交项目", submitting: "提交中...",
      submitOk: "已提交！自动审核将在 1–3 分钟内验证并上架您的项目。",
      submitFail: "提交失败，请检查网络后重试。",
      errUrl: "链接必须以 http:// 或 https:// 开头。", fDescZh: "介绍（中文）",
      secBuilding: "正在建设", secCommunity: "社区建设者（未获奖）", secWinners: "获奖项目", secEco: "TapeOut 生态系统",
      generateBtn: "生成条目",
      outputLabel: "你的提交内容（JSON）",
      copyBtn: "复制", copied: "已复制！", copyFail: "复制失败——请手动选中文本复制。",
      errName: "请输入项目名称。",
      errHandleRequired: "请输入你的 X / Twitter 用户名。",
      errHandle: "请输入有效的 X 账号，例如 @yourhandle。",
      newLabel: "新上线", newLeft: "剩余", newTitle: "最近添加——新上线标签会保留 24 小时",
      submitDoneText: "已收到提交！自动审核通常需要 1–2 分钟，审核通过后你的项目会显示在 Community Labs 顶部（第 3 位）并带有新上线标签。",
      goCommunity: "前往 Community Labs",
      submitAnother: "再提交一个项目",
      trackPending: "正在审核 {name}… 自动检测上线状态",
      trackLive: "🎉 {name} 已上线！",
      trackCommunity: "Community Labs",
      viewMine: "查看我的项目",
      trackClose: "关闭",
    },
  };

  /* ---------------- state ---------------- */
  var state = { lang: "en", section: "all", query: "" };

  try {
    var saved = localStorage.getItem("tapeecohub-lang");
    if (saved === "zh" || saved === "en") state.lang = saved;
  } catch (e) { /* storage blocked */ }

  /* ---------------- helpers ---------------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function t(key) { var d = T[state.lang]; return d[key] !== undefined ? d[key] : T.en[key]; }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function safeUrl(u) {
    if (!u || typeof u !== "string") return "";
    u = u.trim();
    return /^https?:\/\//i.test(u) ? u : "";
  }
  function catName(c) {
    var e = CATEGORIES[c];
    return e ? e[state.lang] : (c || "");
  }
  function pName(p) { return state.lang === "zh" ? (p.nameZh || p.name) : p.name; }
  function pDesc(p) { return state.lang === "zh" ? (p.descZh || p.desc) : p.desc; }
  function initials(name) {
    var s = String(name || "?").replace(/[^A-Za-z0-9\u4e00-\u9fff]/g, " ").trim();
    if (!s) return "?";
    if (/^[\u4e00-\u9fff]/.test(s)) return s.slice(0, 1);
    var parts = s.split(/\s+/);
    if (parts.length > 1) return (parts[0][0] + parts[1][0]).toUpperCase();
    return s.slice(0, 2).toUpperCase();
  }

  var MONTHS_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function launchBadgeHtml(p) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(p.launchedAt || "").trim());
    if (!m) return "";
    var y = m[1], mo = parseInt(m[2], 10), d = parseInt(m[3], 10);
    if (mo < 1 || mo > 12) return "";
    var text = state.lang === "zh"
      ? y + "年" + mo + "月" + d + "日 UTC"
      : d + " " + MONTHS_EN[mo - 1] + " " + y + " UTC";
    return '<span class="age-badge" title="' + esc(m[0]) + ' UTC">🗓 ' + esc(text) + "</span>";
  }

  var NEW_WINDOW = 24 * 60 * 60 * 1000;
  function newRemaining(p) {
    var added = Date.parse(p && p.addedAt);
    if (isNaN(added)) return 0;
    return Math.min(added + NEW_WINDOW, Date.now() + NEW_WINDOW) - Date.now();
  }
  function formatCountdown(ms) {
    var total = Math.max(0, Math.ceil(ms / 1000));
    var h = Math.floor(total / 3600), m = Math.floor(total / 60) % 60, sec = total % 60;
    return [h, m, sec].map(function (v) { return (v < 10 ? "0" : "") + v; }).join(":");
  }
  function newFlagHtml(p) {
    var left = newRemaining(p);
    if (left <= 0) return "";
    return '<span class="new-flag" data-added-at="' + esc(p.addedAt) + '" title="' + esc(t("newTitle")) + '">' +
      '<span class="new-pill">' + esc(t("newLabel")) + "</span>" +
      '<span class="new-countdown" role="timer" aria-label="' + esc(t("newLeft")) + '">' + formatCountdown(left) + "</span></span>";
  }
  function tickNewFlags() {
    var now = Date.now();
    $$(".new-flag").forEach(function (flag) {
      var left = Date.parse(flag.getAttribute("data-added-at")) + NEW_WINDOW - now;
      if (!(left > 0)) { flag.remove(); return; }
      var text = formatCountdown(left);
      var out = flag.querySelector(".new-countdown");
      if (out && out.textContent !== text) out.textContent = text;
    });
    refreshHomeFeatures();
  }
  setInterval(tickNewFlags, 1000);

  function logoHtml(p) {
    var logo = typeof p.logo === "string" ? p.logo.trim() : "";
    var ini = esc(initials(p.name));
    if (!logo || !/^(assets\/|https?:\/\/)/i.test(logo)) return '<span class="avatar-initials">' + ini + "</span>";
    return '<img class="avatar-img" src="' + esc(logo) + '" alt="' + esc(p.name) + ' logo" loading="lazy" decoding="async" ' +
      'onerror="this.onerror=null;this.hidden=true;var f=this.nextElementSibling;if(f){f.hidden=false;}" />' +
      '<span class="avatar-initials" hidden>' + ini + "</span>";
  }
  function projectWebsite(p) {
    if (p.website !== undefined && p.website !== null) return safeUrl(p.website);
    return safeUrl(p.url);
  }
  function projectTwitter(p) {
    if (p.twitter !== undefined && p.twitter !== null) return safeUrl(p.twitter);
    return safeUrl(p.x) || (p.handle ? "https://x.com/" + encodeURIComponent(String(p.handle).replace(/^@/, "")) : "");
  }


  /* ---------------- theme ---------------- */
  var THEMES = ["dark", "light", "black", "auto"];
  var THEME_COLORS = { dark: "#080a0f", light: "#f6f7fb", black: "#000000" };
  var lightQuery = window.matchMedia("(prefers-color-scheme: light)");
  var themePref = THEMES.indexOf(document.documentElement.getAttribute("data-theme-pref")) >= 0
    ? document.documentElement.getAttribute("data-theme-pref") : "dark";

  function applyTheme() {
    var root = document.documentElement;
    var theme = themePref === "black" ? "black"
      : themePref === "light" || (themePref === "auto" && lightQuery.matches) ? "light" : "dark";
    root.setAttribute("data-theme", theme);
    root.setAttribute("data-theme-pref", themePref);
    var meta = $("meta[name=theme-color]");
    if (meta) meta.setAttribute("content", THEME_COLORS[theme]);
    $$(".theme-option").forEach(function (b) {
      b.setAttribute("aria-checked", b.getAttribute("data-theme-choice") === themePref ? "true" : "false");
    });
  }

  function setThemePref(pref) {
    themePref = THEMES.indexOf(pref) >= 0 ? pref : "dark";
    try { localStorage.setItem("tapeecohub-theme", themePref); } catch (e) {}
    applyTheme();
  }

  function themeMenuOpen() { return !$("#themeMenu").hidden; }

  function openThemeMenu(focusChoice) {
    $("#themeMenu").hidden = false;
    $("#themeBtn").setAttribute("aria-expanded", "true");
    if (focusChoice) {
      var current = $(".theme-option[data-theme-choice=\"" + themePref + "\"]");
      if (current) current.focus();
    }
  }

  function closeThemeMenu(refocus) {
    if (!themeMenuOpen()) return;
    $("#themeMenu").hidden = true;
    $("#themeBtn").setAttribute("aria-expanded", "false");
    if (refocus) $("#themeBtn").focus();
  }

  function moveThemeFocus(step) {
    var options = $$(".theme-option");
    var i = options.indexOf(document.activeElement);
    var next = i < 0 ? 0 : (i + step + options.length) % options.length;
    options[next].focus();
  }

  lightQuery.addEventListener("change", function () { if (themePref === "auto") applyTheme(); });

  /* ---------------- language ---------------- */
  function applyLang() {
    var lang = state.lang;
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = t("title");
    $$("[data-i18n]").forEach(function (el) {
      var v = t(el.getAttribute("data-i18n"));
      if (typeof v === "string") el.textContent = v;
    });
    $$("[data-i18n-placeholder]").forEach(function (el) {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });
    $$("[data-i18n-aria]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });
    $$(".lang-btn").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-lang") === lang); });
    if (submitting) $("#submitBtn").textContent = t("submitting");
    fillCategorySelect();
    renderMobileTabs();
    renderSections();
    if (detailsProject) renderDetails();
    renderTracker();
  }

  function setLang(lang) {
    state.lang = lang === "zh" ? "zh" : "en";
    try { localStorage.setItem("tapeecohub-lang", state.lang); } catch (e) {}
    applyLang();
  }

  /* ---------------- tabs ---------------- */
  function syncTabs() {
    $$(".tab").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-section") === state.section); });
  }
  function renderMobileTabs() {
    $("#mobileTabs").innerHTML = TABS.map(function (k) {
      return '<button class="tab' + (state.section === k[0] ? " active" : "") + '" data-section="' + k[0] + '">' + esc(t(k[1])) + "</button>";
    }).join("");
  }

  /* ---------------- filtering ---------------- */
  function wordsOf(q) { return q.split(/\s+/).filter(Boolean); }
  function hayHasAll(hay, words) {
    hay = String(hay || "").toLowerCase();
    return words.every(function (w) {
      var bare = w.replace(/^@/, "");
      return hay.indexOf(w) >= 0 || (bare && hay.indexOf(bare) >= 0);
    });
  }
  /* Project-name / handle match (case-insensitive, multi-word). */
  function nameMatches(p, words) {
    return hayHasAll([p.name, p.nameZh, p.handle].filter(Boolean).join(" "), words);
  }
  /* Fallback: category, tags, descriptions. */
  function detailMatches(p, words) {
    var c = CATEGORIES[p.category];
    var hay = [p.category, catName(p.category), c && c.en, c && c.zh, p.desc, p.descZh]
      .concat(p.tags || []).concat(p.tagsZh || [])
      .filter(Boolean).join(" ");
    return hayHasAll(hay, words);
  }
  /* If any project (site-wide) matches the query by name/handle, search is name-only. */
  var nameModeCache = { q: null, value: false };
  function queryHasNameMatch(q) {
    if (nameModeCache.q !== q) {
      var words = wordsOf(q);
      nameModeCache = { q: q, value: PROJECTS.some(function (p) { return nameMatches(p, words); }) };
    }
    return nameModeCache.value;
  }

  function matches(p) {
    var q = state.query.trim().toLowerCase();
    if (!q) return true;
    var words = wordsOf(q);
    if (!words.length) return true;
    if (queryHasNameMatch(q)) return nameMatches(p, words);
    return detailMatches(p, words);
  }

  /* ---------------- card ---------------- */
  function badgeHtml(p, view) {
    var b = t("badge");
    if (view === "winners" || (view !== "ecosystem" && p.section === "winners")) {
      var g = WINNER_GROUPS.indexOf(p.badge) >= 0 ? p.badge : "cf";
      return '<span class="badge b-' + g + '">' + esc(b[g]) + "</span>";
    }
    if (p.section === "leaders") return '<span class="badge b-leader">' + esc(b.leader) + "</span>";
    if (p.section === "community" && p.kind === "tool") return '<span class="badge b-tool">' + esc(b.tool) + "</span>";
    if (p.section === "community") return '<span class="badge b-community">' + esc(b.community) + "</span>";
    if (p.section === "tapegame") return '<span class="badge b-game">' + esc(b.game) + "</span>";
    return '<span class="badge b-eco">' + esc(b.eco) + "</span>";
  }

  function cardLinksHtml(p) {
    var url = projectWebsite(p);
    var url2 = safeUrl(p.url2);
    var x = projectTwitter(p);
    var links = [];
    if (url) {
      var isGh = /github\.com/i.test(url);
      links.push('<a class="card-link website" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' +
        '<span class="li" aria-hidden="true">' + (isGh ? "⌥" : "🌐") + "</span>" + esc(isGh ? t("github") : t("website")) + ' <span class="arr">↗</span></a>');
    }
    if (x) links.push('<a class="card-link x" href="' + esc(x) + '" target="_blank" rel="noopener noreferrer">' +
      '<span class="li x-logo" aria-hidden="true">𝕏</span>' + esc(t("onX")) + ' <span class="arr">↗</span></a>');
    if (url2) {
      var l2 = state.lang === "zh" ? (p.url2LabelZh || p.url2Label) : p.url2Label;
      links.push('<a class="card-link secondary" href="' + esc(url2) + '" target="_blank" rel="noopener noreferrer">' + esc(l2 || t("visit")) + ' <span class="arr">↗</span></a>');
    }
    if (!links.length) links.push('<span class="no-link">' + esc(t("noLink")) + "</span>");
    return links.join("");
  }

  function cardHtml(p, view) {
    var name = pName(p);
    var x = projectTwitter(p);

    var tags = (state.lang === "zh" && p.tagsZh ? p.tagsZh : p.tags) || [];
    var asWinner = view === "winners" || (view !== "ecosystem" && p.section === "winners");
    var prize = asWinner ? (state.lang === "zh" ? (p.prizeZh || p.prize) : p.prize) : "";
    var flag = newFlagHtml(p);
    var cls = "card" + (asWinner && p.badge === "first" ? " w-first" : "") + (flag ? " is-new" : "");
    var sec = view && view !== "all" ? view : p.section;
    var details = ' data-details="' + esc(p.name) + '" data-view="' + esc(view || "all") + '"';

    return (
      '<article class="' + cls + '" data-sec="' + esc(sec) + '" data-name="' + esc(p.name) + '" data-slug="' + esc(slugOf.get(p) || "") + '">' +
        '<div class="card-top">' +
          '<div class="avatar' + (p.logo ? " has-logo" : "") + '">' + logoHtml(p) + "</div>" +
          '<div class="card-title-wrap">' +
            '<h3 class="card-title">' + esc(name) + "</h3>" +
            (p.handle ? '<span class="card-handle-row">' + (x ? '<a class="card-handle" href="' + esc(x) + '" target="_blank" rel="noopener noreferrer">' + esc(p.handle) + "</a>" : '<span class="card-handle">' + esc(p.handle) + "</span>") + (p.role ? '<span class="role-badge">' + esc(state.lang === "zh" && p.roleZh ? p.roleZh : p.role) + "</span>" : "") + "</span>" : "") +
          "</div>" +
          '<div class="badges">' + badgeHtml(p, view) + launchBadgeHtml(p) + "</div>" +
        "</div>" +
        '<div class="prize"' + (prize ? ' title="' + esc(prize) + '"' : "") + ">" + (prize ? '<span class="prize-text">' + esc(prize) + "</span>" : "") + flag + "</div>" +
        '<div class="card-desc-block">' +
          '<p class="card-desc"' + details + ">" + esc(pDesc(p)) + "</p>" +
          '<button type="button" class="card-more"' + details + ' aria-haspopup="dialog">' + esc(t("more")) + "</button>" +
        "</div>" +
        '<div class="tags">' + (p.category ? '<span class="tag">' + esc(catName(p.category)) + "</span>" : "") +
          tags.map(function (tg) { return '<span class="tag">' + esc(tg) + "</span>"; }).join("") + "</div>" +
        '<div class="card-links">' + cardLinksHtml(p) + "</div>" +
      "</article>"
    );
  }

  function countLabel(n) {
    if (state.lang === "zh") return n + " " + t("projects");
    return n + (n === 1 ? " project" : " projects");
  }

  /* ---------------- sections ---------------- */
  function sectionHeadHtml(kickerIdx, key, count) {
    return (
      '<div class="section-head"><div>' +
        '<p class="section-kicker">' + esc(t("secKicker")[kickerIdx]) + "</p>" +
        '<h2 class="section-title">' + esc(t("secTitle")[key]) + "</h2>" +
        '<p class="section-sub">' + esc(t("secSub")[key]) + "</p>" +
      "</div>" +
      '<span class="section-count">' + esc(countLabel(count)) + "</span></div>"
    );
  }

  function winnersBodyHtml(list) {
    var body = "";
    WINNER_GROUPS.forEach(function (g) {
      var gl = list.filter(function (p) { return (p.badge || "cf") === g; });
      if (!gl.length) return;
      body += '<div class="group-label">' + esc(t("grp")[g]) + "</div>";
      body += '<div class="grid">' + gl.map(function (p) { return cardHtml(p, "winners"); }).join("") + "</div>";
    });
    var other = list.filter(function (p) { return WINNER_GROUPS.indexOf(p.badge) < 0 && p.badge; });
    if (other.length) body += '<div class="grid">' + other.map(function (p) { return cardHtml(p, "winners"); }).join("") + "</div>";
    return body;
  }

  function subgroupHtml(sec, cards) {
    return (
      '<div class="subgroup" data-group="' + sec + '">' +
        '<div class="subgroup-head">' +
          '<h3 class="subgroup-title">' + esc(t("subGroup")[sec]) + "</h3>" +
          '<span class="subgroup-line" aria-hidden="true"></span>' +
          '<span class="subgroup-count">' + cards.count + " " + esc(t("projects")) + "</span>" +
        "</div>" +
        '<div class="grid">' + cards.html + "</div>" +
      "</div>"
    );
  }

  function winnerRank(p) {
    var i = WINNER_GROUPS.indexOf(p.badge);
    return i < 0 ? WINNER_GROUPS.length : i;
  }
  function winnersSorted(list) {
    return list.map(function (p, i) { return [p, i]; })
      .sort(function (a, b) { return winnerRank(a[0]) - winnerRank(b[0]) || a[1] - b[1]; })
      .map(function (x) { return x[0]; });
  }

  /* Home: TapeOut, the two leaders, then the rest of ecosystem, games, winners and community. Each card once. */
  function homeList() {
    var eco = byTab("ecosystem");
    var out = eco.filter(function (p) { return p.name === "TapeOut"; }).slice(0, 1);
    byTab("leaders").forEach(function (p) { if (out.indexOf(p) < 0) out.push(p); });
    HOME_ORDER.forEach(function (tab) {
      var list = byTab(tab).filter(function (p) { return out.indexOf(p) < 0; });
      out = out.concat(tab === "winners" ? winnersSorted(list) : list);
    });
    return featureRecentOnHome(out);
  }

  var HOME_FEATURE_WINDOW = 24 * 60 * 60 * 1000;
  var HOME_PINNED = 3;

  function addedTime(p) { return Date.parse(p && p.addedAt); }

  function isHomeFeatured(p, now) {
    var age = now - addedTime(p);
    return age >= 0 && age < HOME_FEATURE_WINDOW;
  }

  function featureRecentOnHome(list) {
    var now = Date.now();
    var pinned = list.slice(0, HOME_PINNED);
    var rest = list.slice(HOME_PINNED);
    var recent = rest.filter(function (p) { return isHomeFeatured(p, now); })
      .sort(function (a, b) { return addedTime(b) - addedTime(a); });
    if (!recent.length) return list;
    return pinned.concat(recent, rest.filter(function (p) { return recent.indexOf(p) < 0; }));
  }

  function homeFeatureKey() {
    var now = Date.now();
    return PROJECTS.filter(function (p) { return isHomeFeatured(p, now); })
      .map(function (p) { return p.name; }).sort().join("\n");
  }
  var lastHomeFeatureKey = homeFeatureKey();

  function refreshHomeFeatures() {
    var key = homeFeatureKey();
    if (key === lastHomeFeatureKey) return;
    lastHomeFeatureKey = key;
    if (state.section === "all" || state.query.trim() !== "") renderSections();
  }

  function gridHtml(list, view) {
    return '<div class="grid' + (view === "all" ? " flat-grid" : "") + '">' +
      list.map(function (p) { return cardHtml(p, view); }).join("") + "</div>";
  }

  function renderSections() {
    var root = $("#sectionsRoot");
    var out = [];
    var searching = state.query.trim() !== "";
    var total = 0;

    if (state.section === "all" || searching) {
      var pool = homeList();
      var list = searching ? pool.filter(matches) : pool;
      total = list.length;
      if (list.length) out.push('<div class="flat-view" id="flat-view">' + gridHtml(list, "all") + "</div>");
    } else {
      var tab = state.section;
      var items = byTab(tab).filter(matches);
      if (items.length) {
        total = items.length;
        var body = tab === "winners" ? winnersBodyHtml(items) : gridHtml(items, tab);
        out.push('<section class="section" id="sec-' + tab + '">' + sectionHeadHtml(VIEWS.indexOf(tab) - 1, tab, items.length) + body + "</section>");
      }
    }

    root.innerHTML = out.join("");
    $("#emptyState").hidden = out.length > 0;
    var rc = $("#resultCount");
    rc.textContent = !searching ? "" : total === 1 && state.lang !== "zh" ? t("resultsOne") : t("results").replace("{n}", total);
    syncTabs();
  }

  function setSection(sec, scroll) {
    state.section = VIEWS.indexOf(sec) >= 0 ? sec : "all";
    renderMobileTabs();
    
    renderSections();
    if (scroll) {
      var target = state.section === "all" ? $("#sections") : $("#sec-" + state.section) || $("#sections");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  /* ---------------- submit modal ---------------- */
  var modal = $("#modal");
  var lastFocus = null;

  function fillCategorySelect() {
    var sel = $("#catSelect");
    if (!sel) return;
    var cur = sel.value;
    sel.innerHTML = Object.keys(CATEGORIES).map(function (c) {
      return '<option value="' + c + '">' + esc(CATEGORIES[c][state.lang]) + "</option>";
    }).join("");
    sel.value = cur || "Tool";
  }

  function openModal() {
    dismissSubmitPrompt();
    showSubmitForm();
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    var first = modal.querySelector("input");
    if (first) setTimeout(function () { first.focus(); }, 30);
  }
  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* ---------------- project slugs & deep links ---------------- */
  function slugify(v) {
    return String(v || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  }

  var slugOf = new Map();
  var bySlug = {};
  function indexSlugs() {
    slugOf.clear();
    bySlug = {};
    PROJECTS.forEach(function (p) {
      var base = slugify(p.id) || slugify(p.name) || slugify(String(p.handle || "").replace(/^@/, "")) || "project";
      var slug = base;
      for (var n = 2; bySlug[slug]; n++) slug = base + "-" + n;
      bySlug[slug] = p;
      slugOf.set(p, slug);
    });
  }
  indexSlugs();

  function requestedSlug() {
    var m = /^#project=([^&]+)/.exec(location.hash);
    var raw = m ? m[1] : new URLSearchParams(location.search).get("project");
    if (!raw) return "";
    try { raw = decodeURIComponent(raw); } catch (e) {}
    return raw.trim().toLowerCase();
  }

  function setProjectHash(slug) {
    var hash = "#project=" + encodeURIComponent(slug);
    var params = new URLSearchParams(location.search);
    params.delete("project");
    var search = params.toString();
    var next = location.pathname + (search ? "?" + search : "") + hash;
    if (location.pathname + location.search + location.hash !== next) history.replaceState(history.state, "", next);
  }

  function clearProjectHash() {
    var params = new URLSearchParams(location.search);
    var hadQuery = params.has("project");
    params.delete("project");
    var search = params.toString();
    var hash = /^#project=/.test(location.hash) ? "" : location.hash;
    if (hadQuery || hash !== location.hash) {
      history.replaceState(history.state, "", location.pathname + (search ? "?" + search : "") + hash);
    }
  }

  function projectUrl(p) {
    return location.origin + location.pathname + "#project=" + encodeURIComponent(slugOf.get(p));
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () { return legacyCopy(text); });
    }
    return legacyCopy(text);
  }

  function legacyCopy(text) {
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;top:0;left:0;opacity:0;";
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(ta);
      ok ? resolve() : reject(new Error("copy failed"));
    });
  }

  var copyTimer = null;
  function copyProjectLink(btn) {
    if (!detailsProject) return;
    copyText(projectUrl(detailsProject)).then(function () {
      btn.textContent = t("linkCopied");
      btn.classList.add("copied");
      clearTimeout(copyTimer);
      copyTimer = setTimeout(function () {
        btn.textContent = t("copyLink");
        btn.classList.remove("copied");
      }, 1600);
    }).catch(function () {
      btn.textContent = t("copyFail");
    });
  }

  /* ---------------- project details ---------------- */
  var detailsModal = $("#detailsModal");
  var detailsProject = null;
  var detailsView = "all";
  var detailsFocus = null;

  function renderDetails() {
    var p = detailsProject;
    if (!p) return;
    var x = projectTwitter(p);
    var asWinner = detailsView === "winners" || (detailsView !== "ecosystem" && p.section === "winners");
    var prize = asWinner ? (state.lang === "zh" ? (p.prizeZh || p.prize) : p.prize) : "";
    var role = p.role ? '<span class="role-badge">' + esc(state.lang === "zh" && p.roleZh ? p.roleZh : p.role) + "</span>" : "";
    $("#detailsBody").innerHTML =
      '<div class="details-head">' +
        '<div class="avatar' + (p.logo ? " has-logo" : "") + '">' + logoHtml(p) + "</div>" +
        '<div class="details-title-wrap">' +
          '<h2 id="detailsTitle">' + esc(pName(p)) + "</h2>" +
          (p.handle ? '<span class="card-handle-row">' + (x ? '<a class="card-handle" href="' + esc(x) + '" target="_blank" rel="noopener noreferrer">' + esc(p.handle) + "</a>" : '<span class="card-handle">' + esc(p.handle) + "</span>") + role + "</span>" : "") +
        "</div>" +
      "</div>" +
      '<div class="details-meta">' + badgeHtml(p, detailsView) + launchBadgeHtml(p) + "</div>" +
      (prize ? '<div class="prize details-prize">' + esc(prize) + "</div>" : "") +
      '<p class="details-desc">' + esc(pDesc(p)) + "</p>" +
      '<div class="card-links details-links">' + cardLinksHtml(p) +
        '<button type="button" class="card-link copy-link" data-copy-link><span class="li" aria-hidden="true">🔗</span>' + esc(t("copyLink")) + "</button></div>";
    $("#detailsClose").setAttribute("aria-label", t("detailsClose"));
  }

  function openDetails(name, view) {
    var p = PROJECTS.filter(function (x) { return x.name === name; })[0];
    if (!p) return;
    detailsProject = p;
    detailsView = view || "all";
    detailsFocus = document.activeElement;
    renderDetails();
    detailsModal.hidden = false;
    document.body.style.overflow = "hidden";
    setProjectHash(slugOf.get(p));
    $("#detailsClose").focus();
  }

  function openDetailsFromUrl() {
    var slug = requestedSlug();
    var p = slug && bySlug[slug];
    if (!p) {
      if (!detailsModal.hidden) closeDetails();
      else if (slug) clearProjectHash();
      return;
    }
    if (detailsProject === p) return;
    if (!modal.hidden) closeModal();
    openDetails(p.name, "all");
  }

  function closeDetails() {
    if (detailsModal.hidden) return;
    detailsModal.hidden = true;
    detailsProject = null;
    document.body.style.overflow = "";
    clearProjectHash();
    if (detailsFocus && detailsFocus.focus) detailsFocus.focus();
  }

  /* ---------------- events ---------------- */
  document.addEventListener("click", function (e) {
    var tab = e.target.closest(".tab");
    if (tab) { setSection(tab.getAttribute("data-section"), true); return; }

    var choice = e.target.closest(".theme-option");
    if (choice) {
      setThemePref(choice.getAttribute("data-theme-choice"));
      closeThemeMenu(true);
      return;
    }
    if (e.target.closest("#themeBtn")) {
      if (themeMenuOpen()) closeThemeMenu(false); else openThemeMenu(false);
      return;
    }
    closeThemeMenu(false);

    var lb = e.target.closest(".lang-btn");
    if (lb) { setLang(lb.getAttribute("data-lang")); return; }

    if (e.target.closest("[data-open-submit], #headerSubmit")) { openModal(); return; }
    if (e.target.closest("#detailsClose") || e.target === detailsModal) { closeDetails(); return; }
    var copyBtn = e.target.closest("[data-copy-link]");
    if (copyBtn) { copyProjectLink(copyBtn); return; }
    var detailsTrigger = e.target.closest("[data-details]");
    if (detailsTrigger && !e.target.closest("a")) {
      openDetails(detailsTrigger.getAttribute("data-details"), detailsTrigger.getAttribute("data-view"));
      return;
    }
    if (e.target.closest("#modalClose") || e.target === modal) { closeModal(); return; }

    if (e.target.closest("#resetBtn")) {
      state.query = ""; state.section = "all";
      $("#search").value = ""; $("#searchClear").hidden = true;
      renderMobileTabs();  renderSections(); return;
    }

    if (e.target.closest("#searchClear")) {
      state.query = ""; $("#search").value = ""; $("#searchClear").hidden = true; renderSections(); $("#search").focus(); return;
    }

  });

  $("#search").addEventListener("input", function (e) {
    state.query = e.target.value;
    $("#searchClear").hidden = !state.query.trim();
    renderSections();
  });

  var SUBMIT_URL = "https://tapeecohub-submit.mdtoukibahmed.workers.dev/submit";
  var submitting = false;

  function normalizeHandle(h) {
    h = String(h || "").trim()
      .replace(/^(https?:\/\/)?(www\.|mobile\.|m\.)?(x|twitter)\.com\//i, "")
      .replace(/^@+/, "").split(/[\/?#]/)[0].replace(/\s+/g, "");
    if (/^(intent|i|home|share|search)$/i.test(h)) h = "";
    return h;
  }
  function normalizeUrl(u) {
    u = String(u || "").trim();
    if (u && !/^[a-z][a-z0-9+.-]*:/i.test(u)) u = "https://" + u;
    return u;
  }
  function validUrl(u) {
    if (!u) return true;
    if (u.length > 300 || /\s/.test(u)) return false;
    try {
      var x = new URL(u);
      return (x.protocol === "http:" || x.protocol === "https:") && !!x.hostname;
    } catch (e) { return false; }
  }
  function showError(key, field) {
    var err = $("#formError");
    err.textContent = t(key);
    err.hidden = false;
    $("#formSuccess").hidden = true;
    if (field) field.focus();
  }
  function validateForm(f) {
    var name = f.name.value.trim();
    var handle = normalizeHandle(f.handle.value);
    var d = {
      name: name,
      handle: handle ? "@" + handle : "",
      website: normalizeUrl(f.url.value),
      github: normalizeUrl(f.github.value),
      details: f.desc.value.trim(),
      company: f.company ? f.company.value : "",
    };
    if (!d.name) { showError("errName", f.name); return null; }
    if (!handle) { showError("errHandleRequired", f.handle); return null; }
    if (!/^[A-Za-z0-9_]{1,15}$/.test(handle)) { showError("errHandle", f.handle); return null; }
    if (!validUrl(d.website)) { showError("errUrl", f.url); return null; }
    if (!validUrl(d.github)) { showError("errUrl", f.github); return null; }
    $("#formError").hidden = true;
    return d;
  }
  function setSubmitting(on) {
    submitting = on;
    var btn = $("#submitBtn");
    btn.disabled = on;
    btn.textContent = t(on ? "submitting" : "submitProject");
  }

  function submitProject() {
    if (submitting) return;
    var f = $("#submitForm");
    var d = validateForm(f);
    if (!d) return;
    setSubmitting(true);
    $("#formSuccess").hidden = true;

    fetch(SUBMIT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(d),
    })
      .then(function (res) { return res.json().catch(function () { return {}; }).then(function (j) { return res.ok && j.ok === true; }); })
      .then(function (ok) {
        if (!ok) throw new Error("rejected");
        f.reset();
        showSubmitDone();
        startTracking({ name: d.name, handle: d.handle, website: d.website, github: d.github, submittedAt: Date.now() });
      })
      .catch(function () { showError("submitFail"); })
      .then(function () { setSubmitting(false); });
  }

  $("#submitForm").addEventListener("submit", function (e) {
    e.preventDefault();
    submitProject();
  });


  function trapFocus(e, backdrop) {
    var items = $$("a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex=\"-1\"])", backdrop)
      .filter(function (el) { return el.offsetParent !== null; });
    if (!items.length) return;
    var first = items[0], last = items[items.length - 1];
    var inside = backdrop.contains(document.activeElement);
    if (e.shiftKey && (!inside || document.activeElement === first)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && (!inside || document.activeElement === last)) { e.preventDefault(); first.focus(); }
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Tab" && !modal.hidden) { trapFocus(e, modal); return; }
    if (e.key === "Tab" && !detailsModal.hidden) { trapFocus(e, detailsModal); return; }
    if (e.key === "Escape" && themeMenuOpen()) { closeThemeMenu(true); return; }
    if (themeMenuOpen() && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
      e.preventDefault();
      moveThemeFocus(e.key === "ArrowDown" ? 1 : -1);
      return;
    }
    if (e.key === "Escape" && !modal.hidden) closeModal();
    if (e.key === "Escape" && !detailsModal.hidden) closeDetails();
    if (e.key === "/" && modal.hidden && document.activeElement !== $("#search")) { e.preventDefault(); $("#search").focus(); }
  });

  $("#themeBtn").addEventListener("keydown", function (e) {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      openThemeMenu(true);
    }
  });
  $("#themeMenu").addEventListener("focusout", function (e) {
    if (e.relatedTarget && !$("#themeSwitch").contains(e.relatedTarget)) closeThemeMenu(false);
  });

  window.addEventListener("hashchange", openDetailsFromUrl);

  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    });
  }


  /* ---------------- submission status ---------------- */
  var submitDone = $("#submitDone");
  var tracker = $("#submitTracker");
  var TRACK_KEY = "tapeecohub-pending-submission";
  var TRACK_TTL = 30 * 60 * 1000;
  var TRACK_EVERY = 15000;
  var pending = null;
  var liveProject = null;
  var trackTimer = null;
  var trackLoading = false;

  function showSubmitForm() {
    submitDone.hidden = true;
    $("#submitForm").hidden = false;
    $$(".modal-sub, .review-banner", modal).forEach(function (el) { el.hidden = false; });
  }
  function showSubmitDone() {
    $("#submitForm").hidden = true;
    $$(".modal-sub, .review-banner", modal).forEach(function (el) { el.hidden = true; });
    submitDone.hidden = false;
    $("#goCommunityBtn").focus();
  }

  function readPending() {
    try {
      var saved = JSON.parse(localStorage.getItem(TRACK_KEY) || "null");
      if (saved && saved.name && Date.now() - saved.submittedAt < TRACK_TTL) return saved;
      if (saved) localStorage.removeItem(TRACK_KEY);
    } catch (e) {}
    return null;
  }
  function savePending(value) {
    try {
      if (value) localStorage.setItem(TRACK_KEY, JSON.stringify(value));
      else localStorage.removeItem(TRACK_KEY);
    } catch (e) {}
  }

  function siteKey(u) {
    u = normalizeUrl(u);
    if (!/^https?:\/\//i.test(u)) return "";
    try {
      var x = new URL(u);
      return x.hostname.replace(/^www\./i, "").toLowerCase() + x.pathname.replace(/\/+$/, "").toLowerCase();
    } catch (e) { return ""; }
  }
  function nameKey(v) { return String(v || "").toLowerCase().replace(/[^a-z0-9\u4e00-\u9fff]+/g, ""); }

  function findSubmitted(sub, list) {
    var site = siteKey(sub.website), gh = siteKey(sub.github);
    var name = nameKey(sub.name), handle = normalizeHandle(sub.handle).toLowerCase();
    var byName = null, byHandle = null;
    for (var i = 0; i < list.length; i++) {
      var p = list[i];
      if (!p) continue;
      var links = [siteKey(p.website), siteKey(p.url), siteKey(p.url2)];
      if (site && links.indexOf(site) >= 0) return p;
      if (gh && links.indexOf(gh) >= 0) return p;
      if (name && (nameKey(p.name) === name || nameKey(p.nameZh) === name)) byName = byName || p;
      if (handle && normalizeHandle(p.handle).toLowerCase() === handle) byHandle = byHandle || p;
    }
    if (byName) return byName;
    if (byHandle && name && nameKey(byHandle.name).indexOf(name) >= 0) return byHandle;
    return null;
  }

  function renderTracker() {
    if (!pending) { tracker.hidden = true; return; }
    var live = !!liveProject;
    tracker.hidden = false;
    tracker.classList.toggle("is-live", live);
    $("#submitTrackerIcon").innerHTML = live ? "🎉" : '<span class="submit-tracker-spinner"></span>';
    $("#submitTrackerText").textContent = t(live ? "trackLive" : "trackPending").replace("{name}", pending.name);
    var action = $("#submitTrackerAction");
    action.textContent = live ? t("viewMine") : t("trackCommunity");
    action.setAttribute("data-track-action", live ? "view" : "community");
  }

  function stopTracking() {
    clearInterval(trackTimer);
    trackTimer = null;
    pending = null;
    liveProject = null;
    savePending(null);
    renderTracker();
  }

  function adoptProjects(list) {
    PROJECTS = list;
    nameModeCache = null;
    indexSlugs();
    renderSections();
  }

  function loadFreshProjects() {
    return new Promise(function (resolve, reject) {
      var prev = document.getElementById("freshProjects");
      if (prev) prev.remove();
      var script = document.createElement("script");
      script.id = "freshProjects";
      script.src = "projects.js?t=" + Date.now();
      script.onload = function () {
        script.remove();
        Array.isArray(window.TAPEECO_PROJECTS) ? resolve(window.TAPEECO_PROJECTS) : reject(new Error("no projects"));
      };
      script.onerror = function () { script.remove(); reject(new Error("load failed")); };
      document.head.appendChild(script);
    });
  }

  function checkSubmission() {
    if (!pending || liveProject || trackLoading) return;
    if (Date.now() - pending.submittedAt >= TRACK_TTL) { stopTracking(); return; }
    trackLoading = true;
    loadFreshProjects().then(function (list) {
      if (!pending || liveProject) return;
      var found = findSubmitted(pending, list);
      if (list !== PROJECTS && (found || list.length !== PROJECTS.length)) adoptProjects(list);
      if (found) {
        liveProject = found;
        clearInterval(trackTimer);
        trackTimer = null;
        renderTracker();
      }
    }).catch(function () {}).then(function () { trackLoading = false; });
  }

  function startTracking(sub) {
    clearInterval(trackTimer);
    pending = sub;
    liveProject = null;
    savePending(sub);
    renderTracker();
    checkSubmission();
    trackTimer = setInterval(checkSubmission, TRACK_EVERY);
  }

  function resumeTracking() {
    var saved = readPending();
    if (!saved) return;
    pending = saved;
    renderTracker();
    checkSubmission();
    trackTimer = setInterval(checkSubmission, TRACK_EVERY);
  }

  function goToCommunity() {
    if (!modal.hidden) closeModal();
    state.query = "";
    $("#search").value = "";
    $("#searchClear").hidden = true;
    setSection("community", true);
  }

  function viewMyProject() {
    var p = liveProject;
    if (!p) return;
    var tab = p.section === "winners" ? "winners" : p.section === "community" || inTab(p, "community") ? "community" : p.section;
    stopTracking();
    if (!detailsModal.hidden) closeDetails();
    state.query = "";
    $("#search").value = "";
    $("#searchClear").hidden = true;
    setSection(VIEWS.indexOf(tab) >= 0 ? tab : "all", false);
    var slug = slugOf.get(p);
    var card = slug && $('.card[data-slug="' + slug + '"]');
    if (card) {
      card.scrollIntoView({ behavior: "smooth", block: "center" });
      card.classList.add("is-highlight");
      setTimeout(function () { card.classList.remove("is-highlight"); }, 3200);
    }
    openDetails(p.name, tab);
  }

  $("#goCommunityBtn").addEventListener("click", goToCommunity);
  $("#submitAnotherBtn").addEventListener("click", function () {
    showSubmitForm();
    var first = modal.querySelector("input");
    if (first) first.focus();
  });
  $("#submitTrackerClose").addEventListener("click", stopTracking);
  $("#submitTrackerAction").addEventListener("click", function () {
    if (this.getAttribute("data-track-action") === "view") viewMyProject();
    else goToCommunity();
  });
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) checkSubmission();
  });

  /* ---------------- submit prompt ---------------- */
  var submitPrompt = $("#submitPrompt");
  var promptTimer = null;
  var promptHideTimer = null;

  function placeSubmitPrompt() {
    var header = $(".site-header");
    var top = header ? Math.round(header.getBoundingClientRect().bottom + 12) : 80;
    var tabs = $("#mobileTabs");
    if (tabs && tabs.offsetParent !== null) {
      var tabsBottom = Math.round(tabs.getBoundingClientRect().bottom + 12);
      if (tabsBottom > top) top = tabsBottom;
    }
    submitPrompt.style.top = top + "px";
  }

  function dismissSubmitPrompt() {
    if (!submitPrompt || submitPrompt.hidden || submitPrompt.classList.contains("is-leaving")) return;
    clearTimeout(promptTimer);
    submitPrompt.classList.remove("is-visible");
    submitPrompt.classList.add("is-leaving");
    var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    promptHideTimer = setTimeout(function () {
      submitPrompt.hidden = true;
      submitPrompt.classList.remove("is-leaving");
    }, reduce ? 0 : 300);
  }

  function showSubmitPrompt() {
    var slug = requestedSlug();
    if (slug && bySlug[slug]) return;
    if (!modal.hidden || !detailsModal.hidden) return;
    placeSubmitPrompt();
    submitPrompt.hidden = false;
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { submitPrompt.classList.add("is-visible"); });
    });
    promptTimer = setTimeout(dismissSubmitPrompt, 5000);
  }

  $("#submitPromptClose").addEventListener("click", dismissSubmitPrompt);
  $("#submitPromptCta").addEventListener("click", function () {
    dismissSubmitPrompt();
    openModal();
  });
  window.addEventListener("resize", function () {
    if (!submitPrompt.hidden) placeSubmitPrompt();
  });

  /* ---------------- init ---------------- */
  applyTheme();
  applyLang();
  openDetailsFromUrl();
  showSubmitPrompt();
  resumeTracking();
})();
