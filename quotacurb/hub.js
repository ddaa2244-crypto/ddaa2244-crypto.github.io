/* QuotaCurb hub — client-side filtering and sorting (no network requests) */
(function () {
  'use strict';
  function $(id) { return document.getElementById(id); }
  function slice(list) { return Array.prototype.slice.call(list); }

  /* ---------- change timeline filter ---------- */
  var tl = {
    kind: $('tlKind'), prov: $('tlProvider'), status: $('tlStatus'), q: $('tlSearch'),
    reset: $('tlReset'), count: $('tlCount'), list: $('timelineList'), empty: $('tlEmpty')
  };
  if (tl.list) {
    var tlCards = slice(tl.list.querySelectorAll('.tl-card'));
    var applyTimeline = function () {
      var k = tl.kind.value, p = tl.prov.value, s = tl.status.value, q = tl.q.value.trim().toLowerCase();
      var shown = 0;
      tlCards.forEach(function (c) {
        var d = c.dataset;
        var ok = (k === 'all' || d.kind === k) &&
                 (p === 'all' || d.provider === p) &&
                 (s === 'all' || d.status === s) &&
                 (!q || c.textContent.toLowerCase().indexOf(q) !== -1);
        if (ok) { c.removeAttribute('hidden'); shown += 1; } else { c.setAttribute('hidden', ''); }
      });
      tl.count.innerHTML = 'Showing <strong>' + shown + '</strong> of ' + tlCards.length + ' entries';
      tl.empty.hidden = shown !== 0;
    };
    ['change', 'input'].forEach(function (ev) {
      tl.kind.addEventListener(ev, applyTimeline);
      tl.prov.addEventListener(ev, applyTimeline);
      tl.status.addEventListener(ev, applyTimeline);
      tl.q.addEventListener(ev, applyTimeline);
    });
    tl.reset.addEventListener('click', function () {
      tl.kind.value = 'all'; tl.prov.value = 'all'; tl.status.value = 'all'; tl.q.value = '';
      applyTimeline();
    });
    applyTimeline();
  }

  /* ---------- pricing snapshot filter + sort ---------- */
  var pr = { prov: $('prProvider'), band: $('prBand'), q: $('prSearch'), reset: $('prReset'), count: $('prCount'), body: $('pricingBody'), sort: $('prSort') };
  if (pr.body) {
    var prRows = slice(pr.body.querySelectorAll('tr'));
    var applyPricing = function () {
      var p = pr.prov.value, b = pr.band.value, q = pr.q.value.trim().toLowerCase();
      var shown = 0;
      prRows.forEach(function (r) {
        var d = r.dataset;
        var ok = (p === 'all' || d.provider === p) && (b === 'all' || d.band === b) &&
                 (!q || (d.search || '').indexOf(q) !== -1);
        if (ok) { r.removeAttribute('hidden'); shown += 1; } else { r.setAttribute('hidden', ''); }
      });
      pr.count.innerHTML = 'Showing <strong>' + shown + '</strong> of ' + prRows.length + ' models';
    };
    ['change', 'input'].forEach(function (ev) {
      pr.prov.addEventListener(ev, applyPricing);
      pr.band.addEventListener(ev, applyPricing);
      pr.q.addEventListener(ev, applyPricing);
    });
    pr.reset.addEventListener('click', function () {
      pr.prov.value = 'all'; pr.band.value = 'all'; pr.q.value = '';
      applyPricing();
    });
    applyPricing();

    var sortState = { col: -1, dir: 1 };
    var buttons = slice(document.querySelectorAll('#pricingTable th.sortable button'));
    var colKind = {};
    buttons.forEach(function (b) { colKind[parseInt(b.dataset.col, 10)] = b.dataset.sort; });
    var listedOrder = slice(pr.body.querySelectorAll('tr'));
    var applySort = function (col, kind, dir) {
      sortState.col = col; sortState.dir = dir;
      var rows = slice(pr.body.querySelectorAll('tr'));
      rows.sort(function (a, b) {
        var av, bv;
        if (kind === 'num') {
          av = parseFloat(a.children[col].dataset.v); bv = parseFloat(b.children[col].dataset.v);
          if (isNaN(av)) { av = -1; } if (isNaN(bv)) { bv = -1; }
        } else {
          av = a.children[col].textContent.trim().toLowerCase();
          bv = b.children[col].textContent.trim().toLowerCase();
        }
        if (av < bv) { return -dir; }
        if (av > bv) { return dir; }
        return 0;
      });
      rows.forEach(function (r) { pr.body.appendChild(r); });
      buttons.forEach(function (x) {
        var i = x.querySelector('.sort-ind');
        if (i) { i.textContent = parseInt(x.dataset.col, 10) === col ? (dir === 1 ? '^' : 'v') : ''; }
      });
    };
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var col = parseInt(btn.dataset.col, 10);
        var dir = sortState.col === col ? -sortState.dir : 1;
        applySort(col, btn.dataset.sort, dir);
        if (pr.sort) { pr.sort.value = ''; }
      });
    });
    if (pr.sort) {
      pr.sort.addEventListener('change', function () {
        var v = pr.sort.value;
        if (!v) {
          listedOrder.forEach(function (r) { pr.body.appendChild(r); });
          sortState.col = -1; sortState.dir = 1;
          buttons.forEach(function (x) { var i = x.querySelector('.sort-ind'); if (i) { i.textContent = ''; } });
          return;
        }
        var parts = v.split(':');
        var col = parseInt(parts[0], 10);
        var dir = parts[1] === 'desc' ? -1 : 1;
        if (colKind[col]) { applySort(col, colKind[col], dir); }
      });
    }
  }

  /* ---------- quota register filter + paging (QPAGE rows per page, expandable) ---------- */
  var qu = { prov: $('qProvider'), q: $('qSearch'), reset: $('qReset'), count: $('qCount'), body: $('quotaBody'),
    more: $('qMore'), all: $('qAll'), info: $('qPageInfo'), pager: $('qPager') };
  if (qu.body) {
    var QPAGE = (window.matchMedia && window.matchMedia('(max-width: 720px)').matches) ? 10 : 40;
    var quRows = slice(qu.body.querySelectorAll('tr'));
    var quLimit = QPAGE;
    var quMatches = [];
    var applyQuota = function (resetLimit) {
      var p = qu.prov.value, q = qu.q.value.trim().toLowerCase();
      if (resetLimit) { quLimit = QPAGE; }
      quMatches = [];
      quRows.forEach(function (r) {
        var d = r.dataset;
        var ok = (p === 'all' || d.provider === p) && (!q || (d.search || '').indexOf(q) !== -1);
        if (ok) { quMatches.push(r); }
      });
      var shown = Math.min(quLimit, quMatches.length);
      quRows.forEach(function (r) { r.setAttribute('hidden', ''); });
      for (var i = 0; i < shown; i++) { quMatches[i].removeAttribute('hidden'); }
      qu.count.innerHTML = 'Showing <strong>' + quMatches.length + '</strong> of ' + quRows.length + ' records';
      if (qu.info) {
        qu.info.innerHTML = quMatches.length === 0 ? 'No matching rows' :
          'Displaying <strong>' + shown + '</strong> of ' + quMatches.length + ' matching rows';
      }
      var left = quMatches.length - shown;
      if (qu.more) { qu.more.hidden = left <= 0; if (left > 0) { qu.more.textContent = 'Show ' + Math.min(QPAGE, left) + ' more'; } }
      if (qu.all) { qu.all.hidden = left <= 0; if (left > 0) { qu.all.textContent = 'Show all ' + quMatches.length; } }
      if (qu.pager) { qu.pager.hidden = quMatches.length <= QPAGE; }
    };
    ['change', 'input'].forEach(function (ev) {
      qu.prov.addEventListener(ev, function () { applyQuota(true); });
      qu.q.addEventListener(ev, function () { applyQuota(true); });
    });
    if (qu.more) { qu.more.addEventListener('click', function () { quLimit += QPAGE; applyQuota(false); }); }
    if (qu.all) { qu.all.addEventListener('click', function () { quLimit = quMatches.length; applyQuota(false); }); }
    qu.reset.addEventListener('click', function () {
      qu.prov.value = 'all'; qu.q.value = '';
      applyQuota(true);
    });
    applyQuota(true);
  }

  /* ---------- source register paging (mobile cards: a short first page, expandable) ---------- */
  var sr = { body: $('sourceBody'), more: $('sMore'), all: $('sAll'), info: $('sPageInfo'), pager: $('sPager') };
  if (sr.body && window.matchMedia && window.matchMedia('(max-width: 720px)').matches) {
    var SPAGE = 6;
    var srRows = slice(sr.body.querySelectorAll('tr'));
    var srLimit = SPAGE;
    var applySource = function (reset) {
      if (reset) { srLimit = SPAGE; }
      var shown = Math.min(srLimit, srRows.length);
      srRows.forEach(function (r, i) { if (i < shown) { r.removeAttribute('hidden'); } else { r.setAttribute('hidden', ''); } });
      var left = srRows.length - shown;
      if (sr.info) { sr.info.innerHTML = 'Displaying <strong>' + shown + '</strong> of ' + srRows.length + ' sources'; }
      if (sr.more) { sr.more.hidden = left <= 0; if (left > 0) { sr.more.textContent = 'Show ' + Math.min(SPAGE, left) + ' more'; } }
      if (sr.all) { sr.all.hidden = left <= 0; if (left > 0) { sr.all.textContent = 'Show all ' + srRows.length; } }
      if (sr.pager) { sr.pager.hidden = srRows.length <= SPAGE; }
    };
    if (sr.more) { sr.more.addEventListener('click', function () { srLimit += SPAGE; applySource(false); }); }
    if (sr.all) { sr.all.addEventListener('click', function () { srLimit = srRows.length; applySource(false); }); }
    applySource(true);
  }
})();
