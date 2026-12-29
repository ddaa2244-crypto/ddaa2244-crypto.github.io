/*
 * HomeNICU — Baby Care Log (offline PWA MVP)
 *
 * - All data lives in localStorage. Nothing is uploaded, synced, or tracked.
 * - Pure observation log: totals and charts only. No thresholds, alerts,
 *   or clinical judgments. Not a medical device.
 */
(() => {
  'use strict';

  const APP_VERSION = '1.0.0';
  const STORAGE_KEY = 'homenicu.v1';
  const ML_PER_OZ = 29.5735;
  const G_PER_LB = 453.59237;
  const G_PER_OZ = G_PER_LB / 16;

  const FEED_METHODS = {
    breast_left: { label: 'Breast · Left', breast: true },
    breast_right: { label: 'Breast · Right', breast: true },
    breast_both: { label: 'Breast · Both', breast: true },
    expressed: { label: 'Pumped milk', breast: false },
    formula: { label: 'Formula', breast: false },
    mixed: { label: 'Mixed', breast: true }
  };
  const FEED_PRESETS = { mL: [10, 30, 60, 90], oz: [0.5, 1, 2, 3] };

  const DIAPER_KINDS = { wet: 'Wet', dirty: 'Dirty', both: 'Both' };
  const TAG_LABELS = {
    yellow: 'Yellow', green: 'Green', brown: 'Brown', dark: 'Dark',
    red_flecks: 'Red flecks', pale: 'Pale',
    seedy: 'Seedy', watery: 'Watery', soft: 'Soft', firm: 'Firm', mucousy: 'Mucousy'
  };
  const SITES = { axillary: 'Axillary', rectal: 'Rectal', forehead: 'Forehead', ear: 'Ear' };

  const DEFAULT_UNITS = { feed: 'mL', weight: 'g', temp: '°C' };
  const VIEWS = ['feed', 'diaper', 'growth', 'report'];

  const ICON_EDIT = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M4 20h4l10-10-4-4L4 16v4zM13.5 6.5l4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const ICON_TRASH = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13M10 11v6M14 11v6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  /* ------------------------------------------------------------------------
   * State
   * ---------------------------------------------------------------------- */

  function uid() {
    return Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
  }

  function round1(n) { return Math.round(n * 10) / 10; }
  function round2(n) { return Math.round(n * 100) / 100; }

  function defaultState() {
    return {
      version: 1,
      onboarded: false,
      profile: { babyName: '', units: Object.assign({}, DEFAULT_UNITS) },
      entries: []
    };
  }

  function sanitizeUnits(raw) {
    const out = Object.assign({}, DEFAULT_UNITS);
    if (raw && typeof raw === 'object') {
      if (raw.feed === 'mL' || raw.feed === 'oz') out.feed = raw.feed;
      if (raw.weight === 'g' || raw.weight === 'lb+oz') out.weight = raw.weight;
      if (raw.temp === '°C' || raw.temp === '°F') out.temp = raw.temp;
    }
    return out;
  }

  function numOrNull(v) {
    if (v === null || v === undefined || v === '') return null;
    const n = Number(v);
    return Number.isFinite(n) ? n : null;
  }

  function sanitizeEntry(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const kind = raw.kind;
    if (kind !== 'feed' && kind !== 'diaper' && kind !== 'growth') return null;
    const atDate = new Date(raw.at);
    if (isNaN(atDate.getTime())) return null;

    const base = {
      id: (typeof raw.id === 'string' && raw.id) ? raw.id : uid(),
      kind,
      at: atDate.toISOString(),
      note: (typeof raw.note === 'string') ? raw.note.slice(0, 200) : ''
    };

    if (kind === 'feed') {
      if (!Object.prototype.hasOwnProperty.call(FEED_METHODS, raw.method)) return null;
      const amount = numOrNull(raw.amountMl);
      const dur = numOrNull(raw.durationMin);
      base.method = raw.method;
      base.durationMin = (dur !== null && dur > 0) ? Math.round(dur) : null;
      base.amountMl = (amount !== null && amount > 0) ? round2(amount) : null;
      return base;
    }

    if (kind === 'diaper') {
      if (!Object.prototype.hasOwnProperty.call(DIAPER_KINDS, raw.type)) return null;
      base.type = raw.type;
      const tags = Array.isArray(raw.tags) ? raw.tags : [];
      base.tags = Array.from(new Set(tags.filter((t) => typeof t === 'string' && TAG_LABELS[t])));
      return base;
    }

    // growth
    const w = numOrNull(raw.weightG);
    const t = numOrNull(raw.tempC);
    base.weightG = (w !== null && w > 0) ? round1(w) : null;
    base.tempC = (t !== null) ? round2(t) : null;
    base.site = (base.tempC !== null && typeof raw.site === 'string' && SITES[raw.site]) ? raw.site : null;
    if (base.weightG === null && base.tempC === null) return null;
    return base;
  }

  function sanitizeState(raw) {
    const st = defaultState();
    if (!raw || typeof raw !== 'object') return st;
    st.onboarded = raw.onboarded === true;
    if (raw.profile && typeof raw.profile === 'object') {
      st.profile.babyName = (typeof raw.profile.babyName === 'string') ? raw.profile.babyName.trim().slice(0, 30) : '';
      st.profile.units = sanitizeUnits(raw.profile.units);
    }
    if (Array.isArray(raw.entries)) {
      const seen = new Set();
      for (const r of raw.entries) {
        const e = sanitizeEntry(r);
        if (!e) continue;
        if (seen.has(e.id)) e.id = uid();
        seen.add(e.id);
        st.entries.push(e);
      }
    }
    return st;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      return sanitizeState(JSON.parse(raw));
    } catch (err) {
      return defaultState();
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      showToast('Could not save: browser storage is full or unavailable.');
    }
  }

  function commit() {
    saveState();
    renderAll();
  }

  /* ------------------------------------------------------------------------
   * Date / number formatting
   * ---------------------------------------------------------------------- */

  function pad2(n) { return String(n).padStart(2, '0'); }

  function startOfDay(d) {
    const dt = new Date(d);
    return new Date(dt.getFullYear(), dt.getMonth(), dt.getDate());
  }

  function addDays(d, n) {
    const dt = new Date(d);
    dt.setDate(dt.getDate() + n);
    return dt;
  }

  function localDateKey(d) {
    const dt = new Date(d);
    return dt.getFullYear() + '-' + pad2(dt.getMonth() + 1) + '-' + pad2(dt.getDate());
  }

  function toInputValue(d) {
    const dt = new Date(d);
    return dt.getFullYear() + '-' + pad2(dt.getMonth() + 1) + '-' + pad2(dt.getDate()) +
      'T' + pad2(dt.getHours()) + ':' + pad2(dt.getMinutes());
  }

  function fromInputValue(v) {
    if (!v) return null;
    const dt = new Date(v);
    return isNaN(dt.getTime()) ? null : dt;
  }

  function fmtTime(d) {
    return new Date(d).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  }

  function shortDate(d) {
    return new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }

  function shortDateTime(d) {
    return shortDate(d) + ', ' + fmtTime(d);
  }

  function dayHeadLabel(d) {
    const now = new Date();
    const key = localDateKey(d);
    const nice = shortDate(d);
    if (key === localDateKey(now)) return 'Today · ' + nice;
    if (key === localDateKey(addDays(now, -1))) return 'Yesterday · ' + nice;
    return new Date(d).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  }

  function fmtInt(n) {
    return Math.round(n).toLocaleString('en-US');
  }

  function trim1(n) {
    return Number(n).toLocaleString('en-US', { maximumFractionDigits: 1 });
  }

  function fmtElapsed(ms) {
    if (!Number.isFinite(ms) || ms < 60000) return 'Just now';
    const min = Math.floor(ms / 60000);
    if (min < 60) return min + ' min';
    const h = Math.floor(min / 60);
    const m = min % 60;
    if (h < 24) return m ? h + ' h ' + m + ' min' : h + ' h';
    const days = Math.floor(h / 24);
    const hh = h % 24;
    return hh ? days + ' d ' + hh + ' h' : days + ' d';
  }

  function babyName() {
    const n = (state.profile.babyName || '').trim();
    return n || 'Baby';
  }

  function fmtAmountFromMl(ml, unit) {
    if (ml === null || ml === undefined) return '';
    if (unit === 'oz') return trim1(ml / ML_PER_OZ) + ' oz';
    return trim1(ml) + ' mL';
  }

  function fmtWeight(g, unit) {
    if (g === null || g === undefined) return '';
    if (unit === 'lb+oz') {
      const totalOz = g / G_PER_OZ;
      let lb = Math.floor(totalOz / 16);
      let oz = round1(totalOz - lb * 16);
      if (oz >= 16) { lb += 1; oz = 0; }
      return lb + ' lb ' + oz.toFixed(1) + ' oz';
    }
    return fmtInt(g) + ' g';
  }

  function fmtTemp(c, unit) {
    if (c === null || c === undefined) return '';
    if (unit === '°F') return (c * 9 / 5 + 32).toFixed(1) + ' °F';
    return Number(c).toFixed(1) + ' °C';
  }

  /* ------------------------------------------------------------------------
   * Queries
   * ---------------------------------------------------------------------- */

  function byAtAsc(a, b) { return new Date(a.at) - new Date(b.at); }
  function byAtDesc(a, b) { return new Date(b.at) - new Date(a.at); }

  function entriesOnDay(kind, day) {
    const start = startOfDay(day).getTime();
    const end = addDays(startOfDay(day), 1).getTime();
    return state.entries.filter((e) => {
      if (e.kind !== kind) return false;
      const t = new Date(e.at).getTime();
      return t >= start && t < end;
    });
  }

  function setRadio(name, value) {
    $$('input[name="' + name + '"]').forEach((inp) => { inp.checked = (inp.value === value); });
  }

  function radioValue(name) {
    const el = document.querySelector('input[name="' + name + '"]:checked');
    return el ? el.value : null;
  }

  /* ------------------------------------------------------------------------
   * Render: header & stats
   * ---------------------------------------------------------------------- */

  function renderAll() {
    renderHeader();
    renderFeed();
    renderDiaper();
    renderGrowth();
    renderReport();
    renderDataSummary();
  }

  function renderHeader() {
    $('#headerBaby').textContent = babyName() + ' · Care log';
  }

  function renderDataSummary() {
    const n = state.entries.length;
    const el = $('#dataSummary');
    if (el) el.textContent = n + (n === 1 ? ' record' : ' records') + ' on this device.';
  }

  /* ------------------------------------------------------------------------
   * Feedings
   * ---------------------------------------------------------------------- */

  let editing = { feed: null, diaper: null, growth: null };

  function renderFeed() {
    const units = state.profile.units;
    const todays = entriesOnDay('feed', new Date());
    const totalMl = todays.reduce((sum, e) => sum + (e.amountMl || 0), 0);

    $('#feedTodayTotal').textContent = fmtAmountFromMl(totalMl, units.feed);
    $('#feedTodayCount').textContent = todays.length + (todays.length === 1 ? ' feed' : ' feeds');

    updateFeedElapsed();

    $('#feedUnitLabel').textContent = units.feed;
    $('#feedAmount').placeholder = units.feed === 'oz' ? 'optional' : 'optional';
    renderFeedPresets();
    renderFeedList();
  }

  function updateFeedElapsed() {
    const feeds = state.entries.filter((e) => e.kind === 'feed');
    if (!feeds.length) {
      $('#feedElapsed').textContent = '—';
      $('#feedLastAt').textContent = 'No feeds yet';
      return;
    }
    const latest = feeds.slice().sort(byAtDesc)[0];
    const last = new Date(latest.at);
    $('#feedElapsed').textContent = fmtElapsed(Date.now() - last.getTime());
    let hint = 'Last at ' + fmtTime(last);
    if (localDateKey(last) !== localDateKey(new Date())) hint += ' · ' + shortDate(last);
    $('#feedLastAt').textContent = hint;
  }

  function renderFeedPresets() {
    const unit = state.profile.units.feed;
    const box = $('#feedPresets');
    box.textContent = '';
    (FEED_PRESETS[unit] || []).forEach((v) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'preset-btn';
      b.dataset.add = String(v);
      b.textContent = '+' + v + ' ' + unit;
      box.appendChild(b);
    });
    const clear = document.createElement('button');
    clear.type = 'button';
    clear.className = 'preset-btn';
    clear.dataset.clearAmount = '1';
    clear.textContent = 'Clear';
    box.appendChild(clear);
  }

  function renderFeedList() {
    renderTimeline($('#feedList'), 'feed', 'No feeding records yet. Add your first feed above.');
  }

  function feedSummary(e) {
    const unit = state.profile.units.feed;
    const parts = [FEED_METHODS[e.method] ? FEED_METHODS[e.method].label : e.method];
    if (e.durationMin) parts.push(e.durationMin + ' min');
    if (e.amountMl !== null && e.amountMl !== undefined) parts.push(fmtAmountFromMl(e.amountMl, unit));
    return parts.join(' · ');
  }

  function resetFeedForm() {
    const form = $('#feedForm');
    form.reset();
    editing.feed = null;
    $('#feedFormTitle').textContent = 'Add a feed';
    $('#feedSubmit').textContent = 'Save feed';
    $('#feedCancelEdit').hidden = true;
    setTimeNow($('#feedTime'));
    $('#feedDurationField').hidden = false;
    hideError($('#feedError'));
    updateFeedDurationVisibility();
  }

  function updateFeedDurationVisibility() {
    const m = radioValue('feedMethod');
    const hide = (m === 'expressed' || m === 'formula');
    $('#feedDurationField').hidden = hide;
  }

  function submitFeed(ev) {
    ev.preventDefault();
    const err = $('#feedError');
    hideError(err);

    const at = fromInputValue($('#feedTime').value);
    if (!at) return showError(err, 'Please choose a time.');

    const method = radioValue('feedMethod');
    if (!method) return showError(err, 'Choose a feeding type.');

    const unit = state.profile.units.feed;
    const bottleOnly = (method === 'expressed' || method === 'formula');
    const durRaw = bottleOnly ? '' : $('#feedDuration').value.trim();
    const amtRaw = $('#feedAmount').value.trim();

    const dur = durRaw === '' ? null : Number(durRaw);
    const amt = amtRaw === '' ? null : Number(amtRaw);

    if (dur !== null && (!Number.isFinite(dur) || dur < 0 || dur > 600)) {
      return showError(err, 'Duration should be between 0 and 600 minutes.');
    }
    const maxAmt = unit === 'oz' ? 170 : 5000;
    if (amt !== null && (!Number.isFinite(amt) || amt < 0 || amt > maxAmt)) {
      return showError(err, 'Enter a valid amount.');
    }

    if (bottleOnly) {
      if (!(amt > 0)) return showError(err, 'Enter an amount.');
    } else if (!(dur > 0) && !(amt > 0)) {
      return showError(err, 'Enter a duration, an amount, or both.');
    }

    const amountMl = (amt !== null && amt > 0) ? round2(unit === 'oz' ? amt * ML_PER_OZ : amt) : null;
    const durationMin = (dur !== null && dur > 0) ? Math.round(dur) : null;
    const note = $('#feedNote').value.trim().slice(0, 200);

    const wasEditing = editing.feed;
    if (wasEditing) {
      const e = state.entries.find((x) => x.id === wasEditing);
      if (e) {
        e.at = at.toISOString();
        e.method = method;
        e.durationMin = durationMin;
        e.amountMl = amountMl;
        e.note = note;
        e.updatedAt = new Date().toISOString();
      }
    } else {
      state.entries.push({
        id: uid(), kind: 'feed', at: at.toISOString(),
        method, durationMin, amountMl, note,
        createdAt: new Date().toISOString()
      });
    }

    resetFeedForm();
    commit();
    showToast(wasEditing ? 'Feed updated' : 'Feed saved');
  }

  /* ------------------------------------------------------------------------
   * Diapers
   * ---------------------------------------------------------------------- */

  function renderDiaper() {
    const todays = entriesOnDay('diaper', new Date());
    const counts = { wet: 0, dirty: 0, both: 0 };
    todays.forEach((e) => { counts[e.type] = (counts[e.type] || 0) + 1; });
    $('#diaperTodayTotal').textContent = String(todays.length);
    $('#diaperTodayBreakdown').textContent =
      'Wet ' + counts.wet + ' · Dirty ' + counts.dirty + ' · Both ' + counts.both;
    renderDiaperList();
  }

  function renderDiaperList() {
    renderTimeline($('#diaperList'), 'diaper', 'No diaper records yet. Add the first change above.');
  }

  function diaperSummary(e) {
    return DIAPER_KINDS[e.type] || e.type;
  }

  function resetDiaperForm() {
    $('#diaperForm').reset();
    editing.diaper = null;
    $('#diaperFormTitle').textContent = 'Add a diaper change';
    $('#diaperSubmit').textContent = 'Save diaper change';
    $('#diaperCancelEdit').hidden = true;
    setTimeNow($('#diaperTime'));
    hideError($('#diaperError'));
  }

  function submitDiaper(ev) {
    ev.preventDefault();
    const err = $('#diaperError');
    hideError(err);

    const at = fromInputValue($('#diaperTime').value);
    if (!at) return showError(err, 'Please choose a time.');

    const type = radioValue('diaperKind');
    if (!type) return showError(err, 'Choose a diaper type.');

    const tags = $$('input[name="diaperTags"]:checked').map((i) => i.value)
      .filter((t) => TAG_LABELS[t]);
    const note = $('#diaperNote').value.trim().slice(0, 200);

    const wasEditing = editing.diaper;
    if (wasEditing) {
      const e = state.entries.find((x) => x.id === wasEditing);
      if (e) {
        e.at = at.toISOString();
        e.type = type;
        e.tags = tags;
        e.note = note;
        e.updatedAt = new Date().toISOString();
      }
    } else {
      state.entries.push({
        id: uid(), kind: 'diaper', at: at.toISOString(),
        type, tags, note,
        createdAt: new Date().toISOString()
      });
    }

    resetDiaperForm();
    commit();
    showToast(wasEditing ? 'Diaper entry updated' : 'Diaper entry saved');
  }

  /* ------------------------------------------------------------------------
   * Weight / temperature
   * ---------------------------------------------------------------------- */

  function renderGrowth() {
    const units = state.profile.units;

    $('#weightGroupG').hidden = units.weight !== 'g';
    $('#weightGroupLb').hidden = units.weight !== 'lb+oz';
    $('#tempUnitLabel').textContent = units.temp;
    $('#tempValue').placeholder = units.temp === '°F' ? 'e.g. 98.2' : 'e.g. 36.8';

    const growth = state.entries.filter((e) => e.kind === 'growth');
    const weights = growth.filter((e) => e.weightG !== null && e.weightG !== undefined).sort(byAtDesc);
    const temps = growth.filter((e) => e.tempC !== null && e.tempC !== undefined).sort(byAtDesc);

    if (weights.length) {
      $('#growthLatestWeight').textContent = fmtWeight(weights[0].weightG, units.weight);
      $('#growthLatestWeightHint').textContent = shortDateTime(weights[0].at);
    } else {
      $('#growthLatestWeight').textContent = '—';
      $('#growthLatestWeightHint').textContent = 'No entries yet';
    }

    if (temps.length) {
      $('#growthLatestTemp').textContent = fmtTemp(temps[0].tempC, units.temp);
      $('#growthLatestTempHint').textContent = shortDateTime(temps[0].at);
    } else {
      $('#growthLatestTemp').textContent = '—';
      $('#growthLatestTempHint').textContent = 'No entries yet';
    }

    renderGrowthList();
  }

  function renderGrowthList() {
    renderTimeline($('#growthList'), 'growth', 'No measurements yet. Add a weight or temperature above.');
  }

  function growthSummary(e) {
    const units = state.profile.units;
    const parts = [];
    if (e.weightG !== null && e.weightG !== undefined) parts.push('Weight ' + fmtWeight(e.weightG, units.weight));
    if (e.tempC !== null && e.tempC !== undefined) {
      let s = 'Temp ' + fmtTemp(e.tempC, units.temp);
      if (e.site && SITES[e.site]) s += ' · ' + SITES[e.site];
      parts.push(s);
    }
    return parts.join(' · ');
  }

  function resetGrowthForm() {
    $('#growthForm').reset();
    editing.growth = null;
    $('#growthFormTitle').textContent = 'Add a measurement';
    $('#growthSubmit').textContent = 'Save measurement';
    $('#growthCancelEdit').hidden = true;
    setTimeNow($('#growthTime'));
    hideError($('#growthError'));
  }

  function readWeightInputs(unit) {
    if (unit === 'g') {
      const raw = $('#weightG').value.trim();
      if (raw === '') return { ok: true, grams: null };
      const g = Number(raw);
      if (!Number.isFinite(g) || g <= 0 || g > 30000) return { ok: false };
      return { ok: true, grams: Math.round(g) };
    }
    const lbRaw = $('#weightLb').value.trim();
    const ozRaw = $('#weightOz').value.trim();
    if (lbRaw === '' && ozRaw === '') return { ok: true, grams: null };
    const lb = lbRaw === '' ? 0 : Number(lbRaw);
    const oz = ozRaw === '' ? 0 : Number(ozRaw);
    if (!Number.isFinite(lb) || !Number.isFinite(oz) || lb < 0 || oz < 0 || lb > 70 || oz > 32) {
      return { ok: false };
    }
    const grams = Math.round((lb * 16 + oz) * G_PER_OZ);
    if (grams > 30000) return { ok: false };
    return { ok: true, grams: grams > 0 ? grams : null };
  }

  function submitGrowth(ev) {
    ev.preventDefault();
    const err = $('#growthError');
    hideError(err);

    const at = fromInputValue($('#growthTime').value);
    if (!at) return showError(err, 'Please choose a time.');

    const units = state.profile.units;
    const w = readWeightInputs(units.weight);
    if (!w.ok) return showError(err, 'Enter a valid weight.');

    let tempC = null;
    const tempRaw = $('#tempValue').value.trim();
    if (tempRaw !== '') {
      const t = Number(tempRaw);
      const maxT = units.temp === '°F' ? 140 : 60;
      if (!Number.isFinite(t) || t <= 0 || t > maxT) return showError(err, 'Enter a valid temperature.');
      tempC = round2(units.temp === '°F' ? (t - 32) * 5 / 9 : t);
    }

    if (w.grams === null && tempC === null) {
      return showError(err, 'Enter a weight, a temperature, or both.');
    }

    const site = (tempC !== null && radioValue('growthSite')) || null;
    const note = $('#growthNote').value.trim().slice(0, 200);

    const wasEditing = editing.growth;
    if (wasEditing) {
      const e = state.entries.find((x) => x.id === wasEditing);
      if (e) {
        e.at = at.toISOString();
        e.weightG = w.grams;
        e.tempC = tempC;
        e.site = site;
        e.note = note;
        e.updatedAt = new Date().toISOString();
      }
    } else {
      state.entries.push({
        id: uid(), kind: 'growth', at: at.toISOString(),
        weightG: w.grams, tempC, site, note,
        createdAt: new Date().toISOString()
      });
    }

    resetGrowthForm();
    commit();
    showToast(wasEditing ? 'Measurement updated' : 'Measurement saved');
  }

  /* ------------------------------------------------------------------------
   * Timeline (shared)
   * ---------------------------------------------------------------------- */

  function summarizeEntry(e) {
    if (e.kind === 'feed') return feedSummary(e);
    if (e.kind === 'diaper') return diaperSummary(e);
    return growthSummary(e);
  }

  function entryTagLabels(e) {
    if (e.kind !== 'diaper' || !Array.isArray(e.tags)) return [];
    return e.tags.map((t) => TAG_LABELS[t]).filter(Boolean);
  }

  function kindNoun(kind) {
    if (kind === 'feed') return 'feeding';
    if (kind === 'diaper') return 'diaper';
    return 'measurement';
  }

  function renderTimeline(container, kind, emptyText) {
    container.textContent = '';
    const items = state.entries.filter((e) => e.kind === kind).sort(byAtDesc);
    if (!items.length) {
      const p = document.createElement('p');
      p.className = 'empty';
      p.textContent = emptyText;
      container.appendChild(p);
      return;
    }

    const groups = [];
    for (const e of items) {
      const key = localDateKey(e.at);
      let g = groups[groups.length - 1];
      if (!g || g.key !== key) {
        g = { key, date: new Date(e.at), items: [] };
        groups.push(g);
      }
      g.items.push(e);
    }

    for (const g of groups) {
      const head = document.createElement('p');
      head.className = 'tl-day-head';
      head.textContent = dayHeadLabel(g.date);
      container.appendChild(head);

      const ul = document.createElement('ul');
      ul.className = 'entry-list';
      for (const e of g.items) ul.appendChild(buildEntryRow(e));
      container.appendChild(ul);
    }
  }

  function buildEntryRow(e) {
    const li = document.createElement('li');
    li.className = 'entry';
    li.dataset.id = e.id;
    li.dataset.kind = e.kind;

    const time = document.createElement('div');
    time.className = 'entry-time';
    time.textContent = fmtTime(e.at);

    const body = document.createElement('div');
    body.className = 'entry-body';

    const main = document.createElement('p');
    main.className = 'entry-main';
    main.textContent = summarizeEntry(e);
    body.appendChild(main);

    if (e.note) {
      const sub = document.createElement('p');
      sub.className = 'entry-sub';
      sub.textContent = e.note;
      body.appendChild(sub);
    }

    const tags = entryTagLabels(e);
    if (tags.length) {
      const row = document.createElement('div');
      row.className = 'tag-row';
      tags.forEach((t) => {
        const span = document.createElement('span');
        span.className = 'tag';
        span.textContent = t;
        row.appendChild(span);
      });
      body.appendChild(row);
    }

    const actions = document.createElement('div');
    actions.className = 'entry-actions';

    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.className = 'icon-btn sm';
    editBtn.dataset.action = 'edit';
    editBtn.setAttribute('aria-label', 'Edit ' + kindNoun(e.kind) + ' entry at ' + fmtTime(e.at));
    editBtn.innerHTML = ICON_EDIT;

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'icon-btn sm danger-ico';
    delBtn.dataset.action = 'delete';
    delBtn.setAttribute('aria-label', 'Delete ' + kindNoun(e.kind) + ' entry at ' + fmtTime(e.at));
    delBtn.innerHTML = ICON_TRASH;

    actions.appendChild(editBtn);
    actions.appendChild(delBtn);

    li.appendChild(time);
    li.appendChild(body);
    li.appendChild(actions);
    return li;
  }

  function startEdit(kind, id) {
    const e = state.entries.find((x) => x.id === id);
    if (!e) return;
    const units = state.profile.units;

    if (kind === 'feed') {
      editing.feed = id;
      $('#feedFormTitle').textContent = 'Edit feed';
      $('#feedSubmit').textContent = 'Save changes';
      $('#feedCancelEdit').hidden = false;
      $('#feedTime').value = toInputValue(new Date(e.at));
      $('#feedTime').dataset.auto = '0';
      setRadio('feedMethod', e.method);
      $('#feedDuration').value = (e.durationMin === null || e.durationMin === undefined) ? '' : String(e.durationMin);
      if (e.amountMl === null || e.amountMl === undefined) {
        $('#feedAmount').value = '';
      } else {
        const v = units.feed === 'oz' ? e.amountMl / ML_PER_OZ : e.amountMl;
        $('#feedAmount').value = String(round1(v));
      }
      $('#feedNote').value = e.note || '';
      updateFeedDurationVisibility();
      hideError($('#feedError'));
      scrollToEl('#feedForm');
      return;
    }

    if (kind === 'diaper') {
      editing.diaper = id;
      $('#diaperFormTitle').textContent = 'Edit diaper change';
      $('#diaperSubmit').textContent = 'Save changes';
      $('#diaperCancelEdit').hidden = false;
      $('#diaperTime').value = toInputValue(new Date(e.at));
      $('#diaperTime').dataset.auto = '0';
      setRadio('diaperKind', e.type);
      const tagSet = new Set(e.tags || []);
      $$('input[name="diaperTags"]').forEach((inp) => { inp.checked = tagSet.has(inp.value); });
      $('#diaperNote').value = e.note || '';
      hideError($('#diaperError'));
      scrollToEl('#diaperForm');
      return;
    }

    editing.growth = id;
    $('#growthFormTitle').textContent = 'Edit measurement';
    $('#growthSubmit').textContent = 'Save changes';
    $('#growthCancelEdit').hidden = false;
    $('#growthTime').value = toInputValue(new Date(e.at));
    $('#growthTime').dataset.auto = '0';

    if (units.weight === 'g') {
      $('#weightG').value = (e.weightG === null || e.weightG === undefined) ? '' : String(round1(e.weightG));
      $('#weightLb').value = '';
      $('#weightOz').value = '';
    } else {
      $('#weightG').value = '';
      if (e.weightG === null || e.weightG === undefined) {
        $('#weightLb').value = '';
        $('#weightOz').value = '';
      } else {
        const totalOz = e.weightG / G_PER_OZ;
        let lb = Math.floor(totalOz / 16);
        let oz = round1(totalOz - lb * 16);
        if (oz >= 16) { lb += 1; oz = 0; }
        $('#weightLb').value = String(lb);
        $('#weightOz').value = String(oz);
      }
    }

    if (e.tempC === null || e.tempC === undefined) {
      $('#tempValue').value = '';
    } else {
      const v = units.temp === '°F' ? e.tempC * 9 / 5 + 32 : e.tempC;
      $('#tempValue').value = String(round1(v));
    }
    setRadio('growthSite', e.site || '');
    $('#growthNote').value = e.note || '';
    hideError($('#growthError'));
    scrollToEl('#growthForm');
  }

  function resetFormFor(kind) {
    if (kind === 'feed') resetFeedForm();
    else if (kind === 'diaper') resetDiaperForm();
    else resetGrowthForm();
  }

  function resetAllForms() {
    resetFeedForm();
    resetDiaperForm();
    resetGrowthForm();
  }

  function scrollToEl(sel) {
    const el = $(sel);
    if (el) el.scrollIntoView({ block: 'start' });
  }

  let lastDeleted = null;

  function deleteEntry(kind, id) {
    const idx = state.entries.findIndex((e) => e.id === id);
    if (idx < 0) return;
    const [entry] = state.entries.splice(idx, 1);
    lastDeleted = { entry, index: idx };
    if (editing[kind] === id) resetFormFor(kind);
    commit();
    const label = kind === 'feed' ? 'Feeding entry' : (kind === 'diaper' ? 'Diaper entry' : 'Measurement');
    showToast(label + ' deleted', { actionLabel: 'Undo', duration: 7000, onAction: undoDelete });
  }

  function undoDelete() {
    if (!lastDeleted) return;
    const { entry, index } = lastDeleted;
    lastDeleted = null;
    if (!state.entries.some((e) => e.id === entry.id)) {
      const i = Math.max(0, Math.min(index, state.entries.length));
      state.entries.splice(i, 0, entry);
    }
    commit();
    showToast('Entry restored');
  }

  /* ------------------------------------------------------------------------
   * 7-day report
   * ---------------------------------------------------------------------- */

  function computeReport() {
    const today = startOfDay(new Date());
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const day = addDays(today, -i);
      days.push({
        day, key: localDateKey(day),
        feeds: 0, feedMl: 0, breastMin: 0,
        wet: 0, dirty: 0, both: 0,
        weightG: null, tempC: null, weightAt: null, tempAt: null
      });
    }
    const byKey = new Map(days.map((d) => [d.key, d]));
    let inPeriod = 0;

    for (const e of state.entries) {
      const d = byKey.get(localDateKey(e.at));
      if (!d) continue;
      inPeriod++;
      if (e.kind === 'feed') {
        d.feeds += 1;
        if (e.amountMl) d.feedMl += e.amountMl;
        if (e.durationMin && FEED_METHODS[e.method] && FEED_METHODS[e.method].breast) {
          d.breastMin += e.durationMin;
        }
      } else if (e.kind === 'diaper') {
        if (Object.prototype.hasOwnProperty.call(DIAPER_KINDS, e.type)) d[e.type] += 1;
      } else if (e.kind === 'growth') {
        const t = new Date(e.at).getTime();
        if (e.weightG !== null && e.weightG !== undefined && (d.weightAt === null || t >= d.weightAt)) {
          d.weightG = e.weightG; d.weightAt = t;
        }
        if (e.tempC !== null && e.tempC !== undefined && (d.tempAt === null || t >= d.tempAt)) {
          d.tempC = e.tempC; d.tempAt = t;
        }
      }
    }
    return { days, inPeriod };
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
  }

  function fmtPeriod(first, last) {
    const m1 = first.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const m2 = last.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    if (first.getFullYear() === last.getFullYear()) return m1 + ' – ' + m2;
    const y1 = first.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    return y1 + ' – ' + m2;
  }

  function renderReport() {
    const units = state.profile.units;
    const { days, inPeriod } = computeReport();
    const first = days[0].day;
    const last = days[6].day;

    $('#reportMeta').textContent =
      'Baby: ' + babyName() +
      ' · Period: ' + fmtPeriod(first, last) + ' (7 days)' +
      ' · Units: ' + units.feed + ', ' + (units.weight === 'lb+oz' ? 'lb + oz' : 'g') + ', ' + units.temp;

    const totals = { feedMl: 0, feeds: 0, breastMin: 0, wet: 0, dirty: 0, both: 0 };
    days.forEach((d) => {
      totals.feedMl += d.feedMl;
      totals.feeds += d.feeds;
      totals.breastMin += d.breastMin;
      totals.wet += d.wet;
      totals.dirty += d.dirty;
      totals.both += d.both;
    });

    const latestWeight = days.slice().reverse().find((d) => d.weightG !== null);
    const latestTemp = days.slice().reverse().find((d) => d.tempC !== null);
    const diaperTotal = totals.wet + totals.dirty + totals.both;

    renderReportSummary([
      { label: 'Total feeding volume', value: fmtAmountFromMl(totals.feedMl, units.feed) },
      { label: 'Feeding records', value: String(totals.feeds) },
      { label: 'Breastfeeding time', value: totals.breastMin + ' min' },
      { label: 'Diaper changes', value: diaperTotal + ' (Wet ' + totals.wet + ' · Dirty ' + totals.dirty + ' · Both ' + totals.both + ')' },
      { label: 'Latest weight (in period)', value: latestWeight ? fmtWeight(latestWeight.weightG, units.weight) : '—' },
      { label: 'Latest temp (in period)', value: latestTemp ? fmtTemp(latestTemp.tempC, units.temp) : '—' }
    ]);

    renderReportTable(days, units);
    renderCharts(days, units);

    $('#reportBasis').textContent =
      'Records entered by the caregiver on this device (local storage only). ' +
      inPeriod + (inPeriod === 1 ? ' record' : ' records') + ' in the last 7 days. ' +
      'Display units: ' + units.feed + ' (feeding volume), ' +
      (units.weight === 'lb+oz' ? 'lb + oz' : 'g') + ' (weight), ' + units.temp + ' (temperature).';

    $('#reportPrintedAt').textContent = 'Generated ' + new Date().toLocaleString('en-US', {
      month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit'
    });
  }

  function renderReportSummary(items) {
    const box = $('#reportSummary');
    box.textContent = '';
    items.forEach((it) => {
      const div = document.createElement('div');
      div.className = 'rs-item';
      const l = document.createElement('span');
      l.className = 'rs-label';
      l.textContent = it.label;
      const v = document.createElement('span');
      v.className = 'rs-value';
      v.textContent = it.value;
      div.appendChild(l);
      div.appendChild(v);
      box.appendChild(div);
    });
  }

  function renderReportTable(days, units) {
    const weightUnit = units.weight === 'lb+oz' ? 'lb + oz' : 'g';
    const todayKey = localDateKey(new Date());
    const cols = ['Date', 'Feeds', 'Intake (' + units.feed + ')', 'Breast (min)', 'Wet', 'Dirty', 'Both',
      'Weight (' + weightUnit + ')', 'Temp (' + units.temp + ')'];

    let html = '<thead><tr>' + cols.map((c) => '<th scope="col">' + esc(c) + '</th>').join('') + '</tr></thead><tbody>';

    for (const d of days) {
      const isToday = d.key === todayKey;
      const dateLabel = d.day.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }) +
        (isToday ? ' · Today' : '');
      const intake = d.feedMl > 0 ? esc(fmtAmountFromMl(d.feedMl, units.feed)) : '<span class="dash">—</span>';
      const weight = d.weightG !== null ? esc(fmtWeight(d.weightG, units.weight)) : '<span class="dash">—</span>';
      const temp = d.tempC !== null ? esc(fmtTemp(d.tempC, units.temp)) : '<span class="dash">—</span>';

      html += '<tr' + (isToday ? ' class="is-today"' : '') + '>' +
        '<td class="date-cell" data-label="Date">' + esc(dateLabel) + '</td>' +
        '<td data-label="Feeds">' + d.feeds + '</td>' +
        '<td data-label="Intake">' + intake + '</td>' +
        '<td data-label="Breast (min)">' + d.breastMin + '</td>' +
        '<td data-label="Wet">' + d.wet + '</td>' +
        '<td data-label="Dirty">' + d.dirty + '</td>' +
        '<td data-label="Both">' + d.both + '</td>' +
        '<td data-label="Weight">' + weight + '</td>' +
        '<td data-label="Temp">' + temp + '</td>' +
        '</tr>';
    }
    html += '</tbody>';

    const table = $('#reportTable');
    table.setAttribute('aria-label', 'Daily totals for the last 7 days');
    table.innerHTML = html;
  }

  /* ------------------------------------------------------------------------
   * Inline SVG charts (offline, no libraries, no threshold lines)
   * ---------------------------------------------------------------------- */

  const SVG_NS = 'http://www.w3.org/2000/svg';

  function svgNode(name, attrs) {
    const el = document.createElementNS(SVG_NS, name);
    if (attrs) {
      Object.keys(attrs).forEach((k) => el.setAttribute(k, attrs[k]));
    }
    return el;
  }

  function svgText(x, y, str, cls, anchor) {
    const t = svgNode('text', { x: Number(x).toFixed(1), y: Number(y).toFixed(1), 'class': cls, 'text-anchor': anchor || 'middle' });
    t.textContent = str;
    return t;
  }

  function newChartSvg(width, height, ariaLabel) {
    const svg = svgNode('svg', {
      viewBox: '0 0 ' + width + ' ' + height,
      role: 'img',
      'aria-label': ariaLabel,
      preserveAspectRatio: 'xMidYMid meet'
    });
    const title = svgNode('title');
    title.textContent = ariaLabel;
    svg.appendChild(title);
    return svg;
  }

  function niceCeil(v) {
    if (v <= 0) return 1;
    const exp = Math.floor(Math.log10(v));
    const base = Math.pow(10, exp);
    const f = v / base;
    let nf;
    if (f <= 1) nf = 1;
    else if (f <= 2) nf = 2;
    else if (f <= 2.5) nf = 2.5;
    else if (f <= 5) nf = 5;
    else nf = 10;
    return nf * base;
  }

  // Round a step to a tidy 1 / 2 / 2.5 / 5 / 10 multiple (used for line-chart axes).
  function niceStep(raw) {
    if (!(raw > 0)) return 1;
    const exp = Math.floor(Math.log10(raw));
    const base = Math.pow(10, exp);
    const f = raw / base;
    let nf;
    if (f <= 1) nf = 1;
    else if (f <= 2) nf = 2;
    else if (f <= 2.5) nf = 2.5;
    else if (f <= 5) nf = 5;
    else nf = 10;
    return nf * base;
  }

  function dayTick(d) {
    const dt = new Date(d);
    return (dt.getMonth() + 1) + '/' + dt.getDate();
  }

  function dayLong(d) {
    return new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }

  function setChart(container, svgOrNull, emptyText) {
    container.textContent = '';
    if (svgOrNull) {
      container.appendChild(svgOrNull);
    } else {
      const p = document.createElement('p');
      p.className = 'chart-empty';
      p.textContent = emptyText;
      container.appendChild(p);
    }
  }

  function buildBarChart(opts) {
    const W = 340, H = 190;
    const padL = 40, padR = 10, padT = 20, padB = 26;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const vals = opts.days.map(opts.valueOf);
    const maxV = Math.max.apply(null, vals.concat([0]));
    if (maxV <= 0) return null;
    const top = niceCeil(maxV);
    const svg = newChartSvg(W, H, opts.aria);

    for (let i = 0; i <= 2; i++) {
      const y = padT + plotH * (1 - i / 2);
      svg.appendChild(svgNode('line', {
        x1: padL, y1: y.toFixed(1), x2: W - padR, y2: y.toFixed(1),
        'class': i === 0 ? 'c-baseline' : 'c-grid'
      }));
      svg.appendChild(svgText(padL - 6, y + 3.5, opts.axisFmt(top * i / 2), 'c-axis-text', 'end'));
    }

    const slot = plotW / opts.days.length;
    const barW = Math.min(24, slot * 0.56);

    opts.days.forEach((d, i) => {
      const v = vals[i];
      if (v > 0) {
        const h = Math.max(2, plotH * (v / top));
        const x = padL + slot * i + (slot - barW) / 2;
        const y = padT + plotH - h;
        svg.appendChild(svgNode('rect', {
          x: x.toFixed(1), y: y.toFixed(1), width: barW.toFixed(1), height: h.toFixed(1),
          rx: 3, 'class': opts.colorClass
        }));
        svg.appendChild(svgText(x + barW / 2, y - 4, opts.valFmt(v), 'c-label-text', 'middle'));
      }
      svg.appendChild(svgText(padL + slot * (i + 0.5), H - 8, dayTick(d.day), 'c-axis-text', 'middle'));
    });

    return svg;
  }

  function buildDiaperChart(days, aria) {
    const W = 340, H = 190;
    const padL = 30, padR = 10, padT = 20, padB = 26;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const totals = days.map((d) => d.wet + d.dirty + d.both);
    const maxV = Math.max.apply(null, totals.concat([0]));
    if (maxV <= 0) return null;
    const top = Math.max(4, niceCeil(maxV));
    const svg = newChartSvg(W, H, aria);

    for (let i = 0; i <= 2; i++) {
      const y = padT + plotH * (1 - i / 2);
      svg.appendChild(svgNode('line', {
        x1: padL, y1: y.toFixed(1), x2: W - padR, y2: y.toFixed(1),
        'class': i === 0 ? 'c-baseline' : 'c-grid'
      }));
      svg.appendChild(svgText(padL - 6, y + 3.5, String(Math.round(top * i / 2)), 'c-axis-text', 'end'));
    }

    const slot = plotW / days.length;
    const barW = Math.min(24, slot * 0.56);
    const segments = [['wet', 'c-wet'], ['dirty', 'c-dirty'], ['both', 'c-both']];

    days.forEach((d, i) => {
      const x = padL + slot * i + (slot - barW) / 2;
      let cursor = padT + plotH;
      segments.forEach((seg) => {
        const v = d[seg[0]];
        if (v > 0) {
          const h = plotH * (v / top);
          cursor -= h;
          svg.appendChild(svgNode('rect', {
            x: x.toFixed(1), y: cursor.toFixed(1), width: barW.toFixed(1), height: h.toFixed(1),
            'class': seg[1], stroke: '#FFFFFF', 'stroke-width': '0.6'
          }));
        }
      });
      if (totals[i] > 0) {
        svg.appendChild(svgText(x + barW / 2, cursor - 4, String(totals[i]), 'c-label-text', 'middle'));
      }
      svg.appendChild(svgText(padL + slot * (i + 0.5), H - 8, dayTick(d.day), 'c-axis-text', 'middle'));
    });

    return svg;
  }

  function buildLineChart(opts) {
    const W = 340, H = 190;
    const padL = 44, padR = 12, padT = 22, padB = 26;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const pts = [];
    opts.days.forEach((d, i) => {
      const v = opts.valueOf(d);
      if (v !== null && v !== undefined && Number.isFinite(v)) pts.push([i, v]);
    });
    if (!pts.length) return null;

    let dataMin = Math.min.apply(null, pts.map((p) => p[1]));
    let dataMax = Math.max.apply(null, pts.map((p) => p[1]));
    // Tidy, padded axis bounds (no clinical or threshold meaning — just scale).
    const rawStep = (dataMax - dataMin) > 0
      ? (dataMax - dataMin) / 2
      : Math.max(Math.abs(dataMax) * 0.02, 0.5);
    const step = niceStep(rawStep);
    let minV = Math.floor(dataMin / step + 1e-9) * step;
    let maxV = Math.ceil(dataMax / step - 1e-9) * step;
    if (maxV - minV < 2 * step) maxV = minV + 2 * step;

    const slot = plotW / opts.days.length;
    const xOf = (i) => padL + slot * (i + 0.5);
    const yOf = (v) => padT + plotH * (1 - (v - minV) / (maxV - minV));

    const svg = newChartSvg(W, H, opts.aria);

    for (let i = 0; i < 3; i++) {
      const v = minV + (maxV - minV) * i / 2;
      const y = yOf(v);
      svg.appendChild(svgNode('line', {
        x1: padL, y1: y.toFixed(1), x2: W - padR, y2: y.toFixed(1),
        'class': i === 0 ? 'c-baseline' : 'c-grid'
      }));
      svg.appendChild(svgText(padL - 6, y + 3.5, opts.axisFmt(v), 'c-axis-text', 'end'));
    }

    opts.days.forEach((d, i) => {
      svg.appendChild(svgText(xOf(i), H - 8, dayTick(d.day), 'c-axis-text', 'middle'));
    });

    if (pts.length > 1) {
      const coords = pts.map((p) => xOf(p[0]).toFixed(1) + ',' + yOf(p[1]).toFixed(1)).join(' ');
      svg.appendChild(svgNode('polyline', { points: coords, 'class': opts.lineClass }));
    }

    pts.forEach((p) => {
      const cx = xOf(p[0]);
      const cy = yOf(p[1]);
      svg.appendChild(svgNode('circle', { cx: cx.toFixed(1), cy: cy.toFixed(1), r: 3.4, 'class': opts.dotClass }));
      svg.appendChild(svgText(cx, cy - 8, opts.valFmt(p[1]), 'c-label-text', 'middle'));
    });

    return svg;
  }

  function renderCharts(days, units) {
    $('#capFeedUnit').textContent = '(' + units.feed + ')';
    $('#capWeightUnit').textContent = '(' + (units.weight === 'lb+oz' ? 'lb' : 'g') + ')';
    $('#capTempUnit').textContent = '(' + units.temp + ')';

    const feedAxis = (ml) => units.feed === 'oz' ? trim1(ml / ML_PER_OZ) : fmtInt(ml);
    const weightAxis = (g) => units.weight === 'lb+oz' ? trim1(g / G_PER_LB) : fmtInt(g);
    const tempAxis = (c) => units.temp === '°F' ? (c * 9 / 5 + 32).toFixed(1) : Number(c).toFixed(1);

    // 1) Daily feeding volume
    const feedAria = 'Daily feeding volume in ' + units.feed + '. ' + days.map((d) =>
      dayLong(d.day) + ': ' + (d.feedMl > 0 ? feedAxis(d.feedMl) + ' ' + units.feed : 'none')).join('; ');
    setChart(
      $('#chartFeed'),
      buildBarChart({
        days, valueOf: (d) => d.feedMl, colorClass: 'c-bar-feed',
        axisFmt: feedAxis, valFmt: feedAxis, aria: feedAria
      }),
      'No feeding amounts recorded in the last 7 days.'
    );

    // 2) Daily diaper changes (stacked: wet / dirty / both)
    const diaperAria = 'Daily diaper changes. ' + days.map((d) =>
      dayLong(d.day) + ': wet ' + d.wet + ', dirty ' + d.dirty + ', both ' + d.both).join('; ');
    setChart($('#chartDiaper'), buildDiaperChart(days, diaperAria), 'No diapers recorded in the last 7 days.');

    // 3) Weight trend
    const weightAria = 'Weight trend. ' + days.map((d) =>
      dayLong(d.day) + ': ' + (d.weightG !== null ? weightAxis(d.weightG) + ' ' + (units.weight === 'lb+oz' ? 'lb' : 'g') : 'none')).join('; ');
    setChart(
      $('#chartWeight'),
      buildLineChart({
        days, valueOf: (d) => d.weightG,
        lineClass: 'c-line-weight', dotClass: 'c-dot-weight',
        axisFmt: weightAxis, valFmt: weightAxis, aria: weightAria
      }),
      'No weights recorded in the last 7 days.'
    );

    // 4) Temperature trend
    const tempAria = 'Temperature trend. ' + days.map((d) =>
      dayLong(d.day) + ': ' + (d.tempC !== null ? tempAxis(d.tempC) + ' ' + units.temp : 'none')).join('; ');
    setChart(
      $('#chartTemp'),
      buildLineChart({
        days, valueOf: (d) => d.tempC,
        lineClass: 'c-line-temp', dotClass: 'c-dot-temp',
        axisFmt: tempAxis, valFmt: tempAxis, aria: tempAria
      }),
      'No temperatures recorded in the last 7 days.'
    );
  }

  /* ------------------------------------------------------------------------
   * Toast
   * ---------------------------------------------------------------------- */

  let toastTimer = null;
  let toastActionHandler = null;

  function showToast(message, opts) {
    opts = opts || {};
    const box = $('#toast');
    const msg = $('#toastMessage');
    const act = $('#toastAction');
    clearTimeout(toastTimer);
    msg.textContent = message;
    toastActionHandler = opts.onAction || null;
    if (opts.actionLabel && toastActionHandler) {
      act.textContent = opts.actionLabel;
      act.hidden = false;
    } else {
      act.hidden = true;
      act.textContent = '';
    }
    box.hidden = false;
    toastTimer = setTimeout(() => {
      box.hidden = true;
      toastActionHandler = null;
    }, opts.duration || 4500);
  }

  /* ------------------------------------------------------------------------
   * Modals
   * ---------------------------------------------------------------------- */

  let lastFocused = null;
  const modalStack = [];

  function openModal(id) {
    const m = document.getElementById(id);
    if (!m || !m.hidden) return;
    if (!modalStack.length) lastFocused = document.activeElement;
    m.hidden = false;
    modalStack.push(id);
    document.body.classList.add('modal-open');
    const first = m.querySelector('input:not([type="hidden"]):not([type="file"]), button, select, textarea, [href]');
    if (first) {
      setTimeout(() => {
        try { first.focus({ preventScroll: true }); } catch (err) { /* noop */ }
      }, 30);
    }
  }

  function closeModal(id) {
    const m = document.getElementById(id);
    if (!m || m.hidden) return;
    m.hidden = true;
    const i = modalStack.indexOf(id);
    if (i >= 0) modalStack.splice(i, 1);
    if (!modalStack.length) {
      document.body.classList.remove('modal-open');
      if (lastFocused && document.contains(lastFocused)) {
        try { lastFocused.focus({ preventScroll: true }); } catch (err) { /* noop */ }
      }
    }
  }

  function onModalDismissed(id) {
    if (id === 'modalOnboard') finishOnboarding();
  }

  function finishOnboarding() {
    if (!state.onboarded) {
      state.onboarded = true;
      saveState();
    }
  }

  let confirmCallback = null;

  function confirmDialog(cfg) {
    confirmCallback = cfg.onConfirm || null;
    $('#confirmTitle').textContent = cfg.title || 'Are you sure?';
    $('#confirmMessage').textContent = cfg.message || '';
    $('#confirmOk').textContent = cfg.confirmLabel || 'Confirm';
    $('#confirmCancel').textContent = cfg.cancelLabel || 'Cancel';
    $('#confirmOk').className = 'btn ' + (cfg.danger === false ? 'primary' : 'danger');
    openModal('modalConfirm');
    setTimeout(() => { try { $('#confirmCancel').focus({ preventScroll: true }); } catch (err) { /* noop */ } }, 30);
  }

  /* ------------------------------------------------------------------------
   * Onboarding + settings
   * ---------------------------------------------------------------------- */

  function submitOnboard(ev) {
    ev.preventDefault();
    state.profile.babyName = $('#onboardName').value.trim().slice(0, 30);
    state.profile.units.feed = radioValue('onboardFeedUnit') || 'mL';
    state.profile.units.weight = radioValue('onboardWeightUnit') || 'g';
    state.profile.units.temp = radioValue('onboardTempUnit') || '°C';
    state.onboarded = true;
    saveState();
    renderAll();
    closeModal('modalOnboard');
    showToast('Welcome to HomeNICU');
  }

  function openSettings() {
    $('#setBabyName').value = state.profile.babyName;
    setRadio('setFeedUnit', state.profile.units.feed);
    setRadio('setWeightUnit', state.profile.units.weight);
    setRadio('setTempUnit', state.profile.units.temp);
    $('#importHint').textContent = '';
    renderDataSummary();
    openModal('modalSettings');
  }

  function submitSettings(ev) {
    ev.preventDefault();
    const prev = Object.assign({}, state.profile.units);
    const next = {
      feed: radioValue('setFeedUnit') || 'mL',
      weight: radioValue('setWeightUnit') || 'g',
      temp: radioValue('setTempUnit') || '°C'
    };
    const changed = prev.feed !== next.feed || prev.weight !== next.weight || prev.temp !== next.temp;

    state.profile.babyName = $('#setBabyName').value.trim().slice(0, 30);
    state.profile.units = next;
    state.onboarded = true;

    if (changed) resetAllForms();

    saveState();
    renderAll();
    closeModal('modalSettings');
    showToast('Settings saved');
  }

  /* ------------------------------------------------------------------------
   * Backup: JSON export / import, CSV export
   * ---------------------------------------------------------------------- */

  function buildBackup() {
    return {
      app: 'HomeNICU',
      format: 'homenicu-backup',
      version: 1,
      exportedAt: new Date().toISOString(),
      profile: {
        babyName: state.profile.babyName,
        units: Object.assign({}, state.profile.units)
      },
      entries: state.entries.map((e) => Object.assign({}, e, Array.isArray(e.tags) ? { tags: e.tags.slice() } : {}))
    };
  }

  function downloadText(filename, text, mime) {
    const blob = new Blob([text], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      URL.revokeObjectURL(url);
      if (a.parentNode) a.parentNode.removeChild(a);
    }, 1500);
  }

  function exportJson() {
    const backup = buildBackup();
    downloadText('homenicu-backup-' + localDateKey(new Date()) + '.json', JSON.stringify(backup, null, 2), 'application/json');
    showToast('JSON backup exported');
  }

  function csvEscape(v) {
    if (v === null || v === undefined) return '';
    const s = String(v);
    if (/[",\r\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  function buildCsv() {
    const header = [
      'id', 'kind', 'date_time', 'method', 'duration_min', 'amount_ml', 'amount_oz',
      'diaper_type', 'tags', 'weight_g', 'weight_lb', 'weight_oz', 'temp_c', 'temp_f', 'site', 'note'
    ];
    const rows = [header.join(',')];
    const sorted = state.entries.slice().sort(byAtAsc);

    for (const e of sorted) {
      const d = new Date(e.at);
      const dateTime = localDateKey(d) + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
      let weightLb = '', weightOz = '', amountOz = '', tempF = '';

      if (e.kind === 'feed' && e.amountMl !== null && e.amountMl !== undefined) {
        amountOz = round2(e.amountMl / ML_PER_OZ);
      }
      if (e.kind === 'growth' && e.weightG !== null && e.weightG !== undefined) {
        const totalOz = e.weightG / G_PER_OZ;
        let lb = Math.floor(totalOz / 16);
        let oz = round1(totalOz - lb * 16);
        if (oz >= 16) { lb += 1; oz = 0; }
        weightLb = lb;
        weightOz = oz;
      }
      if (e.kind === 'growth' && e.tempC !== null && e.tempC !== undefined) {
        tempF = round1(e.tempC * 9 / 5 + 32);
      }

      const row = [
        e.id, e.kind, dateTime,
        e.kind === 'feed' ? e.method : '',
        (e.kind === 'feed' && e.durationMin !== null && e.durationMin !== undefined) ? e.durationMin : '',
        (e.kind === 'feed' && e.amountMl !== null && e.amountMl !== undefined) ? round2(e.amountMl) : '',
        amountOz,
        e.kind === 'diaper' ? e.type : '',
        e.kind === 'diaper' ? (e.tags || []).join(';') : '',
        (e.kind === 'growth' && e.weightG !== null && e.weightG !== undefined) ? round1(e.weightG) : '',
        weightLb, weightOz,
        (e.kind === 'growth' && e.tempC !== null && e.tempC !== undefined) ? round2(e.tempC) : '',
        tempF,
        e.kind === 'growth' ? (e.site || '') : '',
        e.note || ''
      ];
      rows.push(row.map(csvEscape).join(','));
    }
    return '\uFEFF' + rows.join('\r\n') + '\r\n';
  }

  function exportCsv() {
    downloadText('homenicu-log-' + localDateKey(new Date()) + '.csv', buildCsv(), 'text/csv;charset=utf-8');
    showToast('CSV exported');
  }

  function handleImportFile(ev) {
    const input = ev.target;
    const file = input.files && input.files[0];
    if (!file) return;
    const hint = $('#importHint');
    hint.textContent = '';

    const reader = new FileReader();
    reader.onload = () => {
      let parsed;
      try {
        parsed = JSON.parse(String(reader.result));
      } catch (err) {
        hint.textContent = 'Could not import: the file is not valid JSON.';
        input.value = '';
        return;
      }
      if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.entries)) {
        hint.textContent = 'Could not import: this is not a HomeNICU JSON backup.';
        input.value = '';
        return;
      }
      const imported = sanitizeState({
        onboarded: true,
        profile: parsed.profile,
        entries: parsed.entries
      });
      if (parsed.entries.length > 0 && imported.entries.length === 0) {
        hint.textContent = 'Could not import: the backup contains no valid records.';
        input.value = '';
        return;
      }
      input.value = '';

      const fromN = imported.entries.length;
      const toN = state.entries.length;
      confirmDialog({
        title: 'Import backup?',
        message: 'The backup contains ' + fromN + (fromN === 1 ? ' record' : ' records') +
          '. Importing replaces the ' + toN + (toN === 1 ? ' record' : ' records') +
          ' currently on this device. Export a backup first if you want to keep the current data.',
        confirmLabel: 'Replace & import',
        cancelLabel: 'Cancel',
        danger: true,
        onConfirm: () => {
          state = imported;
          state.onboarded = true;
          resetAllForms();
          commit();
          $('#importHint').textContent = 'Imported ' + fromN + (fromN === 1 ? ' record' : ' records') + ' from backup.';
          showToast('Backup imported · ' + fromN + ' records');
        }
      });
    };
    reader.onerror = () => {
      hint.textContent = 'Could not read the file.';
      input.value = '';
    };
    reader.readAsText(file);
  }

  function handleResetClick() {
    const n = state.entries.length;
    confirmDialog({
      title: 'Delete all data?',
      message: 'You are about to delete all ' + n + (n === 1 ? ' record' : ' records') +
        ' and your settings stored on this device. Export a JSON backup first if you want to keep a copy.',
      confirmLabel: 'Continue',
      cancelLabel: 'Cancel',
      danger: true,
      onConfirm: () => {
        confirmDialog({
          title: 'Permanently delete everything?',
          message: 'This cannot be undone. Choose “Delete everything” to erase all records, the baby nickname and unit settings from this device.',
          confirmLabel: 'Delete everything',
          cancelLabel: 'Keep my data',
          danger: true,
          onConfirm: () => {
            state = defaultState();
            state.onboarded = true;
            resetAllForms();
            saveState();
            renderAll();
            closeModal('modalSettings');
            showToast('All data deleted');
          }
        });
      }
    });
  }

  /* ------------------------------------------------------------------------
   * Router
   * ---------------------------------------------------------------------- */

  let lastMainView = 'feed';

  function currentView() {
    const h = location.hash.replace(/^#/, '');
    return VIEWS.indexOf(h) >= 0 ? h : 'feed';
  }

  function setTimeNow(input) {
    input.value = toInputValue(new Date());
    input.dataset.auto = '1';
  }

  function refreshAutoTime(sel) {
    const el = $(sel);
    if (el && el.dataset.auto === '1') el.value = toInputValue(new Date());
  }

  function applyRoute() {
    const view = currentView();
    if (view !== 'report') lastMainView = view;

    VIEWS.forEach((v) => {
      const el = document.getElementById('view-' + v);
      if (el) el.hidden = (v !== view);
    });

    $$('.tab').forEach((t) => {
      if (t.dataset.tab === view) t.setAttribute('aria-current', 'page');
      else t.removeAttribute('aria-current');
    });

    document.body.dataset.view = view;
    $('#btnReport').setAttribute('aria-expanded', view === 'report' ? 'true' : 'false');

    if (view === 'feed' && !editing.feed) refreshAutoTime('#feedTime');
    if (view === 'diaper' && !editing.diaper) refreshAutoTime('#diaperTime');
    if (view === 'growth' && !editing.growth) refreshAutoTime('#growthTime');
    if (view === 'report') renderReport();

    window.scrollTo(0, 0);
  }

  /* ------------------------------------------------------------------------
   * Errors
   * ---------------------------------------------------------------------- */

  function showError(el, message) {
    el.textContent = message;
    el.hidden = false;
  }

  function hideError(el) {
    el.textContent = '';
    el.hidden = true;
  }

  /* ------------------------------------------------------------------------
   * Event binding
   * ---------------------------------------------------------------------- */

  function bindTimeline(container, kind) {
    container.addEventListener('click', (ev) => {
      const btn = ev.target.closest ? ev.target.closest('button[data-action]') : null;
      if (!btn) return;
      const li = btn.closest('.entry');
      if (!li) return;
      const id = li.dataset.id;
      if (btn.dataset.action === 'edit') startEdit(kind, id);
      else if (btn.dataset.action === 'delete') deleteEntry(kind, id);
    });
  }

  function bindEvents() {
    // Forms
    $('#feedForm').addEventListener('submit', submitFeed);
    $('#feedForm').addEventListener('change', (ev) => {
      if (ev.target && ev.target.name === 'feedMethod') updateFeedDurationVisibility();
    });
    $('#feedCancelEdit').addEventListener('click', resetFeedForm);
    $('#feedPresets').addEventListener('click', (ev) => {
      const btn = ev.target.closest('button');
      if (!btn) return;
      const field = $('#feedAmount');
      if (btn.dataset.clearAmount) {
        field.value = '';
        field.focus();
        return;
      }
      const add = Number(btn.dataset.add);
      if (!Number.isFinite(add)) return;
      const current = parseFloat(field.value) || 0;
      const next = Math.round((current + add) * 10) / 10;
      field.value = String(next);
      field.focus();
    });

    $('#diaperForm').addEventListener('submit', submitDiaper);
    $('#diaperCancelEdit').addEventListener('click', resetDiaperForm);

    $('#growthForm').addEventListener('submit', submitGrowth);
    $('#growthCancelEdit').addEventListener('click', resetGrowthForm);

    // Timelines
    bindTimeline($('#feedList'), 'feed');
    bindTimeline($('#diaperList'), 'diaper');
    bindTimeline($('#growthList'), 'growth');

    // Time inputs: once the user edits the time, stop auto-refreshing it
    ['#feedTime', '#diaperTime', '#growthTime'].forEach((sel) => {
      const el = $(sel);
      el.dataset.auto = '1';
      el.addEventListener('input', () => { el.dataset.auto = '0'; });
      el.addEventListener('change', () => { el.dataset.auto = '0'; });
    });

    // Header buttons
    $('#btnReport').addEventListener('click', () => { location.hash = '#report'; });
    $('#btnInfo').addEventListener('click', () => openModal('modalInfo'));
    $('#btnSettings').addEventListener('click', openSettings);
    $$('[data-open-info]').forEach((b) => b.addEventListener('click', () => openModal('modalInfo')));

    // Report
    $('#reportBack').addEventListener('click', () => { location.hash = '#' + lastMainView; });
    $('#reportPrint').addEventListener('click', () => { window.print(); });

    // Onboarding
    $('#onboardForm').addEventListener('submit', submitOnboard);

    // Settings
    $('#settingsForm').addEventListener('submit', submitSettings);
    $('#btnExportJson').addEventListener('click', exportJson);
    $('#btnExportCsv').addEventListener('click', exportCsv);
    $('#importFile').addEventListener('change', handleImportFile);
    $('#btnReset').addEventListener('click', handleResetClick);
    $('#settingsInfo').addEventListener('click', () => {
      closeModal('modalSettings');
      openModal('modalInfo');
    });

    // Confirm dialog
    $('#confirmOk').addEventListener('click', () => {
      const cb = confirmCallback;
      confirmCallback = null;
      closeModal('modalConfirm');
      if (cb) cb();
    });
    $('#confirmCancel').addEventListener('click', () => {
      confirmCallback = null;
      closeModal('modalConfirm');
    });

    // Toast action
    $('#toastAction').addEventListener('click', () => {
      const fn = toastActionHandler;
      toastActionHandler = null;
      $('#toast').hidden = true;
      clearTimeout(toastTimer);
      if (fn) fn();
    });

    // Modal dismiss: [data-close-modal], backdrop click, Escape, Tab trap
    document.addEventListener('click', (ev) => {
      const closer = ev.target.closest ? ev.target.closest('[data-close-modal]') : null;
      if (closer) {
        const id = closer.dataset.closeModal;
        closeModal(id);
        onModalDismissed(id);
        return;
      }
      if (ev.target && ev.target.classList && ev.target.classList.contains('modal-backdrop')) {
        const id = ev.target.id;
        closeModal(id);
        onModalDismissed(id);
      }
    });

    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && modalStack.length) {
        const id = modalStack[modalStack.length - 1];
        closeModal(id);
        onModalDismissed(id);
        return;
      }
      if (ev.key === 'Tab' && modalStack.length) {
        const top = document.getElementById(modalStack[modalStack.length - 1]);
        if (!top) return;
        const focusables = $$('button, [href], input:not([type="hidden"]):not([type="file"]), select, textarea', top)
          .filter((el) => !el.disabled && el.offsetParent !== null);
        if (!focusables.length) return;
        const firstEl = focusables[0];
        const lastEl = focusables[focusables.length - 1];
        if (ev.shiftKey && document.activeElement === firstEl) {
          ev.preventDefault();
          lastEl.focus();
        } else if (!ev.shiftKey && document.activeElement === lastEl) {
          ev.preventDefault();
          firstEl.focus();
        }
      }
    });

    window.addEventListener('hashchange', applyRoute);
  }

  /* ------------------------------------------------------------------------
   * Service worker + init
   * ---------------------------------------------------------------------- */

  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => { /* offline anyway */ });
    });
  }

  function init() {
    setTimeNow($('#feedTime'));
    setTimeNow($('#diaperTime'));
    setTimeNow($('#growthTime'));
    bindEvents();
    applyRoute();
    renderAll();
    if (!state.onboarded) openModal('modalOnboard');
    setInterval(() => {
      if (document.visibilityState === 'visible') updateFeedElapsed();
    }, 30000);
    registerServiceWorker();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
