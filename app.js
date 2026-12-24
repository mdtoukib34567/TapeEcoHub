/* =====================================================================
   TapeEcoHub — app.js
   Renders the directory from projects.js. You normally don't need to
   edit this file — add or change projects in projects.js.
   ===================================================================== */
(function () {
  "use strict";

  var PROJECTS = Array.isArray(window.TAPEECO_PROJECTS) ? window.TAPEECO_PROJECTS : [];

  var SECTIONS = ["building", "ecosystem", "winners", "community"];
  /* Navigation views (tabs). Data "section" values in projects.js are unchanged. */
  var VIEWS = ["all", "building", "ecosystem", "winners", "community"];
  var VIEW_SECTIONS = {
    all: ["building", "ecosystem", "winners", "community"],
    building: ["building"],
    ecosystem: ["ecosystem"],
    winners: ["winners"],
    community: ["community"],
  };
  function viewSections(view) { return VIEW_SECTIONS[view] || VIEW_SECTIONS.all; }
  var WINNER_GROUPS = ["first", "second", "third", "cf"];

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
      tabHome: "Home", tabBuilding: "Currently Building", tabEco: "Ecosystem", tabOG: "OG Building", tabCommunity: "Community Building",
      heroEyebrow: "Community directory · TapeOut & X Layer",
      heroTitle1: "The whole TapeOut ecosystem,",
      heroTitle2: "and every community builder.",
      heroSub: "Core protocols, award winners, great projects that missed the prizes, and builders shipping right now — all in one place.",
      submitBtn: "Submit Project", exploreBtn: "Explore Directory ↓",
      searchPh: "Search project name…",
      catAll: "All categories",
      results: "{n} projects shown",
      noResults: "No projects match your search.",
      resetBtn: "Reset filters",
      projects: "projects",
      secKicker: ["Section 01", "Section 02", "Section 03", "Section 04"],
      secTitle: {
        ecosystem: "TapeOut Ecosystem",
        winners: "OG Building",
        community: "Community Building",
        building: "Currently Building",
      },
      subGroup: { community: "Community Builders", building: "Currently Building" },
      secSub: {
        ecosystem: "Core official protocols and tools of the TapeOut ecosystem, in order.",
        winners: "X Layer TapeOut Accelerate (December 2026) — 100,000 USDT total prize pool + 100 BEM each from @TapeOutCF, plus @TapeOutCF Special Grants.",
        community: "Notable community-built projects on TapeOut — highlighted by @Blonskr and the community.",
        building: "Projects and builders actively working right now. Building something? Submit it below.",
      },
      grp: {
        first: "🥇 1st Prize — $20,000 USDT + 100 BEM",
        second: "🥈 2nd Prize — $10,000 USDT + 100 BEM each",
        third: "🥉 3rd Prize — $6,000 USDT + 100 BEM each",
        cf: "⭐ TapeOut Community Foundation (@TapeOutCF) Special Grants — 100 BEM each",
      },
      badge: { first: "1st Prize", second: "2nd Prize", third: "3rd Prize", cf: "CF Grant", community: "Community", building: "Building", eco: "Official" },
      visit: "Website", website: "Website", github: "GitHub", onX: "X / Twitter", noLink: "No public link yet",
      ctaTitle: "Building something on TapeOut?",
      ctaText: "Add your project to the “Currently Building” list so the community and judges can find it.",
      ctaBtn: "Submit Your Project →",
      footerNote: "A community-built directory of the TapeOut ecosystem. Not an official TapeOut website.",
      modalTitle: "Submit Your Project",
      modalSub: "Submit your project in one click — it is free for every builder.",
      banner: "Free for all builders. After submitting on GitHub, our AI curator automatically verifies launch date, reward status, and category within ~1–2 minutes and publishes it to TapeEcoHub.",
      fName: "Project Name *", fNameZh: "Project Name (Chinese)", fSection: "Section", fCategory: "Category",
      fHandle: "X / Twitter Username", fHandleHint: "@username, username or https://x.com/username all work", fUrl: "Website Link", fGithub: "GitHub Code Link (Optional)", fDesc: "Project Details", fDescPh: "Describe your project, its features, or recent updates…",
      submitGh: "Submit for Auto-Review (GitHub)",
      copyJson: "Copy JSON for manual edit",
      ghNote: "GitHub opens in a new tab with your details pre-filled — just click “Create” to finish.",
      ghOpened: "GitHub opened — click “Create” there to finish your submission.", fDescZh: "Description (Chinese)",
      secBuilding: "Currently Building", secCommunity: "Community Builders (Non-Winners)", secWinners: "Award Winners", secEco: "TapeOut Ecosystem",
      generateBtn: "Generate Entry",
      outputLabel: "Your submission as JSON",
      copyBtn: "Copy", copied: "Copied!", copyFail: "Copy failed — select the text and copy it manually.",
      errName: "Please enter the project name.",
      errUrl: "The URL must start with https:// (or leave it empty).",
      errHandle: "Please enter a valid X handle, e.g. @yourhandle.",
    },
    zh: {
      title: "TapeEcoHub — TapeOut 生态与建设者目录",
      tabHome: "首页", tabBuilding: "正在建设", tabEco: "生态系统", tabOG: "OG 建设", tabCommunity: "社区建设",
      heroEyebrow: "社区目录 · TapeOut 与 X Layer",
      heroTitle1: "完整的 TapeOut 生态系统，",
      heroTitle2: "以及每一位社区建设者。",
      heroSub: "核心协议、获奖项目、未获奖的优秀项目，以及正在开发中的建设者——全部汇聚于此。",
      submitBtn: "提交项目", exploreBtn: "浏览目录 ↓",
      searchPh: "搜索项目名称…",
      catAll: "全部分类",
      results: "显示 {n} 个项目",
      noResults: "没有找到匹配的项目。",
      resetBtn: "重置筛选",
      projects: "个项目",
      secKicker: ["板块 01", "板块 02", "板块 03", "板块 04"],
      secTitle: {
        ecosystem: "TapeOut 生态系统",
        winners: "OG 建设",
        community: "社区建设",
        building: "正在建设",
      },
      subGroup: { community: "社区建设者", building: "正在建设" },
      secSub: {
        ecosystem: "TapeOut 生态的核心官方协议与工具，按顺序排列。",
        winners: "X Layer TapeOut Accelerate（2026 年 12 月）——总奖池 100,000 USDT，另由 @TapeOutCF 向每位获奖者发放 100 BEM，以及 @TapeOutCF 特别资助。",
        community: "TapeOut 上优秀的社区自建项目——由 @Blonskr 与社区重点推荐。",
        building: "目前正在积极开发的项目与建设者。你也在开发项目？在下方提交吧。",
      },
      grp: {
        first: "🥇 一等奖 — 20,000 USDT + 100 BEM",
        second: "🥈 二等奖 — 每队 10,000 USDT + 100 BEM",
        third: "🥉 三等奖 — 每队 6,000 USDT + 100 BEM",
        cf: "⭐ TapeOut 社区基金会（@TapeOutCF）特别资助 — 每队 100 BEM",
      },
      badge: { first: "一等奖", second: "二等奖", third: "三等奖", cf: "基金会资助", community: "社区项目", building: "建设中", eco: "官方" },
      visit: "官网", website: "官网", github: "GitHub", onX: "X / Twitter", noLink: "暂无公开链接",
      ctaTitle: "正在 TapeOut 上开发项目？",
      ctaText: "把你的项目加入「正在建设」列表，让社区与评审都能找到它。",
      ctaBtn: "提交你的项目 →",
      footerNote: "由社区构建的 TapeOut 生态目录，并非 TapeOut 官方网站。",
      modalTitle: "提交你的项目",
      modalSub: "一键提交你的项目——面向每一位开发者免费开放。",
      banner: "面向所有开发者免费开放。在 GitHub 提交后，我们的 AI 审核员将在约 1–2 分钟内自动核验上线时间、获奖状态与分类，并自动发布到 TapeEcoHub。",
      fName: "项目名称 *", fNameZh: "项目名称（中文）", fSection: "板块", fCategory: "分类",
      fHandle: "X / Twitter 用户名", fHandleHint: "可填写 @username、username 或 https://x.com/username", fUrl: "项目网站链接", fGithub: "GitHub 代码链接（可选）", fDesc: "项目详细介绍", fDescPh: "详细介绍你的项目、功能或最新更新…",
      submitGh: "提交自动审核 (GitHub)",
      copyJson: "复制 JSON",
      ghNote: "GitHub 将在新标签页打开并自动填好你的信息——点击 “Create” 即可完成提交。",
      ghOpened: "已打开 GitHub——在那里点击 “Create” 即可完成提交。", fDescZh: "介绍（中文）",
      secBuilding: "正在建设", secCommunity: "社区建设者（未获奖）", secWinners: "获奖项目", secEco: "TapeOut 生态系统",
      generateBtn: "生成条目",
      outputLabel: "你的提交内容（JSON）",
      copyBtn: "复制", copied: "已复制！", copyFail: "复制失败——请手动选中文本复制。",
      errName: "请输入项目名称。",
      errUrl: "链接必须以 https:// 开头（或留空）。",
      errHandle: "请输入有效的 X 账号，例如 @yourhandle。",
    },
  };

  /* ---------------- state ---------------- */
  var state = { lang: "en", section: "all", category: "all", query: "" };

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

  /* Launch date / age badge. launchedAt: "YYYY-MM-DD", "YYYY-MM" or "". */
  var MONTHS_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function launchInfo(p) {
    var s = String(p.launchedAt || "").trim();
    var zh = state.lang === "zh";
    var m;
    if ((m = /^(\d{4})-(\d{2})$/.exec(s))) {
      var mo = parseInt(m[2], 10);
      if (mo < 1 || mo > 12) return null;
      return { text: zh ? m[1] + "年" + mo + "月" : MONTHS_EN[mo - 1] + " " + m[1], kind: "old", title: s };
    }
    if (!(m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s))) return null;
    var y = +m[1], mm = +m[2], dd = +m[3];
    var launch = Date.UTC(y, mm - 1, dd);
    var now = new Date();
    var today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
    var days = Math.round((today - launch) / 86400000);
    if (days < 0) days = 0;
    var monthText = zh ? y + "年" + mm + "月" : MONTHS_EN[mm - 1] + " " + y;
    if (days > 60) return { text: monthText, kind: "old", title: s };
    var ago = zh ? (days === 0 ? "今天" : days + "天前") : (days === 0 ? "today" : days + "d ago");
    if (days <= 7) return { text: (zh ? "新上线 · " : "New · ") + ago, kind: "new", title: s };
    return { text: ago, kind: "recent", title: s };
  }
  function launchBadgeHtml(p) {
    var li = launchInfo(p);
    if (!li) return "";
    return '<span class="age-badge age-' + li.kind + '" title="' + esc(li.title) + '">🗓 ' + esc(li.text) + "</span>";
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

  function bySection(sec) { return PROJECTS.filter(function (p) { return p.section === sec; }); }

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
    $$(".lang-btn").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-lang") === lang); });
    fillCategorySelect();
    renderMobileTabs();
    renderChips();
    renderSections();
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
    var keys = [["all", "tabHome"], ["building", "tabBuilding"], ["ecosystem", "tabEco"], ["winners", "tabOG"], ["community", "tabCommunity"]];
    $("#mobileTabs").innerHTML = keys.map(function (k) {
      return '<button class="tab' + (state.section === k[0] ? " active" : "") + '" data-section="' + k[0] + '">' + esc(t(k[1])) + "</button>";
    }).join("");
  }

  /* ---------------- category chips ---------------- */
  function poolForChips() {
    var secs = viewSections(state.section);
    return PROJECTS.filter(function (p) { return secs.indexOf(p.section) >= 0; });
  }
  function renderChips() {
    var pool = poolForChips();
    var counts = {};
    pool.forEach(function (p) { if (p.category) counts[p.category] = (counts[p.category] || 0) + 1; });
    if (state.category !== "all" && !counts[state.category]) state.category = "all";
    var order = Object.keys(CATEGORIES).filter(function (c) { return counts[c]; });
    Object.keys(counts).forEach(function (c) { if (order.indexOf(c) < 0) order.push(c); });
    var html = '<button class="chip' + (state.category === "all" ? " active" : "") + '" data-cat="all">' + esc(t("catAll")) + '<span class="n">' + pool.length + "</span></button>";
    html += order.map(function (c) {
      return '<button class="chip' + (state.category === c ? " active" : "") + '" data-cat="' + esc(c) + '">' + esc(catName(c)) + '<span class="n">' + counts[c] + "</span></button>";
    }).join("");
    $("#chips").innerHTML = html;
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
    if (state.category !== "all" && p.category !== state.category) return false;
    var q = state.query.trim().toLowerCase();
    if (!q) return true;
    var words = wordsOf(q);
    if (!words.length) return true;
    if (queryHasNameMatch(q)) return nameMatches(p, words);
    return detailMatches(p, words);
  }

  /* ---------------- card ---------------- */
  function badgeHtml(p) {
    if (p.section === "winners") {
      var b = WINNER_GROUPS.indexOf(p.badge) >= 0 ? p.badge : "cf";
      return '<span class="badge b-' + b + '">' + esc(t("badge")[b]) + "</span>";
    }
    if (p.section === "community") return '<span class="badge b-community">' + esc(t("badge").community) + "</span>";
    if (p.section === "building") return '<span class="badge b-building">' + esc(t("badge").building) + "</span>";
    return '<span class="badge b-eco">' + esc(t("badge").eco) + "</span>";
  }

  function cardHtml(p, index) {
    var name = pName(p);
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

    var tags = (state.lang === "zh" && p.tagsZh ? p.tagsZh : p.tags) || [];
    var prize = state.lang === "zh" ? (p.prizeZh || p.prize) : p.prize;
    var cls = "card" + (p.section === "winners" && p.badge === "first" ? " w-first" : "");
    var idx = p.section === "ecosystem" ? '<span class="idx">' + String(index + 1).padStart(2, "0") + "</span>" : "";
    var age = launchBadgeHtml(p);

    return (
      '<article class="' + cls + '" data-sec="' + esc(p.section) + '" data-name="' + esc(p.name) + '">' +
        '<div class="card-top">' +
          '<div class="avatar' + (p.logo ? " has-logo" : "") + '">' + logoHtml(p) + idx + "</div>" +
          '<div class="card-title-wrap">' +
            '<h3 class="card-title">' + esc(name) + "</h3>" +
            (p.handle ? '<span class="card-handle-row">' + (x ? '<a class="card-handle" href="' + esc(x) + '" target="_blank" rel="noopener noreferrer">' + esc(p.handle) + "</a>" : '<span class="card-handle">' + esc(p.handle) + "</span>") + (p.role ? '<span class="role-badge">' + esc(state.lang === "zh" && p.roleZh ? p.roleZh : p.role) + "</span>" : "") + "</span>" : "") +
          "</div>" +
          '<div class="badges">' + badgeHtml(p) + age + "</div>" +
        "</div>" +
        (p.section === "winners" && prize ? '<div class="prize">' + esc(prize) + "</div>" : "") +
        '<p class="card-desc">' + esc(pDesc(p)) + "</p>" +
        (tags.length || p.category ? '<div class="tags">' + (p.category ? '<span class="tag">' + esc(catName(p.category)) + "</span>" : "") +
          tags.map(function (tg) { return '<span class="tag">' + esc(tg) + "</span>"; }).join("") + "</div>" : "") +
        '<div class="card-links">' + links.join("") + "</div>" +
      "</article>"
    );
  }

  function ctaHtml() {
    return (
      '<div class="cta-card">' +
        "<div><h3>" + esc(t("ctaTitle")) + "</h3><p>" + esc(t("ctaText")) + "</p></div>" +
        '<button class="btn btn-gold" data-open-submit>' + esc(t("ctaBtn")) + "</button>" +
      "</div>"
    );
  }

  /* ---------------- sections ---------------- */
  function sectionHeadHtml(kickerIdx, key, count) {
    return (
      '<div class="section-head"><div>' +
        '<p class="section-kicker">' + esc(t("secKicker")[kickerIdx]) + "</p>" +
        '<h2 class="section-title">' + esc(t("secTitle")[key]) + "</h2>" +
        '<p class="section-sub">' + esc(t("secSub")[key]) + "</p>" +
      "</div>" +
      '<span class="section-count">' + count + " " + esc(t("projects")) + "</span></div>"
    );
  }

  function winnersBodyHtml(list) {
    var body = "";
    WINNER_GROUPS.forEach(function (g) {
      var gl = list.filter(function (p) { return (p.badge || "cf") === g; });
      if (!gl.length) return;
      body += '<div class="group-label">' + esc(t("grp")[g]) + "</div>";
      body += '<div class="grid">' + gl.map(function (p) { return cardHtml(p, 0); }).join("") + "</div>";
    });
    var other = list.filter(function (p) { return WINNER_GROUPS.indexOf(p.badge) < 0 && p.badge; });
    if (other.length) body += '<div class="grid">' + other.map(function (p) { return cardHtml(p, 0); }).join("") + "</div>";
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

  function renderSections() {
    var root = $("#sectionsRoot");
    var out = [];
    var total = 0;
    var filtering = state.query.trim() !== "" || state.category !== "all";
    var secs = viewSections(state.section);
    var kicker = 0; /* sequential numbering of the sections actually rendered */

    /* Section 01 — Currently Building (with the Submit CTA card) */
    if (secs.indexOf("building") >= 0) {
      var bld = bySection("building").filter(matches);
      var showCta = !filtering;
      if (bld.length || showCta) {
        total += bld.length;
        out.push(
          '<section class="section" id="sec-building">' +
            sectionHeadHtml(kicker++, "building", bld.length) +
            '<div class="grid">' + bld.map(function (p) { return cardHtml(p, 0); }).join("") + (showCta ? ctaHtml() : "") + "</div>" +
          "</section>"
        );
      }
    }

    /* Section 02 — TapeOut Ecosystem */
    if (secs.indexOf("ecosystem") >= 0) {
      var ecoAll = bySection("ecosystem");
      var eco = ecoAll.filter(matches);
      if (eco.length) {
        total += eco.length;
        out.push(
          '<section class="section" id="sec-ecosystem">' +
            sectionHeadHtml(kicker++, "ecosystem", eco.length) +
            '<div class="grid">' + eco.map(function (p) { return cardHtml(p, ecoAll.indexOf(p)); }).join("") + "</div>" +
          "</section>"
        );
      }
    }

    /* Section 03 — OG Building (award winners, grouped by prize) */
    if (secs.indexOf("winners") >= 0) {
      var win = bySection("winners").filter(matches);
      if (win.length) {
        total += win.length;
        out.push(
          '<section class="section" id="sec-winners">' +
            sectionHeadHtml(kicker++, "winners", win.length) +
            winnersBodyHtml(win) +
          "</section>"
        );
      }
    }

    /* Section 04 — Community Building (community projects only) */
    if (secs.indexOf("community") >= 0) {
      var com = bySection("community").filter(matches);
      if (com.length) {
        total += com.length;
        out.push(
          '<section class="section" id="sec-community">' +
            sectionHeadHtml(kicker++, "community", com.length) +
            '<div class="grid">' + com.map(function (p) { return cardHtml(p, 0); }).join("") + "</div>" +
          "</section>"
        );
      }
    }

    root.innerHTML = out.join("");
    $("#emptyState").hidden = out.length > 0;
    var rc = $("#resultCount");
    rc.textContent = filtering ? t("results").replace("{n}", total) : "";
    syncTabs();
  }

  function setSection(sec, scroll) {
    state.section = VIEWS.indexOf(sec) >= 0 ? sec : "all";
    renderMobileTabs();
    renderChips();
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

  function q(s) { return '"' + String(s == null ? "" : s).replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\r?\n/g, "\\n") + '"'; }

  function generateEntry(f) {
    var name = f.name.value.trim();
    var nameZh = f.nameZh ? (f.nameZh.value.trim() || name) : name;
    var handle = normalizeHandle(f.handle.value);
    handle = handle ? "@" + handle : "";
    var url = normalizeUrl(f.url.value);
    var gh = normalizeUrl(f.github ? f.github.value : "");
    var lines = [
      "  {",
      "    section: " + q(f.section ? f.section.value : "building") + ",",
      "    name: " + q(name) + ",",
      "    nameZh: " + q(nameZh) + ",",
      "    logo: " + q("") + ",",
      "    handle: " + q(handle) + ",",
      "    twitter: " + q(handle ? "https://x.com/" + handle.slice(1) : "") + ",",
      "    website: " + q(url) + ",",
      "    githubUrl: " + q(gh) + ",",
      "    launchedAt: " + q("") + ",",
      "    category: " + q(f.category ? f.category.value : "Tool") + ",",
      "    tags: [],",
      "    desc: " + q(f.desc.value.trim()) + ",",
      "    descZh: " + q(f.descZh ? (f.descZh.value.trim() || f.desc.value.trim()) : f.desc.value.trim()) + ",",
      "  },",
    ];
    return lines.join("\n");
  }

  function toast(msg) {
    var el = $("#toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.hidden = true; }, 1800);
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy") ? resolve() : reject(); } catch (e) { reject(e); }
      document.body.removeChild(ta);
    });
  }

  /* ---------------- events ---------------- */
  document.addEventListener("click", function (e) {
    var tab = e.target.closest(".tab");
    if (tab) { setSection(tab.getAttribute("data-section"), true); return; }

    var chip = e.target.closest(".chip");
    if (chip) { state.category = chip.getAttribute("data-cat"); renderChips(); renderSections(); return; }

    var lb = e.target.closest(".lang-btn");
    if (lb) { setLang(lb.getAttribute("data-lang")); return; }

    if (e.target.closest("[data-open-submit], #headerSubmit, #heroSubmit, #footerSubmit")) { openModal(); return; }
    if (e.target.closest("#modalClose") || e.target === modal) { closeModal(); return; }

    if (e.target.closest("#resetBtn")) {
      state.query = ""; state.category = "all"; state.section = "all";
      $("#search").value = ""; $("#searchClear").hidden = true;
      renderMobileTabs(); renderChips(); renderSections(); return;
    }

    if (e.target.closest("#searchClear")) {
      state.query = ""; $("#search").value = ""; $("#searchClear").hidden = true; renderSections(); $("#search").focus(); return;
    }

    if (e.target.closest("#copyBtn")) {
      copyText($("#outputCode").textContent).then(function () { toast(t("copied")); }, function () { toast(t("copyFail")); });
    }
  });

  $("#search").addEventListener("input", function (e) {
    state.query = e.target.value;
    $("#searchClear").hidden = !state.query;
    renderSections();
  });

  var GH_ISSUES_NEW = "https://github.com/mdtoukib34567/TapeEcoHub/issues/new";

  function normalizeHandle(h) {
    h = String(h || "").trim()
      .replace(/^(https?:\/\/)?(www\.|mobile\.|m\.)?(x|twitter)\.com\//i, "")
      .replace(/^@+/, "").split(/[\/?#]/)[0].replace(/\s+/g, "");
    if (/^(intent|i|home|share|search)$/i.test(h)) h = "";
    return h;
  }
  function normalizeUrl(u) {
    u = String(u || "").trim();
    if (u && !/^https?:\/\//i.test(u)) u = "https://" + u;
    return u;
  }
  function readForm(f) {
    var handle = normalizeHandle(f.handle.value);
    return {
      name: f.name.value.trim(),
      handle: handle ? "@" + handle : "",
      twitter: handle ? "https://x.com/" + handle : "",
      website: normalizeUrl(f.url.value),
      githubUrl: normalizeUrl(f.github ? f.github.value : ""),
      desc: f.desc.value.trim(),
    };
  }
  function buildJson(d, f) {
    return JSON.stringify({
      name: d.name,
      handle: d.handle,
      twitter: d.twitter,
      website: d.website,
      githubUrl: d.githubUrl,
      description: d.desc,
    }, null, 2);
  }

  function buildIssueUrl(d) {
    var title = "[Submission] " + d.name;
    var body = [
      "### TapeEcoHub Project Submission",
      "",
      "- **Project Name:** " + d.name,
      "- **X Handle:** " + (d.handle || "(none)"),
      "- **X / Twitter:** " + (d.twitter || "(none)"),
      "- **Website Link:** " + (d.website || "(none)"),
      "- **GitHub Code Link:** " + (d.githubUrl || "(none)"),
      "",
      "### Project Details",
      d.desc || "(none)",
      "",
      "---",
      "_Submitted via the TapeEcoHub Submit Project form. Auto-review checks launch date, reward status and category._",
    ].join("\n");
    return GH_ISSUES_NEW + "?labels=submission&title=" + encodeURIComponent(title) + "&body=" + encodeURIComponent(body);
  }
  function validateForm(f) {
    var err = $("#formError");
    var d = readForm(f);
    if (!d.name) { err.textContent = t("errName"); err.hidden = false; f.name.focus(); return null; }
    if (d.handle && !/^[A-Za-z0-9_]{1,15}$/.test(d.handle.slice(1))) { err.textContent = t("errHandle"); err.hidden = false; f.handle.focus(); return null; }
    err.hidden = true;
    return d;
  }
  function submitToGitHub() {
    var f = $("#submitForm");
    var d = validateForm(f);
    if (!d) return;
    var url = buildIssueUrl(d);
    var a = $("#ghSubmitLink");
    if (a) a.href = url;
    window.open(url, "_blank", "noopener");
    toast(t("ghOpened"));
  }

  $("#submitForm").addEventListener("submit", function (e) {
    e.preventDefault();
    submitToGitHub();
  });

  document.addEventListener("click", function (e) {
    if (e.target.closest("#jsonBtn")) {
      var f = $("#submitForm");
      var d = validateForm(f);
      if (!d) return;
      f.url.value = d.website;
      if (f.github) f.github.value = d.githubUrl;
      f.handle.value = d.handle;
      $("#outputCode").textContent = buildJson(d, f);
      $("#output").hidden = false;
      copyText($("#outputCode").textContent).then(function () { toast(t("copied")); }, function () { toast(t("copyFail")); });
      $("#output").scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  });

  window.TapeEcoHub = { buildIssueUrl: buildIssueUrl, buildJson: buildJson, launchInfo: launchInfo };

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !modal.hidden) closeModal();
    if (e.key === "/" && modal.hidden && document.activeElement !== $("#search")) { e.preventDefault(); $("#search").focus(); }
  });

  /* ---------------- init ---------------- */
  applyLang();
})();
