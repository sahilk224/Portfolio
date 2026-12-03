/* Mohammad Sahil portfolio. Plain JS, no build step. */
(function () {
  "use strict";
  var CFG = window.SITE_CONFIG || {};
  var CACHE = "pf2-cache";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var clone = function (o) { return JSON.parse(JSON.stringify(o)); };
  function md(s) {
    return esc(s)
      .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+|mailto:[^)\s]+|\/[^)\s]*)\)/g, function (_, t, u) { return /^\/work\//.test(u) ? '<a href="' + u + '" data-nav="' + u + '" class="ul">' + t + "</a>" : '<a href="' + u + '" target="_blank" rel="noopener" class="ul">' + t + "</a>"; })
      .replace(/\{sz=(\d{2})\}/g, '<span data-sz="$1" style="font-size:$1px;line-height:1.3">').replace(/\{\/sz\}/g, "</span>")
      .replace(/\{b\}/g, "<b>").replace(/\{\/b\}/g, "</b>").replace(/\{i\}/g, "<i>").replace(/\{\/i\}/g, "</i>")
      .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>")
      .replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<i>$2</i>");
  }
  function getP(o, path) { return path.split(".").reduce(function (a, k) { return a == null ? a : a[k]; }, o); }
  function setP(o, path, v) { var ks = path.split("."), last = ks.pop(); var t = ks.reduce(function (a, k) { return a[k]; }, o); t[last] = v; }

  /* ---------- data ---------- */
  var site = clone(window.SITE_DEFAULTS);
  try { var c = JSON.parse(localStorage.getItem(CACHE) || "null"); if (c && c.v === 2) site = c; } catch (e) {}
  var DEF = window.SITE_DEFAULTS;
  var OLD_CONTACT = "Easy! Email me at [Sahilnaangi225@gmail.com](mailto:Sahilnaangi225@gmail.com), call or WhatsApp on **+91 99909 46934**, connect on [LinkedIn](https://www.linkedin.com/in/mdsahil7860/), or see my storytelling videos on [Instagram](https://www.instagram.com/sahillll.06/). I reply faster than you'd think.";
  var OLD_RESUME = "https://lvugfcfcilmsafhjqlol.supabase.co/storage/v1/object/public/resumes/mrn702hp3rhb/Sahil_Resume.pdf";
  function migrate(s) {
    if (!s.kbV) { s.kb = clone(DEF.kb); s.kbV = DEF.kbV; s.chatFallback = DEF.chatFallback; delete s.chat; }
    if ((s.kbV || 0) < 2 && s.kb) {
      s.kb.forEach(function (e) { if (e.q === "How can I contact you?" && e.a === OLD_CONTACT) { var d = DEF.kb.filter(function (x) { return x.q === e.q; })[0]; if (d) { e.a = d.a; e.k = d.k; } } });
      s.kbV = 2;
    }
    if ((s.kbV || 0) < 3 && s.kb) {
      var OLDH = ["ukcao3", "1tyr1q", "z2dr0h", "18hil5y", "2kg4ht", "1g1vpol", "1bqhh4f", "80yzbn", "neljwg", "wvr62p", "vh741v", "1ieah43", "mw0b3x", "d6iqwy", "m2jn5m", "18ul4ch", "17by73u", "1kcm8mj", "32nnwc", "h2tydm", "1lzgbni", "t1s6um", "wj9s4g", "6nih9x", "ag6vtd", "1p1g9dy", "9az9v2", "onksx2", "10y2qwj", "di14q6", "jiprgx", "1cythgu", "19u3004", "18sb3vw"];
      var hash = function (t) { var x = 5381; for (var c of String(t)) x = ((x * 33) ^ c.codePointAt(0)) >>> 0; return x.toString(36); };
      var keep = s.kb.filter(function (e) { return OLDH.indexOf(hash(e.a)) < 0; });
      var keepQ = keep.map(function (e) { return e.q; });
      s.kb = clone(DEF.kb).filter(function (e) { return keepQ.indexOf(e.q) < 0; }).concat(keep);
      if (OLDH.indexOf(hash(s.chatFallback)) >= 0) s.chatFallback = DEF.chatFallback;
      s.kbV = 3;
    }
    if (!s.layersV) {
      (s.projects || []).forEach(function (pr) {
        var d = (DEF.projects || []).filter(function (x) { return x.slug === pr.slug; })[0];
        if (!pr.case || !d || !d.case) return;
        pr.case.sections.forEach(function (sec) {
          var ds = d.case.sections.filter(function (x) { return x.label === sec.label; })[0];
          if (!ds) return;
          sec.blocks.forEach(function (b, bi) {
            if (b.t === "feat" && b.items && b.items[0] && b.items[0][0] === "Identity" && ds.blocks[bi] && ds.blocks[bi].t === "layers") sec.blocks[bi] = clone(ds.blocks[bi]);
          });
        });
      });
      s.layersV = 1;
    }
    if (!s.bachV) {
      var bp0 = (s.projects || []).filter(function (x) { return x.slug === "bachatt"; })[0], bd = (DEF.projects || []).filter(function (x) { return x.slug === "bachatt"; })[0];
      if (bp0 && bd && bp0.case && bp0.case.sections.map(function (x) { return x.label; }).join("|") === "Overview|Team|Challenge|Impact|Process|Intent screen|Homepage") bp0.case = clone(bd.case);
      s.bachV = 1;
    }
    if (s.bachV < 2) {
      var bq = (s.projects || []).filter(function (x) { return x.slug === "bachatt"; })[0], bqd = (DEF.projects || []).filter(function (x) { return x.slug === "bachatt"; })[0];
      if (bq && bq.case && bqd && bqd.case) {
        var map = {}, walk = function (o, f) { if (o && typeof o === "object") { f(o); Object.keys(o).forEach(function (k) { walk(o[k], f); }); } };
        var olds = [], news = [];
        walk(bqd.case, function (o) { if (o.t === "media" || (o.img && o.h !== undefined)) news.push(o); });
        ["phone", "i1", "i2", "i3", "i4", "i5", "i6", "i7", "i8", "h1", "h2", "h3", "h4", "h5", "journey", "final", "mockups"].forEach(function (n) { map["images/bachatt/" + n + ".jpg"] = 1; });
        walk(bq.case, function (o) {
          if (o.t === "split" && o.rows && o.rows.some(function (r) { return /images\/bachatt\//.test(r.img || ""); })) o.frame = true;
          if (o.img && map[o.img]) {
            var nm = o.img.split("/").pop().replace(".jpg", ""), nn = { phone: "cover", final: "home4", mockups: "iso" }[nm] || nm;
            var hit = news.filter(function (x) { return x.img && x.img.indexOf("/v2/" + nn + ".") > -1; })[0];
            if (hit) { o.img = hit.img; if (hit.ratio) o.ratio = hit.ratio; delete o.crop; }
          }
          ["p", "d", "text"].forEach(function (k) { if (typeof o[k] === "string") o[k] = o[k].replace(/images\/bachatt\/(intent|home)-full\.jpg/g, "images/bachatt/v2/$1-full.jpg"); });
        });
      }
      s.bachV = 2;
    }
    if (s.bachV < 3) {
      var br = (s.projects || []).filter(function (x) { return x.slug === "bachatt"; })[0], brd = (DEF.projects || []).filter(function (x) { return x.slug === "bachatt"; })[0];
      if (br && br.case && brd && brd.case) ["Team", "Challenge", "Impact"].forEach(function (l) {
        var a1 = br.case.sections.filter(function (x) { return x.label === l; })[0], a2 = brd.case.sections.filter(function (x) { return x.label === l; })[0];
        if (a1 && a2 && !a1.blocks.some(function (b) { return /^(team|numlist|bars)$/.test(b.t) || b.cards; })) a1.blocks = clone(a2.blocks);
      });
      s.bachV = 3;
    }
    if (s.bachV < 4) {
      (s.projects || []).forEach(function (pr) { if (pr.case) pr.case.sections.forEach(function (sec) { sec.blocks.forEach(function (b) { if (b.t === "stats" && b.cards) b.items.forEach(function (it) { it[0] = String(it[0]).replace(/^↑\s*/, "+"); }); }); }); });
      s.bachV = 4;
    }
    if (!s.challV) {
      (s.projects || []).forEach(function (pr) {
        var d = (DEF.projects || []).filter(function (x) { return x.slug === pr.slug; })[0];
        if (!pr.case || !d || !d.case) return;
        pr.case.sections.forEach(function (sec) {
          var ds = d.case.sections.filter(function (x) { return x.label === sec.label; })[0];
          if (!ds || !ds.blocks[0] || ds.blocks[0].t !== "challenges") return;
          if (sec.blocks.length && sec.blocks.every(function (b) { return b.t === "sub" && /^Challenge \d/i.test(b.h || ""); })) sec.blocks = clone(ds.blocks);
        });
      });
      s.challV = 1;
    }
    if (s.links) s.links.forEach(function (l) { if (l[1] === "https://www.behance.net/") l[1] = "https://www.behance.net/sahilkhan562"; });
    if (s.cur === "Designing @ Primathon\nin India") s.cur = DEF.cur;
    if (s.prev === "Visual design @ Avsar, UI/UX @ Primathon,\nand AI, fintech and sci-fi projects.") s.prev = DEF.prev;
    if (s.jobs && !s.jobs.some(function (j) { return /indegene/i.test(j.org); })) {
      s.jobs.forEach(function (j) { if (j.y === "Now" && /primathon/i.test(j.org)) j.y = "2024"; });
      s.jobs.unshift({ y: "Now", org: "Indegene", role: "UI Designer" });
    }
    if (s.links) {
      s.links.forEach(function (l) { if (l[1] === OLD_RESUME) l[1] = "/resume.pdf"; });
      if (!s.links.some(function (l) { return /instagram/i.test(l[1]); })) s.links.splice(2, 0, ["Instagram", "https://www.instagram.com/sahillll.06/"]);
    }
    return s;
  }
  site = migrate(site);
  var ui = { page: "work", slug: null, filter: "All", chat: false, msgs: [], sec: 0, editing: false, canEdit: false, sel: null, sheet: null, addAt: null, composing: false, noteErr: "", status: "ok", login: false, online: 1, notes: null, notesErr: false, drag: null, drop: null };
  var hist = [], lastSnap = 0, lastPage = null, store = null, sb = null, saveT = null;

  /* ---------- routing ---------- */
  function parse() {
    var p = location.pathname.replace(/\/+$/, "") || "/";
    ui.login = p === "/login" || location.hash === "#login";
    if (p === "/fun") ui.page = "fun";
    else if (p === "/notes") ui.page = "notes";
    else if (p === "/about") ui.page = "about";
    else if (p.indexOf("/work/") === 0) { ui.page = "case"; ui.slug = decodeURIComponent(p.slice(6)); }
    else ui.page = "work";
  }
  function go(path, keepScroll) {
    if (location.pathname !== path) history.pushState({}, "", path);
    parse(); ui.sel = null; ui.addAt = null; ui.composing = false; hideAsk();
    render();
    if (!keepScroll) window.scrollTo(0, 0);
  }
  window.addEventListener("popstate", function () { parse(); render(); });

  /* ---------- small helpers for markup ---------- */
  function T(path, opts) {
    opts = opts || {};
    var v = getP(site, path); v = v == null ? "" : v;
    var attrs = ' data-path="' + path + '" data-ph="' + esc(opts.ph || "Type here") + '"' + (ui.editing ? ' contenteditable="true" spellcheck="true"' : "");
    var tag = opts.tag || "span";
    var inner = md(v);
    return "<" + tag + attrs + (opts.cls ? ' class="' + opts.cls + '"' : "") + (opts.style ? ' style="' + opts.style + '"' : "") + ">" + inner + "</" + tag + ">";
  }
  function isVideo(u) { return /\.(mp4|webm|mov)(\?|$)/i.test(u || "") || /^data:video/.test(u || ""); }
  function mediaEl(u, alt, crop) {
    if (!u) return "";
    if (!/^(https?:|\/|data:|blob:)/.test(u)) u = "/" + u;
    if (crop && crop.c) {
      var c = crop.c, w = c[2] - c[0], h = c[3] - c[1];
      var st = "width:" + (crop.iw / w * 100) + "%;height:" + (crop.ih / h * 100) + "%;left:" + (-c[0] / w * 100) + "%;top:" + (-c[1] / h * 100) + "%";
      return '<img class="crop" src="' + esc(u) + '" alt="' + esc(alt) + '" loading="lazy" style="' + st + '">';
    }
    if (isVideo(u)) return '<video class="fill" src="' + esc(u) + '" autoplay muted loop playsinline></video>';
    return '<img class="fill" src="' + esc(u) + '" alt="' + esc(alt) + '" loading="lazy">';
  }
  function toolbar(btns) {
    return '<div class="etb" data-stop="1">' + btns.map(function (b) { return b === "|" ? '<span class="sp"></span>' : b; }).join("") + "</div>";
  }
  function B(act, label, extra) { return '<button data-act="' + act + '"' + (extra || "") + ">" + label + "</button>"; }
  var spark = '<svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" aria-hidden="true"><path d="M8 1.5v3.5M8 11v3.5M1.5 8H5M11 8h3.5M3.4 3.4l2.1 2.1M10.5 10.5l2.1 2.1M12.6 3.4l-2.1 2.1M5.5 10.5l-2.1 2.1"/></svg>';
  var xIcon = '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" aria-hidden="true"><path d="M3 3l8 8M11 3l-8 8"/></svg>';

  /* ---------- pages ---------- */
  function projIndex(slug) { for (var i = 0; i < site.projects.length; i++) if (site.projects[i].slug === slug) return i; return -1; }
  var LABEL = { "case": "View project", link: "View website", soon: "Coming soon" };

  function workPage() {
    var vis = [];
    site.projects.forEach(function (p, i) { if (ui.editing || !p.hide) vis.push(i); });
    var cols = [[], []];
    vis.forEach(function (i, k) { cols[k % 2].push(i); });
    var addCol = vis.length % 2;
    var col = function (list, ci) {
      return '<div class="wcol">' + list.map(function (i) {
        var p = site.projects[i], key = "card:" + i, sel = ui.editing && ui.sel === key;
        var cls = "card" + (sel ? " selected" : "") + (ui.drag === i ? " dragging" : "") + (ui.drop === i && ui.drag !== i ? " dropT" : "");
        return '<div class="' + cls + '" data-sel="' + key + '" data-card="' + i + '"' + (ui.editing ? ' draggable="true"' : "") + ' data-cursor="' + (ui.editing ? "" : LABEL[p.opens] || "View project") + '" style="' + (p.hide ? "opacity:.45" : "") + '">' +
          '<div class="tile" style="aspect-ratio:' + esc(p.ratio || "463/291") + '">' +
          (p.img ? mediaEl(p.img, p.title + " thumbnail") : '<span class="nm">' + esc(p.title) + "</span>") +
          '<div class="ov"></div>' + (p.hide && ui.editing ? '<span class="hidden-tag">Hidden</span>' : "") +
          (sel ? toolbar([B("replace", "Replace", ' data-path="projects.' + i + '.img"'), "|", B("settings", "Settings", ' data-i="' + i + '"')]) : "") +
          "</div>" +
          '<div class="cap">' + T("projects." + i + ".title", { cls: "ink80", ph: "Title" }) + '<span class="ink25">/</span>' + (!ui.editing && p.opens === "case" && p.case ? metaFaces(p, i) : T("projects." + i + ".meta", { cls: "ink55", ph: "Shipped 2026" })) + "</div></div>";
      }).join("") + (ui.editing && ci === addCol ? '<button class="ghost" data-act="add-project" style="aspect-ratio:463/291">+ New project</button>' : "") + "</div>";
    };
    return '<div class="' + pgc() + '">' +
      T("hero", { tag: "h1", cls: "hero-h serif", ph: "Your headline" }) +
      '<div class="now"><div style="min-width:184px"><p class="ink55">Currently</p>' + T("cur", { tag: "p", cls: "ink80 pre", style: "margin-top:4px" }) + "</div>" +
      '<div><p class="ink55">Previously</p>' + T("prev", { tag: "p", cls: "ink80 pre", style: "margin-top:4px" }) + "</div></div>" +
      '<div class="wcols">' + col(cols[0], 0) + col(cols[1], 1) + "</div></div>";
  }

  function funPage() {
    var tags = ["All"].concat(site.funTags || []);
    var items = [];
    site.fun.forEach(function (f, i) { if (ui.filter === "All" || f.tag === ui.filter) items.push(i); });
    var cols = [[], [], [], []];
    items.forEach(function (i, k) { cols[k % 4].push(i); });
    return '<div class="' + pgc() + '" style="display:flex;flex-direction:column;gap:20px"><div class="chips">' +
      tags.map(function (t) { return '<button class="chip' + (ui.filter === t ? " on" : "") + '" data-act="filter" data-v="' + esc(t) + '">' + esc(t) + "</button>"; }).join("") +
      '</div><div class="g4">' + cols.map(function (list, ci) {
        return '<div class="gcol">' + list.map(function (i) {
          var f = site.fun[i], key = "fun:" + i, sel = ui.editing && ui.sel === key;
          var inner = '<div class="ph' + (sel ? " selected" : "") + '" data-sel="' + key + '" style="height:' + (f.h || 240) + 'px">' + (f.img ? mediaEl(f.img, f.title) : "[Your image]") +
            (sel ? toolbar([B("replace", "Replace", ' data-path="fun.' + i + '.img"'), "|", '<input data-field="fun.' + i + '.link" placeholder="Link (optional)" value="' + esc(f.link || "") + '">', "|", B("del-fun", "Remove", ' data-i="' + i + '"')]) : "") + "</div>" +
            T("fun." + i + ".title", { tag: "p", cls: "ink80", style: "margin-top:10px;font-size:14px;line-height:20px", ph: "Title" }) +
            T("fun." + i + ".tag", { tag: "p", cls: "ink55", style: "font-size:14px;line-height:20px", ph: "Tag" });
          return (f.link && !ui.editing ? '<a class="card" href="' + esc(f.link) + '" target="_blank" rel="noopener" data-cursor="View">' : '<div class="card" data-cursor="' + (ui.editing ? "" : "View") + '">') + inner + (f.link && !ui.editing ? "</a>" : "</div>");
        }).join("") + (ui.editing && ci === items.length % 4 ? '<button class="ghost" data-act="add-fun" style="height:200px">+ Add work</button>' : "") + "</div>";
      }).join("") + "</div></div>";
  }

  function notesPage() {
    var notes = ui.notes || [];
    var cols = [[], [], [], []];
    notes.forEach(function (n, k) { cols[(k + 1) % 4].push(k); });
    var first = '<div class="gb">' + (ui.composing ?
      '<div class="composer"><label class="sr" for="nt">Your note</label><textarea id="nt" rows="3" placeholder="Say something…" maxlength="280"></textarea>' +
      '<div style="display:flex;gap:8px;align-items:center"><label class="sr" for="nn">Your name</label><input id="nn" placeholder="Your name" maxlength="40" style="flex:1;min-width:0;font-size:13px">' +
      '<button class="tinyb" data-act="note-cancel" style="padding:4px 6px">Cancel</button><button class="btn-or" data-act="note-post">Post</button></div>' +
      (ui.noteErr ? '<div style="color:#b3361a;font-size:13px">' + esc(ui.noteErr) + "</div>" : "") + "</div>" :
      '<button class="newnote" data-act="note-new"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="M6 1v10M1 6h10"/></svg>New note</button>') + "</div>";
    var cell = function (k) {
      var n = notes[k];
      return '<div class="notecell"><div class="note' + (ui.notesFresh ? " gb" : "") + '" style="animation-delay:' + (k * 0.04).toFixed(2) + 's;' + (n.hidden ? "opacity:.45" : "") + '">' +
        '<p class="ink55 pre" style="flex:1;word-break:break-word">' + esc(n.text) + "</p>" +
        '<p class="ink40" style="padding-top:12px;font-size:13px;line-height:18px">' + esc(n.name || "anonymous") + "</p>" +
        '<span class="date ink40">' + esc(fmtDate(n.created_at)) + "</span>" +
        (ui.editing && n.id ? '<div style="position:absolute;right:12px;top:10px;display:flex;gap:10px">' + B("note-hide", n.hidden ? "Show" : "Hide", ' class="tinyb" data-id="' + esc(n.id) + '"') + B("note-del", "Delete", ' class="tinyb" data-id="' + esc(n.id) + '" style="color:#b3361a"') + "</div>" : "") +
        "</div></div>";
    };
    var body = ui.notes === null ? '<p class="ink40">Loading notes…</p>' :
      '<div class="g4' + (ui.composing ? " dimmed" : "") + '">' + cols.map(function (list, ci) {
        return '<div class="gcol" style="gap:16px">' + (ci === 0 ? first : "") + list.map(cell).join("") + "</div>";
      }).join("") + "</div>" + (ui.notesErr ? '<p class="ink40" style="margin-top:24px;font-size:13px">Notes are in preview mode until the notes table is set up.</p>' : "");
    ui.notesFresh = false;
    return '<div class="' + pgc() + '">' + body + "</div>";
  }
  function fmtDate(d) { try { return new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }); } catch (e) { return ""; } }

  function aboutPage() {
    var g = site.gallery, n = 0;
    return '<div class="' + pgc() + '"><div class="bio ink55">' + site.bio.map(function (_, i) { return T("bio." + i, { tag: "p", md: true }); }).join("") +
      (ui.editing ? '<div class="hints" style="margin-top:0"><button data-act="add-bio">+ Paragraph</button>' + (site.bio.length > 1 ? '<button data-act="del-bio">Remove last paragraph</button>' : "") + "</div>" : "") + "</div>" +
      '<div class="jobs">' + site.jobs.map(function (j, i) {
        return '<div class="job blk">' + T("jobs." + i + ".y", { tag: "p", style: "color:" + (i === 0 ? "#e65f2e" : "rgba(50,64,79,.55)") }) +
          "<div>" + T("jobs." + i + ".org", { tag: "p", cls: "ink80" }) + T("jobs." + i + ".role", { tag: "p", cls: "ink55" }) + "</div>" +
          (ui.editing ? '<button class="tinyb bx" data-act="del-job" data-i="' + i + '">Remove</button>' : "") + "</div>";
      }).join("") + (ui.editing ? '<div class="hints" style="margin-top:4px"><button data-act="add-job">+ Role</button></div>' : "") + "</div>" +
      '<div class="g4 gal">' + g.map(function (t, i) {
        var key = "gal:" + i, sel = ui.editing && ui.sel === key;
        if (t.group) n++;
        var num = t.group ? String(n).padStart(2, "0") : "";
        return "<div>" + (ui.editing ? '<p class="ink55 gh">' + (num ? num + ' <span class="ink25">/</span> ' : "") + T("gallery." + i + ".group", { ph: "Group name" }) + "</p>" :
          '<p class="ink55 gh">' + (num ? num + ' <span class="ink25">/</span> ' + esc(t.group) : "") + "</p>") +
          '<div class="ph' + (sel ? " selected" : "") + '" data-sel="' + key + '" data-cursor="' + (ui.editing ? "" : esc(t.label || "")) + '" data-pill="1" style="height:' + (t.h || 200) + 'px">' + (t.img ? mediaEl(t.img, t.label || "Photo") : "[Your photo]") +
          (sel ? toolbar([B("replace", "Replace", ' data-path="gallery.' + i + '.img"'), "|", '<input data-field="gallery.' + i + '.label" placeholder="Hover label" value="' + esc(t.label || "") + '">', "|", B("del-gal", "Remove", ' data-i="' + i + '"')]) : "") + "</div></div>";
      }).join("") + (ui.editing ? '<div><p class="gh"></p><button class="ghost" data-act="add-gal" style="height:150px">+ Photo</button></div>' : "") + "</div></div>";
  }

  function casePage() {
    var pi = projIndex(ui.slug);
    if (pi < 0 || !site.projects[pi].case) return '<div class="' + pgc() + '"><h1 class="case-h1 serif">This project isn\'t here.</h1><p class="ink55" style="margin-top:16px"><a href="/" data-nav="/" class="ul">Back to work</a></p></div>';
    var p = site.projects[pi], C = p.case, cP = "projects." + pi + ".case";
    var heroSel = ui.editing && ui.sel === "hero";
    var h = '<div id="case-hero" data-sel="hero" class="' + (heroSel ? "selected" : "") + '">' + (p.img ? mediaEl(p.img, p.title) : '<span class="nm">' + esc(p.title) + "</span>") +
      (heroSel ? toolbar([B("replace", "Replace", ' data-path="projects.' + pi + '.img"')]) : "") + "</div>";
    h += '<div class="casein ' + pgc() + '" style="animation-delay:.15s">' + T(cP + ".h1", { tag: "h1", cls: "case-h1 serif", ph: "Project title" }) +
      '<div class="g3" style="margin-top:32px">' + C.meta.map(function (m, i) { return "<div>" + T(cP + ".meta." + i + ".0", { tag: "p", cls: "ink55" }) + T(cP + ".meta." + i + ".1", { tag: "p", cls: "pre", style: "margin-top:3px" }) + "</div>"; }).join("") + "</div>";
    C.sections.forEach(function (sec, si) {
      var sp = cP + ".sections." + si;
      h += '<section class="sec" id="sec-' + si + '" data-sec="' + si + '"><div class="rule"></div>' + T(sp + ".label", { tag: "p", cls: "ink55 sec-l", ph: "Section label" });
      if (sec.h2) h += T(sp + ".h2", { tag: "h2", cls: "h2 serif", ph: "Heading" });
      if (sec.lede) h += T(sp + ".lede", { tag: "p", cls: "ink55 lede pre", md: true, ph: "Intro" });
      if (ui.editing && (!sec.h2 || !sec.lede)) h += '<div class="hints">' + (!sec.h2 ? B("sec-h2", "+ Heading", ' data-p="' + sp + '"') : "") + (!sec.lede ? B("sec-lede", "+ Intro", ' data-p="' + sp + '"') : "") + "</div>";
      sec.blocks.forEach(function (b, bi) {
        var bp = sp + ".blocks." + bi, prev = sec.blocks[bi - 1];
        var mt = bi === 0 ? (b.t === "split" ? 36 : 24) : (b.t === "sub" ? 32 : (b.t === "media" && prev && (prev.t === "sub" || prev.t === "p") ? 16 : 24));
        h += '<div class="blk" style="margin-top:' + mt + 'px">' + block(b, bp) + (ui.editing && b.t !== "media" ? '<button class="tinyb bx" data-act="del-block" data-p="' + bp + '" title="Remove block">' + xIcon + "</button>" : "") + "</div>";
      });
      if (ui.editing) {
        var open = ui.addAt === si;
        h += '<div class="addline' + (open ? " open" : "") + '" data-stop="1"><button class="addchip" data-act="add-open" data-i="' + si + '">+ Add</button>' + (open ? '<div class="addmenu">' +
          [["sub", "Text", "Heading + paragraph"], ["p", "Paragraph", "Body text"], ["feat", "Three columns", "Short points"], ["media", "Image", "Full width"], ["split", "Image rows", "Image + text"], ["table", "Table", "Rows + columns"], ["layers", "Layers", "Labels + tags"], ["challenges", "Challenges", "Problem + approach"], ["stats", "Stats", "Big numbers"], ["timeline", "Timeline", "Phases + weeks"], ["quote", "Quote", "Large statement"], ["section", "New section", "Below this one"]].map(function (o) {
            return '<button data-act="add-block" data-k="' + o[0] + '" data-p="' + sp + '" data-i="' + si + '"><span>' + o[1] + '</span><span class="ink40">' + o[2] + "</span></button>";
          }).join("") + '<button class="dz" data-act="del-section" data-i="' + si + '">Delete section</button></div>' : "") + "</div>";
      }
      h += "</section>";
    });
    return h + "</div>";
  }
  function block(b, bp) {
    var key = "m:" + bp, sel = ui.editing && ui.sel === key;
    switch (b.t) {
      case "p": return T(bp + ".text", { tag: "p", cls: "ink55 pre", md: true, ph: "Paragraph" });
      case "sub": return (b.h || ui.editing ? T(bp + ".h", { tag: "h3", cls: "h3 serif", ph: "Heading" }) : "") + (b.text || ui.editing ? T(bp + ".text", { tag: "p", cls: "ink55 pre", md: true, style: "margin-top:4px", ph: "Paragraph" }) : "");
      case "quote": return T(bp + ".text", { tag: "p", cls: "quote", ph: "A statement" });
      case "feat":
        return '<div class="g3 feat">' + b.items.map(function (it, ii) {
          return "<div>" + (it[0] || ui.editing ? T(bp + ".items." + ii + ".0", { tag: "p", ph: "Title" }) : "") + (it[1] || ui.editing ? T(bp + ".items." + ii + ".1", { tag: "p", cls: "ink55", md: true, style: it[0] || ui.editing ? "margin-top:4px" : "", ph: "Short line" }) : "") + "</div>";
        }).join("") + "</div>";
      case "list":
        return '<div class="list">' + b.items.map(function (it, ii) { return "<div>" + T(bp + ".items." + ii + ".0", { cls: "ink55" }) + T(bp + ".items." + ii + ".1", { cls: "ink80" }) + "</div>"; }).join("") + "</div>";
      case "table":
        var tm = ui.tmenu && ui.tmenu.p === bp ? ui.tmenu : null;
        var menu = function (kind, i) {
          if (!tm || tm.kind !== kind || tm.i !== i) return "";
          var o = kind === "row" ? [["row-above", "Insert row above"], ["row-below", "Insert row below"], ["row-del", "Delete row"]] : [["col-left", "Insert column left"], ["col-right", "Insert column right"], ["col-del", "Delete column"]];
          return '<div class="tmenu" data-stop="1">' + o.map(function (x) { return '<button data-act="tbl" data-op="' + x[0] + '" data-p="' + bp + '" data-i="' + i + '"' + (/del$/.test(x[0]) ? ' class="dz"' : "") + ">" + x[1] + "</button>"; }).join("") + "</div>";
        };
        var hnd = function (kind, i) { return ui.editing ? '<button class="thnd thnd-' + kind + '" data-act="tmenu" data-k="' + kind + '" data-p="' + bp + '" data-i="' + i + '" aria-label="' + (kind === "row" ? "Row" : "Column") + ' options">⋯</button>' + menu(kind, i) : ""; };
        return '<div class="tblw' + (ui.editing ? " tedit" : "") + '"><table class="tbl"><thead><tr>' + b.head.map(function (x, i) { return "<th>" + hnd("col", i) + T(bp + ".head." + i, { ph: "Header" }) + "</th>"; }).join("") + "</tr></thead><tbody>" +
          b.rows.map(function (r, ri) { return "<tr>" + r.map(function (x, ci) { return "<td>" + (ci === 0 ? hnd("row", ri) : "") + T(bp + ".rows." + ri + "." + ci, { ph: " " }) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>" +
          (ui.editing ? '<div class="hints" style="margin-top:8px">' + B("tbl", "+ Row", ' data-op="row-end" data-p="' + bp + '"') + B("tbl", "+ Column", ' data-op="col-end" data-p="' + bp + '"') + "</div>" : "");
      case "team":
        return '<div class="team">' + b.items.map(function (it, ii) {
          return '<span class="tm">' + T(bp + ".items." + ii + ".0", { cls: "tmn serif", ph: "2" }) + T(bp + ".items." + ii + ".1", { cls: "ink80", ph: "role" }) + "</span>";
        }).join("") + "</div>" + (b.note || ui.editing ? T(bp + ".note", { tag: "p", cls: "ink55", md: true, style: "margin-top:10px", ph: "Your part in it" }) : "");
      case "numlist":
        return '<ol class="numl">' + b.items.map(function (it, ii) {
          return '<li class="blk"><span class="nn">' + (ii + 1) + "." + "</span>" + T(bp + ".items." + ii, { cls: "ink80", ph: "Point" }) +
            (ui.editing ? '<button class="lx" style="opacity:1;top:-4px;right:-6px" data-act="nl" data-op="del" data-p="' + bp + '" data-i="' + ii + '" aria-label="Remove">×</button>' : "") + "</li>";
        }).join("") + "</ol>" + (ui.editing ? '<div class="hints" style="margin-top:10px">' + B("nl", "+ Point", ' data-op="add" data-p="' + bp + '" data-i="0"') + "</div>" : "");
      case "bars":
        return '<div class="barsg">' + b.groups.map(function (g, gi) {
          var gp = bp + ".groups." + gi;
          return "<div>" + T(gp + ".label", { tag: "p", cls: "barsl ink55", ph: "Group" }) + g.items.map(function (it, ii) {
            var m = /^\s*(\d+(?:\.\d+)?)\s*%/.exec(it[0] || ""), w = m ? Math.min(100, +m[1]) : 0;
            return '<div class="brow">' + '<div class="brt">' + T(gp + ".items." + ii + ".1", { cls: "ink80", ph: "What happened" }) + T(gp + ".items." + ii + ".0", { cls: "brv", ph: "10%" }) + "</div>" +
              (m ? '<div class="brb"><i style="--w:' + w + '%"></i></div>' : "") + "</div>";
          }).join("") + "</div>";
        }).join("") + "</div>";
      case "stats":
        return '<div class="stats' + (b.cards ? " cards" : "") + '">' + b.items.map(function (it, ii) {
          return '<div class="stat blk">' + T(bp + ".items." + ii + ".0", { cls: "stv serif", ph: "50%" }) + T(bp + ".items." + ii + ".1", { tag: "p", cls: "ink55", ph: "what it measures" }) +
            (ui.editing ? '<button class="lx" style="opacity:1;top:-6px;right:-6px" data-act="stat" data-op="del" data-p="' + bp + '" data-i="' + ii + '" aria-label="Remove stat">×</button>' : "") + "</div>";
        }).join("") + "</div>" + (ui.editing ? '<div class="hints" style="margin-top:10px">' + B("stat", "+ Stat", ' data-op="add" data-p="' + bp + '" data-i="0"') + "</div>" : "");
      case "timeline":
        var tot = +b.total || 12;
        var span = function (w) { var m = String(w || "").match(/(\d+)\D+(\d+)/) || String(w || "").match(/(\d+)/); var a = m ? +m[1] : 1, z = m && m[2] ? +m[2] : a; return [Math.max(0, (a - 1) / tot * 100), Math.max(4, (z - a + 1) / tot * 100)]; };
        return '<div class="tl"><div class="tlh"><span>Phase</span><span>Weeks</span><span></span></div>' + b.rows.map(function (r, ri) {
          var sp = span(r.weeks);
          return '<div class="tlr blk">' + T(bp + ".rows." + ri + ".label", { cls: "tll", ph: "Phase" }) + T(bp + ".rows." + ri + ".weeks", { cls: "ink55", ph: "1–2" }) +
            '<div class="tlt"><i style="left:' + sp[0] + "%;width:" + Math.min(100 - sp[0], sp[1]) + '%"></i></div>' +
            (ui.editing ? '<button class="tinyb bx" data-act="tlr" data-op="del" data-p="' + bp + '" data-i="' + ri + '">' + xIcon + "</button>" : "") + "</div>";
        }).join("") + '<div class="tlf ink40"><span>Week 1</span><span>Week ' + tot + "</span></div></div>" +
          (ui.editing ? '<div class="hints" style="margin-top:10px">' + B("tlr", "+ Phase", ' data-op="add" data-p="' + bp + '" data-i="0"') + "</div>" : "");
      case "challenges":
        var cm = ui.lmenu && ui.lmenu.p === bp && ui.lmenu.kind === "ch" ? ui.lmenu : null;
        return '<div class="chs">' + b.items.map(function (c, ci) {
          var cp = bp + ".items." + ci;
          var menu = cm && cm.i === ci ? '<div class="tmenu" data-stop="1" style="left:auto;right:0;top:28px">' + [["up", "Move up"], ["down", "Move down"], ["del", "Delete challenge"]].map(function (x) { return '<button data-act="chal" data-op="' + x[0] + '" data-p="' + bp + '" data-i="' + ci + '"' + (x[0] === "del" ? ' class="dz"' : "") + ">" + x[1] + "</button>"; }).join("") + "</div>" : "";
          return '<div class="chrow"><div class="chl">' + T(cp + ".k", { cls: "chk", ph: "Challenge 01" }) + T(cp + ".title", { tag: "h3", cls: "cht serif", ph: "Challenge title" }) + T(cp + ".text", { tag: "p", cls: "ink55 pre", ph: "What made it hard" }) + "</div>" +
            '<div class="chr"><p class="cha">' + T(cp + ".al", { ph: "Approach" }) + "</p>" + T(cp + ".approach", { tag: "p", cls: "ink55 pre", ph: "How you solved it" }) + "</div>" +
            (ui.editing ? '<button class="lmore" data-act="chal" data-op="menu" data-p="' + bp + '" data-i="' + ci + '" aria-label="Challenge options" style="top:30px;transform:none">⋯</button>' + menu : "") + "</div>";
        }).join("") + "</div>" + (ui.editing ? '<div class="hints" style="margin-top:10px">' + B("chal", "+ Challenge", ' data-op="add" data-p="' + bp + '" data-i="0"') + "</div>" : "");
      case "layers":
        var lm = ui.lmenu && ui.lmenu.p === bp ? ui.lmenu : null;
        return '<div class="layers">' + b.rows.map(function (r, ri) {
          var rp = bp + ".rows." + ri;
          var pal = lm && lm.kind === "color" && lm.i === ri ? '<div class="lpal" data-stop="1">' + LCOLORS.map(function (c) { return '<button data-act="lay" data-op="color" data-v="' + c + '" data-p="' + bp + '" data-i="' + ri + '" style="background:' + c + '" aria-label="Colour ' + c + '"></button>'; }).join("") + "</div>" : "";
          var rmenu = lm && lm.kind === "row" && lm.i === ri ? '<div class="tmenu" data-stop="1" style="left:auto;right:0;top:28px">' + [["up", "Move up"], ["down", "Move down"], ["del", "Delete layer"]].map(function (x) { return '<button data-act="lay" data-op="' + x[0] + '" data-p="' + bp + '" data-i="' + ri + '"' + (x[0] === "del" ? ' class="dz"' : "") + ">" + x[1] + "</button>"; }).join("") + "</div>" : "";
          return '<div class="lrow"><div class="llabel">' + (ui.editing ? '<button class="ldot" data-act="lay" data-op="pal" data-p="' + bp + '" data-i="' + ri + '" style="background:' + esc(r.color) + '" aria-label="Change colour"></button>' : '<span class="ldot" style="background:' + esc(r.color) + '"></span>') + pal + T(rp + ".label", { ph: "Layer" }) + "</div>" +
            '<div class="ltags">' + r.tags.map(function (t, ti) { return '<span class="ltag">' + T(rp + ".tags." + ti, { ph: "Tag" }) + (ui.editing ? '<button class="lx" data-act="lay" data-op="tag-del" data-p="' + bp + '" data-i="' + ri + '" data-t="' + ti + '" aria-label="Remove tag">×</button>' : "") + "</span>"; }).join("") +
            (ui.editing ? '<button class="ladd" data-act="lay" data-op="tag-add" data-p="' + bp + '" data-i="' + ri + '">+ Tag</button>' : "") + "</div>" +
            (ui.editing ? '<button class="lmore" data-act="lay" data-op="menu" data-p="' + bp + '" data-i="' + ri + '" aria-label="Layer options">⋯</button>' + rmenu : "") + "</div>";
        }).join("") + "</div>" + (ui.editing ? '<div class="hints" style="margin-top:8px">' + B("lay", "+ Layer", ' data-op="row-add" data-p="' + bp + '" data-i="0"') + "</div>" : "");
      case "media":
        return '<div class="media' + (sel ? " selected" : "") + '" data-sel="' + key + '" style="aspect-ratio:' + esc(b.ratio || "16/9") + '">' + mediaEl(b.img, b.cap || "Image", b.crop ? { c: b.crop, iw: b.iw, ih: b.ih } : null) +
          (b.cap || ui.editing ? '<span class="mono">' + (ui.editing ? T(bp + ".cap", { ph: "Label" }) : esc(b.cap)) + "</span>" : "") +
          (sel ? toolbar([B("replace", "Replace", ' data-path="' + bp + '.img"'), "|", B("fit", "Fit", ' data-p="' + bp + '"'), "|", B("del-block", "Remove", ' data-p="' + bp + '"')]) : "") + "</div>";
      case "split":
        return '<div style="display:flex;flex-direction:column;gap:48px">' + b.rows.map(function (r, ri) {
          var rp = bp + ".rows." + ri, rk = "m:" + rp, rs = ui.editing && ui.sel === rk;
          return '<div class="splitrow' + (b.frame ? " framed" : "") + '"><div class="media' + (b.frame ? " shot" : "") + (rs ? " selected" : "") + '" data-sel="' + rk + '" style="aspect-ratio:' + esc(b.frame ? "422/460" : (r.ratio || "422/236")) + '">' + mediaEl(r.img, r.h) +
            (rs ? toolbar([B("replace", "Replace", ' data-path="' + rp + '.img"'), "|", B("fit", "Fit", ' data-p="' + rp + '"')]) : "") + "</div>" +
            "<div>" + T(rp + ".h", { tag: "p", ph: "Title" }) + T(rp + ".d", { tag: "p", cls: "ink55 pre", md: true, style: "margin-top:4px", ph: "Short line" }) + "</div></div>";
        }).join("") + (ui.editing ? '<div class="hints" style="margin-top:-32px"><button data-act="add-row" data-p="' + bp + '">+ Row</button></div>' : "") + "</div>";
    }
    return "";
  }

  /* ---------- chrome ---------- */
  function pgc() { return lastPage === ui.page + (ui.slug || "") ? "" : "pg"; }
  function render() {
    var app = $("#app");
    if (ui.page !== "work") hoverCard = null;
    if (window.gsap) document.documentElement.classList.add("gs");
    var side = ui.chat || ui.sheet != null;
    var isCase = ui.page === "case", pi = isCase ? projIndex(ui.slug) : -1;
    var nav = [["Work", "/", "work"], ["Fun", "/fun", "fun"], ["Notes", "/notes", "notes"], ["About", "/about", "about"]];
    var C = pi >= 0 && site.projects[pi].case;
    var top = '<header class="top" style="right:' + (side ? "384px" : "0") + '">' +
      (isCase ? '<div class="crumb"><a href="/" data-nav="/" class="ink40">← Work</a><span class="ink25">/</span><span class="ink80">' + esc(pi >= 0 ? site.projects[pi].title : "") + "</span></div>" :
        '<a href="/" data-nav="/" class="ink55">' + esc(site.name) + "</a>") +
      '<button class="spark' + (ui.chat ? " on" : "") + '" data-act="chat" aria-label="' + (ui.chat ? "Close AI chat" : "Open AI chat") + '" aria-expanded="' + ui.chat + '"><span class="ic">' + spark + '</span><span class="lbl">SahiLLM</span></button></header>';
    var sideNav = '<nav class="side ' + (isCase ? "toc" : "navl") + '" aria-label="' + (isCase ? "Sections" : "Main") + '">' + (isCase && C ?
      C.sections.map(function (s, i) { return '<a href="#sec-' + i + '" data-sec-link="' + i + '" style="color:' + (ui.sec === i ? "#e65f2e" : "rgba(50,64,79,.4)") + '">' + (ui.sec === i ? '<span class="mk"></span>' : "") + esc(s.label) + "</a>"; }).join("") :
      nav.map(function (n) { var on = ui.page === n[2]; return '<a href="' + n[1] + '" data-nav="' + n[1] + '" style="color:' + (on ? "#e65f2e" : "rgba(50,64,79,.4)") + '"' + (on ? ' aria-current="page"' : "") + ">" + (on ? '<span class="mk"></span>' : "") + n[0] + "</a>"; }).join("")) + "</nav>";
    var view = ui.page === "fun" ? funPage() : ui.page === "notes" ? notesPage() : ui.page === "about" ? aboutPage() : isCase ? casePage() : workPage();
    var foot = '<footer class="foot"><div class="online ink40"><i></i>' + ui.online + " online</div><nav>" + site.links.map(function (l, i) {
      var key = "link:" + i, sel = ui.editing && ui.sel === key;
      return '<span style="position:relative" data-sel="' + key + '" class="' + (sel ? "selected" : "") + '">' + (ui.editing ? T("links." + i + ".0", { cls: "ink40" }) : '<a class="ink40" href="' + esc(l[1]) + '"' + (/^https?:/.test(l[1]) ? ' target="_blank" rel="noopener"' : "") + ">" + esc(l[0]) + "</a>") +
        (sel ? '<div class="etb" data-stop="1" style="top:auto;bottom:30px;right:0"><input data-field="links.' + i + '.1" placeholder="https://" value="' + esc(l[1]) + '" style="border-left:0;width:240px"></div>' : "") + "</span>";
    }).join("") + "</nav></footer>";
    var chat = chatPanel();
    var sheet = sheetPanel();
    var ebar = ui.canEdit ? (ui.editing ?
      '<div class="ebar">' + B("undo", "Undo", ' style="opacity:' + (hist.length ? 1 : 0.35) + '"') + '<span class="st ' + (ui.status === "busy" ? "busy" : ui.status === "err" ? "err" : "") + '"><i></i>' + (ui.status === "busy" ? "Saving…" : ui.status === "err" ? "Not saved" : "Saved") + "</span>" + B("edit-off", "Done", ' class="done"') + "</div>" :
      '<div class="ebar">' + B("edit-on", "Edit page") + '<span class="sp" style="width:1px;height:16px;background:rgba(50,64,79,.12)"></span>' + B("sign-out", "Sign out") + "</div>") : "";
    var login = ui.login && !ui.canEdit ? '<div class="login" data-act="login-close"><div data-stop="1"><h1 class="serif">Editor sign-in</h1><p class="ink55">Only Sahil can edit this site.</p><button class="go" data-act="login-go"><svg width="16" height="16" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C36.9 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>Continue with Google</button><p id="login-err" class="ink55" style="font-size:13px;margin-top:12px;min-height:18px"></p></div></div>' : "";
    var y = window.scrollY;
    app.className = (ui.editing ? "editing " : "") + (side ? "side-open" : "");
    app.style.paddingRight = side && window.innerWidth > 900 ? "384px" : "0";
    app.innerHTML = top + sideNav + '<main class="main" id="main">' + view + "</main>" + foot + chat + sheet + ebar + login + '<div id="askpop"><button data-act="ask-go">' + spark.replace('width="18" height="18"', 'width="15" height="15"') + "Ask SahiLLM</button></div>";
    if (Math.abs(window.scrollY - y) > 2) window.scrollTo(0, y);
    lastPage = ui.page + (ui.slug || "");
    document.title = isCase && pi >= 0 ? site.projects[pi].title + " | Mohammad Sahil" : ui.page === "work" ? "Mohammad Sahil | Product Designer" : ui.page.charAt(0).toUpperCase() + ui.page.slice(1) + " | Mohammad Sahil";
    var cb = $(".chat-body"); if (cb) cb.scrollTop = cb.scrollHeight;
    showDims();
    syncChat();
  }

  /* ---------- motion: card caption shimmer (cube-motion morph) ---------- */
  var hoverCard = null;
  function metaFaces(p, i) {
    var go = hoverCard === String(i);
    var a = '<span class="ink55"' + (go ? ' aria-hidden="true" inert' : "") + ">" + esc(p.meta) + "</span>";
    var b = '<span class="cs-go"' + (go ? "" : ' aria-hidden="true" inert') + ">Read case study →</span>";
    return '<span class="faces" data-go="' + (go ? 1 : 0) + '">' + (go ? b.replace('class="cs-go"', 'class="cs-go"') + a.replace('class="ink55"', 'class="ink55 hidden"') : a + b.replace('class="cs-go"', 'class="hidden cs-go"')) + "</span>";
  }
  function faceSwap(w) {
    var kids = Array.prototype.slice.call(w.children);
    var out = kids.filter(function (c) { return !c.hasAttribute("aria-hidden"); })[0];
    var inn = kids.filter(function (c) { return c.hasAttribute("aria-hidden"); })[0];
    if (!out || !inn) return;
    inn.classList.remove("hidden");
    window.__cm.morph(out, inn);
  }
  function setFace(card, go) {
    var w = card && card.querySelector(".faces");
    if (!w || !window.__cm) return;
    if ((w.getAttribute("data-go") === "1") === go) return;
    w.setAttribute("data-go", go ? "1" : "0");
    faceSwap(w);
  }
  document.addEventListener("pointerenter", function (e) {
    var c = e.target;
    if (e.pointerType !== "mouse" || !(c instanceof Element) || !c.matches("[data-card]")) return;
    hoverCard = c.getAttribute("data-card"); setFace(c, true);
  }, true);
  document.addEventListener("pointerleave", function (e) {
    var c = e.target;
    if (e.pointerType !== "mouse" || !(c instanceof Element) || !c.matches("[data-card]")) return;
    if (hoverCard === c.getAttribute("data-card")) hoverCard = null;
    setFace(c, false);
  }, true);
  document.addEventListener("focusin", function (e) { var c = e.target instanceof Element && e.target.closest("[data-card]"); if (c) setFace(c, true); });
  document.addEventListener("focusout", function (e) { var c = e.target instanceof Element && e.target.closest("[data-card]"); if (c && !c.contains(e.relatedTarget)) setFace(c, false); });

  /* ---------- motion: SahiLLM panel (GSAP slide + cube-motion rise/leave) ---------- */
  var CH = { open: false, el: null, tl: null, seq: 0 };
  var scrim = null;
  function calmMotion() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function getScrim() {
    if (scrim) return scrim;
    scrim = document.createElement("div");
    scrim.id = "chat-scrim";
    scrim.setAttribute("aria-hidden", "true");
    scrim.addEventListener("click", function () { closeChat(); });
    document.body.appendChild(scrim);
    return scrim;
  }
  function chatTimeline(el) {
    var g = window.gsap, s = getScrim(), d = calmMotion();
    g.set(s, { opacity: 0, visibility: "hidden" });
    g.set(el, { xPercent: 105, visibility: "hidden" });
    return g.timeline({ paused: true })
      .set([el, s], { visibility: "visible" })
      .to(s, { opacity: 1, duration: d ? 0.01 : 0.3 }, 0)
      .to(el, { xPercent: 0, duration: d ? 0.01 : 0.55, ease: "power4.out" }, 0);
  }
  function syncChat() {
    var el = $(".chatp");
    if (!el || !window.gsap) return;
    if (el !== CH.el) {
      var old = CH.tl, prog = old ? old.progress() : 0, active = old && old.isActive(), rev = old && old.reversed(), ts = old ? old.timeScale() : 1;
      if (old) old.kill();
      CH.el = el; CH.tl = chatTimeline(el);
      CH.tl.progress(prog).pause();
      if (active) { CH.tl.timeScale(ts); if (rev) CH.tl.reverse(); else CH.tl.play(); }
    }
    if (ui.chat !== CH.open) { CH.open = ui.chat; CH.seq++; CH.tl.timeScale(1).progress(ui.chat ? 1 : 0).pause(); }
    el.setAttribute("aria-hidden", CH.open ? "false" : "true");
  }
  function openChat(cb) {
    if (CH.open && ui.chat) return;
    CH.open = true; CH.seq++;
    ui.chat = true; ui.sheet = null; render();
    if (!CH.tl) return;
    CH.tl.timeScale(1).play();
    var cm = window.__cm, el = CH.el;
    if (cm && el) {
      var head = $$(".chat-body h3, .chat-in", el);
      if (head.length) cm.rise(head);
      var sugs = $$(".sug", el);
      if (sugs.length) cm.rise(sugs, { delay: 120 });
    }
    if (cb) cb();
  }
  function closeChat() {
    if (!CH.open) return;
    CH.open = false; var my = ++CH.seq;
    ui.chat = false; render();
    var el = CH.el, cm = window.__cm;
    var sugs = el ? $$(".sug", el) : [];
    var wait = cm && sugs.length ? Promise.all(cm.leave(sugs).map(function (an) { return an.finished; })) : Promise.resolve();
    wait.catch(function (err) { if (!err || err.name !== "AbortError") throw err; }).then(function () {
      if (my !== CH.seq || !CH.tl) return;
      CH.tl.timeScale(1.4).reverse();
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape" || !CH.open) return;
    var t = e.target;
    if (t && t.isContentEditable) return;
    closeChat();
  });

  /* image slot size labels (edit mode) */
  var dimRO = window.ResizeObserver ? new ResizeObserver(function (es) { es.forEach(function (e) { setDim(e.target); }); }) : null;
  function setDim(el) {
    var d = el.querySelector(":scope > .dim"); if (!d) return;
    var r = el.getBoundingClientRect();
    if (!r.width || !r.height) return;
    var full = el.id === "case-hero" ? 943 : el.closest(".splitrow") ? 422 : el.classList.contains("media") ? 703 : el.classList.contains("tile") ? 463 : 224;
    var w = full, h = Math.round(full * r.height / r.width);
    d.innerHTML = w + " × " + h + ' px<span class="dim-x"> · upload ' + w * 2 + " × " + h * 2 + "</span>";
  }
  function showDims() {
    if (dimRO) dimRO.disconnect();
    if (!ui.editing) return;
    $$("#main .tile, #case-hero, #main .media, #main .ph").forEach(function (el) {
      if (!el.querySelector(":scope > .dim")) { var d = document.createElement("span"); d.className = "dim"; d.setAttribute("aria-hidden", "true"); el.appendChild(d); }
      setDim(el); if (dimRO) dimRO.observe(el);
    });
  }

  function chatPanel() {
    var body = "";
    if (!ui.msgs.length) {
      body = '<div style="display:flex;flex-direction:column;gap:4px"><h3 class="serif" style="margin:0 0 8px;font-size:18px;line-height:27px">Hey, ask away.</h3>' +
        (ui.editing ? site.kb.map(function (c, i) {
          return '<div class="blk" style="padding:8px 0;border-bottom:1px solid rgba(50,64,79,.06)">' + T("kb." + i + ".q", { tag: "p", cls: "ink80", ph: "Question" }) + T("kb." + i + ".a", { tag: "p", cls: "ink55 pre", style: "font-size:14px;margin-top:4px", ph: "Answer" }) +
            '<p class="ink40" style="font-size:12px;margin-top:4px">Matches: ' + T("kb." + i + ".k", { ph: "words people might type, comma separated" }) + "</p>" +
            '<div class="hints" style="margin-top:6px">' + B("kb-sug", c.s ? "Suggested ✓" : "Show as suggestion", ' data-i="' + i + '"') + B("kb-del", "Delete", ' data-i="' + i + '"') + "</div></div>";
        }).join("") + '<div class="hints"><button data-act="add-q">+ Answer</button></div>' + '<div style="padding-top:8px"><p class="ink40" style="font-size:12px">When nothing matches:</p>' + T("chatFallback", { tag: "p", cls: "ink55", style: "font-size:14px" }) + "</div>" :
        site.kb.map(function (c, i) { return c.s ? i : -1; }).filter(function (i) { return i >= 0; }).map(function (i, n) {
          return '<button class="sug" data-act="ask" data-i="' + i + '" style="animation-delay:' + (0.08 * n + 0.1).toFixed(2) + 's"><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.2" style="margin-top:4px;flex-shrink:0" aria-hidden="true"><path d="M3 2v5.5h8M8.5 5l2.5 2.5L8.5 10"/></svg>' + esc(site.kb[i].q) + "</button>";
        }).join("")) + "</div>";
    }
    body += ui.msgs.map(function (m) { return '<div class="msg pre' + (m.me ? " me" : "") + '">' + (m.done ? md(m.text) : m.words.map(function (w) { return '<span class="sw">' + esc(w) + " </span>"; }).join("")) + "</div>"; }).join("");
    return '<aside class="panel chatp' + (ui.chat ? " open" : "") + '" aria-label="SahiLLM chat" ' + (ui.chat ? "" : "inert") + '><div class="ph-head"><span class="ink80" style="font-weight:500">SahiLLM</span><div style="display:flex;gap:4px">' +
      '<button class="ibtn" data-act="chat-reset" aria-label="Reset chat"><svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" aria-hidden="true"><path d="M2.5 8a5.5 5.5 0 1 0 1.7-4M2.5 2v3h3"/></svg></button>' +
      '<button class="ibtn" data-act="chat" aria-label="Close AI chat" style="color:#e65f2e">' + xIcon + '</button></div></div><div class="chat-body">' + body + "</div>" +
      '<form class="chat-in" data-form="chat"><label class="sr" for="chat-q">Ask about Sahil</label><input id="chat-q" placeholder="Ask about Sahil…" autocomplete="off"><button type="submit" aria-label="Send message"><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" aria-hidden="true"><path d="M7 12V2M3 6l4-4 4 4"/></svg></button></form></aside>';
  }

  function sheetPanel() {
    var i = ui.sheet, p = i != null ? site.projects[i] : null;
    var inner = "";
    if (p) {
      var seg = function (field, opts) { return '<div class="seg">' + opts.map(function (o) { return '<button class="' + (p[field] === o[1] ? "on" : "") + '" data-act="sheet-set" data-f="' + field + '" data-v="' + o[1] + '">' + o[0] + "</button>"; }).join("") + "</div>"; };
      inner = '<div class="sb"><div class="tile" style="aspect-ratio:463/291">' + (p.img ? mediaEl(p.img, "Thumbnail") : "") + '<button data-act="replace" data-path="projects.' + i + '.img" style="position:relative;background:#fff;border:1px solid rgba(50,64,79,.12);font-size:13px;padding:5px 10px">' + (p.img ? "Replace thumbnail" : "Upload thumbnail") + "</button></div>" +
        '<div><label for="sp-t">Title</label><input id="sp-t" type="text" data-field="projects.' + i + '.title" value="' + esc(p.title) + '"></div>' +
        '<div><label for="sp-m">Meta</label><input id="sp-m" type="text" data-field="projects.' + i + '.meta" value="' + esc(p.meta) + '" placeholder="Shipped 2026"></div>' +
        "<div><label>Tile shape</label>" + seg("ratio", [["Landscape", "463/291"], ["Tall", "463/395"], ["Square", "1/1"]]) + (function () { var rr = String(p.ratio || "463/291").split("/"), hh = Math.round(463 * (+rr[1] || 1) / (+rr[0] || 1)); return '<p class="ink40" style="font-size:12px;margin-top:6px;font-family:\'DM Mono\',monospace">Shows at 463 × ' + hh + " px · upload " + 926 + " × " + hh * 2 + " px</p>"; })() + "</div>" +
        "<div><label>When clicked</label>" + seg("opens", [["Case study", "case"], ["Link", "link"], ["Coming soon", "soon"]]) + "</div>" +
        (p.opens === "link" ? '<div><label for="sp-l">Link</label><input id="sp-l" type="text" data-field="projects.' + i + '.link" value="' + esc(p.link || "") + '" placeholder="https://"></div>' : "") +
        '<div style="display:flex;justify-content:space-between;align-items:center"><span class="ink80" style="font-size:14px">Show on site</span><button class="tog' + (p.hide ? "" : " on") + '" data-act="sheet-hide" aria-label="Show on site" aria-pressed="' + !p.hide + '"><i></i></button></div></div>' +
        '<div style="padding:16px 20px;border-top:1px solid rgba(50,64,79,.08)"><button data-act="del-project" style="border:0;background:transparent;font-size:13px;color:#b3361a;padding:0">Delete project</button></div>';
    }
    return '<aside class="panel sheet' + (p ? " open" : "") + '" aria-label="Project settings" ' + (p ? "" : "inert") + '><div class="ph-head" style="padding:20px 20px 8px"><span class="ink80" style="font-weight:500">Project</span><button class="ibtn" data-act="sheet-close" aria-label="Close settings">' + xIcon + "</button></div>" + inner + "</aside>";
  }

  /* ---------- editing ---------- */
  function snap(throttle) {
    var now = Date.now();
    if (throttle && now - lastSnap < 900) return;
    lastSnap = now; hist.push(JSON.stringify(site)); if (hist.length > 60) hist.shift();
  }
  function change(fn, opts) {
    opts = opts || {};
    snap(opts.throttle); fn(site); persist();
    if (!opts.quiet) render();
  }
  function persist() {
    try { localStorage.setItem(CACHE, JSON.stringify(site)); } catch (e) {}
    if (!store) return;
    setStatus("busy");
    clearTimeout(saveT);
    saveT = setTimeout(function () {
      store.save(site).then(function () { setStatus("ok"); }, function (e) { console.error(e); setStatus("err"); toast("Couldn't save. Check your connection and try again."); });
    }, 700);
  }
  function setStatus(s) {
    ui.status = s; var st = $(".ebar .st");
    if (st) { st.className = "st " + (s === "busy" ? "busy" : s === "err" ? "err" : ""); st.innerHTML = "<i></i>" + (s === "busy" ? "Saving…" : s === "err" ? "Not saved" : "Saved"); }
    var u = $('.ebar [data-act="undo"]'); if (u) u.style.opacity = hist.length ? 1 : 0.35;
  }
  function toast(t) { var d = document.createElement("div"); d.className = "toast"; d.textContent = t; document.body.appendChild(d); setTimeout(function () { d.remove(); }, 3200); }
  var TPL = {
    sub: function () { return { t: "sub", h: "New heading", text: "Write a sentence or two here." }; },
    p: function () { return { t: "p", text: "Write a paragraph here." }; },
    feat: function () { return { t: "feat", items: [["Title", "A short line."], ["Title", "A short line."], ["Title", "A short line."]] }; },
    media: function () { return { t: "media", img: "", cap: "", ratio: "703/395" }; },
    split: function () { return { t: "split", rows: [{ img: "", ratio: "422/236", h: "Title", d: "A short line." }, { img: "", ratio: "422/236", h: "Title", d: "A short line." }] }; },
    quote: function () { return { t: "quote", text: "A big idea in one sentence." }; },
    stats: function () { return { t: "stats", items: [["50%", "what it measures"], ["2x", "what it measures"], ["10K", "what it measures"]] }; },
    timeline: function () { return { t: "timeline", total: 12, rows: [{ label: "Research", weeks: "1–3" }, { label: "Design", weeks: "4–8" }, { label: "Handoff", weeks: "9–12" }] }; },
    challenges: function () { return { t: "challenges", items: [{ k: "Challenge 01", title: "What was hard", text: "Describe the problem in a sentence or two.", al: "Approach", approach: "How you solved it." }] }; },
    layers: function () { return { t: "layers", rows: [{ label: "Layer one", color: "#6aaee0", tags: ["Tag", "Tag"] }, { label: "Layer two", color: "#e47ad0", tags: ["Tag", "Tag"] }, { label: "Layer three", color: "#4caf50", tags: ["Tag"] }] }; },
    table: function () { return { t: "table", head: ["Column 1", "Column 2", "Column 3"], rows: [["", "", ""], ["", "", ""]] }; }
  };
  var LCOLORS = ["#5a5a3c", "#c9cf3f", "#6aaee0", "#e47ad0", "#4caf50", "#e65f2e", "#32404f"];
  var pickPath = null;
  $("#filepick").addEventListener("change", function (e) {
    var f = e.target.files && e.target.files[0], path = pickPath; e.target.value = "";
    if (!f || !path) return;
    if (f.size > 50 * 1024 * 1024) { toast("That file is over 50 MB. Try a smaller one."); return; }
    setStatus("busy");
    var done = function (url) {
      change(function (s) {
        setP(s, path, url);
        var base = path.replace(/\.img$/, ""), o = getP(s, base);
        if (o && o.crop) { delete o.crop; delete o.iw; delete o.ih; }
      });
    };
    if (store && store.upload) store.upload(f).then(done, function (err) { console.error(err); setStatus("err"); toast("Upload failed. Try again."); });
    else { var r = new FileReader(); r.onload = function () { done(r.result); toast("Saved on this computer only."); }; r.readAsDataURL(f); }
  });
  function fitMedia(path) {
    var el = $('[data-sel="m:' + path + '"] img, [data-sel="m:' + path + '"] video');
    if (!el) return;
    var w = el.naturalWidth || el.videoWidth, h = el.naturalHeight || el.videoHeight;
    if (!w || !h) { toast("Add an image first."); return; }
    change(function (s) { getP(s, path).ratio = w + "/" + h; });
  }

  /* ---------- rich text: serialize + style bar ---------- */
  function serialize(root) {
    var out = "";
    root.childNodes.forEach(function (n) {
      if (n.nodeType === 3) { out += n.data; return; }
      if (n.nodeType !== 1) return;
      var t = n.tagName;
      if (t === "BR") { out += "\n"; return; }
      if (n.classList && (n.classList.contains("dim") || n.classList.contains("thnd") || n.classList.contains("tmenu"))) return;
      var inner = serialize(n);
      if (t === "DIV" || t === "P") { out += (out && !/\n$/.test(out) ? "\n" : "") + inner; return; }
      if (!inner) return;
      var st = n.style || {}, fw = parseInt(st.fontWeight, 10);
      if (t === "A" && n.getAttribute("href")) inner = "[" + inner.replace(/[\[\]]/g, "") + "](" + n.getAttribute("href") + ")";
      if (n.getAttribute("data-sz")) inner = "{sz=" + n.getAttribute("data-sz") + "}" + inner + "{/sz}";
      else if (t === "SPAN" && st.fontSize && /px$/.test(st.fontSize)) inner = "{sz=" + Math.round(parseFloat(st.fontSize)) + "}" + inner + "{/sz}";
      if (t === "I" || t === "EM" || st.fontStyle === "italic") inner = "{i}" + inner + "{/i}";
      if (t === "B" || t === "STRONG" || fw >= 500 || st.fontWeight === "bold") inner = "{b}" + inner + "{/b}";
      out += inner;
    });
    return out.replace(/\{b\}\{\/b\}|\{i\}\{\/i\}/g, "").replace(/\{\/b\}\{b\}/g, "").replace(/\{\/i\}\{i\}/g, "");
  }
  var SIZE_MIN = 10, SIZE_MAX = 72;
  var fbar = document.createElement("div");
  fbar.id = "fmtbar"; fbar.setAttribute("role", "toolbar"); fbar.setAttribute("aria-label", "Text style");
  fbar.innerHTML = '<button data-f="bold" aria-label="Bold" style="font-weight:600">B</button><button data-f="italic" aria-label="Italic" style="font-style:italic;font-family:\'Libre Baskerville\',serif">I</button><span class="fsp"></span>' +
    '<button data-f="smaller" aria-label="Smaller text">A−</button><span class="fsz">15 px</span><button data-f="larger" aria-label="Larger text">A+</button><span class="fsp"></span><button data-f="normal">Normal</button>';
  document.body.appendChild(fbar);
  function selHost() {
    var s = window.getSelection(); if (!s || !s.rangeCount || s.isCollapsed) return null;
    var n = s.anchorNode; n = n && (n.nodeType === 3 ? n.parentElement : n);
    var h = n && n.closest && n.closest("[data-path][contenteditable=true]");
    return h && h.contains(s.focusNode) ? h : null;
  }
  function curSize() {
    var s = window.getSelection(), n = s.anchorNode; n = n && (n.nodeType === 3 ? n.parentElement : n);
    return n ? Math.round(parseFloat(getComputedStyle(n).fontSize)) : 15;
  }
  function placeBar() {
    var h = ui.editing && selHost();
    if (!h) { fbar.className = ""; return; }
    var r = window.getSelection().getRangeAt(0).getBoundingClientRect();
    fbar.className = "on";
    var w = fbar.offsetWidth || 260;
    fbar.style.left = Math.max(8, Math.min(window.innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + "px";
    fbar.style.top = Math.max(8, r.top - 44) + "px";
    fbar.querySelector(".fsz").textContent = curSize() + " px";
    try { fbar.querySelector('[data-f="bold"]').classList.toggle("on", document.queryCommandState("bold")); fbar.querySelector('[data-f="italic"]').classList.toggle("on", document.queryCommandState("italic")); } catch (x) {}
  }
  document.addEventListener("selectionchange", function () { if (ui.editing) requestAnimationFrame(placeBar); else if (fbar.className) fbar.className = ""; });
  window.addEventListener("scroll", function () { if (fbar.className) placeBar(); }, { passive: true });
  var holdT = null, holdI = null;
  function stopHold() { clearTimeout(holdT); clearInterval(holdI); holdT = holdI = null; }
  fbar.addEventListener("mousedown", function (e) {
    e.preventDefault();
    var b = e.target.closest('[data-f="smaller"],[data-f="larger"]'); if (!b) return;
    var f = b.getAttribute("data-f"); styleSel(f);
    holdT = setTimeout(function () { holdI = setInterval(function () { styleSel(f); }, 80); }, 380);
  });
  document.addEventListener("mouseup", stopHold);
  fbar.addEventListener("mouseleave", stopHold);
  fbar.addEventListener("click", function (e) {
    var b = e.target.closest("[data-f]"); if (!b) return;
    var f0 = b.getAttribute("data-f");
    if (f0 === "smaller" || f0 === "larger") { if (e.detail === 0) styleSel(f0); return; }
    styleSel(f0);
  });
  function styleSel(f) {
    var host = selHost(); if (!host) return;
    var sel = window.getSelection();
    try { document.execCommand("styleWithCSS", false, false); } catch (x) {}
    if (f === "bold" || f === "italic") document.execCommand(f);
    else if (f === "normal") {
      var r0 = sel.getRangeAt(0);
      var hit = $$("[data-sz]", host).filter(function (sp) { return r0.intersectsNode(sp); });
      document.execCommand("removeFormat");
      hit.forEach(function (sp) { if (!sp.parentNode) return; while (sp.firstChild) sp.parentNode.insertBefore(sp.firstChild, sp); sp.remove(); });
      host.normalize();
    } else {
      var now = curSize(), next = Math.max(SIZE_MIN, Math.min(SIZE_MAX, now + (f === "larger" ? 1 : -1)));
      var r = sel.getRangeAt(0), anc = r.commonAncestorContainer;
      anc = anc.nodeType === 3 ? anc.parentElement : anc;
      var own = anc.closest && anc.closest("[data-sz]");
      if (own && host.contains(own) && r.toString().trim() === own.textContent.trim()) {
        own.setAttribute("data-sz", next); own.style.fontSize = next + "px";
        $$("[data-sz]", own).forEach(function (sp) { while (sp.firstChild) sp.parentNode.insertBefore(sp.firstChild, sp); sp.remove(); });
        next = now;
      }
      if (next !== now) {
        var frag = r.extractContents();
        Array.prototype.slice.call(frag.querySelectorAll("[data-sz]")).forEach(function (sp) { while (sp.firstChild) sp.parentNode.insertBefore(sp.firstChild, sp); sp.remove(); });
        var span = document.createElement("span"); span.setAttribute("data-sz", next); span.style.fontSize = next + "px"; span.style.lineHeight = "1.3";
        span.appendChild(frag); r.insertNode(span);
        $$("[data-sz]", host).forEach(function (sp) { if (!sp.textContent) sp.remove(); });
        sel.removeAllRanges(); var nr = document.createRange(); nr.selectNodeContents(span); sel.addRange(nr);
      }
    }
    host.setAttribute("data-dirty", "1"); setStatus("busy");
    placeBar();
  }

  /* ---------- notes ---------- */
  var SAMPLE = [{ id: null, text: "Leave a note for Sahil, it shows up here for every visitor.", name: "Sahil", created_at: new Date().toISOString() }];
  function loadNotes() {
    if (!sb) { ui.notes = SAMPLE.slice(); ui.notesErr = true; ui.notesFresh = true; if (ui.page === "notes") render(); return; }
    var q = sb.from("notes").select("id,text,name,created_at,hidden").order("created_at", { ascending: false }).limit(200);
    q.then(function (r) {
      if (r.error) { console.warn(r.error); ui.notes = SAMPLE.slice(); ui.notesErr = true; }
      else { ui.notes = r.data.filter(function (n) { return ui.canEdit || !n.hidden; }); ui.notesErr = false; }
      ui.notesFresh = true;
      if (ui.page === "notes") render();
    });
  }
  function postNote() {
    var t = ($("#nt") || {}).value || "", n = ($("#nn") || {}).value || "";
    t = t.trim(); n = n.trim().slice(0, 40);
    if (!t) { ui.noteErr = "Write something first."; render(); var x = $("#nt"); if (x) x.focus(); return; }
    var note = { text: t.slice(0, 280), name: n || "anonymous" };
    var add = function (row) { ui.notes = [row].concat(ui.notes || []); ui.composing = false; ui.noteErr = ""; ui.notesFresh = true; render(); };
    if (sb && !ui.notesErr) sb.from("notes").insert(note).select().single().then(function (r) {
      if (r.error) { ui.noteErr = "Couldn't post that. Try again."; render(); } else add(r.data);
    });
    else add({ id: null, text: note.text, name: note.name, created_at: new Date().toISOString() });
  }

  /* ---------- chat ---------- */
  var chatTimer = null;
  function ask(q, a) {
    clearInterval(chatTimer);
    var words = a.replace(/\*\*/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").split(" ");
    ui.msgs.forEach(function (m) { if (!m.me) { m.done = true; } });
    ui.msgs.push({ me: true, words: [], text: q, done: true }, { me: false, words: [], text: a, done: false });
    if (window.gsap && !ui.chat) openChat(); else { ui.chat = true; ui.sheet = null; render(); }
    var i = 0;
    chatTimer = setInterval(function () {
      i++; ui.msgs[ui.msgs.length - 1].words = words.slice(0, i);
      var last = $$(".msg").pop(); if (last) { var s = document.createElement("span"); s.className = "sw"; s.textContent = words[i - 1] + " "; last.appendChild(s); var cb = $(".chat-body"); if (cb) cb.scrollTop = cb.scrollHeight; }
      if (i >= words.length) {
        clearInterval(chatTimer); ui.msgs[ui.msgs.length - 1].done = true;
        var lm = $$(".msg").pop(); if (lm) lm.innerHTML = md(a);
      }
    }, 40);
  }
  function norm(t) { return " " + String(t).toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9.\u00c0-\u024f\s-]/g, " ").replace(/\s+/g, " ").trim() + " "; }
  function answerFor(q) {
    var t = norm(q), toks = t.trim().split(" "), best = -1, score = 0, raw = 0;
    site.kb.forEach(function (c, i) {
      var sc = 0;
      String(c.k || "").split(",").forEach(function (raw) {
        var k = raw.trim().toLowerCase().replace(/[’']/g, ""); if (!k) return;
        if (k.indexOf(" ") >= 0) { if (t.indexOf(" " + k + " ") >= 0 || t.indexOf(" " + k) >= 0) sc += 3; return; }
        if (toks.indexOf(k) >= 0) { sc += k.length > 3 ? 2 : 1.5; return; }
        if (k.length >= 6) toks.forEach(function (w) { if (w.length >= 4 && (w.indexOf(k.slice(0, -1)) === 0 || (w.length >= 6 && k.indexOf(w) === 0))) sc += 1; });
      });
      norm(c.q).trim().split(" ").forEach(function (w) { if (w.length > 4 && toks.indexOf(w) >= 0) sc += 0.5; });
      var adj = /^(hi!|thanks!)$/i.test(c.q) ? sc * 0.4 : sc;
      if (adj > score) { score = adj; best = i; raw = sc; }
    });
    return best >= 0 && raw >= 1 ? site.kb[best].a : site.chatFallback;
  }

  /* ---------- events ---------- */
  document.addEventListener("click", function (e) {
    var t = e.target;
    var nav = t.closest("[data-nav]");
    if (nav && !ui.editing && !e.metaKey && !e.ctrlKey) { e.preventDefault(); go(nav.getAttribute("data-nav")); return; }
    if (nav && ui.editing && !t.closest("[contenteditable]")) { e.preventDefault(); go(nav.getAttribute("data-nav")); return; }
    var secLink = t.closest("[data-sec-link]");
    if (secLink) { e.preventDefault(); var el = document.getElementById("sec-" + secLink.getAttribute("data-sec-link")); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 120, behavior: "smooth" }); return; }
    if (ui.editing && t.closest("a") && !t.closest("[data-act]")) e.preventDefault();
    var a = t.closest("[data-act]");
    if (a) { act(a.getAttribute("data-act"), a, e); return; }
    var card = t.closest("[data-card]");
    if (card && !ui.editing) {
      var p = site.projects[+card.getAttribute("data-card")];
      if (p.opens === "case" && p.case) openCase(p.slug, card);
      else if (p.opens === "link" && p.link) window.open(p.link, "_blank", "noopener");
      return;
    }
    if (ui.editing) {
      if (t.closest("[data-stop]")) return;
      var selEl = t.closest("[data-sel]");
      if (selEl && !t.closest("[contenteditable]")) { var k = selEl.getAttribute("data-sel"); if (ui.sel !== k) { ui.sel = k; ui.addAt = null; render(); } return; }
      if (!selEl && (ui.sel || ui.addAt != null || ui.tmenu || ui.lmenu)) { ui.sel = null; ui.addAt = null; ui.tmenu = null; ui.lmenu = null; render(); }
    }
  });
  function act(name, el, e) {
    var i = +el.getAttribute("data-i"), p = el.getAttribute("data-p");
    switch (name) {
      case "chat": if (!window.gsap) { ui.chat = !ui.chat; ui.sheet = null; render(); } else if (ui.chat) closeChat(); else openChat(); if (ui.chat) setTimeout(function () { var q = $("#chat-q"); if (q && window.innerWidth > 900) q.focus(); }, 350); break;
      case "chat-reset": clearInterval(chatTimer); ui.msgs = []; render(); break;
      case "ask": ask(site.kb[i].q, site.kb[i].a); break;
      case "ask-go": var q = (window.getSelection() + "").trim().slice(0, 80); hideAsk(); window.getSelection().removeAllRanges(); ask("Tell me more about “" + q + "”", answerFor(q) === site.chatFallback ? "That line is about how I work: end to end, from research to shipped UI, making complex products feel obvious. Ask me about a project for the details!" : answerFor(q)); break;
      case "filter": ui.filter = el.getAttribute("data-v"); render(); break;
      case "note-new": ui.composing = true; ui.noteErr = ""; render(); setTimeout(function () { var x = $("#nt"); if (x) x.focus(); }, 30); break;
      case "note-cancel": ui.composing = false; ui.noteErr = ""; render(); break;
      case "note-post": postNote(); break;
      case "note-hide": var id = el.getAttribute("data-id"), n = (ui.notes || []).filter(function (x) { return x.id === id; })[0]; if (!n || !sb) return; sb.from("notes").update({ hidden: !n.hidden }).eq("id", id).then(function (r) { if (r.error) toast("Couldn't update that note."); else { n.hidden = !n.hidden; render(); } }); break;
      case "note-del": var id2 = el.getAttribute("data-id"); if (!sb) return; sb.from("notes").delete().eq("id", id2).then(function (r) { if (r.error) toast("Couldn't delete that note."); else { ui.notes = ui.notes.filter(function (x) { return x.id !== id2; }); render(); toast("Note deleted"); } }); break;
      case "login-close": if (e.target === el) { ui.login = false; if (location.pathname === "/login") history.replaceState({}, "", "/"); render(); } break;
      case "login-go": signIn(); break;
      case "sign-out": if (store) store.signOut().then(function () { ui.canEdit = false; ui.editing = false; render(); toast("Signed out"); }); break;
      case "edit-on": ui.editing = true; hideAsk(); render(); break;
      case "edit-off": fbar.className = ""; ui.tmenu = null; if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); ui.editing = false; ui.sel = null; ui.sheet = null; ui.addAt = null; render(); break;
      case "undo": if (!hist.length) return; site = JSON.parse(hist.pop()); persist(); render(); break;
      case "replace": pickPath = el.getAttribute("data-path"); $("#filepick").click(); break;
      case "fit": fitMedia(p); break;
      case "settings": ui.sheet = i; ui.chat = false; render(); break;
      case "sheet-close": ui.sheet = null; render(); break;
      case "sheet-set": var f = el.getAttribute("data-f"), v = el.getAttribute("data-v"), si = ui.sheet;
        change(function (s) { var pr = s.projects[si]; pr[f] = v; if (f === "opens" && v === "case" && !pr.case) pr.case = { h1: pr.title, meta: [["Role", "Product Designer"], ["Timeline", "[Timeline]"], ["Scope", "[Scope]"]], sections: [{ label: "Overview", h2: "[Heading]", lede: "[A short intro.]", blocks: [] }] }; }); break;
      case "sheet-hide": var sh = ui.sheet; change(function (s) { s.projects[sh].hide = !s.projects[sh].hide; }); break;
      case "del-project": var dp = ui.sheet; ui.sheet = null; ui.sel = null; change(function (s) { s.projects.splice(dp, 1); }); toast("Project deleted. Undo brings it back."); break;
      case "add-project": change(function (s) { s.projects.push({ slug: "project-" + Date.now().toString(36), title: "New project", meta: "Type Year", ratio: "463/291", opens: "soon", img: "", case: null }); }); ui.sheet = site.projects.length - 1; ui.chat = false; render(); break;
      case "add-open": ui.addAt = ui.addAt === i ? null : i; render(); break;
      case "add-block": var k = el.getAttribute("data-k"); ui.addAt = null;
        if (k === "section") change(function (s) { getP(s, p.replace(/\.\d+$/, "")).splice(i + 1, 0, { label: "New section", h2: "Section heading", lede: "A short intro.", blocks: [] }); });
        else change(function (s) { getP(s, p).blocks.push(TPL[k]()); });
        break;
      case "del-section": var secs = "projects." + projIndex(ui.slug) + ".case.sections"; ui.addAt = null; change(function (s) { getP(s, secs).splice(i, 1); }); toast("Section deleted. Undo brings it back."); break;
      case "del-block": var parts = p.split("."), bi = +parts.pop(), arr = parts.join("."); ui.sel = null; change(function (s) { getP(s, arr).splice(bi, 1); }); break;
      case "stat": var sop = el.getAttribute("data-op");
        change(function (s) { var it = getP(s, p).items; if (sop === "add") it.push(["0%", "what it measures"]); if (sop === "del") { if (it.length > 1) it.splice(i, 1); else toast("Keep at least one stat, or remove the whole block."); } });
        break;
      case "nl": var nop = el.getAttribute("data-op");
        change(function (s) { var it = getP(s, p).items; if (nop === "add") it.push("New point"); if (nop === "del") { if (it.length > 1) it.splice(i, 1); else toast("Keep at least one point, or remove the whole block."); } });
        break;
      case "tlr": var top = el.getAttribute("data-op");
        change(function (s) { var rr = getP(s, p).rows; if (top === "add") rr.push({ label: "New phase", weeks: "1–2" }); if (top === "del") { if (rr.length > 1) rr.splice(i, 1); else toast("Keep at least one phase, or remove the whole block."); } });
        break;
      case "chal": var cop = el.getAttribute("data-op");
        if (cop === "menu") { ui.lmenu = ui.lmenu && ui.lmenu.p === p && ui.lmenu.i === i && ui.lmenu.kind === "ch" ? null : { p: p, i: i, kind: "ch" }; render(); break; }
        ui.lmenu = null;
        change(function (s) {
          var it = getP(s, p).items;
          if (cop === "add") { var n = it.length + 1; it.push({ k: "Challenge " + (n < 10 ? "0" + n : n), title: "What was hard", text: "Describe the problem in a sentence or two.", al: "Approach", approach: "How you solved it." }); }
          if (cop === "up" && i > 0) it.splice(i - 1, 0, it.splice(i, 1)[0]);
          if (cop === "down" && i < it.length - 1) it.splice(i + 1, 0, it.splice(i, 1)[0]);
          if (cop === "del") { if (it.length > 1) it.splice(i, 1); else toast("Keep at least one challenge, or remove the whole block."); }
          if (cop === "up" || cop === "down" || cop === "del") it.forEach(function (c, x) { if (/^Challenge \d+$/i.test(c.k)) c.k = "Challenge " + (x + 1 < 10 ? "0" + (x + 1) : x + 1); });
        });
        break;
      case "lay": var lop = el.getAttribute("data-op");
        if (lop === "pal" || lop === "menu") { var kd = lop === "pal" ? "color" : "row"; ui.lmenu = ui.lmenu && ui.lmenu.p === p && ui.lmenu.i === i && ui.lmenu.kind === kd ? null : { p: p, i: i, kind: kd }; render(); break; }
        ui.lmenu = null;
        change(function (s) {
          var lb = getP(s, p), rows = lb.rows;
          if (lop === "color") rows[i].color = el.getAttribute("data-v");
          if (lop === "tag-add") rows[i].tags.push("New tag");
          if (lop === "tag-del") rows[i].tags.splice(+el.getAttribute("data-t"), 1);
          if (lop === "row-add") rows.push({ label: "New layer", color: LCOLORS[rows.length % LCOLORS.length], tags: ["Tag"] });
          if (lop === "up" && i > 0) rows.splice(i - 1, 0, rows.splice(i, 1)[0]);
          if (lop === "down" && i < rows.length - 1) rows.splice(i + 1, 0, rows.splice(i, 1)[0]);
          if (lop === "del") { if (rows.length > 1) rows.splice(i, 1); else toast("Keep at least one layer, or remove the whole block."); }
        });
        break;
      case "tmenu": var tk = el.getAttribute("data-k"); ui.tmenu = ui.tmenu && ui.tmenu.p === p && ui.tmenu.kind === tk && ui.tmenu.i === i ? null : { p: p, kind: tk, i: i }; render(); break;
      case "tbl": var op = el.getAttribute("data-op"); ui.tmenu = null;
        change(function (s) {
          var tb = getP(s, p), nc = tb.head.length, blank = function () { var r = []; for (var x = 0; x < nc; x++) r.push(""); return r; };
          if (op === "row-end") tb.rows.push(blank());
          if (op === "row-above") tb.rows.splice(i, 0, blank());
          if (op === "row-below") tb.rows.splice(i + 1, 0, blank());
          if (op === "row-del") { if (tb.rows.length > 1) tb.rows.splice(i, 1); else toast("A table needs at least one row."); }
          var addCol = function (at) { tb.head.splice(at, 0, "Column"); tb.rows.forEach(function (r) { r.splice(at, 0, ""); }); };
          if (op === "col-end") addCol(nc);
          if (op === "col-left") addCol(i);
          if (op === "col-right") addCol(i + 1);
          if (op === "col-del") { if (nc > 1) { tb.head.splice(i, 1); tb.rows.forEach(function (r) { r.splice(i, 1); }); } else toast("A table needs at least one column."); }
        });
        break;
      case "add-row": change(function (s) { getP(s, p).rows.push({ img: "", ratio: "422/236", h: "Title", d: "A short line." }); }); break;
      case "sec-h2": change(function (s) { getP(s, p).h2 = "New heading"; }); break;
      case "sec-lede": change(function (s) { getP(s, p).lede = "A short intro to this section."; }); break;
      case "add-fun": change(function (s) { s.fun.push({ title: "New work", tag: (s.funTags || [])[0] || "", h: 240, img: "", link: "" }); }); break;
      case "del-fun": ui.sel = null; change(function (s) { s.fun.splice(i, 1); }); break;
      case "add-gal": change(function (s) { s.gallery.push({ group: "", img: "", label: "", h: 200 }); }); break;
      case "del-gal": ui.sel = null; change(function (s) { s.gallery.splice(i, 1); }); break;
      case "add-bio": change(function (s) { s.bio.push("A new paragraph."); }); break;
      case "del-bio": change(function (s) { s.bio.pop(); }); break;
      case "add-job": change(function (s) { s.jobs.push({ y: "Year", org: "Company", role: "Role" }); }); break;
      case "del-job": change(function (s) { s.jobs.splice(i, 1); }); break;
      case "add-q": change(function (s) { s.kb.push({ q: "A new question?", a: "The answer.", k: "", s: false }); }); break;
      case "kb-del": change(function (s) { s.kb.splice(i, 1); }); break;
      case "kb-sug": change(function (s) { s.kb[i].s = !s.kb[i].s; }); break;
    }
  }
  document.addEventListener("focusout", function (e) {
    var el = e.target;
    if (!ui.editing || !el.getAttribute) return;
    var path = el.getAttribute("data-path");
    if (path && el.isContentEditable) {
      if (!el.hasAttribute("data-dirty")) return;
      el.removeAttribute("data-dirty");
      var v = serialize(el).replace(/\n+$/, "").replace(/\u00a0/g, " ");
      if (getP(site, path) !== v) {
        change(function (s) { setP(s, path, v); }, { quiet: true });
        if (/^(projects\.\d+\.title|links\.\d+\.0)$/.test(path) || /\.(h2|lede|label|weeks)$/.test(path)) setTimeout(function () { if (!document.activeElement || !document.activeElement.isContentEditable) render(); }, 0);
      }
    }
  });
  document.addEventListener("input", function (e) {
    var f = e.target.getAttribute && e.target.getAttribute("data-field");
    if (f) { var v = e.target.value; change(function (s) { setP(s, f, v); }, { throttle: true, quiet: true }); if (/projects\.\d+\.(title|meta)/.test(f)) { var m = f.match(/projects\.(\d+)\.(title|meta)/); var cap = $('[data-path="' + f + '"]'); if (cap) cap.textContent = v; } return; }
    if (ui.editing && e.target.isContentEditable) { var host = e.target.closest("[data-path]"); if (host) host.setAttribute("data-dirty", "1"); setStatus("busy"); }
  });
  document.addEventListener("keydown", function (e) {
    if (!ui.editing) return;
    var el = e.target;
    if (el.isContentEditable && e.key === "Enter" && !e.shiftKey && (/^(H1|H2|H3)$/.test(el.tagName) || (el.tagName === "SPAN" && el.hasAttribute("data-path")))) { e.preventDefault(); el.blur(); }
    if (el.isContentEditable && e.key === "Escape") el.blur();
    var cell = el.closest && el.closest("td,th");
    if (cell && el.isContentEditable && e.key === "Tab") {
      e.preventDefault();
      var all = $$("[data-path]", cell.closest("table")), at = all.indexOf(el.closest("[data-path]"));
      var nx = all[at + (e.shiftKey ? -1 : 1)];
      if (nx) { nx.focus(); var rg = document.createRange(); rg.selectNodeContents(nx); rg.collapse(false); var sl = window.getSelection(); sl.removeAllRanges(); sl.addRange(rg); }
    }
  });
  document.addEventListener("submit", function (e) {
    if (e.target.getAttribute("data-form") === "chat") {
      e.preventDefault(); var inp = $("#chat-q"), q = inp.value.trim(); if (!q) return; inp.value = ""; ask(q, answerFor(q));
    }
  });
  document.addEventListener("paste", function (e) {
    if (!e.target.isContentEditable) return;
    e.preventDefault(); var t = (e.clipboardData || window.clipboardData).getData("text/plain"); document.execCommand("insertText", false, t);
  });
  /* drag to reorder (projects) */
  document.addEventListener("dragstart", function (e) {
    var c = e.target.closest && e.target.closest("[data-card]"); if (!c || !ui.editing) return;
    ui.drag = +c.getAttribute("data-card"); c.classList.add("dragging");
    try { e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", String(ui.drag)); } catch (x) {}
  });
  document.addEventListener("dragover", function (e) {
    if (ui.drag == null) return; var c = e.target.closest && e.target.closest("[data-card]"); if (!c) return;
    e.preventDefault(); var i = +c.getAttribute("data-card");
    if (ui.drop !== i) { $$(".card.dropT").forEach(function (x) { x.classList.remove("dropT"); }); if (i !== ui.drag) c.classList.add("dropT"); ui.drop = i; }
  });
  document.addEventListener("drop", function (e) {
    if (ui.drag == null) return; e.preventDefault();
    var from = ui.drag, to = ui.drop; ui.drag = ui.drop = null;
    if (to == null || from === to) { render(); return; }
    change(function (s) { var m = s.projects.splice(from, 1)[0]; s.projects.splice(to, 0, m); });
  });
  document.addEventListener("dragend", function () { if (ui.drag != null) { ui.drag = ui.drop = null; render(); } });

  /* ---------- case transition + scrollspy ---------- */
  function openCase(slug, card) {
    var tile = card && card.querySelector(".tile"), f = tile ? tile.getBoundingClientRect() : null;
    go("/work/" + slug);
    ui.sec = 0;
    if (!f) return;
    requestAnimationFrame(function () {
      var h = document.getElementById("case-hero"); if (!h || !h.animate) return;
      var r = h.getBoundingClientRect();
      h.animate([{ transformOrigin: "0 0", transform: "translate(" + (f.left - r.left) + "px," + (f.top - r.top) + "px) scale(" + (f.width / r.width) + "," + (f.height / r.height) + ")" }, { transformOrigin: "0 0", transform: "none" }], { duration: 650, easing: "cubic-bezier(.22,1,.36,1)" });
    });
  }
  window.addEventListener("scroll", function () {
    if (ui.page !== "case") return;
    var cur = 0; $$("[data-sec]").forEach(function (s) { if (s.getBoundingClientRect().top < 260) cur = +s.getAttribute("data-sec"); });
    if (cur !== ui.sec) { ui.sec = cur; $$("[data-sec-link]").forEach(function (a) { var on = +a.getAttribute("data-sec-link") === cur; a.style.color = on ? "#e65f2e" : "rgba(50,64,79,.4)"; var mk = a.querySelector(".mk"); if (on && !mk) a.insertAdjacentHTML("afterbegin", '<span class="mk"></span>'); if (!on && mk) mk.remove(); }); }
  }, { passive: true });

  /* ---------- custom cursor ---------- */
  var cur = $("#cursor"), lab = $(".cur-lb"), fine = window.matchMedia("(pointer:fine)").matches && !window.matchMedia("(prefers-reduced-motion:reduce)").matches;
  if (fine) document.documentElement.classList.add("fine");
  function modeAt(t) {
    if (!t || !t.closest) return "dot";
    if (t.isContentEditable || t.closest("[contenteditable=plaintext-only],[contenteditable=true]")) return "caret";
    if (t.closest("a,button,label,[data-sel],.chip")) return "small";
    if (t.closest("textarea,input")) return "caret";
    var tx = t.closest("h1,h2,h3,h4,p,li,span,div,td,th");
    if (tx && Array.prototype.some.call(tx.childNodes, function (n) { return n.nodeType === 3 && n.data.trim(); })) return "caret";
    return "dot";
  }
  document.addEventListener("mousemove", function (e) {
    if (!fine) return;
    var t = e.target, lb = t.closest && t.closest("[data-cursor]"), label = lb ? lb.getAttribute("data-cursor") : "";
    var m = label ? "lab" : modeAt(t);
    cur.className = m + (label && lb.hasAttribute("data-pill") ? " pill" : "");
    if (label) lab.textContent = label;
    var dx = label || m === "small" ? 4 : m === "caret" ? 1.5 : 7, dy = label ? 11 : m === "caret" ? 10 : m === "small" ? 4 : 7;
    cur.style.transform = "translate(" + (e.clientX - dx) + "px," + (e.clientY - dy) + "px)";
    cur.style.opacity = 1;
  }, { passive: true });
  document.addEventListener("mouseleave", function () { cur.style.opacity = 0; });

  /* ---------- select text → Ask SahiLLM ---------- */
  function hideAsk() { var a = $("#askpop"); if (a) a.className = ""; }
  document.addEventListener("mouseup", function (e) {
    if (e.target.closest && e.target.closest("#askpop")) return;
    setTimeout(function () {
      if (ui.editing) return;
      var s = window.getSelection(), txt = s ? (s + "").trim() : "", a = $("#askpop");
      if (!txt || !s.rangeCount) { hideAsk(); return; }
      var n = s.anchorNode && (s.anchorNode.nodeType === 3 ? s.anchorNode.parentElement : s.anchorNode);
      if (!n || !n.closest("#main")) return;
      var r = s.getRangeAt(0).getBoundingClientRect();
      a.style.left = Math.max(8, Math.round(r.left + r.width / 2 - 60)) + "px"; a.style.top = Math.max(8, Math.round(r.top - 44)) + "px"; a.className = "on";
    }, 0);
  });
  document.addEventListener("mousedown", function (e) { if (e.target.closest && e.target.closest("#askpop")) e.preventDefault(); });

  /* ---------- backend ---------- */
  function signIn() {
    var err = $("#login-err");
    if (!sb) { if (err) err.textContent = "Sign-in isn't available right now."; return; }
    if (err) err.textContent = "Redirecting…";
    sb.auth.signInWithOAuth({ provider: "google", options: { redirectTo: location.origin + "/" } }).then(function (r) { if (r.error && err) err.textContent = r.error.message; });
  }
  function initBackend() {
    if (!CFG.supabaseUrl || !CFG.supabaseAnonKey) return Promise.resolve();
    return import("/vendor/supabase.js").then(function (mod) {
      sb = mod.createClient(CFG.supabaseUrl, CFG.supabaseAnonKey, { auth: { flowType: "pkce", detectSessionInUrl: true, persistSession: true } });
      var allow = (CFG.editors || []).map(function (x) { return String(x).toLowerCase(); });
      store = {
        save: function (data) { return sb.from(CFG.table).upsert({ id: CFG.contentRow, data: data, updated_at: new Date().toISOString() }).then(function (r) { if (r.error) throw r.error; }); },
        upload: function (file) {
          var ext = (file.name.split(".").pop() || "bin").toLowerCase().replace(/[^a-z0-9]/g, "");
          var path = "v2/" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7) + "." + ext;
          return sb.storage.from(CFG.bucket).upload(path, file, { contentType: file.type, upsert: false }).then(function (r) { if (r.error) throw r.error; return sb.storage.from(CFG.bucket).getPublicUrl(path).data.publicUrl; });
        },
        signOut: function () { return sb.auth.signOut(); }
      };
      var checkUser = function (session) {
        var em = session && session.user && (session.user.email || "").toLowerCase();
        var ok = !!em && allow.indexOf(em) >= 0;
        if (em && !ok) { toast(em + " isn't allowed to edit this site."); sb.auth.signOut(); }
        if (ok !== ui.canEdit) { ui.canEdit = ok; if (ok) { ui.login = false; if (location.pathname === "/login") history.replaceState({}, "", "/"); loadNotes(); } render(); }
      };
      sb.auth.onAuthStateChange(function (_ev, session) { checkUser(session); });
      sb.auth.getSession().then(function (r) { checkUser(r.data.session); });
      sb.from(CFG.table).select("data").eq("id", CFG.contentRow).maybeSingle().then(function (r) {
        if (r.error) { console.warn(r.error); return; }
        if (r.data && r.data.data && r.data.data.v === 2) {
          var fresh = JSON.stringify(r.data.data);
          var remote = migrate(r.data.data); fresh = JSON.stringify(remote);
          if (fresh !== JSON.stringify(site) && !ui.editing) { site = remote; try { localStorage.setItem(CACHE, fresh); } catch (e) {} render(); }
        }
      });
      try {
        var ch = sb.channel("online", { config: { presence: { key: Math.random().toString(36).slice(2) } } });
        ch.on("presence", { event: "sync" }, function () { var n = Object.keys(ch.presenceState()).length || 1; if (n !== ui.online) { ui.online = n; var o = $(".online"); if (o) o.innerHTML = "<i></i>" + n + " online"; } })
          .subscribe(function (st) { if (st === "SUBSCRIBED") ch.track({ at: Date.now() }); });
      } catch (e) { console.warn(e); }
      loadNotes();
    }).catch(function (e) { console.warn("Backend unavailable", e); loadNotes(); });
  }

  parse(); render(); initBackend();
})();
