/*
 * DomainFleet - domain-engine.js
 * Deterministic, pure-function risk engine for the $0 client-side prototype.
 *
 * MODE: SIMULATED / CLIENT-SIDE ONLY.
 * This engine never performs network lookups. It parses CSV rows that describe a
 * domain portfolio and evaluates transparent rules (grade thresholds + additive
 * points that sum to 100). Same input + same asOf date => same output, always.
 *
 * Works in a browser (window.DomainEngine) and in Node (module.exports).
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.DomainEngine = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var ENGINE_VERSION = '1.0.0';

  /* ------------------------------------------------------------------ *
   * Constants (single source of truth for the documented scoring model)
   * ------------------------------------------------------------------ */
  var THRESHOLDS = { criticalMax: 14, warningMax: 30, watchMax: 60 };

  var WEIGHTS = {
    expiry: 35,
    ssl: 25,
    spf: 15,
    dmarc: 15,
    dkim: 5,
    mx: 5
  };

  var BANDS = [
    { key: 'LOW', label: 'Low', min: 0, max: 14, class: 'low' },
    { key: 'MODERATE', label: 'Moderate', min: 15, max: 34, class: 'moderate' },
    { key: 'HIGH', label: 'High', min: 35, max: 59, class: 'high' },
    { key: 'SEVERE', label: 'Severe', min: 60, max: 100, class: 'severe' }
  ];

  var KNOWN_COLUMNS = [
    'domain', 'registrar', 'expires_on', 'ssl_expires_on', 'ssl_auto_renew',
    'spf', 'dmarc_policy', 'dmarc_rua', 'dmarc_pct', 'dkim', 'mx', 'notes'
  ];

  /* ------------------------------------------------------------------ *
   * Small utilities
   * ------------------------------------------------------------------ */
  function clamp(n, lo, hi) {
    if (n < lo) return lo;
    if (n > hi) return hi;
    return n;
  }

  function pad2(n) {
    return n < 10 ? '0' + n : '' + n;
  }

  function ymdFromUtcMs(ms) {
    var d = new Date(ms);
    return d.getUTCFullYear() + '-' + pad2(d.getUTCMonth() + 1) + '-' + pad2(d.getUTCDate());
  }

  /** Parse YYYY-MM-DD (optionally followed by a time part) into UTC ms, or null. */
  function parseYmd(value) {
    if (value === null || value === undefined) return null;
    var s = String(value).trim();
    if (!s) return null;
    var m = /^(\d{4})-(\d{1,2})-(\d{1,2})(?:[T\s].*)?$/.exec(s);
    if (!m) return null;
    var y = parseInt(m[1], 10), mo = parseInt(m[2], 10), d = parseInt(m[3], 10);
    var t = Date.UTC(y, mo - 1, d);
    var dt = new Date(t);
    if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== mo - 1 || dt.getUTCDate() !== d) return null;
    return t;
  }

  /** Normalise the as-of date (Date object, UTC ms, or YYYY-MM-DD string) to UTC ms at midnight. */
  function toAsOfUtc(asOf) {
    if (asOf instanceof Date) {
      if (isNaN(asOf.getTime())) throw new Error('Invalid asOf Date');
      return Date.UTC(asOf.getFullYear(), asOf.getMonth(), asOf.getDate());
    }
    if (typeof asOf === 'number') return asOf;
    var t = parseYmd(asOf);
    if (t === null) throw new Error('Invalid asOf date: ' + asOf);
    return t;
  }

  function normalizeAsOf(asOf) {
    return ymdFromUtcMs(toAsOfUtc(asOf));
  }

  /** Whole days from asOf to dateStr (negative = already past). null when unparseable. */
  function daysUntil(asOf, dateStr) {
    var t = parseYmd(dateStr);
    if (t === null) return null;
    return Math.round((t - toAsOfUtc(asOf)) / 86400000);
  }

  /** D-day grade: CRITICAL <=14d, WARNING <=30d, WATCH <=60d, OK >60d. Expired dates are CRITICAL. */
  function gradeFromDays(days) {
    if (days === null || days === undefined) return 'UNKNOWN';
    if (days <= THRESHOLDS.criticalMax) return 'CRITICAL';
    if (days <= THRESHOLDS.warningMax) return 'WARNING';
    if (days <= THRESHOLDS.watchMax) return 'WATCH';
    return 'OK';
  }

  function bandFromScore(score) {
    for (var i = 0; i < BANDS.length; i++) {
      if (score >= BANDS[i].min && score <= BANDS[i].max) return BANDS[i];
    }
    return BANDS[BANDS.length - 1];
  }

  /* ------------------------------------------------------------------ *
   * CSV parsing
   * ------------------------------------------------------------------ */
  /** RFC 4180-style tokenizer. Returns array of {fields: string[], line: number}. */
  function tokenizeCsv(text) {
    var s = String(text === null || text === undefined ? '' : text);
    if (s.charCodeAt(0) === 0xFEFF) s = s.slice(1); // strip BOM
    var rows = [];
    var field = '';
    var fields = [];
    var inQuotes = false;
    var line = 1;
    var rowStartLine = 1;
    var i = 0;
    var n = s.length;
    while (i < n) {
      var ch = s[i];
      if (inQuotes) {
        if (ch === '"') {
          if (s[i + 1] === '"') { field += '"'; i += 2; continue; }
          inQuotes = false; i++; continue;
        }
        if (ch === '\n') line++;
        field += ch; i++; continue;
      }
      if (ch === '"') {
        if (field.length === 0) { inQuotes = true; i++; continue; }
        field += ch; i++; continue;
      }
      if (ch === ',') { fields.push(field); field = ''; i++; continue; }
      if (ch === '\r') { i++; continue; }
      if (ch === '\n') {
        fields.push(field); field = '';
        rows.push({ fields: fields, line: rowStartLine });
        fields = [];
        line++;
        rowStartLine = line;
        i++;
        continue;
      }
      field += ch; i++;
    }
    // flush last row when the text does not end with a newline
    if (field.length > 0 || fields.length > 0) {
      fields.push(field);
      rows.push({ fields: fields, line: rowStartLine });
    }
    return rows;
  }

  function isBlankRow(row) {
    if (!row || !row.fields) return true;
    for (var i = 0; i < row.fields.length; i++) {
      if (String(row.fields[i]).trim() !== '') return false;
    }
    return true;
  }

  function normalizeHeaderName(h) {
    return String(h === null || h === undefined ? '' : h).trim().toLowerCase().replace(/\s+/g, '_');
  }

  function normalizeDomain(input) {
    if (input === null || input === undefined) return null;
    var s = String(input).trim().toLowerCase();
    if (!s) return null;
    s = s.replace(/^[a-z][a-z0-9+.-]*:\/\//, ''); // strip scheme
    s = s.split('/')[0].split('?')[0].split('#')[0]; // strip path/query
    s = s.replace(/:\d+$/, ''); // strip port
    s = s.replace(/\.$/, ''); // strip trailing root dot
    if (!s || s.length > 253) return null;
    var re = /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+(?:[a-z]{2,63}|xn--[a-z0-9-]{2,59})$/;
    if (!re.test(s)) return null;
    return s;
  }

  function normalizeBool(value) {
    if (value === null || value === undefined) return null;
    var s = String(value).trim().toLowerCase();
    if (s === '') return null;
    if (s === 'yes' || s === 'y' || s === 'true' || s === '1') return true;
    if (s === 'no' || s === 'n' || s === 'false' || s === '0') return false;
    return null;
  }

  function normalizeDkim(value) {
    var s = String(value === null || value === undefined ? '' : value).trim().toLowerCase();
    if (s === 'pass' || s === 'valid' || s === 'ok') return 'pass';
    if (s === 'fail' || s === 'invalid' || s === 'failed') return 'fail';
    if (s === 'none' || s === 'missing' || s === 'absent') return 'none';
    if (s === '') return 'none';
    return 'unknown';
  }

  function normalizeMx(value) {
    var s = String(value === null || value === undefined ? '' : value).trim().toLowerCase();
    if (s === 'yes' || s === 'y' || s === 'true' || s === '1') return 'yes';
    if (s === 'no' || s === 'n' || s === 'false' || s === '0') return 'no';
    return 'unknown';
  }

  /**
   * Parse a CSV text into normalized inventory records plus row-level errors/warnings.
   * Requires a `domain` column. Unknown columns are ignored.
   */
  function parseCsv(text) {
    var rows = tokenizeCsv(text).filter(function (r) { return !isBlankRow(r); });
    var errors = [];
    var warnings = [];
    var records = [];
    if (!rows.length) {
      return { ok: false, records: [], errors: [{ row: 0, field: 'csv', message: 'CSV is empty.' }], warnings: warnings, header: [], totalRows: 0 };
    }
    var header = rows[0].fields.map(normalizeHeaderName);
    var domainCol = header.indexOf('domain');
    if (domainCol === -1) {
      return {
        ok: false, records: [], warnings: warnings, header: header, totalRows: rows.length - 1,
        errors: [{ row: rows[0].line, field: 'header', message: 'Missing required "domain" column. The first row must be a header such as: ' + KNOWN_COLUMNS.join(',') }]
      };
    }
    var seen = Object.create(null);
    var dataRows = rows.slice(1);
    for (var r = 0; r < dataRows.length; r++) {
      var row = dataRows[r];
      var get = function (name) {
        var idx = header.indexOf(name);
        if (idx === -1) return '';
        return row.fields[idx] === undefined ? '' : String(row.fields[idx]).trim();
      };
      var rawDomain = row.fields[domainCol] === undefined ? '' : row.fields[domainCol];
      var domain = normalizeDomain(rawDomain);
      if (!domain) {
        errors.push({ row: row.line, field: 'domain', message: 'Invalid domain "' + String(rawDomain).slice(0, 80) + '". Expected a hostname such as acme.example.' });
        continue;
      }
      if (seen[domain]) {
        errors.push({ row: row.line, field: 'domain', message: 'Duplicate domain "' + domain + '" ignored (first occurrence on line ' + seen[domain] + ' wins).' });
        continue;
      }
      seen[domain] = row.line;

      var expiresOn = get('expires_on');
      if (expiresOn && parseYmd(expiresOn) === null) {
        warnings.push({ row: row.line, field: 'expires_on', message: 'Unparseable date "' + expiresOn + '" - treated as missing (YYYY-MM-DD expected).' });
        expiresOn = '';
      }
      var sslExpiresOn = get('ssl_expires_on');
      if (sslExpiresOn && parseYmd(sslExpiresOn) === null) {
        warnings.push({ row: row.line, field: 'ssl_expires_on', message: 'Unparseable date "' + sslExpiresOn + '" - treated as missing (YYYY-MM-DD expected).' });
        sslExpiresOn = '';
      }
      var pctRaw = get('dmarc_pct');
      var pct = null;
      if (pctRaw !== '') {
        var pctNum = Number(pctRaw);
        if (!isFinite(pctNum) || pctNum < 0 || pctNum > 100) {
          warnings.push({ row: row.line, field: 'dmarc_pct', message: 'dmarc_pct "' + pctRaw + '" must be 0-100 - ignored (defaults to 100).' });
        } else {
          pct = Math.round(pctNum);
        }
      }
      records.push({
        domain: domain,
        registrar: get('registrar').slice(0, 120),
        expires_on: expiresOn,
        ssl_expires_on: sslExpiresOn,
        ssl_auto_renew: normalizeBool(get('ssl_auto_renew')),
        spf: get('spf').slice(0, 512),
        dmarc_policy: get('dmarc_policy').toLowerCase().slice(0, 32),
        dmarc_rua: get('dmarc_rua').slice(0, 200),
        dmarc_pct: pct,
        dkim: normalizeDkim(get('dkim')),
        mx: normalizeMx(get('mx')),
        notes: get('notes').slice(0, 300)
      });
    }
    return {
      ok: records.length > 0,
      records: records,
      errors: errors,
      warnings: warnings,
      header: header,
      totalRows: dataRows.length
    };
  }

  /* ------------------------------------------------------------------ *
   * SPF (RFC 7208 rules, evaluated locally)
   * ------------------------------------------------------------------ */
  function parseSpf(record) {
    var rec = record === null || record === undefined ? '' : String(record).trim();
    var out = {
      record: rec,
      present: rec.length > 0,
      state: 'missing', // missing | valid | invalid
      lookups: 0,
      qualifier: 'none', // hardfail | softfail | neutral | pass_all | none | redirect
      issues: []
    };
    if (!rec) return out;
    var tokens = rec.split(/\s+/).filter(Boolean);
    var vCount = 0;
    for (var i = 0; i < tokens.length; i++) if (/^v=spf1$/i.test(tokens[i])) vCount++;
    if (!/^v=spf1$/i.test(tokens[0]) || vCount > 1) {
      out.state = 'invalid';
      out.issues.push({ code: 'spf_version', message: 'Record must be a single TXT record starting with "v=spf1".' });
      return out;
    }
    var sawAll = false;
    var sawRedirect = false;
    var invalid = false;
    for (var t = 1; t < tokens.length; t++) {
      var raw = tokens[t];
      var lower = raw.toLowerCase();
      if (lower.indexOf('v=spf1') === 0) {
        invalid = true;
        out.issues.push({ code: 'spf_multiple', message: 'More than one v=spf1 token found - publish exactly one SPF TXT record.' });
        continue;
      }
      if (lower.indexOf('redirect=') === 0) {
        out.lookups += 1;
        sawRedirect = true;
        continue;
      }
      if (lower.indexOf('exp=') === 0) continue; // modifier, not a lookup

      var q = '+';
      var body = lower;
      if (/^[+\-~?]/.test(body)) { q = body.charAt(0); body = body.slice(1); }
      var mechName = body.split(':')[0].split('/')[0].split('=')[0];

      if (mechName === 'include' || mechName === 'exists') {
        out.lookups += 1;
        if (body.indexOf(':') === -1) { invalid = true; out.issues.push({ code: 'spf_syntax', message: 'Mechanism "' + raw + '" is missing its argument.' }); }
      } else if (mechName === 'a' || mechName === 'mx' || mechName === 'ptr') {
        out.lookups += 1;
        if (mechName === 'ptr') {
          out.issues.push({ code: 'spf_ptr', message: 'The "ptr" mechanism is deprecated (RFC 7208 section 5.5) and slow; remove it.' });
        }
      } else if (mechName === 'ip4' || mechName === 'ip6') {
        if (body.indexOf(':') === -1) { invalid = true; out.issues.push({ code: 'spf_syntax', message: 'Mechanism "' + raw + '" is missing its address block.' }); }
      } else if (mechName === 'all') {
        if (sawAll) {
          out.issues.push({ code: 'spf_duplicate_all', message: 'Multiple "all" mechanisms - keep only the final one.' });
        } else {
          sawAll = true;
          if (q === '-') out.qualifier = 'hardfail';
          else if (q === '~') out.qualifier = 'softfail';
          else if (q === '?') out.qualifier = 'neutral';
          else out.qualifier = 'pass_all';
        }
      } else if (/^[a-z0-9._-]+=/.test(body)) {
        invalid = true;
        out.issues.push({ code: 'spf_unknown_modifier', message: 'Unknown modifier "' + raw + '".' });
      } else {
        invalid = true;
        out.issues.push({ code: 'spf_unknown_token', message: 'Unrecognised token "' + raw + '".' });
      }
    }

    if (!sawAll) {
      out.qualifier = sawRedirect ? 'redirect' : 'none';
      if (!sawRedirect) out.issues.push({ code: 'spf_no_all', message: 'No "all" mechanism - the implicit default is neutral (?all). End the record with -all.' });
    }
    if (out.lookups > 10) {
      invalid = true;
      out.issues.push({ code: 'spf_lookup_limit', message: out.lookups + ' DNS-querying mechanisms exceed the RFC 7208 section 4.6.4 limit of 10 (permerror).' });
    } else if (out.lookups >= 8) {
      out.issues.push({ code: 'spf_lookup_near', message: out.lookups + ' DNS-querying mechanisms is close to the RFC 7208 limit of 10.' });
    }
    out.state = invalid ? 'invalid' : 'valid';
    return out;
  }

  /* ------------------------------------------------------------------ *
   * DMARC (RFC 7489 rules, evaluated locally)
   * ------------------------------------------------------------------ */
  function parseDmarc(policyRaw, ruaRaw, pctRaw) {
    var policy = String(policyRaw === null || policyRaw === undefined ? '' : policyRaw).trim().toLowerCase();
    var rua = String(ruaRaw === null || ruaRaw === undefined ? '' : ruaRaw).trim();
    var out = {
      present: policy.length > 0,
      policy: null, // none | quarantine | reject | invalid | null
      ruaPresent: /@/.test(rua) || /^(yes|true|1)$/i.test(rua),
      pct: null,
      issues: []
    };
    if (!out.present) return out;
    if (policy === 'none' || policy === 'quarantine' || policy === 'reject') {
      out.policy = policy;
    } else {
      out.policy = 'invalid';
      out.issues.push({ code: 'dmarc_policy_invalid', message: 'Unrecognised DMARC policy "' + policy + '" - use none, quarantine or reject.' });
    }
    var pct = null;
    if (pctRaw !== null && pctRaw !== undefined && String(pctRaw).trim() !== '') {
      var n = Number(String(pctRaw).trim());
      if (isFinite(n) && n >= 0 && n <= 100) pct = Math.round(n);
      else out.issues.push({ code: 'dmarc_pct_invalid', message: 'pct must be 0-100 - defaulting to 100.' });
    }
    out.pct = pct === null ? 100 : pct; // RFC 7489: pct defaults to 100 when omitted
    if (out.pct < 100) out.issues.push({ code: 'dmarc_pct_partial', message: 'pct=' + out.pct + ' leaves part of the mail stream outside the policy.' });
    if (!out.ruaPresent) out.issues.push({ code: 'dmarc_no_rua', message: 'No aggregate-report address (rua=mailto:...) - you will not see failures.' });
    return out;
  }

  /* ------------------------------------------------------------------ *
   * Component scoring
   * ------------------------------------------------------------------ */
  function expiryPoints(days) {
    if (days === null) return 16;
    if (days < 0) return 35;
    if (days <= 7) return 35;
    if (days <= 14) return 30;
    if (days <= 30) return 21;
    if (days <= 60) return 11;
    if (days <= 90) return 4;
    return 0;
  }

  function sslPoints(days, autoRenew) {
    if (days === null) return 15;
    var base;
    if (days < 0) base = 25;
    else if (days <= 7) base = 25;
    else if (days <= 14) base = 21;
    else if (days <= 30) base = 14;
    else if (days <= 60) base = 8;
    else if (days <= 90) base = 3;
    else base = 0;
    if (autoRenew === true) return Math.round(base * 0.4);
    return base;
  }

  function spfPoints(spf, emailActive) {
    var pts;
    if (!spf.present) pts = 15;
    else if (spf.state === 'invalid') pts = 13;
    else {
      switch (spf.qualifier) {
        case 'hardfail': pts = 0; break;
        case 'softfail': pts = 4; break;
        case 'neutral': pts = 7; break;
        case 'redirect': pts = 6; break;
        case 'none': pts = 6; break;
        case 'pass_all': pts = 12; break;
        default: pts = 6;
      }
      if (spf.state === 'valid' && spf.lookups >= 8) pts += 3;
    }
    pts = clamp(pts, 0, WEIGHTS.spf);
    if (!emailActive) pts = Math.min(pts, 4);
    return pts;
  }

  function dmarcPoints(dmarc, emailActive) {
    var pts;
    if (!dmarc.present) pts = 15;
    else if (dmarc.policy === 'invalid') pts = 12;
    else if (dmarc.policy === 'none') pts = 11;
    else if (dmarc.policy === 'quarantine') pts = 5;
    else pts = 0; // reject
    if (dmarc.present && dmarc.policy !== 'invalid' && dmarc.policy !== 'none' && dmarc.pct !== null && dmarc.pct < 100) pts += 3;
    if (dmarc.present && !dmarc.ruaPresent) pts += 2;
    pts = clamp(pts, 0, WEIGHTS.dmarc);
    if (!emailActive) pts = Math.min(pts, 4);
    return pts;
  }

  function dkimPoints(dkim, emailActive) {
    var pts;
    if (dkim === 'pass') pts = 0;
    else if (dkim === 'fail') pts = 5;
    else pts = 3; // none / unknown
    if (!emailActive) pts = Math.min(pts, 2);
    return pts;
  }

  function mxPoints(mx) {
    if (mx === 'yes') return 0;
    if (mx === 'no') return 2;
    return 3; // unknown
  }

  /* ------------------------------------------------------------------ *
   * Recommendations (copy-ready records / actions)
   * ------------------------------------------------------------------ */
  function replaceAllQualifier(spfRecord, newQualifier) {
    return spfRecord.replace(/(^|\s)([+\-~?]?)all(?=\s|$)/i, function (m, lead) {
      return lead + newQualifier + 'all';
    });
  }

  function dmarcRecord(domain, policy, rua, pct) {
    var ruaValue = rua && /@/.test(rua) ? rua : 'mailto:dmarc-reports@' + domain;
    if (ruaValue.toLowerCase().indexOf('mailto:') !== 0 && /@/.test(ruaValue)) ruaValue = 'mailto:' + ruaValue;
    return 'v=DMARC1; p=' + policy + '; rua=' + ruaValue + '; pct=' + (pct === null || pct === undefined ? 100 : pct) + '; adkim=s; aspf=s';
  }

  /* ------------------------------------------------------------------ *
   * evaluateDomain
   * ------------------------------------------------------------------ */
  function evaluateDomain(raw, asOf) {
    var asOfStr = normalizeAsOf(asOf);
    var domain = raw.domain;

    var expiryDays = daysUntil(asOf, raw.expires_on);
    var expiryGrade = gradeFromDays(expiryDays);
    var sslDays = daysUntil(asOf, raw.ssl_expires_on);
    var sslGrade = gradeFromDays(sslDays);
    var autoRenew = raw.ssl_auto_renew === true ? true : (raw.ssl_auto_renew === false ? false : null);
    var mx = raw.mx === 'yes' || raw.mx === 'no' ? raw.mx : 'unknown';
    var emailActive = mx !== 'no';
    var dkim = ['pass', 'fail', 'none', 'unknown'].indexOf(raw.dkim) !== -1 ? raw.dkim : 'none';

    var spf = parseSpf(raw.spf);
    var dmarc = parseDmarc(raw.dmarc_policy, raw.dmarc_rua, raw.dmarc_pct);

    var pExpiry = expiryPoints(expiryDays);
    var pSsl = sslPoints(sslDays, autoRenew);
    var pSpf = spfPoints(spf, emailActive);
    var pDmarc = dmarcPoints(dmarc, emailActive);
    var pDkim = dkimPoints(dkim, emailActive);
    var pMx = mxPoints(mx);

    var breakdown = [
      {
        key: 'expiry', label: 'Domain expiry', points: pExpiry, max: WEIGHTS.expiry,
        note: expiryDays === null ? 'No expiry date supplied' :
          (expiryDays < 0 ? 'Expired ' + (-expiryDays) + 'd ago (' + raw.expires_on + ')' :
            expiryDays + 'd left (' + raw.expires_on + ') - grade ' + expiryGrade)
      },
      {
        key: 'ssl', label: 'TLS certificate', points: pSsl, max: WEIGHTS.ssl,
        note: sslDays === null ? 'No SSL expiry date supplied' :
          ((sslDays < 0 ? 'Expired ' + (-sslDays) + 'd ago' : sslDays + 'd left') + ' (' + raw.ssl_expires_on + ') - grade ' + sslGrade +
            (autoRenew === true ? ' - auto-renew ON (x0.4)' : autoRenew === false ? ' - auto-renew OFF' : ' - auto-renew unknown'))
      },
      {
        key: 'spf', label: 'SPF', points: pSpf, max: WEIGHTS.spf,
        note: !spf.present ? 'No SPF record' :
          ('state ' + spf.state + ' - qualifier ' + spf.qualifier + ' - ' + spf.lookups + ' lookup(s)' + (emailActive ? '' : ' - no MX cap applied'))
      },
      {
        key: 'dmarc', label: 'DMARC', points: pDmarc, max: WEIGHTS.dmarc,
        note: !dmarc.present ? 'No DMARC policy' :
          ('policy ' + dmarc.policy + ' - pct ' + dmarc.pct + ' - rua ' + (dmarc.ruaPresent ? 'present' : 'missing') + (emailActive ? '' : ' - no MX cap applied'))
      },
      {
        key: 'dkim', label: 'DKIM', points: pDkim, max: WEIGHTS.dkim,
        note: 'status ' + dkim + (emailActive ? '' : ' - no MX cap applied')
      },
      {
        key: 'mx', label: 'MX', points: pMx, max: WEIGHTS.mx,
        note: mx === 'yes' ? 'MX present - mail is received' : (mx === 'no' ? 'No MX - mail is not received' : 'MX status not supplied')
      }
    ];
    var score = clamp(pExpiry + pSsl + pSpf + pDmarc + pDkim + pMx, 0, 100);
    var band = bandFromScore(score);

    /* ---- findings ---- */
    var findings = [];
    function add(category, severity, code, title, detail, recommendation, record) {
      findings.push({
        category: category, severity: severity, code: code, title: title,
        detail: detail, recommendation: recommendation || '', record: record || null
      });
    }

    // Expiry
    if (expiryDays === null) {
      add('expiry', 'info', 'expiry_missing', 'No domain expiry date supplied',
        'D-day cannot be graded without an expiry date.',
        'Add an expires_on date (YYYY-MM-DD) from your registrar or an RDAP lookup.', null);
    } else if (expiryDays < 0) {
      add('expiry', 'critical', 'expiry_expired', 'Domain expired ' + (-expiryDays) + ' day(s) ago',
        'The domain passed its expiry date (' + raw.expires_on + '). It may stop resolving or enter a redemption grace period.',
        'Renew with the registrar now, turn on auto-renew and a registry lock, and confirm the renewal in WHOIS/RDAP.',
        'Action: renew ' + domain + ' now - expired ' + (-expiryDays) + ' day(s) ago (expiry was ' + raw.expires_on + '). Enable auto-renew and registry lock.');
    } else if (expiryDays <= 14) {
      add('expiry', 'critical', 'expiry_critical', 'Domain expires in ' + expiryDays + ' day(s)',
        'Expiry date ' + raw.expires_on + ' is within the 14-day CRITICAL window.',
        'Renew now or confirm auto-renew is active; expired domains risk downtime, redemption fees and hijack.',
        'Action: renew ' + domain + ' before ' + raw.expires_on + ' (' + expiryDays + 'd left). Enable auto-renew and registry lock.');
    } else if (expiryDays <= 30) {
      add('expiry', 'warning', 'expiry_warning', 'Domain expires in ' + expiryDays + ' day(s)',
        'Expiry date ' + raw.expires_on + ' is within the 30-day WARNING window.',
        'Renew or enable auto-renew before the window closes and add a 7-day alert.',
        'Action: renew ' + domain + ' before ' + raw.expires_on + ' (' + expiryDays + 'd left).');
    } else if (expiryDays <= 60) {
      add('expiry', 'info', 'expiry_watch', 'Domain expires in ' + expiryDays + ' day(s)',
        'Expiry date ' + raw.expires_on + ' is within the 60-day WATCH window.',
        'Schedule renewal and confirm the billing contact on file with the registrar.',
        'Action: schedule renewal for ' + domain + ' (expires ' + raw.expires_on + ', ' + expiryDays + 'd left).');
    }

    // SSL
    if (sslDays === null) {
      add('ssl', 'info', 'ssl_missing', 'No TLS certificate expiry supplied',
        'Certificate expiry cannot be graded without a date.',
        'Add ssl_expires_on and ssl_auto_renew from your certificate inventory or monitoring tool.', null);
    } else if (sslDays < 0) {
      add('ssl', 'critical', 'ssl_expired', 'TLS certificate expired ' + (-sslDays) + ' day(s) ago',
        'Certificate expiry date was ' + raw.ssl_expires_on + '. Browsers show a full-page warning and API clients reject the connection.',
        'Renew or re-issue the certificate immediately and automate renewal (ACME/Let\u2019s Encrypt or your CDN\u2019s managed certificate).' + (autoRenew === true ? ' Auto-renew is flagged ON - check why renewal did not happen.' : ' Auto-renew is OFF.'),
        'Action: renew the TLS certificate for ' + domain + ' now - expired ' + (-sslDays) + ' day(s) ago (' + raw.ssl_expires_on + ').');
    } else if (sslDays <= 14) {
      add('ssl', 'critical', 'ssl_critical', 'TLS certificate expires in ' + sslDays + ' day(s)',
        'Certificate expiry ' + raw.ssl_expires_on + ' is within the 14-day CRITICAL window.' + (autoRenew === true ? ' Auto-renew is ON - verify the last renewal succeeded.' : ' Auto-renew is OFF.'),
        'Renew now and turn on automated certificate management.',
        'Action: renew the TLS certificate for ' + domain + ' before ' + raw.ssl_expires_on + ' (' + sslDays + 'd left).');
    } else if (sslDays <= 30) {
      add('ssl', 'warning', 'ssl_warning', 'TLS certificate expires in ' + sslDays + ' day(s)',
        'Certificate expiry ' + raw.ssl_expires_on + ' is within the 30-day WARNING window.' + (autoRenew === true ? ' Auto-renew is ON.' : ' Auto-renew is OFF.'),
        'Renew or confirm auto-renew is active and covers every hostname on the certificate.',
        'Action: renew the TLS certificate for ' + domain + ' before ' + raw.ssl_expires_on + ' (' + sslDays + 'd left).');
    } else if (sslDays <= 60) {
      add('ssl', 'info', 'ssl_watch', 'TLS certificate expires in ' + sslDays + ' day(s)',
        'Certificate expiry ' + raw.ssl_expires_on + ' is within the 60-day WATCH window.' + (autoRenew === true ? ' Auto-renew is ON.' : ' Auto-renew is OFF.'),
        'Schedule certificate renewal and check that every SAN hostname is covered.',
        'Action: schedule TLS renewal for ' + domain + ' (expires ' + raw.ssl_expires_on + ', ' + sslDays + 'd left).');
    }

    // SPF
    if (!spf.present) {
      add('spf', emailActive ? 'warning' : 'info', 'spf_missing', 'No SPF record',
        emailActive ? 'The domain receives mail (MX present) but publishes no SPF record, so receivers cannot tell who may send for it.'
                    : 'No SPF record and no MX record - email is not received on this domain.',
        'Publish one SPF TXT record at the apex that authorises only your real senders and ends in -all.',
        'v=spf1 mx -all');
    } else if (spf.state === 'invalid') {
      var overLimit = spf.lookups > 10;
      add('spf', overLimit ? 'warning' : 'critical', 'spf_invalid', overLimit ? 'SPF record exceeds the 10-lookup limit' : 'SPF record is invalid',
        overLimit ? 'The record has ' + spf.lookups + ' DNS-querying mechanisms; RFC 7208 section 4.6.4 caps a single evaluation at 10, which makes receivers return permerror.'
                  : 'The SPF record does not parse as a single valid v=spf1 record.',
        overLimit ? 'Flatten include: chains, move high-volume senders to a dedicated subdomain, or use an SPF flattening service - keep one v=spf1 record ending in -all.'
                  : 'Rewrite the record as one v=spf1 TXT entry that lists only real senders and ends in -all.',
        overLimit ? 'Action: SPF for ' + domain + ' has ' + spf.lookups + ' DNS lookups (RFC 7208 limit is 10). Flatten includes or split senders into a subdomain, then republish one v=spf1 record ending in -all.'
                  : 'v=spf1 mx -all');
    } else if (spf.qualifier === 'pass_all') {
      add('spf', 'critical', 'spf_pass_all', 'SPF ends in +all - anyone may send',
        'The record authorises every host on the internet (' + spf.record + ').',
        'Replace the final all mechanism with -all after listing every legitimate sender (and its include:).',
        replaceAllQualifier(spf.record, '-'));
    } else if (spf.qualifier === 'softfail') {
      add('spf', 'warning', 'spf_softfail', 'SPF ends in ~all (softfail)',
        'Softfail only marks unauthorised mail; RFC 7208 recommends -all for a definitive determination.',
        'Once every real sender is listed, switch the final ~all to -all.',
        replaceAllQualifier(spf.record, '-'));
    } else if (spf.qualifier === 'neutral' || spf.qualifier === 'none' || spf.qualifier === 'redirect') {
      add('spf', 'warning', 'spf_neutral', 'SPF has no strict -all qualifier',
        'A neutral, missing or redirect-only ending gives receivers no clear instruction for unauthorised senders.',
        'End the record with -all so unauthorised senders fail authentication.',
        spf.record ? replaceAllQualifier(spf.record, '-') : 'v=spf1 mx -all');
    } else if (spf.lookups >= 8) {
      add('spf', 'info', 'spf_lookup_near', 'SPF is close to the 10-lookup limit (' + spf.lookups + ')',
        'Each include:, a, mx, ptr and exists mechanism can cost a DNS lookup; RFC 7208 caps evaluation at 10.',
        'Keep two lookups of headroom for new senders; flatten includes before adding more.',
        null);
    }

    // DMARC
    if (!dmarc.present) {
      add('dmarc', emailActive ? 'critical' : 'info', 'dmarc_missing', 'No DMARC policy',
        emailActive ? 'Without a _dmarc TXT record, receivers have no instruction for mail that fails SPF/DKIM and spoofed mail can reach inboxes.'
                    : 'No DMARC policy and no MX record - email is not received on this domain.',
        'Publish DMARC at _dmarc.' + domain + '. If you have no aggregate reports yet, start at p=none for 2-4 weeks, then move to p=quarantine and p=reject.',
        dmarcRecord(domain, 'quarantine', '', 100));
    } else if (dmarc.policy === 'invalid') {
      add('dmarc', 'warning', 'dmarc_invalid', 'Unrecognised DMARC policy value',
        'dmarc_policy "' + raw.dmarc_policy + '" is not one of none, quarantine or reject.',
        'Set p= to one of none, quarantine or reject.',
        dmarcRecord(domain, 'quarantine', raw.dmarc_rua, 100));
    } else if (dmarc.policy === 'none') {
      add('dmarc', 'warning', 'dmarc_none', 'DMARC policy is p=none (monitor only)',
        'Reports are collected but failing mail is not quarantined or rejected, so spoofing still has room.',
        'Once the aggregate reports look clean, move to p=quarantine and then p=reject.',
        dmarcRecord(domain, 'quarantine', raw.dmarc_rua, 100));
    } else {
      if (dmarc.policy === 'quarantine') {
        add('dmarc', 'info', 'dmarc_quarantine', 'DMARC policy is p=quarantine',
          'Failing mail is treated as suspicious but not rejected outright.',
          'When the reports look clean and all senders align, tighten to p=reject.',
          dmarcRecord(domain, 'reject', raw.dmarc_rua, 100));
      }
      if (dmarc.pct !== null && dmarc.pct < 100) {
        add('dmarc', 'warning', 'dmarc_pct', 'DMARC pct is ' + dmarc.pct + '%',
          'pct=' + dmarc.pct + ' applies the policy to only part of the failing mail.',
          'Raise pct to 100 once you are confident every sender is aligned.',
          dmarcRecord(domain, dmarc.policy, raw.dmarc_rua, 100));
      }
      if (!dmarc.ruaPresent) {
        add('dmarc', 'info', 'dmarc_rua', 'DMARC has no rua report address',
          'Without rua= you do not receive aggregate reports about failing senders.',
          'Add rua=mailto:dmarc-reports@' + domain + ' (or your reporting mailbox).',
          dmarcRecord(domain, dmarc.policy === 'reject' ? 'reject' : (dmarc.policy === 'quarantine' ? 'quarantine' : 'quarantine'), '', 100));
      }
    }

    // DKIM
    if (dkim === 'fail') {
      add('dkim', 'warning', 'dkim_fail', 'DKIM signature failing',
        'Signed mail from this domain does not validate, so receivers treat it as unsigned.',
        'Check the selector TXT record (<selector>._domainkey.' + domain + ') against your provider and rotate the signing key.',
        'Action: DKIM for ' + domain + ' is failing - verify the selector TXT record (<selector>._domainkey.' + domain + '), re-publish the public key and rotate the signing key.');
    } else if (dkim === 'none' && emailActive) {
      add('dkim', 'info', 'dkim_none', 'No DKIM status recorded',
        'No DKIM pass status is recorded for a domain that receives mail.',
        'Enable DKIM signing at your mail provider and confirm a selector record exists.',
        'Action: enable DKIM signing for ' + domain + ' and publish the selector TXT record provided by your mail service. Then set dkim=pass in the inventory CSV.');
    }

    // MX
    if (mx === 'no') {
      add('mx', 'info', 'mx_none', 'No MX record - mail is not received',
        'The domain is treated as non-mail. SPF, DMARC and DKIM points are capped at a nominal level.',
        'No action needed if this is intentional; otherwise add MX records and re-check email authentication.', null);
    } else if (mx === 'unknown') {
      add('mx', 'info', 'mx_unknown', 'MX status not supplied',
        'The inventory row does not say whether the domain receives mail, so email-authentication points are scored as active.',
        'Set mx=yes or mx=no for this domain.', null);
    }

    // keep findings ordered: critical > warning > info, then category order above
    var sevRank = { critical: 0, warning: 1, info: 2 };
    findings.sort(function (a, b) {
      var d = sevRank[a.severity] - sevRank[b.severity];
      return d;
    });

    var recommendations = [];
    var seenRecords = Object.create(null);
    for (var f = 0; f < findings.length; f++) {
      if (findings[f].record && !seenRecords[findings[f].record]) {
        seenRecords[findings[f].record] = true;
        recommendations.push({ category: findings[f].category, label: findings[f].title, record: findings[f].record });
      }
    }

    var topFinding = null;
    for (var k = 0; k < findings.length; k++) {
      if (findings[k].severity === 'critical' || findings[k].severity === 'warning') { topFinding = findings[k]; break; }
    }
    if (!topFinding && findings.length) topFinding = findings[0];

    return {
      domain: domain,
      registrar: raw.registrar || '',
      notes: raw.notes || '',
      asOf: asOfStr,
      raw: {
        expires_on: raw.expires_on || '',
        ssl_expires_on: raw.ssl_expires_on || '',
        ssl_auto_renew: autoRenew,
        spf: raw.spf || '',
        dmarc_policy: raw.dmarc_policy || '',
        dmarc_rua: raw.dmarc_rua || '',
        dmarc_pct: raw.dmarc_pct === null || raw.dmarc_pct === undefined ? null : raw.dmarc_pct,
        dkim: dkim,
        mx: mx
      },
      expiry: { date: raw.expires_on || '', days: expiryDays, grade: expiryGrade, expired: expiryDays !== null && expiryDays < 0 },
      ssl: { date: raw.ssl_expires_on || '', days: sslDays, grade: sslGrade, expired: sslDays !== null && sslDays < 0, autoRenew: autoRenew },
      spf: spf,
      dmarc: dmarc,
      dkim: { status: dkim },
      mx: { status: mx },
      score: score,
      band: band.key,
      bandLabel: band.label,
      bandClass: band.class,
      breakdown: breakdown,
      findings: findings,
      recommendations: recommendations,
      topFinding: topFinding ? { severity: topFinding.severity, category: topFinding.category, title: topFinding.title } : null
    };
  }

  /* ------------------------------------------------------------------ *
   * Portfolio evaluation
   * ------------------------------------------------------------------ */
  function evaluatePortfolio(rawRecords, asOf) {
    var asOfStr = normalizeAsOf(asOf);
    var domains = [];
    var total = 0;
    for (var i = 0; i < rawRecords.length; i++) {
      var ev = evaluateDomain(rawRecords[i], asOfStr);
      domains.push(ev);
      total += ev.score;
    }
    domains.sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      return a.domain < b.domain ? -1 : (a.domain > b.domain ? 1 : 0);
    });
    var gradeCounts = { CRITICAL: 0, WARNING: 0, WATCH: 0, OK: 0, UNKNOWN: 0 };
    var bandCounts = { LOW: 0, MODERATE: 0, HIGH: 0, SEVERE: 0 };
    var counts = {
      expiring30: 0, sslExpiring30: 0, spfIssues: 0, dmarcNotReject: 0, dkimNotPassing: 0, expired: 0, sslExpired: 0
    };
    for (var d = 0; d < domains.length; d++) {
      var x = domains[d];
      gradeCounts[x.expiry.grade] = (gradeCounts[x.expiry.grade] || 0) + 1;
      bandCounts[x.band] = (bandCounts[x.band] || 0) + 1;
      if (x.expiry.days !== null && x.expiry.days <= 30) counts.expiring30++;
      if (x.expiry.expired) counts.expired++;
      if (x.ssl.days !== null && x.ssl.days <= 30) counts.sslExpiring30++;
      if (x.ssl.expired) counts.sslExpired++;
      if (!x.spf.present || x.spf.state === 'invalid' || x.spf.qualifier === 'pass_all' || x.spf.qualifier === 'softfail' || x.spf.qualifier === 'neutral' || x.spf.qualifier === 'none') counts.spfIssues++;
      if (!x.dmarc.present || x.dmarc.policy === 'none' || x.dmarc.policy === 'invalid' || x.dmarc.policy === 'quarantine' || (x.dmarc.pct !== null && x.dmarc.pct < 100) || !x.dmarc.ruaPresent) counts.dmarcNotReject++;
      if (x.dkim.status !== 'pass') counts.dkimNotPassing++;
    }
    var avgScore = domains.length ? Math.round((total / domains.length) * 10) / 10 : 0;
    return {
      asOf: asOfStr,
      total: domains.length,
      avgScore: avgScore,
      gradeCounts: gradeCounts,
      bandCounts: bandCounts,
      counts: counts,
      domains: domains,
      topRisks: domains.slice(0, 5)
    };
  }

  /* ------------------------------------------------------------------ *
   * Exports
   * ------------------------------------------------------------------ */
  function csvEscape(value) {
    var s = value === null || value === undefined ? '' : String(value);
    if (/[",\r\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  var EXPORT_COLUMNS = [
    'domain', 'registrar', 'expires_on', 'days_to_expiry', 'dday_grade',
    'ssl_expires_on', 'ssl_days', 'ssl_grade', 'ssl_auto_renew',
    'spf_state', 'spf_lookups', 'spf_qualifier',
    'dmarc_policy', 'dmarc_pct', 'dmarc_rua_present',
    'dkim', 'mx', 'risk_score', 'risk_band', 'top_finding'
  ];

  /** Serialise an evaluated portfolio (from evaluatePortfolio) to CSV text (LF line endings). */
  function serializeCsv(portfolio) {
    var lines = [EXPORT_COLUMNS.join(',')];
    for (var i = 0; i < portfolio.domains.length; i++) {
      var d = portfolio.domains[i];
      var row = [
        d.domain,
        d.registrar,
        d.expiry.date,
        d.expiry.days === null ? '' : d.expiry.days,
        d.expiry.grade,
        d.ssl.date,
        d.ssl.days === null ? '' : d.ssl.days,
        d.ssl.grade,
        d.ssl.autoRenew === true ? 'yes' : (d.ssl.autoRenew === false ? 'no' : ''),
        d.spf.state,
        d.spf.present ? d.spf.lookups : '',
        d.spf.present ? d.spf.qualifier : '',
        d.dmarc.policy || (d.dmarc.present ? 'invalid' : ''),
        d.dmarc.present ? d.dmarc.pct : '',
        d.dmarc.present ? (d.dmarc.ruaPresent ? 'yes' : 'no') : '',
        d.dkim.status,
        d.mx.status,
        d.score,
        d.band,
        d.topFinding ? d.topFinding.title : ''
      ];
      lines.push(row.map(csvEscape).join(','));
    }
    return lines.join('\n') + '\n';
  }

  /** Build the JSON export object (meta + evaluated domains). */
  function buildExportJson(portfolio, meta) {
    meta = meta || {};
    return {
      tool: 'DomainFleet',
      engineVersion: ENGINE_VERSION,
      mode: 'SIMULATED / CLIENT-SIDE ONLY',
      asOf: portfolio.asOf,
      generatedAt: meta.generatedAt || null,
      source: meta.source || 'local-csv',
      weights: WEIGHTS,
      thresholds: THRESHOLDS,
      summary: {
        total: portfolio.total,
        avgScore: portfolio.avgScore,
        gradeCounts: portfolio.gradeCounts,
        bandCounts: portfolio.bandCounts,
        counts: portfolio.counts
      },
      domains: portfolio.domains
    };
  }

  return {
    ENGINE_VERSION: ENGINE_VERSION,
    THRESHOLDS: THRESHOLDS,
    WEIGHTS: WEIGHTS,
    BANDS: BANDS,
    KNOWN_COLUMNS: KNOWN_COLUMNS,
    EXPORT_COLUMNS: EXPORT_COLUMNS,
    // utilities
    parseYmd: parseYmd,
    normalizeAsOf: normalizeAsOf,
    daysUntil: daysUntil,
    gradeFromDays: gradeFromDays,
    bandFromScore: bandFromScore,
    normalizeDomain: normalizeDomain,
    // csv
    tokenizeCsv: tokenizeCsv,
    parseCsv: parseCsv,
    // parsers
    parseSpf: parseSpf,
    parseDmarc: parseDmarc,
    // scoring
    expiryPoints: expiryPoints,
    sslPoints: sslPoints,
    spfPoints: spfPoints,
    dmarcPoints: dmarcPoints,
    dkimPoints: dkimPoints,
    mxPoints: mxPoints,
    evaluateDomain: evaluateDomain,
    evaluatePortfolio: evaluatePortfolio,
    // exports
    serializeCsv: serializeCsv,
    buildExportJson: buildExportJson
  };
});
