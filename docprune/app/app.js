/* DocPrune prototype v1.0.0 - UI controller. No network calls; all text is rendered with textContent. */
(function () {
  "use strict";

  var E = window.DocPruneEngine;
  var STORAGE_KEY = "docprune.v1";
  var SAMPLE_MD = typeof window.DOCPRUNE_SAMPLE_MD === "string" ? window.DOCPRUNE_SAMPLE_MD : "";

  var state = {
    asOf: E.DEFAULT_AS_OF,
    source: "sample",
    format: "markdown",
    filename: "",
    rawText: SAMPLE_MD,
    docs: [],
    analysis: null,
    filters: { severity: "all", team: "all", issueType: "all", search: "" },
    sort: { key: "health", dir: "asc" },
    selectedPath: null,
    currentFixes: [],
    storageOk: true,
    lastDownload: null
  };

  var copyTimers = {};
  var toastTimer = null;

  function $(id) { return document.getElementById(id); }

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v === null || v === undefined || v === false) return;
        if (k === "class") node.className = v;
        else if (k === "text") node.textContent = v;
        else if (k === "dataset") {
          Object.keys(v).forEach(function (dk) { node.dataset[dk] = v[dk]; });
        } else if (v === true) node.setAttribute(k, "");
        else node.setAttribute(k, v);
      });
    }
    (children || []).forEach(function (c) {
      if (c === null || c === undefined || c === false) return;
      node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return node;
  }

  function clear(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
  }

  function toast(msg) {
    var t = $("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2200);
  }

  function bandClass(bandId) { return "band-" + String(bandId || "").toLowerCase(); }

  // ------------------------------------------------------------------ state

  function saveState() {
    var payload = {
      v: 1,
      asOf: state.asOf,
      source: state.source,
      format: state.format,
      filename: state.filename,
      rawText: state.source === "custom" ? state.rawText : ""
    };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      state.storageOk = true;
    } catch (e) {
      state.storageOk = false;
    }
  }

  function loadSampleDocs() {
    var parsed = E.parseAny(SAMPLE_MD);
    state.source = "sample";
    state.format = parsed.format;
    state.filename = "";
    state.rawText = SAMPLE_MD;
    state.docs = parsed.docs;
  }

  function restoreState() {
    var raw = null;
    try { raw = window.localStorage.getItem(STORAGE_KEY); } catch (e) { return false; }
    if (!raw) return false;
    var obj;
    try { obj = JSON.parse(raw); } catch (e) { return false; }
    if (!obj || obj.v !== 1) return false;
    if (E.isValidDateString(obj.asOf)) state.asOf = obj.asOf;
    if (obj.source === "custom" && typeof obj.rawText === "string" && obj.rawText.trim() !== "") {
      var parsed = E.parseAny(obj.rawText);
      if (parsed.docs.length > 0) {
        state.source = "custom";
        state.format = parsed.format;
        state.filename = typeof obj.filename === "string" ? obj.filename : "";
        state.rawText = obj.rawText;
        state.docs = parsed.docs;
        return true;
      }
    }
    loadSampleDocs();
    return true;
  }

  function applyDocs() {
    state.analysis = E.analyzeWiki(state.docs, { asOf: state.asOf });
    var exists = state.analysis.docs.some(function (d) { return d.path === state.selectedPath; });
    if (!exists) {
      var sorted = E.sortDocs(state.analysis.docs, "health", "asc");
      state.selectedPath = sorted.length ? sorted[0].path : null;
    }
    renderAll();
  }

  // ------------------------------------------------------------------ data import

  function showDataErrors(errors) {
    var ul = $("dataErrors");
    clear(ul);
    (errors || []).forEach(function (msg) { ul.appendChild(el("li", { text: msg })); });
  }

  function setPasteStatus(msg, kind) {
    var s = $("pasteStatus");
    s.textContent = msg;
    s.className = "paste-status" + (kind ? " " + kind : "");
  }

  function applyImport(text, opts) {
    opts = opts || {};
    var parsed = E.parseAny(text);
    if (!parsed.docs.length) {
      var errs = parsed.errors.length ? parsed.errors : ["No documents could be loaded."];
      showDataErrors(errs);
      setPasteStatus("Import rejected (" + errs.length + " error" + (errs.length === 1 ? "" : "s") + "). Existing data kept.", "err");
      toast("Import rejected - existing data kept");
      return false;
    }
    state.source = "custom";
    state.format = parsed.format;
    state.filename = opts.filename || "";
    state.rawText = text;
    state.docs = parsed.docs;
    state.selectedPath = null;
    saveState();
    applyDocs();
    showDataErrors(parsed.errors);
    setPasteStatus(
      "Loaded " + parsed.docs.length + " document" + (parsed.docs.length === 1 ? "" : "s") + " (" + parsed.format + ")" +
      (parsed.errors.length ? " - " + parsed.errors.length + " rejected row(s)" : " - 0 rejected rows") + ".",
      parsed.errors.length ? "err" : "ok"
    );
    toast("Loaded " + parsed.docs.length + " documents (" + parsed.format + ")");
    return true;
  }

  // ------------------------------------------------------------------ rendering: overview

  function renderOverview() {
    var s = state.analysis.summary;
    $("asOfLabel").textContent = state.asOf;
    $("statTotal").textContent = String(s.total_docs);
    $("statAvg").textContent = Number(s.avg_health).toFixed(1);
    $("statHealthy").textContent = String(s.healthy);
    $("statWatch").textContent = String(s.watch);
    $("statAtRisk").textContent = String(s.at_risk);
    $("statCritical").textContent = String(s.critical);
    $("statFindings").textContent = String(s.total_findings);
    $("statFindingsSub").textContent = s.by_severity.critical + " critical / " + s.by_severity.high + " high";
    $("statSource").textContent = state.source === "sample" ? "sample wiki" : ("custom: " + (state.filename || state.format));

    // band bar
    var bar = $("bandBar");
    clear(bar);
    var bands = [
      { id: "HEALTHY", count: s.healthy },
      { id: "WATCH", count: s.watch },
      { id: "AT_RISK", count: s.at_risk },
      { id: "CRITICAL", count: s.critical }
    ];
    var total = s.total_docs || 1;
    bands.forEach(function (b) {
      if (b.count > 0) {
        var segEl = el("span", { class: "band-seg seg-" + b.id.toLowerCase() });
        segEl.style.width = ((b.count / total) * 100).toFixed(2) + "%";
        bar.appendChild(segEl);
      }
    });
    bar.setAttribute("aria-label", "Health band distribution: HEALTHY " + s.healthy + ", WATCH " + s.watch + ", AT RISK " + s.at_risk + ", CRITICAL " + s.critical);

    var legend = $("bandLegend");
    clear(legend);
    bands.forEach(function (b) {
      var pct = s.total_docs ? Math.round((b.count / s.total_docs) * 100) : 0;
      legend.appendChild(el("li", null, [
        el("span", { class: "lg-name" }, [
          el("span", { class: "swatch seg-" + b.id.toLowerCase() }),
          E.bandLabel(b.id)
        ]),
        el("span", { text: b.count + " (" + pct + "%)" })
      ]));
    });

    // issue mix
    var ul = $("issueList");
    clear(ul);
    var maxCount = 0;
    E.ISSUE_TYPE_ORDER.forEach(function (t) { maxCount = Math.max(maxCount, s.by_type[t] || 0); });
    E.ISSUE_TYPE_ORDER.forEach(function (t) {
      var c = s.by_type[t] || 0;
      var barSpan = el("span");
      barSpan.style.width = (maxCount ? Math.round((c / maxCount) * 100) : 0) + "%";
      ul.appendChild(el("li", null, [
        el("span", { class: "il-name", text: E.ISSUE_TYPES[t].label }),
        el("span", { class: "il-count", text: String(c) }),
        el("span", { class: "il-bar" }, [barSpan])
      ]));
    });

    // top issues: five lowest-health docs that have findings
    var ol = $("topIssues");
    clear(ol);
    var worst = E.sortDocs(state.analysis.docs, "health", "asc").filter(function (d) { return d.findings.length > 0; }).slice(0, 5);
    worst.forEach(function (d, i) {
      ol.appendChild(el("li", null, [
        el("button", { type: "button", dataset: { path: d.path } }, [
          el("span", { class: "ti-rank", text: String(i + 1) }),
          el("span", { class: "ti-title", text: d.title + " - " + d.path }),
          el("span", { class: "ti-score", text: String(d.health) + " " + d.band })
        ])
      ]));
    });

    $("scopeNote").textContent =
      "Active data: " + (state.source === "sample" ? "20-document sample wiki (fictional example.internal)" : ("custom " + state.format + (state.filename ? " (" + state.filename + ")" : ""))) +
      " - " + s.total_docs + " documents, " + s.internal_links + " internal links resolved locally (" + s.ok_links + " ok, " + s.broken_links + " broken), " +
      s.external_links + " external links counted but not checked, " + s.conflicting_policies + " conflicting policy key(s).";
  }

  // ------------------------------------------------------------------ rendering: inventory

  function populateTeamFilter() {
    var sel = $("filterTeam");
    var teams = {};
    state.analysis.docs.forEach(function (d) { teams[d.team] = true; });
    var list = Object.keys(teams).sort(function (a, b) { return a.toLowerCase() < b.toLowerCase() ? -1 : a.toLowerCase() > b.toLowerCase() ? 1 : 0; });
    clear(sel);
    sel.appendChild(el("option", { value: "all", text: "All teams" }));
    list.forEach(function (t) { sel.appendChild(el("option", { value: t, text: t })); });
    if (state.filters.team !== "all" && list.indexOf(state.filters.team) === -1) state.filters.team = "all";
    sel.value = state.filters.team;
  }

  function syncSortUi() {
    var key = state.sort.key, dir = state.sort.dir;
    var ths = document.querySelectorAll("#docTable thead th[data-col]");
    Array.prototype.forEach.call(ths, function (th) {
      var col = th.getAttribute("data-col");
      th.setAttribute("aria-sort", col === key ? (dir === "asc" ? "ascending" : "descending") : "none");
    });
    var sel = $("sortSelect");
    var val = key + "_" + dir;
    var has = Array.prototype.some.call(sel.options, function (o) { return o.value === val; });
    sel.value = has ? val : "";
  }

  function renderInventory() {
    var filtered = E.filterDocs(state.analysis.docs, state.filters);
    var sorted = E.sortDocs(filtered, state.sort.key, state.sort.dir);
    $("resultCount").textContent = sorted.length + " of " + state.analysis.docs.length + " documents shown";
    var tbody = $("docRows");
    clear(tbody);
    $("emptyState").hidden = sorted.length > 0;
    sorted.forEach(function (d) {
      var tr = el("tr", {
        class: "doc-row" + (d.path === state.selectedPath ? " is-selected" : ""),
        tabindex: "0",
        dataset: { path: d.path }
      }, [
        el("td", { class: "cell-doc", dataset: { label: "Document" } }, [
          el("div", { class: "doc-title", text: d.title }),
          el("div", { class: "doc-path", text: d.path })
        ]),
        el("td", { class: "cell-team", dataset: { label: "Team" }, text: d.team }),
        el("td", { class: "cell-owner" + (d.owner ? "" : " is-missing"), dataset: { label: "Owner" }, text: d.owner || "(missing)" }),
        el("td", { class: "cell-reviewed", dataset: { label: "Last reviewed" } }, [
          el("span", { class: "rv-date", text: d.last_reviewed || "not set" }),
          el("span", { class: "rv-age", text: d.age_days === null ? "review age unknown" : d.age_days + " days ago" })
        ]),
        el("td", { class: "cell-health", dataset: { label: "Health" } }, [
          el("div", { class: "score-line" }, [
            el("span", { class: "score-num", text: String(d.health) }),
            el("span", { class: "band-badge " + bandClass(d.band), text: d.band_label })
          ]),
          el("div", { class: "health-bar " + bandClass(d.band), role: "img", "aria-label": "Health " + d.health + " of 100" }, [
            (function () { var hb = el("span"); hb.style.width = d.health + "%"; return hb; })()
          ])
        ]),
        el("td", { class: "cell-issues", dataset: { label: "Top issue" } }, [
          el("span", { class: "sev-badge sev-" + d.top_severity, text: d.top_severity === "none" ? "none" : d.top_severity.toUpperCase() }),
          el("span", { class: "issue-count", text: d.findings.length + " finding" + (d.findings.length === 1 ? "" : "s") })
        ])
      ]);
      tbody.appendChild(tr);
    });
    syncSortUi();
  }

  // ------------------------------------------------------------------ rendering: detail

  function selectedDoc() {
    if (!state.analysis) return null;
    for (var i = 0; i < state.analysis.docs.length; i++) {
      if (state.analysis.docs[i].path === state.selectedPath) return state.analysis.docs[i];
    }
    return null;
  }

  function rawDocFor(path) {
    for (var i = 0; i < state.docs.length; i++) {
      if (state.docs[i].path === path) return state.docs[i];
    }
    return null;
  }

  function renderDetail() {
    var d = selectedDoc();
    if (!d) {
      $("detailTitle").textContent = "No documents loaded";
      $("detailPath").textContent = "-";
      return;
    }
    $("detailTitle").textContent = d.title;
    $("detailPath").textContent = d.path;
    $("detailTeam").textContent = d.team;
    $("detailOwner").textContent = d.owner || "(missing)";
    $("detailOwner").className = d.owner ? "" : "is-missing";
    $("detailReviewed").textContent = d.last_reviewed || "(not set)";
    $("detailAge").textContent = d.age_days === null ? "unknown (treated as >365d)" : d.age_days + " days before " + state.asOf;
    $("detailLinks").textContent = d.links.internal + " internal (" + d.links.ok + " ok, " + d.links.broken + " broken) - " + d.links.anchors + " anchor - " + d.links.external + " external (not checked)";
    $("detailIssueTypes").textContent = d.issue_types.length ? d.issue_types.map(function (t) { return E.ISSUE_TYPES[t].label; }).join(", ") : "none";
    $("detailHealth").textContent = String(d.health);
    $("detailBand").textContent = d.band_label;
    $("detailBand").className = "band-badge " + bandClass(d.band);
    $("detailHealthBar").style.width = d.health + "%";
    $("detailHealthBar").parentElement.className = "health-bar " + bandClass(d.band);

    // breakdown
    var ul = $("detailBreakdown");
    clear(ul);
    d.breakdown.forEach(function (b) {
      ul.appendChild(el("li", null, [
        el("span", { class: "bd-label", text: b.label }),
        el("span", { class: "bd-pts" + (b.points === 0 ? " zero" : ""), text: b.points > 0 ? ("-" + b.points + " / " + b.max) : ("0 / " + b.max) }),
        el("span", { class: "bd-detail", text: b.detail })
      ]));
    });
    var total = $("detailTotal");
    clear(total);
    total.appendChild(document.createTextNode("Total deduction: "));
    total.appendChild(el("strong", { text: String(d.deduction) }));
    total.appendChild(document.createTextNode(" of 100 -> health "));
    total.appendChild(el("strong", { text: String(d.health) }));
    total.appendChild(document.createTextNode(" (" + d.band_label + ")"));

    // findings
    var fl = $("detailFindings");
    clear(fl);
    state.currentFixes = d.findings.map(function (f) { return f.fix; });
    if (!d.findings.length) {
      fl.appendChild(el("li", { class: "no-findings", text: "No findings. This document is clean as of " + state.asOf + "." }));
    }
    d.findings.forEach(function (f, i) {
      var children = [
        el("div", { class: "finding-head" }, [
          el("span", { class: "sev-badge sev-" + f.severity, text: f.severity.toUpperCase() }),
          el("span", { class: "finding-type", text: E.ISSUE_TYPES[f.type].label })
        ]),
        el("p", { class: "finding-title", text: f.title }),
        el("p", { class: "finding-detail", text: f.detail })
      ];
      if (f.evidence) children.push(el("pre", { class: "finding-evidence", text: f.evidence }));
      children.push(el("div", { class: "fix-row" }, [
        el("div", { class: "fix-text", text: f.fix }),
        el("button", { type: "button", class: "copy-btn", "data-fix-index": String(i), "aria-label": "Copy fix snippet for: " + f.title, text: "Copy" })
      ]));
      fl.appendChild(el("li", { class: "finding sev-" + f.severity }, children));
    });

    var raw = rawDocFor(d.path);
    $("detailContent").textContent = raw ? raw.content : "";
  }

  // ------------------------------------------------------------------ rendering: report

  function renderReport() {
    var a = state.analysis;
    var s = a.summary;
    var srcLabel = state.source === "sample" ? "sample wiki (fictional example.internal)" : ("custom " + state.format + (state.filename ? " (" + state.filename + ")" : ""));
    $("reportMeta").textContent = "As of " + a.asOf + " - Source: " + srcLabel + " - " + s.total_docs + " documents";
    $("reportSummary").textContent =
      "Avg health " + Number(s.avg_health).toFixed(1) + "/100  |  HEALTHY " + s.healthy + "  |  WATCH " + s.watch +
      "  |  AT RISK " + s.at_risk + "  |  CRITICAL " + s.critical + "  |  Findings " + s.total_findings +
      " (critical " + s.by_severity.critical + " / high " + s.by_severity.high + " / medium " + s.by_severity.medium + " / low " + s.by_severity.low + ")";
    $("reportIssues").textContent =
      "Broken links " + s.by_type.BROKEN_LINK + "  |  Stale reviews " + s.by_type.STALE_DOC + "  |  Deprecated term hits " + s.by_type.DEPRECATED_TERM +
      "  |  No owner " + s.by_type.NO_OWNER + "  |  Duplicate titles " + s.by_type.DUPLICATE_TITLE + "  |  Policy conflicts " + s.by_type.POLICY_CONFLICT +
      " (" + s.conflicting_policies + " policy keys)";

    var tbody = $("reportRows");
    clear(tbody);
    var docs = E.exportOrder(a.docs);
    docs.forEach(function (d, i) {
      var top = d.findings.length ? d.findings[0].title : "-";
      tbody.appendChild(el("tr", null, [
        el("td", { class: "rp-num", text: String(i + 1) }),
        el("td", { text: d.title }),
        el("td", { class: "rp-path", text: d.path }),
        el("td", { text: d.team }),
        el("td", { text: d.owner || "-" }),
        el("td", { text: d.last_reviewed || "-" }),
        el("td", { class: "rp-num", text: d.age_days === null ? "-" : String(d.age_days) }),
        el("td", { class: "rp-num", text: String(d.health) }),
        el("td", null, [el("span", { class: "band-badge " + bandClass(d.band), text: d.band_label })]),
        el("td", { class: "rp-top", text: top })
      ]));
    });
  }

  function renderStorageState() {
    var label = state.source === "sample" ? "sample wiki" : ("custom " + state.format + (state.filename ? " (" + state.filename + ")" : ""));
    $("sampleInfo").textContent = "Active data: " + label + " - " + state.docs.length + " documents - evaluated as of " + state.asOf + ".";
    $("storageState").textContent =
      (state.storageOk
        ? "Saved to localStorage key docprune.v1: as-of date" + (state.source === "custom" ? " + custom document text (" + state.docs.length + " docs, " + state.rawText.length + " chars)" : " (sample wiki, no custom text)") + "."
        : "localStorage is unavailable in this browser context; the workspace will not survive a reload.");
  }

  function renderAll() {
    $("asOfDate").value = state.asOf;
    renderOverview();
    populateTeamFilter();
    renderInventory();
    renderDetail();
    renderReport();
    renderStorageState();
  }

  // ------------------------------------------------------------------ actions

  function selectDoc(path) {
    state.selectedPath = path;
    var rows = document.querySelectorAll("#docRows tr.doc-row");
    Array.prototype.forEach.call(rows, function (tr) {
      if (tr.dataset.path === path) tr.classList.add("is-selected");
      else tr.classList.remove("is-selected");
    });
    renderDetail();
  }

  function legacyCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-1000px";
    ta.style.left = "-1000px";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  function copyText(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      return navigator.clipboard.writeText(text).then(
        function () { return true; },
        function () { return legacyCopy(text); }
      );
    }
    return Promise.resolve(legacyCopy(text));
  }

  function download(filename, text, mime) {
    var blob = new Blob([text], { type: mime });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      if (a.parentNode) a.parentNode.removeChild(a);
      URL.revokeObjectURL(url);
    }, 400);
    state.lastDownload = { filename: filename, bytes: blob.size, text: text };
  }

  // ------------------------------------------------------------------ events

  function resetFilterInputs() {
    $("filterSeverity").value = "all";
    $("filterTeam").value = "all";
    $("filterIssueType").value = "all";
    $("filterSearch").value = "";
  }

  function bindEvents() {
    $("asOfDate").addEventListener("change", function () {
      var v = this.value;
      if (!E.isValidDateString(v)) {
        this.value = state.asOf;
        toast("Enter a valid date (YYYY-MM-DD)");
        return;
      }
      state.asOf = v;
      saveState();
      applyDocs();
      toast("Evaluated as of " + v);
    });

    $("btnExportCsv").addEventListener("click", function () {
      var text = E.toCsv(state.analysis);
      var name = "docprune-report-" + state.asOf + ".csv";
      download(name, text, "text/csv;charset=utf-8");
      toast("Exported CSV: " + name);
    });

    $("btnExportJson").addEventListener("click", function () {
      var text = E.toJson(state.analysis, { source: state.source, format: state.format, filename: state.filename });
      var name = "docprune-report-" + state.asOf + ".json";
      download(name, text, "application/json;charset=utf-8");
      toast("Exported JSON: " + name);
    });

    $("btnPrint").addEventListener("click", function () { window.print(); });

    // filters
    $("filterSeverity").addEventListener("change", function () { state.filters.severity = this.value; renderInventory(); });
    $("filterTeam").addEventListener("change", function () { state.filters.team = this.value; renderInventory(); });
    $("filterIssueType").addEventListener("change", function () { state.filters.issueType = this.value; renderInventory(); });
    $("filterSearch").addEventListener("input", function () { state.filters.search = this.value; renderInventory(); });
    $("btnResetFilters").addEventListener("click", function () {
      state.filters = { severity: "all", team: "all", issueType: "all", search: "" };
      resetFilterInputs();
      renderInventory();
      toast("Filters reset");
    });

    // sort select
    $("sortSelect").addEventListener("change", function () {
      var parts = String(this.value || "").split("_");
      if (parts.length !== 2) return;
      state.sort = { key: parts[0], dir: parts[1] };
      renderInventory();
    });

    // sort header buttons
    document.querySelectorAll("#docTable thead .sort-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var col = btn.getAttribute("data-sort");
        if (state.sort.key === col) state.sort.dir = state.sort.dir === "asc" ? "desc" : "asc";
        else state.sort = { key: col, dir: "asc" };
        renderInventory();
      });
    });

    // row select
    $("docRows").addEventListener("click", function (ev) {
      var tr = ev.target.closest ? ev.target.closest("tr.doc-row") : null;
      if (tr) selectDoc(tr.dataset.path);
    });
    $("docRows").addEventListener("keydown", function (ev) {
      if (ev.key !== "Enter" && ev.key !== " ") return;
      var tr = ev.target.closest ? ev.target.closest("tr.doc-row") : null;
      if (!tr) return;
      ev.preventDefault();
      selectDoc(tr.dataset.path);
    });

    // top issues
    $("topIssues").addEventListener("click", function (ev) {
      var btn = ev.target.closest ? ev.target.closest("button[data-path]") : null;
      if (btn) selectDoc(btn.dataset.path);
    });

    // copy buttons
    $("detailFindings").addEventListener("click", function (ev) {
      var btn = ev.target.closest ? ev.target.closest(".copy-btn") : null;
      if (!btn) return;
      var idx = parseInt(btn.getAttribute("data-fix-index"), 10);
      var fix = state.currentFixes[idx];
      if (fix === undefined) return;
      copyText(fix).then(function () {
        btn.textContent = "Copied";
        btn.classList.add("copied");
        toast("Copied: " + fix.slice(0, 70) + (fix.length > 70 ? "..." : ""));
        clearTimeout(copyTimers[idx]);
        copyTimers[idx] = setTimeout(function () {
          btn.textContent = "Copy";
          btn.classList.remove("copied");
        }, 1500);
      });
    });

    // data import
    $("btnApplyPaste").addEventListener("click", function () {
      var text = $("pasteArea").value;
      if (!text || !text.trim()) {
        showDataErrors([]);
        setPasteStatus("Paste a Markdown bundle or CSV rows first.", "err");
        return;
      }
      applyImport(text, { filename: "" });
    });

    $("fileInput").addEventListener("change", function () {
      var input = this;
      var file = input.files && input.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        applyImport(String(reader.result || ""), { filename: file.name });
        input.value = "";
      };
      reader.onerror = function () {
        showDataErrors(["Could not read file: " + file.name]);
        setPasteStatus("File read failed.", "err");
      };
      reader.readAsText(file);
    });

    $("btnLoadSample").addEventListener("click", function () {
      loadSampleDocs();
      state.selectedPath = null;
      saveState();
      applyDocs();
      showDataErrors([]);
      setPasteStatus("Sample wiki loaded (" + state.docs.length + " documents).", "ok");
      toast("Sample wiki loaded (" + state.docs.length + " documents)");
    });

    $("btnResetWorkspace").addEventListener("click", function () {
      var ok = window.confirm("Reset the workspace? Custom documents and saved settings will be cleared and the 20-document sample wiki will be reloaded.");
      if (!ok) return;
      try { window.localStorage.removeItem(STORAGE_KEY); } catch (e) { /* ignore */ }
      state.asOf = E.DEFAULT_AS_OF;
      state.filters = { severity: "all", team: "all", issueType: "all", search: "" };
      state.sort = { key: "health", dir: "asc" };
      state.selectedPath = null;
      $("pasteArea").value = "";
      resetFilterInputs();
      loadSampleDocs();
      state.storageOk = true;
      applyDocs();
      showDataErrors([]);
      setPasteStatus("Workspace reset. Sample wiki reloaded.", "ok");
      toast("Workspace reset to the sample wiki");
    });
  }

  function init() {
    bindEvents();
    var restored = restoreState();
    if (!restored) loadSampleDocs();
    applyDocs();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  // Expose a small read-only handle for the QA harness.
  window.__docprune = {
    getState: function () { return state; },
    getAnalysis: function () { return state.analysis; },
    getFixes: function () { return state.currentFixes.slice(); }
  };
})();
