/* QuotaCurb calculator controller — reads the embedded model list, calls the pure
 * engine, renders the comparison / breakdown / rate screen and handles save, export and print. */
(function () {
  'use strict';
  var E = window.QuotaCurbEngine;
  var DATA = window.QUOTACURB_MODELS;
  var MODELS = (DATA && DATA.models) || [];
  var META = (DATA && DATA.meta) || { snapshot_date: '2026-12-30' };
  var STORAGE_KEY = 'quotacurb.calc.v1';

  var DEFAULTS = { requestsPerMonth: 300000, inputTokens: 8000, outputTokens: 800, cacheHitRate: 60, peakMultiplier: 5 };
  var PRESETS = {
    chatbot: { requestsPerMonth: 300000, inputTokens: 3000, outputTokens: 500, cacheHitRate: 50, peakMultiplier: 5 },
    rag: { requestsPerMonth: 120000, inputTokens: 12000, outputTokens: 700, cacheHitRate: 70, peakMultiplier: 4 },
    batch: { requestsPerMonth: 2000000, inputTokens: 1500, outputTokens: 300, cacheHitRate: 0, peakMultiplier: 2 },
    agent: { requestsPerMonth: 40000, inputTokens: 40000, outputTokens: 2500, cacheHitRate: 80, peakMultiplier: 6 }
  };
  var FIELDS = ['requestsPerMonth', 'inputTokens', 'outputTokens', 'cacheHitRate', 'peakMultiplier'];

  var state = { comparison: null, scenario: null, selectedId: null, lastCsv: '', lastJson: '' };

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function readForm() {
    var o = {};
    for (var i = 0; i < FIELDS.length; i++) {
      var el = $(FIELDS[i]);
      o[FIELDS[i]] = el.value === '' ? NaN : Number(el.value);
    }
    return o;
  }

  function fillForm(o) {
    for (var i = 0; i < FIELDS.length; i++) {
      var k = FIELDS[i];
      if (o[k] !== undefined && o[k] !== null && isFinite(Number(o[k]))) { $(k).value = String(o[k]); }
    }
  }

  function showErrors(errors) {
    var box = $('formErrors');
    if (!errors.length) { box.hidden = true; box.innerHTML = ''; return; }
    box.hidden = false;
    box.innerHTML = '<ul>' + errors.map(function (e) { return '<li>' + esc(e) + '</li>'; }).join('') + '</ul>';
  }

  function modelOf(id) { return E.getModelById(MODELS, id); }

  function renderSummary() {
    var c = state.comparison;
    var s = state.scenario;
    var cheapest = c.results[0];
    var tokens = (s.inputTokens + s.outputTokens) * s.requestsPerMonth;
    $('sumCheapest').textContent = cheapest.model;
    $('sumCheapestCost').textContent = E.formatUsd(cheapest.total) + ' / mo';
    $('sumRange').textContent = E.formatUsd(c.minTotal) + ' → ' + E.formatUsd(c.maxTotal);
    $('sumTokens').textContent = E.formatNumber(tokens);
  }

  function renderTable() {
    var c = state.comparison;
    var rows = [];
    for (var i = 0; i < c.results.length; i++) {
      var r = c.results[i];
      var cls = [];
      if (r.modelId === state.selectedId) { cls.push('is-selected'); }
      if (r.rank === 1) { cls.push('is-best'); }
      var delta = r.rank === 1 ? '—' : '+' + E.formatUsd(r.deltaVsCheapest) + ' (+' + r.deltaPctVsCheapest.toFixed(1) + '%)';
      var shareStep = Math.max(0, Math.min(100, Math.round(r.shareOfPriciest)));
      rows.push(
        '<tr data-id="' + esc(r.modelId) + '"' + (cls.length ? ' class="' + cls.join(' ') + '"' : '') + '>' +
        '<td class="mono" data-label="Rank">' + r.rank + '</td>' +
        '<td class="cell-title"><button type="button" class="model-btn" data-id="' + esc(r.modelId) + '">' + esc(r.model) + '</button>' +
        (r.cachedPricing === 'not_disclosed' ? ' <span class="chip" title="No published cached-input price">no cache price</span>' : '') + '</td>' +
        '<td data-label="Provider">' + esc(r.provider) + '</td>' +
        '<td class="num" data-label="Monthly cost"><strong>' + E.formatUsd(r.total) + '</strong></td>' +
        '<td class="num" data-label="Per request">' + E.formatUsdPerRequest(r.perRequest) + '</td>' +
        '<td class="num" data-label="Blended $/1M">' + E.formatUsd(r.blendedPerMtok) + '</td>' +
        '<td class="num wide" data-label="vs cheapest">' + delta + '</td>' +
        '<td class="wide" data-label="Share of priciest"><div class="share-track" title="' + r.shareOfPriciest.toFixed(1) + '% of the priciest model"><div class="share-fill sh-' + shareStep + '"></div></div></td>' +
        '</tr>');
    }
    $('resultsBody').innerHTML = rows.join('\n');
  }

  function renderBreakdown() {
    var r = null;
    var c = state.comparison;
    for (var i = 0; i < c.results.length; i++) {
      if (c.results[i].modelId === state.selectedId) { r = c.results[i]; break; }
    }
    if (!r) { $('breakdownPanel').innerHTML = '<p class="muted">Select a model in the comparison table.</p>'; return; }
    var m = modelOf(r.modelId);
    var s = state.scenario;
    var cachedTokensMonth = s.inputTokens * s.cacheHitRate / 100 * s.requestsPerMonth;
    var uncachedTokensMonth = s.inputTokens - s.inputTokens * s.cacheHitRate / 100;
    uncachedTokensMonth = uncachedTokensMonth * s.requestsPerMonth;
    var outputTokensMonth = s.outputTokens * s.requestsPerMonth;
    var cachedRate = m.cached_input_per_mtok !== null && m.cached_input_per_mtok !== undefined ? m.cached_input_per_mtok : m.input_per_mtok;
    var html = '';
    html += '<h3>' + esc(m.model) + ' <span class="muted small">· ' + esc(m.provider) + ' · rank ' + r.rank + ' of ' + c.count + '</span></h3>';
    html += '<div class="breakdown-grid">' +
      '<div class="kv"><span class="k">Monthly total</span><span class="v">' + E.formatUsd(r.total) + '</span></div>' +
      '<div class="kv"><span class="k">Annual</span><span class="v">' + E.formatUsd(r.annual) + '</span></div>' +
      '<div class="kv"><span class="k">Per request</span><span class="v">' + E.formatUsdPerRequest(r.perRequest) + '</span></div>' +
      '<div class="kv"><span class="k">Blended rate / 1M tokens</span><span class="v">' + E.formatUsd(r.blendedPerMtok) + '</span></div>' +
      '</div>';
    html += '<div class="table-wrap card-table"><table class="breakdown-table"><caption>Cost lines for the current scenario</caption>' +
      '<thead><tr><th>Line</th><th>Tokens / month</th><th>Rate (USD / 1M)</th><th>Monthly USD</th></tr></thead><tbody>' +
      '<tr><td class="cell-title">Uncached input</td><td class="num" data-label="Tokens / month">' + E.formatNumber(uncachedTokensMonth) + '</td><td class="num" data-label="Rate (USD / 1M)">' + E.formatUsd(m.input_per_mtok) + '</td><td class="num" data-label="Monthly USD">' + E.formatUsd(r.inputCost) + '</td></tr>' +
      '<tr><td class="cell-title">Cached input' + (r.cachedPriced ? '' : ' <span class="chip">billed at input rate</span>') + '</td><td class="num" data-label="Tokens / month">' + E.formatNumber(cachedTokensMonth) + '</td><td class="num" data-label="Rate (USD / 1M)">' + E.formatUsd(cachedRate) + '</td><td class="num" data-label="Monthly USD">' + E.formatUsd(r.cachedCost) + '</td></tr>' +
      '<tr><td class="cell-title">Output</td><td class="num" data-label="Tokens / month">' + E.formatNumber(outputTokensMonth) + '</td><td class="num" data-label="Rate (USD / 1M)">' + E.formatUsd(m.output_per_mtok) + '</td><td class="num" data-label="Monthly USD">' + E.formatUsd(r.outputCost) + '</td></tr>' +
      '<tr><td class="cell-title"><strong>Total</strong></td><td class="num" data-label="Tokens / month">' + E.formatNumber(outputTokensMonth + uncachedTokensMonth + cachedTokensMonth) + '</td><td class="num" data-label="Rate (USD / 1M)">—</td><td class="num" data-label="Monthly USD"><strong>' + E.formatUsd(r.total) + '</strong></td></tr>' +
      '</tbody></table></div>';
    html += '<p class="small muted bd-note">Prompt cache saves <strong>' + E.formatUsd(r.cacheSavings) +
      '</strong> per month (' + r.cacheSavingsPct.toFixed(1) + '%) against a no-cache run at ' + E.formatUsd(r.noCacheTotal) + '.</p>';
    if (!r.cachedPriced) {
      html += '<p class="small muted bd-line"><span class="badge badge-warn">flagged</span> No cached-input price is published for this model, so cached tokens are billed at the base input rate.</p>';
    }
    html += '<p class="small muted bd-line"><strong>Model note:</strong> ' + esc(m.notes) + '</p>';
    html += '<p class="small muted bd-src">Source: <span class="mono">' + esc(m.source_id) + '</span> — see the source register on the index page.</p>';
    $('breakdownPanel').innerHTML = html;
  }

  function renderRate() {
    var s = state.scenario;
    $('rcPerDay').textContent = E.formatNumber(E.requestsPerDay(s.requestsPerMonth));
    $('rcAvgRpm').textContent = E.averageRpm(s.requestsPerMonth).toFixed(2);
    $('rcPeakRpm').textContent = E.peakRpm(s.requestsPerMonth, s.peakMultiplier).toFixed(2);
    $('rcTpm').textContent = E.formatNumber(E.tokensPerMinute(s));
  }

  function renderPrint() {
    var c = state.comparison;
    var s = state.scenario;
    var cheapest = c.results[0];
    $('printKpis').innerHTML =
      '<div><b>' + esc(cheapest.model) + '</b>cheapest · ' + E.formatUsd(cheapest.total) + ' / mo</div>' +
      '<div><b>' + E.formatUsd(c.spread) + '</b>monthly spread (cheapest to priciest)</div>' +
      '<div><b>' + E.formatNumber((s.inputTokens + s.outputTokens) * s.requestsPerMonth) + '</b>tokens per month</div>';
    $('printScenario').textContent = 'Requests ' + E.formatNumber(s.requestsPerMonth) + '/month · input ' +
      E.formatNumber(s.inputTokens) + ' tokens · output ' + E.formatNumber(s.outputTokens) +
      ' tokens per request · cache hit ' + s.cacheHitRate + '% · peak ' + s.peakMultiplier + 'x average RPM';
    var rows = [];
    var shown = c.results.slice(0, 8);
    var selectedInShown = false;
    for (var i = 0; i < shown.length; i++) { if (shown[i].modelId === state.selectedId) { selectedInShown = true; } }
    if (state.selectedId && !selectedInShown) {
      for (var k = 0; k < c.results.length; k++) {
        if (c.results[k].modelId === state.selectedId) { shown.push(c.results[k]); break; }
      }
    }
    for (var j = 0; j < shown.length; j++) {
      var r = shown[j];
      rows.push('<tr' + (r.modelId === state.selectedId ? ' class="print-selected"' : '') + '><td>' + r.rank + '</td><td>' + esc(r.model) +
        '</td><td>' + esc(r.provider) + '</td><td class="num">' + E.formatUsd(r.total) + '</td><td class="num">' +
        E.formatUsdPerRequest(r.perRequest) + '</td><td class="num">' + E.formatUsd(r.blendedPerMtok) + '</td></tr>');
    }
    $('printRows').innerHTML = rows.join('');
    $('printNote').textContent = 'Rate screen: ' + E.formatNumber(E.requestsPerDay(s.requestsPerMonth)) + ' requests/day, ' +
      E.averageRpm(s.requestsPerMonth).toFixed(2) + ' average RPM, ' + E.peakRpm(s.requestsPerMonth, s.peakMultiplier).toFixed(2) +
      ' peak RPM at ' + s.peakMultiplier + 'x. Estimates only: Standard short-context list prices from ' + c.count +
      ' models in the QuotaCurb snapshot (' + META.snapshot_date + '). Verify the vendor price before committing. Not affiliated with any vendor.';
  }

  function recompute(updateStorage) {
    var s = E.toScenario(readForm());
    var v = E.validateScenario(s);
    if (!v.ok) {
      showErrors(v.errors);
      return false;
    }
    showErrors([]);
    state.scenario = s;
    state.comparison = E.compareModels(MODELS, s);
    if (!state.selectedId || !modelOf(state.selectedId)) {
      state.selectedId = state.comparison.cheapestId;
    }
    state.lastCsv = E.csvExport(state.comparison, s);
    state.lastJson = JSON.stringify(E.exportPayload(state.comparison, s, META.snapshot_date), null, 2);
    renderSummary();
    renderTable();
    renderBreakdown();
    renderRate();
    renderPrint();
    if (updateStorage) { saveScenario(true); }
    return true;
  }

  function saveScenario(auto) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        requestsPerMonth: state.scenario.requestsPerMonth,
        inputTokens: state.scenario.inputTokens,
        outputTokens: state.scenario.outputTokens,
        cacheHitRate: state.scenario.cacheHitRate,
        peakMultiplier: state.scenario.peakMultiplier,
        selectedId: state.selectedId
      }));
      var status = $('saveStatus');
      if (status) { status.textContent = auto ? 'Saved automatically to this browser (localStorage: ' + STORAGE_KEY + ').' : 'Scenario saved to this browser (localStorage: ' + STORAGE_KEY + ').'; }
    } catch (e) {
      var st = $('saveStatus');
      if (st) { st.textContent = 'Could not write to localStorage (browser storage is unavailable).'; }
    }
  }

  function loadScenario() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) { return false; }
      var o = JSON.parse(raw);
      fillForm(o);
      if (o.selectedId && modelOf(o.selectedId)) { state.selectedId = o.selectedId; }
      return true;
    } catch (e) { return false; }
  }

  function download(filename, text, mime) {
    var blob = new Blob([text], { type: mime });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 500);
  }

  function init() {
    if (!E || !MODELS.length) { return; }
    fillForm(DEFAULTS);
    var restored = loadScenario();
    if (restored) {
      state.scenario = E.toScenario(readForm());
      if (E.validateScenario(state.scenario).ok && state.selectedId) {
        /* keep the stored selection */
      } else {
        state.selectedId = null;
      }
    }
    recompute(false);
    if (restored) {
      var st = $('saveStatus');
      if (st) { st.textContent = 'Restored the scenario saved in this browser (localStorage: ' + STORAGE_KEY + ').'; }
    }

    for (var i = 0; i < FIELDS.length; i++) {
      $(FIELDS[i]).addEventListener('input', function () { recompute(true); });
      $(FIELDS[i]).addEventListener('change', function () { recompute(true); });
    }

    var presets = document.querySelectorAll('.preset');
    for (var p = 0; p < presets.length; p++) {
      presets[p].addEventListener('click', function (ev) {
        var key = ev.currentTarget.getAttribute('data-preset');
        fillForm(PRESETS[key]);
        state.selectedId = null;
        recompute(true);
        $('saveStatus').textContent = 'Preset loaded: ' + key + '. Saved automatically to this browser.';
      });
    }

    $('resultsBody').addEventListener('click', function (ev) {
      var t = ev.target;
      while (t && t !== this) {
        if (t.classList && t.classList.contains('model-btn')) {
          state.selectedId = t.getAttribute('data-id');
          renderTable();
          renderBreakdown();
          renderPrint();
          saveScenario(true);
          return;
        }
        t = t.parentNode;
      }
    });

    $('btnSave').addEventListener('click', function () { if (recompute(false)) { saveScenario(false); } });

    $('btnReset').addEventListener('click', function () {
      try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
      fillForm(DEFAULTS);
      state.selectedId = null;
      recompute(false);
      $('saveStatus').textContent = 'Reset: defaults restored and the saved scenario removed from this browser.';
    });

    $('btnCsv').addEventListener('click', function () {
      download('quotacurb-cost-' + META.snapshot_date + '.csv', state.lastCsv, 'text/csv;charset=utf-8');
    });
    $('btnJson').addEventListener('click', function () {
      download('quotacurb-cost-' + META.snapshot_date + '.json', state.lastJson, 'application/json;charset=utf-8');
    });
    $('btnPrint').addEventListener('click', function () { window.print(); });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
