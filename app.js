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
      heroTitle1: "TapeOut ecosystem,",
      heroTitle2: "and community builder.",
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
        building: "Projects and builders actively working right now.",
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
      modalSub: "Submit your project in one click — free for every builder, no login needed.",
      banner: "Free for all builders. No login needed — after you submit, our AI curator automatically verifies launch date, reward status, and category within 1–3 minutes and publishes it to TapeEcoHub.",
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
      tabHome: "首页", tabBuilding: "正在建设", tabEco: "生态系统", tabOG: "OG 建设", tabCommunity: "社区建设",
      heroEyebrow: "社区目录 · TapeOut 与 X Layer",
      heroTitle1: "TapeOut 生态，",
      heroTitle2: "与社区建设者。",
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
        building: "目前正在积极开发的项目与建设者。",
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
      modalSub: "一键提交你的项目——面向每一位开发者免费开放，无需登录。",
      banner: "面向所有开发者免费开放，无需登录。提交后，我们的 AI 审核员将在 1–3 分钟内自动核验上线时间、获奖状态与分类，并发布到 TapeEcoHub。",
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
    if (submitting) $("#submitBtn").textContent = t("submitting");
    fillCategorySelect();
    renderMobileTabs();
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

  /* Home / search order: ecosystem → winners (prize order) → community → building */
  var FLAT_ORDER = ["ecosystem", "winners", "community", "building"];
  function flatList(secs) {
    var out = [];
    FLAT_ORDER.forEach(function (sec) {
      if (secs.indexOf(sec) < 0) return;
      var list = bySection(sec);
      if (sec === "winners") {
        WINNER_GROUPS.forEach(function (g) {
          out = out.concat(list.filter(function (p) { return (p.badge || "cf") === g; }));
        });
        out = out.concat(list.filter(function (p) { return WINNER_GROUPS.indexOf(p.badge) < 0 && p.badge; }));
        out = out.concat(list.filter(function (p) { return !p.badge; }));
      } else {
        out = out.concat(list);
      }
    });
    return out;
  }

  function flatGridHtml(list) {
    var eco = bySection("ecosystem");
    return '<div class="grid flat-grid">' + list.map(function (p) {
      return cardHtml(p, p.section === "ecosystem" ? eco.indexOf(p) : 0);
    }).join("") + "</div>";
  }

  function renderSections() {
    var root = $("#sectionsRoot");
    var out = [];
    var searching = state.query.trim() !== "";
    var secs = viewSections(state.section);
    var total = 0;

    if (state.section === "all" || searching) {
      /* Home (or any search): one flat grid, no section headers */
      var pool = flatList(state.section === "all" ? FLAT_ORDER : secs);
      var list = searching ? pool.filter(matches) : pool;
      total = list.length;
      if (list.length) out.push('<div class="flat-view" id="flat-view">' + flatGridHtml(list) + "</div>");
    } else if (state.section === "building") {
      var bld = bySection("building").filter(matches);
      if (bld.length) {
        total = bld.length;
        out.push('<section class="section" id="sec-building">' + sectionHeadHtml(0, "building", bld.length) +
          '<div class="grid">' + bld.map(function (p) { return cardHtml(p, 0); }).join("") + "</div></section>");
      }
    } else if (state.section === "ecosystem") {
      var ecoAll = bySection("ecosystem");
      var eco = ecoAll.filter(matches);
      if (eco.length) {
        total = eco.length;
        out.push('<section class="section" id="sec-ecosystem">' + sectionHeadHtml(1, "ecosystem", eco.length) +
          '<div class="grid">' + eco.map(function (p) { return cardHtml(p, ecoAll.indexOf(p)); }).join("") + "</div></section>");
      }
    } else if (state.section === "winners") {
      var win = bySection("winners").filter(matches);
      if (win.length) {
        total = win.length;
        out.push('<section class="section" id="sec-winners">' + sectionHeadHtml(2, "winners", win.length) +
          winnersBodyHtml(win) + "</section>");
      }
    } else if (state.section === "community") {
      var com = bySection("community").filter(matches);
      if (com.length) {
        total = com.length;
        out.push('<section class="section" id="sec-community">' + sectionHeadHtml(3, "community", com.length) +
          '<div class="grid">' + com.map(function (p) { return cardHtml(p, 0); }).join("") + "</div></section>");
      }
    }

    root.innerHTML = out.join("");
    $("#emptyState").hidden = out.length > 0;
    var rc = $("#resultCount");
    rc.textContent = searching ? t("results").replace("{n}", total) : "";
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

  /* ---------------- events ---------------- */
  document.addEventListener("click", function (e) {
    var tab = e.target.closest(".tab");
    if (tab) { setSection(tab.getAttribute("data-section"), true); return; }

    var lb = e.target.closest(".lang-btn");
    if (lb) { setLang(lb.getAttribute("data-lang")); return; }

    if (e.target.closest("[data-open-submit], #headerSubmit")) { openModal(); return; }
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
    $("#searchClear").hidden = !state.query;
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
    if (u && !/^https?:\/\//i.test(u)) u = "https://" + u;
    return u;
  }
  function validUrl(u) {
    if (!u) return true;
    if (u.length > 300) return false;
    try { var x = new URL(u); return x.protocol === "http:" || x.protocol === "https:"; } catch (e) { return false; }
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


  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !modal.hidden) closeModal();
    if (e.key === "/" && modal.hidden && document.activeElement !== $("#search")) { e.preventDefault(); $("#search").focus(); }
  });

  /* ---------------- init ---------------- */
  applyLang();
})();
