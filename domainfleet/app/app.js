/*
 * DomainFleet prototype - app.js
 * UI controller for the $0 CLIENT-SIDE ONLY dashboard.
 * No network calls: every value comes from the bundled sample CSV, a CSV file the
 * user picks, pasted CSV text, or localStorage (key: domainfleet.v1).
 */
(function () {
  'use strict';

  var E = window.DomainEngine;
  var STORAGE_KEY = 'domainfleet.v1';
  var SAMPLE_CSV = window.DOMAINFLEET_SAMPLE_CSV || '';

  /* ------------------------------------------------------------------ */
  /* DOM helpers                                                         */
  /* ------------------------------------------------------------------ */
  function $(id) { return document.getElementById(id); }
  function pad2(n) { return n < 10 ? '0' + n : '' + n; }
  function todayStr() {
    var d = new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }
  function make(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = String(text);
    return n;
  }
  function tldOf(domain) {
    var parts = String(domain).split('.');
    return parts.length > 1 ? parts[parts.length - 1] : '';
  }
  function gradeClass(grade) {
    return { CRITICAL: 'critical', WARNING: 'warning', WATCH: 'watch', OK: 'ok', UNKNOWN: 'neutral' }[grade] || 'neutral';
  }
  function bandClass(band) {
    return { LOW: 'low', MODERATE: 'moderate', HIGH: 'high', SEVERE: 'severe' }[band] || 'low';
  }
  function severityBadge(sev) {
    var b = make('span', 'badge ' + (sev === 'critical' ? 'badge-critical' : sev === 'warning' ? 'badge-warning' : 'badge-neutral'), sev.toUpperCase());
    return b;
  }
  function daysLabel(days) {
    if (days === null || days === undefined) return 'no date';
    if (days < 0) return Math.abs(days) + 'd ago';
    return days + 'd';
  }

  /* ------------------------------------------------------------------ */
  /* State                                                               */
  /* ------------------------------------------------------------------ */
  var state = {
    records: [],
    source: 'sample',
    sourceName: 'sample-domains.csv',
    importedAt: null,
    asOf: todayStr(),
    filterStatus: 'all',
    filterTld: 'all',
    search: '',
    sortKey: 'score',
    sortDir: 'desc',
    selectedDomain: null
  };
  var portfolio = null;
  var storageAvailable = true;
  var toastTimer = null;

  /* ------------------------------------------------------------------ */
  /* localStorage                                                        */
  /* ------------------------------------------------------------------ */
  function saveState() {
    var payload = {
      version: 1,
      asOf: state.asOf,
      source: state.source,
      sourceName: state.sourceName,
      importedAt: state.importedAt,
      selectedDomain: state.selectedDomain,
      records: state.records
    };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      storageAvailable = true;
      $('storageState').textContent = 'localStorage: saved ' + state.records.length + ' domains and as-of ' + state.asOf + ' (key ' + STORAGE_KEY + ').';
    } catch (err) {
      storageAvailable = false;
      $('storageState').textContent = 'localStorage unavailable - data lives in this tab only.';
    }
  }

  function loadState() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return false;
      var data = JSON.parse(raw);
      if (!data || !Array.isArray(data.records) || !data.records.length) return false;
      var ok = data.records.every(function (r) { return r && typeof r.domain === 'string' && r.domain.length > 0; });
      if (!ok) return false;
      state.records = data.records;
      state.source = data.source || 'storage';
      state.sourceName = data.sourceName || 'localStorage';
      state.importedAt = data.importedAt || null;
      state.asOf = E.parseYmd(data.asOf) !== null ? data.asOf : todayStr();
      state.selectedDomain = data.selectedDomain || null;
      return true;
    } catch (err) {
      return false;
    }
  }

  /* ------------------------------------------------------------------ */
  /* Import                                                              */
  /* ------------------------------------------------------------------ */
  function loadSample(silent) {
    var parsed = E.parseCsv(SAMPLE_CSV);
    state.records = parsed.records;
    state.source = 'sample';
    state.sourceName = 'sample-domains.csv';
    state.importedAt = new Date().toISOString();
    resetFilters();
    state.selectedDomain = null;
    if (!silent) setStatus('Sample inventory reloaded (' + state.records.length + ' domains).', []);
  }

  function resetFilters() {
    state.filterStatus = 'all';
    state.filterTld = 'all';
    state.search = '';
    $('filterStatus').value = 'all';
    $('filterTld').value = 'all';
    $('filterSearch').value = '';
  }

  function setStatus(message, issues) {
    $('dataStatus').textContent = message;
    var list = $('csvErrors');
    list.textContent = '';
    if (issues && issues.length) {
      list.hidden = false;
      issues.forEach(function (it) {
        var li = make('li', '', it);
        list.appendChild(li);
      });
    } else {
      list.hidden = true;
    }
  }

  function importCsvText(text, source, sourceName) {
    var parsed = E.parseCsv(text);
    var issues = [];
    parsed.errors.forEach(function (e) {
      issues.push('Row ' + e.row + ' (' + e.field + '): ' + e.message);
    });
    parsed.warnings.forEach(function (w) {
      issues.push('Row ' + w.row + ' (' + w.field + '): ' + w.message);
    });
    if (!parsed.ok) {
      setStatus('Import failed - no domains loaded. Existing inventory kept (' + state.records.length + ' domains).', issues.length ? issues : ['No valid rows found.']);
      showToast('Import failed - see the message list');
      return false;
    }
    state.records = parsed.records;
    state.source = source;
    state.sourceName = sourceName;
    state.importedAt = new Date().toISOString();
    resetFilters();
    state.selectedDomain = null;
    saveState();
    renderAll();
    var skipped = parsed.totalRows - parsed.records.length;
    var msg = 'Loaded ' + parsed.records.length + ' domains from ' + sourceName + (skipped > 0 ? ' (' + skipped + ' row(s) skipped)' : '') + '. Evaluated as of ' + state.asOf + '.';
    setStatus(msg, issues);
    showToast('Loaded ' + parsed.records.length + ' domains');
    return true;
  }

  /* ------------------------------------------------------------------ */
  /* Filtering & sorting                                                 */
  /* ------------------------------------------------------------------ */
  function defaultDir(key) { return key === 'domain' ? 'asc' : key === 'score' ? 'desc' : 'asc'; }

  function filteredDomains() {
    var q = state.search.trim().toLowerCase();
    return portfolio.domains.filter(function (d) {
      if (state.filterStatus !== 'all' && d.expiry.grade !== state.filterStatus) return false;
      if (state.filterTld !== 'all' && tldOf(d.domain) !== state.filterTld) return false;
      if (q) {
        var hay = (d.domain + ' ' + d.registrar + ' ' + d.notes + ' ' + d.raw.spf + ' ' + d.raw.dmarc_policy + ' ' + d.raw.dmarc_rua).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
  }

  function sortedDomains(list) {
    var key = state.sortKey;
    var dir = state.sortDir === 'desc' ? -1 : 1;
    function val(d) {
      if (key === 'domain') return d.domain;
      if (key === 'expiry') return d.expiry.days;
      if (key === 'ssl') return d.ssl.days;
      return d.score;
    }
    return list.slice().sort(function (a, b) {
      var va = val(a), vb = val(b);
      var an = va === null || va === undefined;
      var bn = vb === null || vb === undefined;
      if (an && bn) return tie(a, b);
      if (an) return 1;   // missing dates always last
      if (bn) return -1;
      if (va < vb) return -1 * dir;
      if (va > vb) return 1 * dir;
      return tie(a, b);
    });
    function tie(a, b) {
      if (a.score !== b.score) return b.score - a.score;
      return a.domain < b.domain ? -1 : (a.domain > b.domain ? 1 : 0);
    }
  }

  function syncSortControls() {
    var sel = $('sortSelect');
    var wanted = state.sortKey + '_' + state.sortDir;
    var found = false;
    for (var i = 0; i < sel.options.length; i++) {
      if (sel.options[i].value === wanted) { found = true; break; }
    }
    if (found) sel.value = wanted;
    var buttons = document.querySelectorAll('.th-sort');
    for (var j = 0; j < buttons.length; j++) {
      var b = buttons[j];
      var ind = b.querySelector('.sort-ind');
      var active = b.getAttribute('data-sort') === state.sortKey;
      if (ind) ind.textContent = active ? (state.sortDir === 'desc' ? '▼' : '▲') : '';
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
      var th = b.closest('th');
      if (th) th.setAttribute('aria-sort', active ? (state.sortDir === 'desc' ? 'descending' : 'ascending') : 'none');
    }
  }

  /* ------------------------------------------------------------------ */
  /* Rendering: overview                                                 */
  /* ------------------------------------------------------------------ */
  function renderOverview() {
    $('asOfLabel').textContent = portfolio.asOf;
    $('statTotal').textContent = portfolio.total;
    $('statCritical').textContent = portfolio.gradeCounts.CRITICAL || 0;
    $('statWarning').textContent = portfolio.gradeCounts.WARNING || 0;
    $('statWatch').textContent = portfolio.gradeCounts.WATCH || 0;
    $('statOk').textContent = portfolio.gradeCounts.OK || 0;
    $('statAvg').textContent = portfolio.avgScore;
    $('statSource').textContent = state.sourceName;

    // stacked grade bar
    var bar = $('gradeBar');
    bar.textContent = '';
    var order = [
      { key: 'CRITICAL', cls: 'seg-critical' },
      { key: 'WARNING', cls: 'seg-warning' },
      { key: 'WATCH', cls: 'seg-watch' },
      { key: 'OK', cls: 'seg-ok' },
      { key: 'UNKNOWN', cls: 'seg-unknown' }
    ];
    var total = Math.max(1, portfolio.total);
    var legend = $('gradeLegend');
    legend.textContent = '';
    order.forEach(function (o) {
      var count = portfolio.gradeCounts[o.key] || 0;
      var seg = make('span', 'grade-seg ' + o.cls);
      seg.style.width = ((count / total) * 100) + '%';
      bar.appendChild(seg);
      var li = make('li');
      li.appendChild(make('span', 'legend-swatch ' + o.cls));
      li.appendChild(make('span', '', o.key + ': ' + count));
      legend.appendChild(li);
    });
    bar.setAttribute('aria-label', 'Expiry grade distribution: ' + order.map(function (o) { return o.key + ' ' + (portfolio.gradeCounts[o.key] || 0); }).join(', '));

    // watchlist counts
    var wl = $('watchlist');
    wl.textContent = '';
    [
      ['Domains expiring in 30 days', portfolio.counts.expiring30],
      ['Certificates expiring in 30 days', portfolio.counts.sslExpiring30],
      ['SPF missing, invalid or weak', portfolio.counts.spfIssues],
      ['DMARC not at p=reject', portfolio.counts.dmarcNotReject],
      ['DKIM not passing', portfolio.counts.dkimNotPassing],
      ['Already expired', portfolio.counts.expired + portfolio.counts.sslExpired]
    ].forEach(function (item) {
      var li = make('li');
      li.appendChild(make('span', '', item[0]));
      li.appendChild(make('b', '', item[1]));
      wl.appendChild(li);
    });

    // top risks
    var ol = $('topRisks');
    ol.textContent = '';
    portfolio.topRisks.forEach(function (d) {
      var li = make('li');
      var btn = make('button', 'top-risk-btn');
      btn.type = 'button';
      btn.setAttribute('data-select-domain', d.domain);
      btn.appendChild(make('span', 'top-risk-domain', d.domain));
      var meta = make('span', 'top-risk-meta');
      meta.appendChild(make('span', 'badge band-' + bandClass(d.band), d.band));
      meta.appendChild(document.createTextNode(' ' + d.score));
      btn.appendChild(meta);
      li.appendChild(btn);
      ol.appendChild(li);
    });
  }

  /* ------------------------------------------------------------------ */
  /* Rendering: inventory table                                          */
  /* ------------------------------------------------------------------ */
  function cellLabel(td, label) { td.setAttribute('data-label', label); return td; }

  function expiryCell(days, grade, date, label) {
    var td = cellLabel(make('td'), label);
    var main = make('span', 'cell-days' + (days !== null && days < 0 ? ' neg' : ''), daysLabel(days));
    td.appendChild(main);
    var badge = make('span', 'badge badge-' + gradeClass(grade), grade);
    td.appendChild(badge);
    if (date) td.appendChild(make('span', 'cell-small', date));
    return td;
  }

  function spfCell(spf) {
    var td = cellLabel(make('td'), 'SPF');
    var mainText;
    if (!spf.present) mainText = 'missing';
    else if (spf.state === 'invalid') mainText = 'invalid';
    else mainText = spf.qualifier === 'hardfail' ? '-all' : spf.qualifier === 'softfail' ? '~all' : spf.qualifier === 'pass_all' ? '+all' : spf.qualifier === 'neutral' ? '?all' : spf.qualifier === 'redirect' ? 'redirect' : 'no all';
    td.appendChild(make('span', 'cell-main', mainText));
    var sub = spf.present ? (spf.lookups + ' lookup' + (spf.lookups === 1 ? '' : 's')) : 'no record';
    td.appendChild(make('span', 'cell-small', sub));
    return td;
  }

  function dmarcCell(dmarc) {
    var td = cellLabel(make('td'), 'DMARC');
    td.appendChild(make('span', 'cell-main', dmarc.present ? dmarc.policy : 'missing'));
    var sub;
    if (!dmarc.present) sub = 'no record';
    else sub = 'pct ' + dmarc.pct + '% · rua ' + (dmarc.ruaPresent ? 'yes' : 'no');
    td.appendChild(make('span', 'cell-small', sub));
    return td;
  }

  function scoreCell(d) {
    var td = cellLabel(make('td'), 'Risk score');
    var wrap = make('div', 'score-cell');
    wrap.appendChild(make('span', 'score-num', d.score));
    var track = make('span', 'score-track');
    var fill = make('span', 'score-fill ' + bandClass(d.band));
    fill.style.width = d.score + '%';
    track.appendChild(fill);
    wrap.appendChild(track);
    wrap.appendChild(make('span', 'badge band-' + bandClass(d.band), d.band));
    td.appendChild(wrap);
    return td;
  }

  function renderTable() {
    var list = sortedDomains(filteredDomains());
    var tbody = $('domainRows');
    tbody.textContent = '';
    list.forEach(function (d) {
      var tr = document.createElement('tr');
      tr.setAttribute('tabindex', '0');
      tr.setAttribute('data-domain', d.domain);
      tr.setAttribute('aria-selected', d.domain === state.selectedDomain ? 'true' : 'false');
      if (d.domain === state.selectedDomain) tr.className = 'is-selected';

      var tdDomain = cellLabel(make('td', 'cell-domain'), 'Domain');
      tdDomain.appendChild(make('span', '', d.domain));
      tr.appendChild(tdDomain);

      var tdReg = cellLabel(make('td', 'cell-reg'), 'Registrar');
      tdReg.appendChild(make('span', 'cell-small', d.registrar || '—'));
      tr.appendChild(tdReg);

      tr.appendChild(expiryCell(d.expiry.days, d.expiry.grade, d.expiry.date, 'Domain expiry'));
      var tdSsl = expiryCell(d.ssl.days, d.ssl.grade, d.ssl.date, 'SSL expiry');
      tdSsl.appendChild(make('span', 'cell-small', 'auto-renew: ' + (d.ssl.autoRenew === true ? 'on' : d.ssl.autoRenew === false ? 'off' : 'unknown')));
      tr.appendChild(tdSsl);
      tr.appendChild(spfCell(d.spf));
      tr.appendChild(dmarcCell(d.dmarc));

      var tdDkim = cellLabel(make('td'), 'DKIM');
      tdDkim.appendChild(make('span', 'cell-main', d.dkim.status));
      tr.appendChild(tdDkim);

      var tdMx = cellLabel(make('td'), 'MX');
      tdMx.appendChild(make('span', 'cell-main', d.mx.status));
      tr.appendChild(tdMx);

      tr.appendChild(scoreCell(d));

      // wrap cell contents so the mobile card layout can align label / value cleanly
      for (var ci = 0; ci < tr.children.length; ci++) {
        var cell = tr.children[ci];
        var cw = document.createElement('div');
        cw.className = 'cell-wrap';
        while (cell.firstChild) cw.appendChild(cell.firstChild);
        cell.appendChild(cw);
      }

      tbody.appendChild(tr);
    });

    $('resultCount').textContent = 'Showing ' + list.length + ' of ' + portfolio.total + ' domains';
    $('emptyState').hidden = list.length !== 0;
  }

  /* ------------------------------------------------------------------ */
  /* Rendering: detail panel                                             */
  /* ------------------------------------------------------------------ */
  function renderDetail() {
    var d = null;
    if (state.selectedDomain) {
      for (var i = 0; i < portfolio.domains.length; i++) {
        if (portfolio.domains[i].domain === state.selectedDomain) { d = portfolio.domains[i]; break; }
      }
    }
    var bd = $('detailBreakdown');
    var fd = $('detailFindings');
    var rc = $('detailRecords');
    bd.textContent = '';
    fd.textContent = '';
    rc.textContent = '';
    if (!d) {
      $('detailRegistrar').textContent = 'No domain selected';
      $('detailDomain').textContent = '—';
      $('detailNotes').textContent = 'Load an inventory, then choose a row in the domain table.';
      $('detailScore').textContent = '0';
      $('detailBand').textContent = 'LOW';
      $('detailBand').className = 'badge band-low';
      return;
    }
    $('detailRegistrar').textContent = (d.registrar || 'No registrar') + ' · evaluated ' + d.asOf;
    $('detailDomain').textContent = d.domain;
    $('detailNotes').textContent = d.notes || '';
    $('detailScore').textContent = d.score;
    var band = $('detailBand');
    band.textContent = d.band;
    band.className = 'badge band-' + bandClass(d.band);

    d.breakdown.forEach(function (b) {
      var li = make('li');
      li.appendChild(make('span', 'bk-label', b.label));
      var track = make('span', 'bk-track');
      var fill = make('span', 'bk-fill ' + (b.points / b.max >= 0.6 ? 'high' : b.points / b.max >= 0.25 ? 'mid' : 'low'));
      fill.style.width = Math.round((b.points / b.max) * 100) + '%';
      track.appendChild(fill);
      li.appendChild(track);
      li.appendChild(make('span', 'bk-points', b.points + ' / ' + b.max));
      li.appendChild(make('span', 'bk-note', b.note));
      bd.appendChild(li);
    });

    if (!d.findings.length) {
      fd.appendChild(make('li', 'finding-ok', 'No issues found by the local rules. Nice and clean.'));
    } else {
      d.findings.forEach(function (f) {
        var li = make('li', 'finding sev-' + f.severity);
        var head = make('div', 'finding-head');
        head.appendChild(severityBadge(f.severity));
        head.appendChild(make('span', 'finding-title', f.title));
        li.appendChild(head);
        if (f.detail) li.appendChild(make('p', 'finding-detail', f.detail));
        if (f.recommendation) li.appendChild(make('p', 'finding-rec', 'Fix: ' + f.recommendation));
        fd.appendChild(li);
      });
    }

    if (!d.recommendations.length) {
      rc.appendChild(make('li', 'records-empty', 'Nothing to copy - this domain is clean under the local rules.'));
    } else {
      d.recommendations.forEach(function (r, idx) {
        var li = make('li', 'record-item');
        li.appendChild(make('span', 'record-label', r.label));
        var code = make('code', 'record-text', r.record);
        li.appendChild(code);
        var btn = make('button', 'btn btn-ghost btn-small copy-btn', 'Copy');
        btn.type = 'button';
        btn.setAttribute('data-copy-index', String(idx));
        btn.setAttribute('aria-label', 'Copy suggested record: ' + r.label);
        li.appendChild(btn);
        rc.appendChild(li);
      });
    }
  }

  /* ------------------------------------------------------------------ */
  /* Rendering: printable A4 report                                      */
  /* ------------------------------------------------------------------ */
  function rsPill(cls, text) { return make('span', 'rs-pill ' + cls, text); }

  function renderReport() {
    var sheet = $('reportSheet');
    sheet.textContent = '';

    var head = make('div', 'rs-head');
    var left = make('div');
    left.appendChild(make('p', 'rs-kicker', 'DomainFleet · portfolio risk summary'));
    left.appendChild(make('h3', 'rs-title', 'Domain, TLS and email-authentication risk report'));
    head.appendChild(left);
    var meta = make('div', 'rs-meta');
    meta.appendChild(make('p', '', 'Evaluated as of ' + portfolio.asOf + ' · ' + portfolio.total + ' domains'));
    meta.appendChild(make('p', '', 'SIMULATED / CLIENT-SIDE ONLY'));
    head.appendChild(meta);
    sheet.appendChild(head);

    var tiles = make('div', 'rs-tiles');
    [
      ['Domains', portfolio.total],
      ['Critical', portfolio.gradeCounts.CRITICAL || 0],
      ['Warning', portfolio.gradeCounts.WARNING || 0],
      ['Watch', portfolio.gradeCounts.WATCH || 0],
      ['OK', portfolio.gradeCounts.OK || 0],
      ['Avg score', portfolio.avgScore]
    ].forEach(function (t) {
      var tile = make('div', 'rs-tile');
      tile.appendChild(make('b', '', t[1]));
      tile.appendChild(make('span', '', t[0]));
      tiles.appendChild(tile);
    });
    sheet.appendChild(tiles);

    var bar = make('div', 'rs-bar');
    var total = Math.max(1, portfolio.total);
    [['CRITICAL', 'seg-critical'], ['WARNING', 'seg-warning'], ['WATCH', 'seg-watch'], ['OK', 'seg-ok'], ['UNKNOWN', 'seg-unknown']].forEach(function (o) {
      var seg = make('span', 'grade-seg ' + o[1]);
      seg.style.width = (((portfolio.gradeCounts[o[0]] || 0) / total) * 100) + '%';
      bar.appendChild(seg);
    });
    sheet.appendChild(bar);

    var table = make('table', 'rs-table');
    var thead = document.createElement('thead');
    var hr = document.createElement('tr');
    ['Domain', 'Registrar', 'Domain expiry', 'SSL', 'SPF', 'DMARC', 'DKIM', 'MX', 'Score'].forEach(function (t) {
      hr.appendChild(make('th', '', t));
    });
    thead.appendChild(hr);
    table.appendChild(thead);
    var tbody = document.createElement('tbody');
    portfolio.domains.forEach(function (d) {
      var tr = document.createElement('tr');
      var tdD = make('td');
      tdD.appendChild(make('strong', '', d.domain));
      tr.appendChild(tdD);
      tr.appendChild(make('td', '', d.registrar || '—'));

      var tdExp = make('td');
      tdExp.appendChild(document.createTextNode((d.expiry.date || 'n/a') + ' ' + (d.expiry.days === null ? '' : '(' + daysLabel(d.expiry.days) + ') ')));
      tdExp.appendChild(rsPill('g-' + gradeClass(d.expiry.grade), d.expiry.grade));
      tr.appendChild(tdExp);

      var tdSsl = make('td');
      tdSsl.appendChild(document.createTextNode((d.ssl.date || 'n/a') + ' ' + (d.ssl.days === null ? '' : '(' + daysLabel(d.ssl.days) + ') ')));
      tdSsl.appendChild(rsPill('g-' + gradeClass(d.ssl.grade), d.ssl.grade));
      tr.appendChild(tdSsl);

      tr.appendChild(make('td', '', d.spf.present ? (d.spf.state === 'invalid' ? 'invalid (' + d.spf.lookups + ')' : d.spf.qualifier) : 'missing'));
      tr.appendChild(make('td', '', d.dmarc.present ? (d.dmarc.policy + ' ' + d.dmarc.pct + '%') : 'missing'));
      tr.appendChild(make('td', '', d.dkim.status));
      tr.appendChild(make('td', '', d.mx.status));

      var tdScore = make('td', 'num');
      tdScore.appendChild(document.createTextNode(d.score + ' '));
      tdScore.appendChild(rsPill('b-' + bandClass(d.band), d.band));
      tr.appendChild(tdScore);
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    sheet.appendChild(table);

    var pr = make('div', 'rs-priorities');
    pr.appendChild(make('h4', '', 'Top priorities'));
    var ol = document.createElement('ol');
    portfolio.domains.slice(0, 3).forEach(function (d) {
      var li = make('li');
      li.appendChild(make('strong', '', d.domain + ' — ' + d.score + ' ' + d.band + ': '));
      li.appendChild(document.createTextNode(d.topFinding ? d.topFinding.title : 'No findings'));
      ol.appendChild(li);
    });
    pr.appendChild(ol);
    sheet.appendChild(pr);

    var foot = make('p', 'rs-foot', 'Weights: domain expiry 35 · TLS 25 · SPF 15 · DMARC 15 · DKIM 5 · MX 5 = 100 risk points. No live WHOIS, DNS or TLS lookups were performed; values come from the inventory loaded into DomainFleet prototype v' + E.ENGINE_VERSION + '. Generated locally in the browser.');
    sheet.appendChild(foot);
  }

  /* ------------------------------------------------------------------ */
  /* Master render                                                       */
  /* ------------------------------------------------------------------ */
  function renderTldOptions() {
    var sel = $('filterTld');
    var counts = {};
    portfolio.domains.forEach(function (d) {
      var t = tldOf(d.domain);
      counts[t] = (counts[t] || 0) + 1;
    });
    var tlds = Object.keys(counts).sort();
    sel.textContent = '';
    var all = document.createElement('option');
    all.value = 'all';
    all.textContent = 'All TLDs';
    sel.appendChild(all);
    tlds.forEach(function (t) {
      var o = document.createElement('option');
      o.value = t;
      o.textContent = '.' + t + ' (' + counts[t] + ')';
      sel.appendChild(o);
    });
    if (state.filterTld !== 'all' && counts[state.filterTld] === undefined) state.filterTld = 'all';
    sel.value = state.filterTld;
  }

  function renderAll() {
    portfolio = E.evaluatePortfolio(state.records, state.asOf);
    if (!state.selectedDomain || !portfolio.domains.some(function (d) { return d.domain === state.selectedDomain; })) {
      state.selectedDomain = portfolio.domains.length ? portfolio.domains[0].domain : null;
    }
    $('asOfDate').value = state.asOf;
    $('filterStatus').value = state.filterStatus;
    $('filterSearch').value = state.search;
    renderTldOptions();
    renderOverview();
    syncSortControls();
    renderTable();
    renderDetail();
    renderReport();
  }

  /* ------------------------------------------------------------------ */
  /* Clipboard / download / toast                                        */
  /* ------------------------------------------------------------------ */
  function showToast(message) {
    var t = $('toast');
    t.textContent = message;
    t.classList.add('show');
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { t.classList.remove('show'); }, 1900);
  }

  function execCopyFallback(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    ta.style.left = '0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  function copyToClipboard(text) {
    return new Promise(function (resolve) {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(function () { resolve(true); }, function () { resolve(execCopyFallback(text)); });
      } else {
        resolve(execCopyFallback(text));
      }
    });
  }

  function downloadFile(name, text, mime) {
    var blob = new Blob([text], { type: mime });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = name;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
  }

  function currentPortfolio() {
    if (!portfolio) portfolio = E.evaluatePortfolio(state.records, state.asOf);
    return portfolio;
  }

  function exportCsv() {
    var p = currentPortfolio();
    downloadFile('domainfleet-report-' + p.asOf + '.csv', E.serializeCsv(p), 'text/csv;charset=utf-8');
    showToast('CSV export started (' + p.total + ' rows)');
  }

  function exportJson() {
    var p = currentPortfolio();
    var obj = E.buildExportJson(p, { generatedAt: new Date().toISOString(), source: state.source + ' (' + state.sourceName + ')' });
    downloadFile('domainfleet-report-' + p.asOf + '.json', JSON.stringify(obj, null, 2), 'application/json');
    showToast('JSON export started (' + p.total + ' domains)');
  }

  /* ------------------------------------------------------------------ */
  /* Event wiring                                                        */
  /* ------------------------------------------------------------------ */
  function bindEvents() {
    // filters
    $('filterStatus').addEventListener('change', function (e) {
      state.filterStatus = e.target.value;
      renderTable();
    });
    $('filterTld').addEventListener('change', function (e) {
      state.filterTld = e.target.value;
      renderTable();
    });
    $('filterSearch').addEventListener('input', function (e) {
      state.search = e.target.value;
      renderTable();
    });
    $('filterReset').addEventListener('click', function () {
      resetFilters();
      renderTable();
      showToast('Filters reset');
    });

    // sorting
    $('sortSelect').addEventListener('change', function (e) {
      var parts = e.target.value.split('_');
      state.sortKey = parts[0];
      state.sortDir = parts[1];
      syncSortControls();
      renderTable();
    });
    var headers = document.querySelectorAll('.th-sort');
    for (var i = 0; i < headers.length; i++) {
      headers[i].addEventListener('click', function () {
        var key = this.getAttribute('data-sort');
        if (state.sortKey === key) {
          state.sortDir = state.sortDir === 'desc' ? 'asc' : 'desc';
        } else {
          state.sortKey = key;
          state.sortDir = defaultDir(key);
        }
        syncSortControls();
        renderTable();
      });
    }

    // table row selection (click or Enter/Space)
    $('domainRows').addEventListener('click', function (e) {
      var tr = e.target.closest('tr[data-domain]');
      if (!tr) return;
      selectDomain(tr.getAttribute('data-domain'));
    });
    $('domainRows').addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var tr = e.target.closest('tr[data-domain]');
      if (!tr) return;
      e.preventDefault();
      selectDomain(tr.getAttribute('data-domain'));
    });

    // top-risk buttons jump to the detail panel
    $('topRisks').addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-select-domain]');
      if (!btn) return;
      selectDomain(btn.getAttribute('data-select-domain'));
      var target = $('detail');
      if (target && target.scrollIntoView) target.scrollIntoView({ block: 'start' });
    });

    // copy buttons in the detail panel
    $('detailRecords').addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-copy-index]');
      if (!btn) return;
      var idx = Number(btn.getAttribute('data-copy-index'));
      var dom = null;
      for (var k = 0; k < portfolio.domains.length; k++) {
        if (portfolio.domains[k].domain === state.selectedDomain) { dom = portfolio.domains[k]; break; }
      }
      if (!dom || !dom.recommendations[idx]) return;
      var text = dom.recommendations[idx].record;
      var label = dom.recommendations[idx].label;
      copyToClipboard(text).then(function (ok) {
        if (ok) {
          var old = btn.textContent;
          btn.textContent = 'Copied';
          btn.classList.add('copied');
          window.setTimeout(function () { btn.textContent = old === 'Copied' ? 'Copy' : old; btn.classList.remove('copied'); }, 1500);
          showToast('Copied: ' + label);
        } else {
          showToast('Copy blocked by the browser - select the text instead');
        }
      });
    });

    // as-of date
    $('asOfDate').addEventListener('change', function (e) {
      var v = e.target.value;
      if (!v || E.parseYmd(v) === null) {
        e.target.value = state.asOf;
        showToast('Invalid date - keeping ' + state.asOf);
        return;
      }
      state.asOf = v;
      saveState();
      renderAll();
      showToast('Re-evaluated as of ' + v);
    });

    // exports & print
    $('btnExportCsv').addEventListener('click', exportCsv);
    $('btnExportJson').addEventListener('click', exportJson);
    $('btnPrint').addEventListener('click', function () { window.print(); });
    $('btnPrintReport').addEventListener('click', function () { window.print(); });
    window.addEventListener('beforeprint', function () { if (portfolio) renderReport(); });

    // data import
    $('fileInput').addEventListener('change', function (e) {
      var file = e.target.files && e.target.files[0];
      if (!file) return;
      if (file.size > 2 * 1024 * 1024) {
        setStatus('File too large - CSV files up to 2 MB are supported in the prototype.', []);
        e.target.value = '';
        return;
      }
      var reader = new FileReader();
      reader.onload = function () {
        importCsvText(String(reader.result || ''), 'upload', file.name);
        e.target.value = '';
      };
      reader.onerror = function () {
        setStatus('Could not read the selected file.', []);
        e.target.value = '';
      };
      reader.readAsText(file);
    });

    $('btnLoadPaste').addEventListener('click', function () {
      var text = $('pasteArea').value;
      if (!text.trim()) {
        setStatus('Paste CSV text into the box first.', []);
        showToast('Nothing to load - paste CSV text first');
        return;
      }
      importCsvText(text, 'paste', 'pasted CSV');
    });

    $('btnLoadSample').addEventListener('click', function () {
      loadSample(false);
      saveState();
      renderAll();
    });

    $('btnResetData').addEventListener('click', function () {
      var ok = window.confirm('Reset saved data? This clears localStorage (domainfleet.v1) and reloads the built-in sample inventory.');
      if (!ok) return;
      try { window.localStorage.removeItem(STORAGE_KEY); } catch (err) { /* ignore */ }
      state.asOf = todayStr();
      loadSample(true);
      saveState();
      renderAll();
      setStatus('Saved data reset. Sample inventory reloaded (' + state.records.length + ' domains).', []);
      showToast('Saved data reset');
    });

    $('btnDownloadSample').addEventListener('click', function () {
      downloadFile('sample-domains.csv', SAMPLE_CSV, 'text/csv;charset=utf-8');
      showToast('Sample CSV download started');
    });
  }

  function selectDomain(domain) {
    state.selectedDomain = domain;
    saveState();
    renderTable();
    renderDetail();
  }

  /* ------------------------------------------------------------------ */
  /* Boot                                                                */
  /* ------------------------------------------------------------------ */
  function init() {
    bindEvents();
    var restored = loadState();
    if (!restored) {
      state.asOf = todayStr();
      loadSample(true);
      saveState();
      setStatus('Sample inventory loaded (' + state.records.length + ' domains). Evaluated as of ' + state.asOf + '.', []);
    } else {
      setStatus('Restored ' + state.records.length + ' domains from localStorage (' + state.sourceName + '). Evaluated as of ' + state.asOf + '.', []);
    }
    renderAll();
    if (!state.selectedDomain && portfolio.domains.length) {
      state.selectedDomain = portfolio.domains[0].domain;
      renderDetail();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
