/* =====================================================================
   TapeEcoHub — app.js
   Renders the directory from projects.js. You normally don't need to
   edit this file — add or change projects in projects.js.
   ===================================================================== */
(function () {
  "use strict";

  var PROJECTS = Array.isArray(window.TAPEECO_PROJECTS) ? window.TAPEECO_PROJECTS : [];
  var OFFERS = Array.isArray(window.TAPEECO_OFFERS) ? window.TAPEECO_OFFERS : [];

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
      submitBtn: "Submit Project", exploreBtn: "Explore Directory ↓",
      searchPh: "Search project name…",
      offersLabel: "Live offers", offerLive: "Live Offer", offerView: "View on X ↗",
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
    },
    zh: {
      title: "TapeEcoHub — TapeOut 生态与建设者目录",
      tabHome: "首页", tabLeaders: "核心人物", tabEco: "核心生态", tabGame: "TapeGame", tabWinners: "黑客松获奖", tabCommunity: "社区实验室",
      heroEyebrow: "社区目录 · TapeOut 与 X Layer",
      heroTitle1: "TapeOut 生态，",
      heroTitle2: "与社区建设者。",
      heroSub: "核心协议、获奖项目、未获奖的优秀项目，以及正在开发中的建设者——全部汇聚于此。",
      submitBtn: "提交项目", exploreBtn: "浏览目录 ↓",
      searchPh: "搜索项目名称…",
      offersLabel: "进行中的活动", offerLive: "进行中", offerView: "查看推文 ↗",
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
    var cls = "card" + (asWinner && p.badge === "first" ? " w-first" : "");
    var sec = view && view !== "all" ? view : p.section;
    var details = ' data-details="' + esc(p.name) + '" data-view="' + esc(view || "all") + '"';

    return (
      '<article class="' + cls + '" data-sec="' + esc(sec) + '" data-name="' + esc(p.name) + '">' +
        '<div class="card-top">' +
          '<div class="avatar' + (p.logo ? " has-logo" : "") + '">' + logoHtml(p) + "</div>" +
          '<div class="card-title-wrap">' +
            '<h3 class="card-title">' + esc(name) + "</h3>" +
            (p.handle ? '<span class="card-handle-row">' + (x ? '<a class="card-handle" href="' + esc(x) + '" target="_blank" rel="noopener noreferrer">' + esc(p.handle) + "</a>" : '<span class="card-handle">' + esc(p.handle) + "</span>") + (p.role ? '<span class="role-badge">' + esc(state.lang === "zh" && p.roleZh ? p.roleZh : p.role) + "</span>" : "") + "</span>" : "") +
          "</div>" +
          '<div class="badges">' + badgeHtml(p, view) + launchBadgeHtml(p) + "</div>" +
        "</div>" +
        '<div class="prize"' + (prize ? ' title="' + esc(prize) + '"' : "") + ">" + (prize ? esc(prize) : "") + "</div>" +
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
    return out;
  }

  function gridHtml(list, view) {
    return '<div class="grid' + (view === "all" ? " flat-grid" : "") + '">' +
      list.map(function (p) { return cardHtml(p, view); }).join("") + "</div>";
  }


  /* ---------------- live offers ---------------- */
  function localized(v) {
    if (v && typeof v === "object") return v[state.lang] || v.en || v.zh || "";
    return v || "";
  }

  function offerIsLive(o) {
    if (!o.endsAt) return true;
    var end = Date.parse(o.endsAt + "T23:59:59+08:00");
    return isNaN(end) || Date.now() <= end;
  }

  function offerHtml(o) {
    var zh = state.lang === "zh";
    var url = safeUrl(localized(o.url));
    var img = localized(o.image);
    var title = zh ? (o.titleZh || o.title) : o.title;
    var desc = zh ? (o.descZh || o.desc) : o.desc;
    var dates = zh ? (o.datesZh || o.dates) : o.dates;
    return '<a class="offer" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' +
      (img ? '<span class="offer-media"><img src="' + esc(img) + '" alt="' + esc(title) + '" width="1152" height="648" decoding="async" /></span>' : "") +
      '<span class="offer-body">' +
        '<span class="offer-meta"><span class="offer-live"><span class="offer-live-dot" aria-hidden="true"></span>' + esc(t("offerLive")) + "</span>" +
          (o.by ? '<span class="offer-by">' + esc(o.by) + "</span>" : "") + "</span>" +
        '<span class="offer-title">' + esc(title) + "</span>" +
        (desc ? '<span class="offer-desc">' + esc(desc) + "</span>" : "") +
        '<span class="offer-foot">' +
          (dates ? '<span class="offer-dates"><svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 10h18M8 3v4M16 3v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' + esc(dates) + "</span>" : "") +
          '<span class="offer-cta">' + esc(t("offerView")) + "</span>" +
        "</span>" +
      "</span>" +
    "</a>";
  }

  function renderOffers() {
    var root = $("#offersRoot");
    if (!root) return;
    var show = state.section === "all" && state.query.trim() === "";
    var live = show ? OFFERS.filter(offerIsLive) : [];
    root.setAttribute("aria-label", t("offersLabel"));
    root.innerHTML = live.map(offerHtml).join("");
    root.hidden = live.length === 0;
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
    renderOffers();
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
  PROJECTS.forEach(function (p) {
    var base = slugify(p.id) || slugify(p.name) || slugify(String(p.handle || "").replace(/^@/, "")) || "project";
    var slug = base;
    for (var n = 2; bySlug[slug]; n++) slug = base + "-" + n;
    bySlug[slug] = p;
    slugOf.set(p, slug);
  });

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
        var msg = $("#formSuccess");
        msg.textContent = t("submitOk");
        msg.hidden = false;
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

  /* ---------------- init ---------------- */
  applyTheme();
  applyLang();
  openDetailsFromUrl();
})();
