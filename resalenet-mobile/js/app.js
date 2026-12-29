/*!
 * ResaleNet Mobile — app logic (offline PWA, no dependencies)
 * Reuses the ResaleNet fee engine (js/fees.js) unchanged.
 * Works in the browser (window.RNM) and in Node (module.exports) for tests.
 */
(function (root, factory) {
  'use strict';
  var fees = (typeof module === 'object' && module.exports) ? require('./fees.js') : root.ResaleNetFees;
  var api = factory(fees, root);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.RNM = api;
    if (typeof document !== 'undefined' && document.getElementById && document.getElementById('price')) {
      api._boot();
    }
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (F, root) {
  'use strict';

  var APP_VERSION = '2.0.0';
  var LS_SETTINGS = 'resalenet.mobile.settings.v1';
  var LS_HISTORY = 'resalenet.mobile.history.v1';
  var LS_BANNER = 'resalenet.mobile.installBannerDismissed.v1';
  var LS_THEME = 'resalenet.mobile.theme.v1';
  var MAX_HISTORY = 500;
  var VERDICTS = ['BUY', 'CHECK', 'PASS'];
  var DEFAULT_TARGET_VALUE = { roi: 30, margin: 25, profit: 10 };
  var TARGET_UNIT = { roi: '%', margin: '%', profit: '$' };
  var CATEGORY_ORDER = ['most', 'books', 'collectibles', 'coins', 'womens_bags', 'jewelry', 'watches', 'guitars', 'athletic_shoes'];
  var CATEGORY_SHORT = {
    most: '기본(대부분)',
    books: '책·영화·음악',
    collectibles: '수집품·카드',
    coins: '동전·지폐',
    womens_bags: '여성 가방',
    jewelry: '주얼리',
    watches: '시계',
    guitars: '기타',
    athletic_shoes: '운동화'
  };
  var CATEGORY_LABELS = {
    most: '기본 · 대부분 (13.6%)',
    books: '책·영화·음악 (15.3%)',
    collectibles: '수집품·카드 (13.25%)',
    coins: '동전·지폐 (13.25%)',
    womens_bags: '여성 가방 (15%/9%)',
    jewelry: '주얼리 (15%/9%)',
    watches: '시계 (15%/6.5%/3%)',
    guitars: '기타·베이스 (6.7%)',
    athletic_shoes: '운동화 (13.6% · $150+ 8%)'
  };
  var CSV_COLUMNS = ['timestamp', 'verdict', 'price', 'cost', 'extra_cost', 'category', 'best_platform', 'net_payout', 'total_fees', 'max_buy', 'net_profit', 'roi_pct', 'margin_pct', 'target', 'tag', 'note'];

  function defaultOverrides() {
    var o = {};
    F.PLATFORM_ORDER.forEach(function (p) { o[p] = { enabled: false, pct: 0, fixed: 0 }; });
    return o;
  }
  var DEFAULT_SETTINGS = {
    targetType: 'roi',
    targetValue: 30,
    packaging: 1,
    shipping: 0,
    taxRate: 0,
    category: 'most',
    overrides: defaultOverrides()
  };

  /* ------------------------------------------------------------------ *
   * Small helpers
   * ------------------------------------------------------------------ */
  function round3(x) { return Math.round(Number(x) * 1000) / 1000; }
  function money2(n) { return (Number.isFinite(n) ? n : 0).toFixed(2); }
  function pad2(n) { return n < 10 ? '0' + n : '' + n; }

  /* Keep digits and one decimal point: at most 5 integer digits and 2 decimals. */
  function cleanAmountText(raw) {
    var s = String(raw == null ? '' : raw).replace(/[^0-9.]/g, '');
    var parts = s.split('.');
    var intPart = parts[0].replace(/^0+(?=\d)/, '').slice(0, 5);
    if (parts.length === 1) return intPart;
    var frac = parts.slice(1).join('').slice(0, 2);
    return intPart + '.' + frac;
  }

  function toAmount(v) {
    if (typeof v === 'number') return v > 0 && Number.isFinite(v) ? F.round2(v) : 0;
    var n = F.num(v);
    return n > 0 ? F.round2(n) : 0;
  }

  function plainAmount(n) {
    var r = F.round2(n);
    if (!(r > 0)) return '0';
    return String(r);
  }

  /* ------------------------------------------------------------------ *
   * Theme: Auto (device prefers-color-scheme) / Light / Dark
   * ------------------------------------------------------------------ */
  function sanitizeTheme(v) {
    return v === 'light' || v === 'dark' ? v : 'auto';
  }
  function prefersDark() {
    try {
      return !!(root && typeof root.matchMedia === 'function' && root.matchMedia('(prefers-color-scheme: dark)').matches);
    } catch (e) {
      return false;
    }
  }
  function resolveTheme(choice) {
    var c = sanitizeTheme(choice);
    if (c === 'dark') return 'dark';
    if (c === 'light') return 'light';
    return prefersDark() ? 'dark' : 'light';
  }
  function applyTheme(choice) {
    var c = sanitizeTheme(choice);
    try {
      if (root && root.document && root.document.documentElement) {
        root.document.documentElement.setAttribute('data-theme', c);
      }
    } catch (e) { /* ignore */ }
    return resolveTheme(c);
  }

  function sanitizeSettings(raw) {
    raw = raw || {};
    var type = raw.targetType === 'margin' || raw.targetType === 'profit' ? raw.targetType : 'roi';
    var val = toAmount(raw.targetValue);
    if (!(val > 0)) val = DEFAULT_TARGET_VALUE[type];
    var out = {
      targetType: type,
      targetValue: val,
      packaging: toAmount(raw.packaging),
      shipping: toAmount(raw.shipping),
      taxRate: Math.min(20, Math.max(0, round3(F.num(raw.taxRate)))),
      category: F.EBAY_CATEGORIES[raw.category] ? raw.category : 'most',
      overrides: {}
    };
    F.PLATFORM_ORDER.forEach(function (p) {
      var o = (raw.overrides && raw.overrides[p]) || {};
      out.overrides[p] = {
        enabled: !!o.enabled,
        pct: Math.min(100, Math.max(0, round3(F.num(o.pct)))),
        fixed: Math.min(999, Math.max(0, F.round2(F.num(o.fixed))))
      };
    });
    return out;
  }

  function cloneSettings(s) {
    return sanitizeSettings({
      targetType: s.targetType,
      targetValue: s.targetValue,
      packaging: s.packaging,
      shipping: s.shipping,
      taxRate: s.taxRate,
      category: s.category,
      overrides: s.overrides
    });
  }

  /* ------------------------------------------------------------------ *
   * Verdict: PASS / CHECK / BUY
   *  - NONE : no sale price entered
   *  - PASS : net profit <= 0, or cost is above the max-buy for the target
   *  - CHECK: no cost entered, or target met but the headroom under max-buy is thin
   *  - BUY  : target met with headroom >= max($0.50, 10% of max-buy)
   * ------------------------------------------------------------------ */
  function verdictFor(price, cost, best) {
    if (!(price > 0)) {
      return {
        code: 'NONE',
        label: '—',
        reason: 'no-price',
        headline: '예상 판매가를 입력하세요',
        detail: '금액을 입력하거나 $5~$50 빠른 버튼을 누르세요.'
      };
    }
    var maxBuy = best.maxBuy && Number.isFinite(best.maxBuy.maxBuy) ? best.maxBuy.maxBuy : 0;
    var targetText = best.maxBuy ? best.maxBuy.targetText : '';
    var profit = best.netProfit;
    if (!(cost > 0)) {
      return {
        code: 'CHECK',
        label: 'CHECK',
        reason: 'no-cost',
        headline: '매입가를 입력하면 판정합니다',
        detail: '최대 매입 ' + F.formatUSD(maxBuy) + ' (' + targetText + ') 이하인지 비교합니다.'
      };
    }
    if (profit <= 0) {
      return {
        code: 'PASS',
        label: 'PASS',
        reason: 'loss',
        headline: '사지 마세요 — 순이익 ' + F.formatUSD(profit),
        detail: '매입가 ' + F.formatUSD(cost) + ' · 손익분기 매입 ' + F.formatUSD(best.breakevenBuy) + ' · 수수료 ' + F.formatUSD(best.totalFees)
      };
    }
    if (cost > maxBuy) {
      return {
        code: 'PASS',
        label: 'PASS',
        reason: 'above-target',
        headline: '사지 마세요 — 최대 매입 ' + F.formatUSD(maxBuy),
        detail: '매입가 ' + F.formatUSD(cost) + ' > 최대 매입 ' + F.formatUSD(maxBuy) + ' (' + targetText + ' 미달 · 순이익 ' + F.formatUSD(profit) + ')'
      };
    }
    var headroom = F.round2(maxBuy - cost);
    var buffer = Math.max(0.5, F.round2(maxBuy * 0.10));
    if (headroom >= buffer) {
      return {
        code: 'BUY',
        label: 'BUY',
        reason: 'target-met',
        headline: '매입 OK — ' + targetText + ' 달성',
        detail: '매입가 ' + F.formatUSD(cost) + ' ≤ 최대 매입 ' + F.formatUSD(maxBuy) + ' · 여유 ' + F.formatUSD(headroom),
        headroom: headroom,
        buffer: buffer
      };
    }
    return {
      code: 'CHECK',
      label: 'CHECK',
      reason: 'thin-headroom',
      headline: '경계 — 최대 매입가에 근접',
      detail: '매입가 ' + F.formatUSD(cost) + ' · 여유 ' + F.formatUSD(headroom) + ' < 최소 여유 ' + F.formatUSD(buffer) + ' (' + targetText + ')',
      headroom: headroom,
      buffer: buffer
    };
  }

  /* ------------------------------------------------------------------ *
   * Evaluate one sale across all five platforms
   * opts: { price, cost, extra, category, settings }
   * ------------------------------------------------------------------ */
  function evaluate(opts) {
    opts = opts || {};
    var s = sanitizeSettings(opts.settings || DEFAULT_SETTINGS);
    var price = toAmount(opts.price);
    var cost = toAmount(opts.cost);
    var hasExtra = opts.extra !== undefined && opts.extra !== null;
    var packaging = hasExtra ? toAmount(opts.extra) : s.packaging;
    var shipping = hasExtra ? 0 : s.shipping;
    var category = F.EBAY_CATEGORIES[opts.category] ? opts.category : s.category;
    var target = { type: s.targetType, value: s.targetValue };
    var base = {
      price: price,
      buyerShipping: 0,
      taxRate: s.taxRate,
      category: category,
      target: target,
      sellerShipping: shipping,
      packaging: packaging,
      otherCost: 0,
      sourcingCost: cost,
      international: false,
      boosted: false,
      usesPlatformLabel: true
    };
    var results = F.PLATFORM_ORDER.map(function (p) {
      var input = {
        platform: p,
        price: base.price,
        buyerShipping: base.buyerShipping,
        taxRate: base.taxRate,
        category: base.category,
        target: base.target,
        sellerShipping: base.sellerShipping,
        packaging: base.packaging,
        otherCost: base.otherCost,
        sourcingCost: base.sourcingCost,
        international: base.international,
        boosted: base.boosted,
        usesPlatformLabel: base.usesPlatformLabel
      };
      var ov = s.overrides[p];
      if (ov && ov.enabled) {
        input.customFee = { enabled: true, pct: ov.pct, fixed: ov.fixed };
      }
      var r = F.calculate(input);
      r.overrideApplied = !!(ov && ov.enabled);
      r.rank = 0;
      return r;
    });
    var ranked = results.slice().sort(function (a, b) {
      if (b.netPayout !== a.netPayout) return b.netPayout - a.netPayout;
      return F.PLATFORM_ORDER.indexOf(a.platform) - F.PLATFORM_ORDER.indexOf(b.platform);
    });
    ranked.forEach(function (r, i) { r.rank = i + 1; });
    var best = ranked[0];
    return {
      price: price,
      cost: cost,
      packaging: packaging,
      shipping: shipping,
      category: category,
      target: target,
      settings: s,
      results: results,
      ranked: ranked,
      best: best,
      verdict: verdictFor(price, cost, best)
    };
  }

  /* ------------------------------------------------------------------ *
   * History entries (pure)
   * ------------------------------------------------------------------ */
  function newId() {
    return 'h' + Date.now().toString(36) + Math.floor(Math.random() * 1679616).toString(36);
  }

  function createHistoryEntry(ev, opts) {
    opts = opts || {};
    var b = ev.best;
    var d = opts.now instanceof Date ? opts.now : new Date();
    return {
      id: opts.id || newId(),
      ts: d.toISOString(),
      verdict: ev.verdict.code,
      price: ev.price,
      cost: ev.cost,
      extra: F.round2(ev.packaging + ev.shipping),
      category: ev.category,
      bestPlatform: b.platform,
      bestPlatformName: b.platformName,
      netPayout: b.netPayout,
      totalFees: b.totalFees,
      maxBuy: b.maxBuy.maxBuy,
      netProfit: b.netProfit,
      roiPct: ev.cost > 0 ? b.roiPct : null,
      marginPct: b.marginPct,
      target: b.maxBuy.targetText,
      tag: (opts.tag || '').trim().slice(0, 40),
      note: (opts.note || '').trim().slice(0, 120)
    };
  }

  function normalizeHistory(list) {
    if (!Array.isArray(list)) return [];
    return list.filter(function (e) {
      return e && typeof e === 'object' && typeof e.ts === 'string' && !isNaN(new Date(e.ts).getTime()) && VERDICTS.indexOf(e.verdict) !== -1 && Number.isFinite(Number(e.price));
    }).slice(0, MAX_HISTORY);
  }

  function addEntry(list, entry) {
    return [entry].concat(normalizeHistory(list)).slice(0, MAX_HISTORY);
  }

  function removeEntry(list, id) {
    return (list || []).filter(function (e) { return e.id !== id; });
  }

  function formatTs(ts) {
    var d = new Date(ts);
    if (isNaN(d.getTime())) return String(ts || '');
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }

  function entryHaystack(e) {
    var catLabel = CATEGORY_LABELS[e.category] || e.category || '';
    return [
      e.verdict,
      e.bestPlatform,
      e.bestPlatformName,
      e.category,
      catLabel,
      e.tag,
      e.note,
      e.target,
      String(e.price),
      String(e.cost),
      String(e.maxBuy),
      String(e.netPayout),
      String(e.netProfit),
      F.formatUSD(e.price),
      F.formatUSD(e.cost),
      F.formatUSD(e.maxBuy),
      F.formatUSD(e.netPayout),
      F.formatUSD(e.netProfit),
      formatTs(e.ts),
      String(e.ts).slice(0, 10)
    ].join(' ').toLowerCase();
  }

  function filterHistory(list, opts) {
    opts = opts || {};
    var verdict = opts.verdict || 'all';
    var tokens = String(opts.query || '').trim().toLowerCase().split(/\s+/).filter(Boolean);
    return normalizeHistory(list).filter(function (e) {
      if (verdict !== 'all' && e.verdict !== verdict) return false;
      if (!tokens.length) return true;
      var hay = entryHaystack(e);
      return tokens.every(function (t) { return hay.indexOf(t) !== -1; });
    });
  }

  /* ------------------------------------------------------------------ *
   * CSV export (UTF-8 BOM, CRLF, RFC 4180 quoting)
   * ------------------------------------------------------------------ */
  function csvCell(v) {
    var s = v == null ? '' : String(v);
    if (/[",\r\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  function historyToCsv(list) {
    var rows = [CSV_COLUMNS.join(',')];
    normalizeHistory(list).forEach(function (e) {
      rows.push([
        e.ts,
        e.verdict,
        money2(e.price),
        money2(e.cost),
        money2(e.extra),
        e.category,
        e.bestPlatform,
        money2(e.netPayout),
        money2(e.totalFees),
        money2(e.maxBuy),
        money2(e.netProfit),
        e.roiPct == null ? '' : String(e.roiPct),
        e.marginPct == null ? '' : String(e.marginPct),
        e.target || '',
        e.tag || '',
        e.note || ''
      ].map(csvCell).join(','));
    });
    return '\uFEFF' + rows.join('\r\n') + '\r\n';
  }

  function downloadName(d) {
    return 'resalenet-history-' + d.getFullYear() + pad2(d.getMonth() + 1) + pad2(d.getDate()) + '-' + pad2(d.getHours()) + pad2(d.getMinutes()) + '.csv';
  }

  /* ------------------------------------------------------------------ *
   * Environment probes (honest support detection)
   * ------------------------------------------------------------------ */
  function hasBarcodeDetector() {
    return typeof root !== 'undefined' && root !== null && 'BarcodeDetector' in root;
  }
  function hasCameraApi() {
    return !!(root.navigator && root.navigator.mediaDevices && typeof root.navigator.mediaDevices.getUserMedia === 'function');
  }
  function scanSupport() {
    var secure = root.isSecureContext !== false;
    if (!secure) return { state: 'no-secure', text: 'HTTPS(또는 localhost)가 아니라서 카메라를 쓸 수 없습니다. 아래 키패드로 금액을 입력하세요.' };
    if (!hasBarcodeDetector()) return { state: 'no-api', text: '이 브라우저는 BarcodeDetector를 지원하지 않습니다(iOS Safari 등). 아래 키패드로 금액을 입력하세요.' };
    if (!hasCameraApi()) return { state: 'no-camera', text: '이 브라우저에서는 카메라를 열 수 없습니다. 아래 키패드로 금액을 입력하세요.' };
    return { state: 'ready', text: 'BarcodeDetector 지원 확인 — "카메라 시작"을 누르면 바코드를 읽습니다. 읽은 코드는 태그 메모로 저장되며 시세 조회는 하지 않습니다.' };
  }
  function isStandalone() {
    if (root.navigator && root.navigator.standalone === true) return true;
    try {
      return !!(root.matchMedia && root.matchMedia('(display-mode: standalone)').matches);
    } catch (e) {
      return false;
    }
  }

  /* ------------------------------------------------------------------ *
   * Local storage helpers (safe)
   * ------------------------------------------------------------------ */
  function readLS(key, fallback) {
    try {
      var raw = root.localStorage ? root.localStorage.getItem(key) : null;
      if (raw == null) return fallback;
      return raw;
    } catch (e) {
      return fallback;
    }
  }
  function writeLS(key, value) {
    try {
      if (root.localStorage) root.localStorage.setItem(key, value);
      return true;
    } catch (e) {
      return false;
    }
  }
  function loadSettingsFromStore() {
    var raw = readLS(LS_SETTINGS, null);
    if (!raw) return sanitizeSettings(DEFAULT_SETTINGS);
    try { return sanitizeSettings(JSON.parse(raw)); } catch (e) { return sanitizeSettings(DEFAULT_SETTINGS); }
  }
  function loadHistoryFromStore() {
    var raw = readLS(LS_HISTORY, null);
    if (!raw) return [];
    try { return normalizeHistory(JSON.parse(raw)); } catch (e) { return []; }
  }

  /* ------------------------------------------------------------------ *
   * Browser boot
   * ------------------------------------------------------------------ */
  function boot() {
    var doc = root.document;
    function byId(id) { return doc.getElementById(id); }
    function make(tag, cls, text) {
      var n = doc.createElement(tag);
      if (cls) n.className = cls;
      if (text !== undefined && text !== null) n.textContent = String(text);
      return n;
    }

    var el = {
      price: byId('price'), cost: byId('cost'), extra: byId('extra'), category: byId('category'),
      quickRow: byId('quickRow'), scanBtn: byId('scanBtn'),
      badge: byId('verdictBadge'), maxBuy: byId('outMaxBuy'), target: byId('outTarget'), best: byId('outBest'),
      strip: byId('outStrip'), headline: byId('verdictHeadline'), detail: byId('verdictDetail'), profit: byId('outProfit'),
      saveBtn: byId('saveBtn'), printBtn: byId('printBtn'), adjustRow: byId('adjustRow'), printReport: byId('printReport'),
      netPill: byId('netPill'),
      updateBanner: byId('updateBanner'), updateApply: byId('updateApply'), updateDismiss: byId('updateDismiss'),
      themeSeg: byId('themeSeg'),
      installBanner: byId('installBanner'), installHow: byId('installHow'), installDismiss: byId('installDismiss'), installBtn: byId('installBtn'), installCard: byId('installCard'),
      compareSummary: byId('compareSummary'), compareList: byId('compareList'), compareSources: byId('compareSources'),
      histSearch: byId('histSearch'), histVerdict: byId('histVerdict'), historyCount: byId('historyCount'), histList: byId('histList'), csvBtn: byId('csvBtn'), clearBtn: byId('clearBtn'),
      settingsForm: byId('settingsForm'), setTargetType: byId('setTargetType'), setTargetValue: byId('setTargetValue'), setTargetUnit: byId('setTargetUnit'),
      setPackaging: byId('setPackaging'), setShipping: byId('setShipping'), setTaxRate: byId('setTaxRate'), setCategory: byId('setCategory'),
      overrideList: byId('overrideList'), settingsReset: byId('settingsReset'), settingsSources: byId('settingsSources'), checkedDate: byId('checkedDate'),
      envSW: byId('envSW'), envBarcode: byId('envBarcode'), envCamera: byId('envCamera'), envSecure: byId('envSecure'), envStandalone: byId('envStandalone'),
      scanModal: byId('scanModal'), scanClose: byId('scanClose'), scanStatus: byId('scanStatus'), scanStart: byId('scanStart'), videoWrap: byId('videoWrap'), scanVideo: byId('scanVideo'), scanTag: byId('scanTag'),
      keypad: byId('keypad'), keypadDisplay: byId('keypadDisplay'), keypadApply: byId('keypadApply'),
      toast: byId('toast')
    };

    var state = {
      tab: 'check',
      settings: loadSettingsFromStore(),
      history: loadHistoryFromStore(),
      theme: sanitizeTheme(readLS(LS_THEME, 'auto')),
      ev: null,
      lastVerdict: '',
      tag: '',
      swReg: null,
      waitingWorker: null,
      reloading: false,
      toastTimer: null,
      clearArmed: false,
      clearTimer: null,
      deferredInstall: null,
      scan: { stream: null, timer: null, detector: null, buffer: '' }
    };

    function toast(msg) {
      if (!el.toast) return;
      el.toast.textContent = msg;
      el.toast.hidden = false;
      if (state.toastTimer) root.clearTimeout(state.toastTimer);
      state.toastTimer = root.setTimeout(function () { el.toast.hidden = true; }, 1800);
    }

    /* Soft feedback: light vibration where supported, otherwise a short visual pulse. */
    function feedback(node) {
      var nav = root.navigator;
      if (nav && typeof nav.vibrate === 'function') {
        try { nav.vibrate(8); return true; } catch (e) { /* fall through to the visual pulse */ }
      }
      if (node && node.classList) {
        node.classList.remove('tap-feedback');
        node.classList.add('tap-feedback');
        root.setTimeout(function () { try { node.classList.remove('tap-feedback'); } catch (e) { /* ignore */ } }, 200);
      }
      return false;
    }

    /* ---------- theme ---------- */
    function paintThemeButtons() {
      if (!el.themeSeg) return;
      var btns = el.themeSeg.querySelectorAll('[data-theme-choice]');
      for (var i = 0; i < btns.length; i++) {
        var on = btns[i].getAttribute('data-theme-choice') === state.theme;
        btns[i].classList.toggle('is-on', on);
        btns[i].setAttribute('aria-pressed', on ? 'true' : 'false');
      }
    }
    function setTheme(choice, persist) {
      state.theme = sanitizeTheme(choice);
      applyTheme(state.theme);
      if (persist !== false) writeLS(LS_THEME, state.theme);
      paintThemeButtons();
      return resolveTheme(state.theme);
    }

    /* ---------- fill selects ---------- */
    function fillCategorySelect(sel, shortLabels) {
      sel.textContent = '';
      CATEGORY_ORDER.forEach(function (k) {
        if (!F.EBAY_CATEGORIES[k]) return;
        var o = doc.createElement('option');
        o.value = k;
        o.textContent = shortLabels ? CATEGORY_SHORT[k] : (CATEGORY_LABELS[k] || F.EBAY_CATEGORIES[k].label);
        sel.appendChild(o);
      });
    }
    fillCategorySelect(el.category, true);
    fillCategorySelect(el.setCategory, false);

    /* ---------- override rows ---------- */
    function buildOverrideRows() {
      el.overrideList.textContent = '';
      F.PLATFORM_ORDER.forEach(function (p) {
        var row = make('div', 'ov-row is-off');
        row.setAttribute('data-platform', p);
        var cb = doc.createElement('input');
        cb.type = 'checkbox';
        cb.id = 'ov-' + p + '-en';
        cb.setAttribute('aria-label', F.SOURCES[p].name + ' 수수료 오버라이드');
        var name = make('span', 'ov-name', F.SOURCES[p].name);
        var pct = doc.createElement('input');
        pct.type = 'text'; pct.id = 'ov-' + p + '-pct'; pct.setAttribute('inputmode', 'decimal'); pct.maxLength = 5; pct.setAttribute('aria-label', F.SOURCES[p].name + ' 퍼센트');
        var unit = make('span', 'ov-unit', '% + $');
        var fixed = doc.createElement('input');
        fixed.type = 'text'; fixed.id = 'ov-' + p + '-fixed'; fixed.setAttribute('inputmode', 'decimal'); fixed.maxLength = 6; fixed.setAttribute('aria-label', F.SOURCES[p].name + ' 고정 수수료');
        cb.addEventListener('change', function () { row.classList.toggle('is-off', !cb.checked); });
        row.appendChild(cb); row.appendChild(name); row.appendChild(pct); row.appendChild(unit); row.appendChild(fixed);
        el.overrideList.appendChild(row);
      });
    }
    buildOverrideRows();

    /* ---------- sources ---------- */
    function fillSources(container) {
      container.textContent = '';
      F.PLATFORM_ORDER.forEach(function (p) {
        var s = F.SOURCES[p];
        var card = make('div', 'src');
        card.appendChild(make('b', null, s.name + ' — ' + s.headline));
        card.appendChild(make('div', null, s.effective));
        var meta = make('div', 'src-meta');
        var a = doc.createElement('a');
        a.href = s.url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.textContent = s.urlLabel;
        meta.appendChild(a);
        meta.appendChild(doc.createTextNode(' · 확인 ' + s.checked));
        card.appendChild(meta);
        container.appendChild(card);
      });
    }
    fillSources(el.compareSources);
    fillSources(el.settingsSources);
    if (el.checkedDate) el.checkedDate.textContent = F.RULES_CHECKED;

    /* ---------- settings form ---------- */
    function fillSettingsForm() {
      var s = state.settings;
      el.setTargetType.value = s.targetType;
      el.setTargetValue.value = plainAmount(s.targetValue);
      el.setTargetUnit.textContent = TARGET_UNIT[s.targetType] || '%';
      el.setPackaging.value = plainAmount(s.packaging);
      el.setShipping.value = plainAmount(s.shipping);
      el.setTaxRate.value = s.taxRate > 0 ? String(s.taxRate) : '0';
      el.setCategory.value = s.category;
      F.PLATFORM_ORDER.forEach(function (p) {
        var ov = s.overrides[p];
        var cb = byId('ov-' + p + '-en');
        var pct = byId('ov-' + p + '-pct');
        var fixed = byId('ov-' + p + '-fixed');
        if (!cb) return;
        cb.checked = !!ov.enabled;
        pct.value = ov.pct > 0 ? String(ov.pct) : '';
        fixed.value = ov.fixed > 0 ? String(ov.fixed) : '';
        var row = cb.parentNode;
        if (row && row.classList) row.classList.toggle('is-off', !ov.enabled);
      });
    }

    function applySettingsToDefaults() {
      var d = sanitizeSettings(DEFAULT_SETTINGS);
      el.extra.value = plainAmount(d.packaging + d.shipping);
      el.category.value = d.category;
    }

    function readSettingsForm() {
      var overrides = {};
      F.PLATFORM_ORDER.forEach(function (p) {
        var cb = byId('ov-' + p + '-en');
        var pct = byId('ov-' + p + '-pct');
        var fixed = byId('ov-' + p + '-fixed');
        overrides[p] = {
          enabled: !!(cb && cb.checked),
          pct: pct ? cleanAmountText(pct.value) : 0,
          fixed: fixed ? cleanAmountText(fixed.value) : 0
        };
      });
      return sanitizeSettings({
        targetType: el.setTargetType.value,
        targetValue: el.setTargetValue.value,
        packaging: el.setPackaging.value,
        shipping: el.setShipping.value,
        taxRate: el.setTaxRate.value,
        category: el.setCategory.value,
        overrides: overrides
      });
    }

    /* ---------- Check render ---------- */
    function recalc() {
      state.ev = evaluate({
        price: el.price.value,
        cost: el.cost.value,
        extra: el.extra.value,
        category: el.category.value,
        settings: state.settings
      });
      renderCheck(state.ev);
      if (state.tab === 'compare') renderCompare(state.ev);
      return state.ev;
    }

    function renderCheck(ev) {
      var b = ev.best;
      var v = ev.verdict;
      var hasPrice = ev.price > 0;

      el.badge.textContent = v.code === 'NONE' ? '—' : v.code;
      el.badge.className = 'verdict ' + (v.code === 'NONE' ? 'verdict-none' : 'verdict-' + v.code.toLowerCase());
      el.maxBuy.textContent = hasPrice ? F.formatUSD(b.maxBuy.maxBuy) : '$0.00';
      el.target.textContent = hasPrice ? '(' + b.maxBuy.targetText + ')' : '';
      el.best.textContent = hasPrice ? (b.platformName + ' 최고 · 실수령 ' + F.formatUSD(b.netPayout)) : '금액을 입력하세요';
      el.headline.textContent = v.headline;
      el.detail.textContent = v.detail;

      el.strip.textContent = '';
      ev.results.forEach(function (r) {
        var cell = make('span', 'strip-cell' + (r.platform === b.platform && hasPrice ? ' is-best' : ''));
        cell.appendChild(make('i', null, r.platformName));
        cell.appendChild(make('b', null, hasPrice ? F.formatUSD(r.netPayout) : '—'));
        el.strip.appendChild(cell);
      });

      el.profit.textContent = '';
      if (hasPrice) {
        if (ev.cost > 0) {
          var pCls = b.netProfit < 0 ? 'neg' : 'pos';
          var p = make('b', pCls, '순이익 ' + F.formatUSD(b.netProfit));
          el.profit.appendChild(p);
          el.profit.appendChild(make('span', null, 'ROI ' + (b.roiPct == null ? '—' : F.formatPct(b.roiPct))));
          el.profit.appendChild(make('span', null, '마진 ' + (b.marginPct == null ? '—' : F.formatPct(b.marginPct))));
        } else {
          el.profit.appendChild(make('span', null, '매입가를 입력하면 순이익·ROI를 계산합니다.'));
          el.profit.appendChild(make('span', null, '손익분기 매입 ' + F.formatUSD(b.breakevenBuy)));
        }
      } else {
        el.profit.appendChild(make('span', null, '수수료·최대 매입은 이 기기에서 오프라인으로 계산됩니다.'));
      }

      el.saveBtn.disabled = !hasPrice;

      var quickBtns = el.quickRow.querySelectorAll('.quick');
      for (var i = 0; i < quickBtns.length; i++) {
        var amt = toAmount(quickBtns[i].getAttribute('data-amount'));
        quickBtns[i].classList.toggle('is-on', hasPrice && Math.abs(amt - ev.price) < 0.005);
      }

      if (state.lastVerdict && v.code !== state.lastVerdict) {
        feedback(el.badge);
      }
      state.lastVerdict = v.code;
      renderPrintReport(ev);
    }

    /* ---------- print / PDF report ---------- */
    function prEl(tag, cls, text) {
      var n = doc.createElement(tag);
      if (cls) n.className = cls;
      if (text !== undefined && text !== null) n.textContent = String(text);
      return n;
    }

    function prTable(headers, rows, numFrom) {
      var table = prEl('table', 'pr-table');
      var thead = doc.createElement('thead');
      var hr = doc.createElement('tr');
      headers.forEach(function (h, idx) {
        hr.appendChild(prEl('th', idx >= numFrom ? 'num' : null, h));
      });
      thead.appendChild(hr);
      table.appendChild(thead);
      var tbody = doc.createElement('tbody');
      rows.forEach(function (row) {
        var tr = doc.createElement('tr');
        if (row.cls) tr.className = row.cls;
        row.cells.forEach(function (cell, idx) {
          tr.appendChild(prEl('td', idx >= numFrom ? 'num' : null, cell));
        });
        tbody.appendChild(tr);
      });
      table.appendChild(tbody);
      return table;
    }

    function renderPrintReport(ev) {
      var host = el.printReport;
      if (!host) return;
      host.textContent = '';
      ev = ev || state.ev;
      var now = new Date();
      var stamp = now.getFullYear() + '-' + pad2(now.getMonth() + 1) + '-' + pad2(now.getDate()) + ' ' + pad2(now.getHours()) + ':' + pad2(now.getMinutes());
      var head = prEl('div', 'pr-head');
      var titleBox = prEl('div');
      titleBox.appendChild(prEl('h1', null, 'ResaleNet Mobile — 수익 계산 요약 리포트'));
      titleBox.appendChild(prEl('p', null, '오프라인 계산 리포트 · 생성 ' + stamp + ' · ResaleNet Mobile v' + APP_VERSION));
      head.appendChild(titleBox);
      var code = ev && ev.verdict ? ev.verdict.code : 'NONE';
      var badge = prEl('div', 'pr-badge b-' + code, code === 'NONE' ? '—' : code);
      head.appendChild(badge);
      host.appendChild(head);

      if (!ev || !(ev.price > 0)) {
        host.appendChild(prEl('p', 'pr-detail', '예상 판매가를 입력하면 수수료 분해·최대 매입가·판정·5개 마켓 비교가 이 리포트에 채워집니다.'));
        var note0 = prEl('div', 'pr-note');
        note0.appendChild(prEl('b', null, '2026-12-22 기준 공식 공개 수수료표 안내'));
        note0.appendChild(prEl('div', null, '수수료 규칙 확인일 2026-12-22 · 엔진 v' + F.ENGINE_VERSION + ' · 공식 공개 수수료표 기준 계산값이며 실제 청구서와 다를 수 있습니다. 5개 플랫폼과 비제휴.'));
        host.appendChild(note0);
        return;
      }

      var b = ev.best;
      var v = ev.verdict;
      host.appendChild(prEl('div', 'pr-headline', v.headline));
      host.appendChild(prEl('div', 'pr-detail', v.detail));

      var k1 = prEl('div', 'pr-block');
      k1.appendChild(prEl('h2', null, '한눈에'));
      var kg = prEl('div', 'pr-kpis');
      function kpi(label, value) {
        var box = prEl('div', 'pr-kpi');
        box.appendChild(prEl('span', null, label));
        box.appendChild(prEl('b', null, value));
        kg.appendChild(box);
      }
      kpi('예상 판매가', F.formatUSD(ev.price));
      kpi('매입가', ev.cost > 0 ? F.formatUSD(ev.cost) : '미입력');
      kpi('포장·배송', F.formatUSD(ev.packaging + ev.shipping));
      kpi('목표 기준', b.maxBuy.targetText);
      kpi('최고 마켓', b.platformName + ' · ' + F.formatUSD(b.netPayout));
      kpi('최대 매입가', F.formatUSD(b.maxBuy.maxBuy));
      kpi('수수료 합계', F.formatUSD(b.totalFees));
      kpi('손익분기 매입', F.formatUSD(b.breakevenBuy));
      kpi('순이익', F.formatUSD(b.netProfit));
      kpi('ROI', b.roiPct == null ? '—' : F.formatPct(b.roiPct));
      kpi('마진', b.marginPct == null ? '—' : F.formatPct(b.marginPct));
      kpi('판정', code);
      k1.appendChild(kg);
      host.appendChild(k1);

      var k2 = prEl('div', 'pr-block');
      k2.appendChild(prEl('h2', null, '수수료 분해 — ' + b.platformName + (b.overrideApplied ? ' (커스텀 요율)' : '')));
      var feeRows = (b.feeLines || []).map(function (line) {
        return { cells: [line.label, line.detail, F.formatUSD(line.amount)] };
      });
      feeRows.push({ cls: 'is-best', cells: ['수수료 합계', '실수령 ' + F.formatUSD(b.netPayout) + ' · 바이어 부담 별도', F.formatUSD(b.totalFees)] });
      k2.appendChild(prTable(['수수료 항목', '계산 기준', '금액'], feeRows, 2));
      if (b.buyerFeeNote) k2.appendChild(prEl('p', 'pr-detail', '바이어 부담: ' + b.buyerFeeNote));
      host.appendChild(k2);

      var k3 = prEl('div', 'pr-block');
      k3.appendChild(prEl('h2', null, '5개 마켓 비교 (실수령액 순)'));
      var rows = ev.ranked.map(function (r) {
        return {
          cls: r.rank === 1 ? 'is-best' : null,
          cells: [
            '#' + r.rank + ' ' + r.platformName + (r.overrideApplied ? ' (커스텀 요율)' : ''),
            F.formatUSD(r.totalFees),
            F.formatUSD(r.netPayout),
            F.formatUSD(r.maxBuy.maxBuy),
            F.formatUSD(r.breakevenBuy),
            F.formatUSD(r.netProfit)
          ]
        };
      });
      k3.appendChild(prTable(['마켓', '수수료 합계', '실수령', '최대 매입가', '손익분기', '순이익'], rows, 1));
      host.appendChild(k3);

      var note = prEl('div', 'pr-note');
      note.appendChild(prEl('b', null, '2026-12-22 기준 공식 공개 수수료표 안내'));
      note.appendChild(prEl('div', null,
        '수수료 규칙 확인일 2026-12-22 · 엔진 v' + F.ENGINE_VERSION + ' · 공식 공개 수수료표 기준 계산값이며 세율·카테고리·프로모션·스토어 요금제에 따라 실제 청구서와 다를 수 있습니다. 5개 플랫폼과 비제휴이며 플랫폼 이름은 각 소유자의 상표입니다. 실시간 시세 조회는 포함하지 않습니다.'));
      host.appendChild(note);
      host.appendChild(prEl('div', 'pr-foot', 'ResaleNet Mobile v' + APP_VERSION + ' · 이 기기에서만 계산·저장 · 서버 전송 없음 · 공식 공개 수수료표 기준'));
    }

    /* ---------- Compare render ---------- */
    function buildPlatformCard(r) {
      var card = make('div', 'card pcard' + (r.rank === 1 ? ' is-best' : ''));
      var head = make('div', 'pcard-head');
      head.appendChild(make('span', 'pcard-rank', '#' + r.rank));
      head.appendChild(make('span', 'pcard-name', r.platformName));
      if (r.rank === 1) head.appendChild(make('span', 'tag-best', '최고'));
      if (r.overrideApplied) head.appendChild(make('span', 'tag-ov', '커스텀 요율'));
      var net = make('div', 'pcard-net');
      net.appendChild(make('small', null, '실수령'));
      net.appendChild(make('b', null, F.formatUSD(r.netPayout)));
      head.appendChild(net);
      card.appendChild(head);

      var sub = make('div', 'pcard-sub');
      sub.appendChild(doc.createTextNode('수수료 합계 '));
      sub.appendChild(make('b', null, F.formatUSD(r.totalFees)));
      sub.appendChild(doc.createTextNode(' · 최대 매입 '));
      sub.appendChild(make('b', null, F.formatUSD(r.maxBuy.maxBuy)));
      sub.appendChild(doc.createTextNode(' (' + r.maxBuy.targetText + ') · 손익분기 '));
      sub.appendChild(make('b', null, F.formatUSD(r.breakevenBuy)));
      card.appendChild(sub);

      var grid = make('div', 'pgrid');
      function cell(label, value, cls) {
        var d = make('div');
        d.appendChild(make('span', null, label));
        d.appendChild(make('b', cls || null, value));
        grid.appendChild(d);
      }
      cell('순이익', F.formatUSD(r.netProfit), r.netProfit < 0 ? 'neg' : (r.netProfit > 0 ? 'pos' : null));
      cell('ROI', r.roiPct == null ? '—' : F.formatPct(r.roiPct));
      cell('마진', r.marginPct == null ? '—' : F.formatPct(r.marginPct));
      card.appendChild(grid);

      var ul = make('ul', 'feelines');
      r.feeLines.forEach(function (line) {
        var li = doc.createElement('li');
        var box = make('div');
        box.appendChild(make('span', null, line.label));
        box.appendChild(make('em', null, line.detail));
        li.appendChild(box);
        li.appendChild(make('b', null, F.formatUSD(line.amount)));
        ul.appendChild(li);
      });
      card.appendChild(ul);

      if (r.warnings && r.warnings.length) {
        var wl = make('div', 'warn-list');
        r.warnings.forEach(function (w) {
          var wd = make('div', 'warn warn-' + (w.level === 'warning' ? 'warning' : 'info'));
          wd.appendChild(make('b', null, w.title));
          wd.appendChild(doc.createTextNode(w.message));
          wl.appendChild(wd);
        });
        card.appendChild(wl);
      }

      if (r.buyerFeeNote) {
        card.appendChild(make('p', 'psource', '바이어 부담: ' + r.buyerFeeNote));
      }
      if (r.notes && r.notes.length) {
        r.notes.forEach(function (n) { card.appendChild(make('p', 'psource', n)); });
      }

      var src = make('p', 'psource');
      src.appendChild(doc.createTextNode('출처: '));
      var a = doc.createElement('a');
      a.href = r.source.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = r.source.urlLabel;
      src.appendChild(a);
      src.appendChild(doc.createTextNode(' · 확인 ' + r.rulesChecked + ' · 시행 ' + r.source.effective));
      card.appendChild(src);

      return card;
    }

    function renderCompare(ev) {
      if (!ev) ev = state.ev;
      el.compareList.textContent = '';
      if (!ev || !(ev.price > 0)) {
        el.compareSummary.textContent = '예상 판매가를 입력하세요.';
        el.compareList.appendChild(make('div', 'hist-empty', 'Check 탭에서 예상 판매가를 입력하면 5개 마켓의 실수령액·수수료 내역·최대 매입가를 여기에 비교합니다.'));
        return;
      }
      el.compareSummary.textContent = '판매 ' + F.formatUSD(ev.price) + ' · 매입 ' + (ev.cost > 0 ? F.formatUSD(ev.cost) : '미입력') +
        ' · 포장·배송 ' + F.formatUSD(ev.packaging + ev.shipping) + ' · 목표 ' + ev.best.maxBuy.targetText +
        ' · 최고 ' + ev.best.platformName;
      ev.ranked.forEach(function (r) { el.compareList.appendChild(buildPlatformCard(r)); });
    }

    /* ---------- History render ---------- */
    function renderHistory() {
      var q = el.histSearch.value;
      var v = el.histVerdict.value;
      var list = filterHistory(state.history, { query: q, verdict: v });
      var filtered = String(q || '').trim() !== '' || v !== 'all';
      el.historyCount.textContent = filtered ? (list.length + ' / ' + state.history.length + '건') : (state.history.length + '건');
      el.histList.textContent = '';

      if (!state.history.length) {
        el.histList.appendChild(make('div', 'hist-empty', '저장된 기록이 없습니다. Check 탭에서 금액을 계산하고 "기록 저장"을 누르세요.'));
        return;
      }
      if (!list.length) {
        el.histList.appendChild(make('div', 'hist-empty', '검색·필터와 맞는 기록이 없습니다.'));
        return;
      }
      list.forEach(function (e) {
        var row = make('div', 'hitem');
        row.setAttribute('data-id', e.id);
        row.appendChild(make('span', 'hbadge v-' + e.verdict, e.verdict));
        var main = make('div', 'hmain');
        var l1 = make('div', 'hline1');
        l1.appendChild(doc.createTextNode('판매 ' + F.formatUSD(e.price) + ' → '));
        l1.appendChild(make('span', null, F.formatUSD(e.netPayout) + ' · ' + (e.bestPlatformName || e.bestPlatform)));
        main.appendChild(l1);
        main.appendChild(make('div', 'hline2', '매입 ' + F.formatUSD(e.cost) + ' · 최대 매입 ' + F.formatUSD(e.maxBuy) + ' · 순이익 ' + F.formatUSD(e.netProfit) + ' · ' + (e.target || '')));
        main.appendChild(make('div', 'hline2', formatTs(e.ts) + (e.tag ? ' · 태그 ' + e.tag : '') + ' · ' + (CATEGORY_LABELS[e.category] || e.category || 'most')));
        row.appendChild(main);
        var del = make('button', 'hdel', '삭제');
        del.type = 'button';
        del.setAttribute('data-del', e.id);
        del.setAttribute('aria-label', '기록 삭제 ' + formatTs(e.ts));
        row.appendChild(del);
        el.histList.appendChild(row);
      });
    }

    function saveHistory() {
      if (!writeLS(LS_HISTORY, JSON.stringify(state.history))) {
        toast('저장 공간을 쓸 수 없습니다');
      }
    }

    /* ---------- tabs ---------- */
    function setTab(name) {
      var names = ['check', 'compare', 'history', 'settings'];
      if (names.indexOf(name) === -1) name = 'check';
      state.tab = name;
      names.forEach(function (t) {
        var tab = byId('tab-' + t);
        var panel = byId('panel-' + t);
        var on = t === name;
        if (tab) {
          tab.classList.toggle('is-active', on);
          tab.setAttribute('aria-selected', on ? 'true' : 'false');
          tab.tabIndex = on ? 0 : -1;
        }
        if (panel) panel.hidden = !on;
      });
      if (name === 'compare') renderCompare();
      if (name === 'history') renderHistory();
      if (name === 'settings') refreshEnv();
    }

    /* ---------- environment status ---------- */
    function setText(node, text) { if (node) node.textContent = text; }

    function refreshEnv() {
      setText(el.envBarcode, hasBarcodeDetector() ? '지원 (BarcodeDetector)' : '미지원 — 수동 키패드 사용');
      setText(el.envCamera, hasCameraApi() ? '지원 (getUserMedia)' : '미지원');
      setText(el.envSecure, root.isSecureContext === false ? '아니오 — HTTPS 필요' : '예');
      setText(el.envStandalone, isStandalone() ? '예' : '아니오 (브라우저 탭)');
    }

    function showUpdateBanner(worker) {
      if (worker) state.waitingWorker = worker;
      if (el.updateBanner) el.updateBanner.hidden = false;
    }

    function setupServiceWorker() {
      var nav = root.navigator;
      if (!nav || !('serviceWorker' in nav)) {
        setText(el.envSW, '미지원 — 이 브라우저에 Service Worker가 없음');
        return;
      }
      var proto = (root.location && root.location.protocol) || '';
      if (proto !== 'https:' && proto !== 'http:') {
        setText(el.envSW, '비활성 — ' + proto + ' 에서는 Service Worker가 동작하지 않음 (HTTPS 또는 로컬 서버 필요)');
        return;
      }
      if (root.isSecureContext === false) {
        setText(el.envSW, '비활성 — HTTPS/localhost 필요');
        return;
      }
      setText(el.envSW, '등록 중…');
      try {
        nav.serviceWorker.register('./sw.js').then(function (reg) {
          state.swReg = reg || null;
          setText(el.envSW, '등록됨 (v' + APP_VERSION + ') · 오프라인 캐시 사용');
          if (reg && reg.waiting && nav.serviceWorker.controller) {
            showUpdateBanner(reg.waiting);
          }
          if (reg && reg.addEventListener) {
            reg.addEventListener('updatefound', function () {
              var inst = reg.installing;
              if (!inst || !inst.addEventListener) return;
              inst.addEventListener('statechange', function () {
                if (inst.state === 'installed' && nav.serviceWorker.controller) {
                  showUpdateBanner(reg.waiting || inst);
                }
              });
            });
          }
        }).catch(function (err) {
          setText(el.envSW, '등록 실패 — ' + (err && err.message ? err.message : '알 수 없음'));
        });
        nav.serviceWorker.addEventListener('controllerchange', function () {
          if (state.reloading) return;
          state.reloading = true;
          try { root.location.reload(); } catch (e) { /* ignore */ }
        });
      } catch (err) {
        setText(el.envSW, '등록 실패 — ' + (err && err.message ? err.message : '알 수 없음'));
      }
    }

    function applyUpdate() {
      var worker = state.waitingWorker || (state.swReg && state.swReg.waiting);
      if (worker && typeof worker.postMessage === 'function') {
        try { worker.postMessage({ type: 'SKIP_WAITING' }); } catch (e) { /* ignore */ }
        toast('업데이트 적용 중…');
        return;
      }
      if (state.swReg && typeof state.swReg.update === 'function') {
        try { state.swReg.update(); toast('업데이트 확인 중…'); return; } catch (e) { /* ignore */ }
      }
      toast('업데이트할 새 버전이 없습니다');
    }

    function refreshNet() {
      var off = !!(root.navigator && root.navigator.onLine === false);
      el.netPill.textContent = off ? 'Offline ready' : 'Online';
      el.netPill.className = 'pill ' + (off ? 'pill-off' : 'pill-ok');
    }

    /* ---------- scanner / keypad ---------- */
    function setScanStatus(text, cls) {
      el.scanStatus.textContent = text;
      el.scanStatus.className = 'scan-status' + (cls ? ' ' + cls : '');
    }

    function updateKeypad() {
      el.keypadDisplay.textContent = '$' + (state.scan.buffer ? state.scan.buffer : '0');
    }

    function stopCamera() {
      if (state.scan.timer) { root.clearInterval(state.scan.timer); state.scan.timer = null; }
      if (state.scan.stream) {
        try { state.scan.stream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) { /* ignore */ }
        state.scan.stream = null;
        try { if (el.scanVideo && el.scanVideo.pause) el.scanVideo.pause(); } catch (e) { /* ignore */ }
        if (el.scanVideo) el.scanVideo.srcObject = null;
      }
      state.scan.detector = null;
    }

    function openScan() {
      if (el.toast) el.toast.hidden = true;
      state.scan.buffer = cleanAmountText(el.price.value);
      el.scanTag.value = state.tag || '';
      var sup = scanSupport();
      setScanStatus(sup.text, sup.state === 'ready' ? 'is-ok' : 'is-warn');
      el.scanStart.hidden = sup.state !== 'ready';
      el.videoWrap.hidden = true;
      el.scanModal.hidden = false;
      updateKeypad();
    }

    function closeScan() {
      stopCamera();
      el.scanModal.hidden = true;
    }

    function onDetected(code) {
      stopCamera();
      el.videoWrap.hidden = true;
      el.scanTag.value = String(code).slice(0, 40);
      state.tag = el.scanTag.value;
      setScanStatus('바코드 확인됨: ' + state.tag + ' — 오프라인 MVP에는 시세 조회가 없습니다. 판매가는 직접 입력하거나 키패드로 넣으세요.', 'is-ok');
    }

    function startCamera() {
      var BD = root.BarcodeDetector;
      if (!BD || !hasCameraApi()) { openScan(); return; }
      var wanted = ['ean_13', 'ean_8', 'upc_a', 'upc_e', 'code_128', 'code_39', 'code_93', 'itf', 'codabar', 'qr_code'];
      setScanStatus('카메라를 여는 중…', '');
      root.navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' } }, audio: false }).then(function (stream) {
        state.scan.stream = stream;
        el.videoWrap.hidden = false;
        el.scanVideo.srcObject = stream;
        try {
          var p = el.scanVideo.play && el.scanVideo.play();
          if (p && p.catch) p.catch(function () {});
        } catch (e) { /* ignore */ }
        var supPromise = typeof BD.getSupportedFormats === 'function' ? BD.getSupportedFormats() : Promise.resolve(wanted);
        return supPromise.then(function (sup) {
          var list = wanted.filter(function (f) { return !sup || !sup.length || sup.indexOf(f) !== -1; });
          try { state.scan.detector = new BD({ formats: list }); } catch (e) { state.scan.detector = new BD(); }
          setScanStatus('바코드를 카메라에 비추세요. 읽으면 태그 메모에 저장됩니다.', 'is-ok');
          state.scan.timer = root.setInterval(function () {
            if (!state.scan.detector) return;
            state.scan.detector.detect(el.scanVideo).then(function (codes) {
              if (codes && codes.length && codes[0].rawValue) onDetected(codes[0].rawValue);
            }).catch(function () {});
          }, 350);
        });
      }).catch(function (err) {
        var name = (err && err.name) || 'Error';
        var why = name === 'NotAllowedError' ? '카메라 권한이 거부되었습니다' : (name === 'NotFoundError' ? '카메라를 찾을 수 없습니다' : '카메라를 열 수 없습니다');
        setScanStatus(why + ' (' + name + '). 아래 키패드로 금액을 입력하세요.', 'is-warn');
        el.videoWrap.hidden = true;
      });
    }

    function keypadPress(k) {
      var b = state.scan.buffer;
      if (k === 'clear') b = '';
      else if (k === 'back') b = b.slice(0, -1);
      else if (k === '.') { if (b.indexOf('.') === -1) b = (b || '0') + '.'; }
      else if (/^[0-9]$/.test(k)) {
        var dot = b.indexOf('.');
        if (dot === -1) {
          if (b.replace(/^0+/, '').length < 5) b = (b === '0' ? '' : b) + k;
        } else if (b.length - dot <= 2) {
          b += k;
        }
      }
      state.scan.buffer = cleanAmountText(b);
      updateKeypad();
    }

    function keypadApply() {
      var v = toAmount(state.scan.buffer);
      if (v > 0) {
        var txt = cleanAmountText(state.scan.buffer).replace(/\.$/, '');
        el.price.value = txt;
        state.tag = String(el.scanTag.value || '').trim().slice(0, 40);
        recalc();
        toast('$' + txt + ' 입력');
      }
      closeScan();
    }

    /* ---------- events: inputs ---------- */
    function wireAmountInput(input) {
      input.addEventListener('input', function () {
        var cleaned = cleanAmountText(input.value);
        if (cleaned !== input.value) input.value = cleaned;
        recalc();
      });
    }
    wireAmountInput(el.price);
    wireAmountInput(el.cost);
    wireAmountInput(el.extra);

    el.category.addEventListener('change', function () { recalc(); });

    el.quickRow.addEventListener('click', function (e) {
      var t = e.target && e.target.closest ? e.target.closest('.quick') : null;
      if (!t) return;
      el.price.value = cleanAmountText(t.getAttribute('data-amount'));
      recalc();
      feedback(t);
      try { el.price.focus(); } catch (err) { /* ignore */ }
    });

    if (el.adjustRow) {
      el.adjustRow.addEventListener('click', function (e) {
        var t = e.target && e.target.closest ? e.target.closest('[data-step]') : null;
        if (!t) return;
        var step = Number(t.getAttribute('data-step'));
        if (!isFinite(step)) return;
        var cur = toAmount(el.price.value);
        var next = F.round2(Math.max(0, Math.min(99999, cur + step)));
        el.price.value = next > 0 ? plainAmount(next) : '';
        recalc();
        feedback(t);
      });
    }

    if (el.printBtn) {
      el.printBtn.addEventListener('click', function () {
        renderPrintReport(state.ev || recalc());
        feedback(el.printBtn);
        try {
          if (typeof root.print === 'function') { root.print(); return; }
        } catch (e) { /* ignore */ }
        toast('이 브라우저에서는 인쇄 창을 열 수 없습니다');
      });
    }

    if (el.themeSeg) {
      el.themeSeg.addEventListener('click', function (e) {
        var t = e.target && e.target.closest ? e.target.closest('[data-theme-choice]') : null;
        if (!t) return;
        var resolved = setTheme(t.getAttribute('data-theme-choice'), true);
        feedback(t);
        toast('테마: ' + (state.theme === 'auto' ? 'Auto (' + resolved + ')' : state.theme));
      });
    }
    if (el.updateApply) el.updateApply.addEventListener('click', applyUpdate);
    if (el.updateDismiss) {
      el.updateDismiss.addEventListener('click', function () {
        if (el.updateBanner) el.updateBanner.hidden = true;
      });
    }

    el.saveBtn.addEventListener('click', function () {
      var ev = state.ev || recalc();
      if (!(ev.price > 0)) { toast('예상 판매가를 입력하세요'); return; }
      var entry = createHistoryEntry(ev, { tag: state.tag || '' });
      state.history = addEntry(state.history, entry);
      saveHistory();
      renderHistory();
      state.tag = '';
      el.scanTag.value = '';
      toast(entry.verdict + ' 기록 저장됨');
    });

    /* ---------- events: tabs ---------- */
    ['check', 'compare', 'history', 'settings'].forEach(function (name) {
      var tab = byId('tab-' + name);
      if (tab) tab.addEventListener('click', function () { setTab(name); });
    });
    doc.addEventListener('click', function (e) {
      var t = e.target && e.target.closest ? e.target.closest('[data-goto]') : null;
      if (!t) return;
      e.preventDefault();
      setTab(t.getAttribute('data-goto'));
    });

    /* ---------- events: history ---------- */
    el.histSearch.addEventListener('input', renderHistory);
    el.histVerdict.addEventListener('change', renderHistory);
    el.histList.addEventListener('click', function (e) {
      var t = e.target && e.target.closest ? e.target.closest('[data-del]') : null;
      if (!t) return;
      var id = t.getAttribute('data-del');
      state.history = removeEntry(state.history, id);
      saveHistory();
      renderHistory();
      toast('기록 삭제됨');
    });
    el.csvBtn.addEventListener('click', function () {
      var list = filterHistory(state.history, { query: el.histSearch.value, verdict: el.histVerdict.value });
      if (!list.length) { toast('내보낼 기록이 없습니다'); return; }
      var csv = historyToCsv(list);
      if (!root.URL || typeof root.URL.createObjectURL !== 'function' || typeof root.Blob !== 'function') {
        toast('이 브라우저에서는 파일 저장을 지원하지 않습니다');
        return;
      }
      var blob = new root.Blob([csv], { type: 'text/csv;charset=utf-8' });
      var url = root.URL.createObjectURL(blob);
      var a = doc.createElement('a');
      a.href = url;
      a.download = downloadName(new Date());
      a.rel = 'noopener';
      doc.body.appendChild(a);
      a.click();
      a.remove();
      root.setTimeout(function () { try { root.URL.revokeObjectURL(url); } catch (e) { /* ignore */ } }, 1000);
      toast(list.length + '건 CSV 준비됨');
    });
    function disarmClear() {
      state.clearArmed = false;
      if (state.clearTimer) { root.clearTimeout(state.clearTimer); state.clearTimer = null; }
      el.clearBtn.classList.remove('is-armed');
      el.clearBtn.textContent = '전체 삭제';
    }
    el.clearBtn.addEventListener('click', function () {
      if (!state.history.length) { toast('삭제할 기록이 없습니다'); return; }
      if (!state.clearArmed) {
        state.clearArmed = true;
        el.clearBtn.classList.add('is-armed');
        el.clearBtn.textContent = '한 번 더 누르면 전체 삭제';
        state.clearTimer = root.setTimeout(disarmClear, 3500);
        return;
      }
      state.history = [];
      saveHistory();
      disarmClear();
      renderHistory();
      toast('전체 삭제됨');
    });

    /* ---------- events: settings ---------- */
    el.setTargetType.addEventListener('change', function () {
      var t = el.setTargetType.value;
      el.setTargetUnit.textContent = TARGET_UNIT[t] || '%';
      el.setTargetValue.value = String(DEFAULT_TARGET_VALUE[t] || 30);
    });
    el.settingsForm.addEventListener('submit', function (e) {
      e.preventDefault();
      state.settings = readSettingsForm();
      writeLS(LS_SETTINGS, JSON.stringify(state.settings));
      fillSettingsForm();
      el.extra.value = plainAmount(state.settings.packaging + state.settings.shipping);
      el.category.value = state.settings.category;
      recalc();
      toast('설정 저장됨');
    });
    el.settingsReset.addEventListener('click', function () {
      state.settings = sanitizeSettings(DEFAULT_SETTINGS);
      writeLS(LS_SETTINGS, JSON.stringify(state.settings));
      fillSettingsForm();
      applySettingsToDefaults();
      recalc();
      toast('기본값으로 되돌림');
    });

    /* ---------- events: install ---------- */
    function refreshInstall() {
      var dismissed = readLS(LS_BANNER, '') === '1';
      el.installBanner.hidden = isStandalone() || dismissed;
    }
    el.installHow.addEventListener('click', function () {
      setTab('settings');
      if (el.installCard && el.installCard.scrollIntoView) {
        try { el.installCard.scrollIntoView({ block: 'start' }); } catch (e) { /* ignore */ }
      }
    });
    el.installDismiss.addEventListener('click', function () {
      writeLS(LS_BANNER, '1');
      el.installBanner.hidden = true;
    });
    root.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault();
      state.deferredInstall = e;
      if (el.installBtn) el.installBtn.hidden = false;
    });
    root.addEventListener('appinstalled', function () {
      state.deferredInstall = null;
      if (el.installBtn) el.installBtn.hidden = true;
      el.installBanner.hidden = true;
    });
    if (el.installBtn) {
      el.installBtn.addEventListener('click', function () {
        if (!state.deferredInstall) return;
        state.deferredInstall.prompt();
        state.deferredInstall = null;
        el.installBtn.hidden = true;
      });
    }

    /* ---------- events: scan modal ---------- */
    el.scanBtn.addEventListener('click', openScan);
    el.scanClose.addEventListener('click', closeScan);
    el.scanStart.addEventListener('click', startCamera);
    el.scanModal.addEventListener('click', function (e) { if (e.target === el.scanModal) closeScan(); });
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !el.scanModal.hidden) closeScan();
    });
    el.scanTag.addEventListener('input', function () {
      state.tag = String(el.scanTag.value || '').trim().slice(0, 40);
    });
    el.keypad.addEventListener('click', function (e) {
      var t = e.target && e.target.closest ? e.target.closest('[data-key]') : null;
      if (!t) return;
      keypadPress(t.getAttribute('data-key'));
    });
    el.keypadApply.addEventListener('click', keypadApply);

    /* ---------- boot ---------- */
    fillSettingsForm();
    el.extra.value = plainAmount(state.settings.packaging + state.settings.shipping);
    el.category.value = state.settings.category;
    setTheme(state.theme, false);
    try {
      if (typeof root.matchMedia === 'function') {
        var mq = root.matchMedia('(prefers-color-scheme: dark)');
        var onMq = function () { if (state.theme === 'auto') applyTheme('auto'); };
        if (mq && typeof mq.addEventListener === 'function') mq.addEventListener('change', onMq);
        else if (mq && typeof mq.addListener === 'function') mq.addListener(onMq);
      }
    } catch (e) { /* ignore */ }
    refreshEnv();
    setupServiceWorker();
    refreshNet();
    refreshInstall();
    root.addEventListener('online', refreshNet);
    root.addEventListener('offline', refreshNet);
    renderHistory();
    recalc();

    /* Expose a few boot internals for the DOM smoke tests. */
    state._internal = { recalc: recalc, setTab: setTab, renderHistory: renderHistory, openScan: openScan, closeScan: closeScan, renderPrintReport: renderPrintReport, setTheme: setTheme, showUpdateBanner: showUpdateBanner, applyUpdate: applyUpdate };
    root.__RNM_STATE = state;
  }

  return {
    APP_VERSION: APP_VERSION,
    LS_SETTINGS: LS_SETTINGS,
    LS_HISTORY: LS_HISTORY,
    LS_BANNER: LS_BANNER,
    LS_THEME: LS_THEME,
    sanitizeTheme: sanitizeTheme,
    prefersDark: prefersDark,
    resolveTheme: resolveTheme,
    applyTheme: applyTheme,
    MAX_HISTORY: MAX_HISTORY,
    DEFAULT_SETTINGS: DEFAULT_SETTINGS,
    DEFAULT_TARGET_VALUE: DEFAULT_TARGET_VALUE,
    TARGET_UNIT: TARGET_UNIT,
    CATEGORY_ORDER: CATEGORY_ORDER,
    CATEGORY_LABELS: CATEGORY_LABELS,
    CATEGORY_SHORT: CATEGORY_SHORT,
    CSV_COLUMNS: CSV_COLUMNS,
    cleanAmountText: cleanAmountText,
    toAmount: toAmount,
    sanitizeSettings: sanitizeSettings,
    cloneSettings: cloneSettings,
    verdictFor: verdictFor,
    evaluate: evaluate,
    createHistoryEntry: createHistoryEntry,
    normalizeHistory: normalizeHistory,
    addEntry: addEntry,
    removeEntry: removeEntry,
    filterHistory: filterHistory,
    historyToCsv: historyToCsv,
    csvCell: csvCell,
    formatTs: formatTs,
    downloadName: downloadName,
    hasBarcodeDetector: hasBarcodeDetector,
    hasCameraApi: hasCameraApi,
    scanSupport: scanSupport,
    isStandalone: isStandalone,
    _boot: boot
  };
});
