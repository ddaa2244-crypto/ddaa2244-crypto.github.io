/*!
 * DocPrune engine v1.0.0
 * Pure functions shared by the browser app and Node tests. No DOM, no network, no clock reads.
 *
 * Model: a document starts at 100 health points and loses points for drift signals:
 *   broken internal links, stale review date, deprecated terms, missing owner,
 *   duplicate title, conflicting policy claims. See METHODOLOGY below.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.DocPruneEngine = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var VERSION = "1.0.0";
  var DEFAULT_AS_OF = "2026-12-30";

  var ISSUE_TYPES = {
    BROKEN_LINK: { id: "BROKEN_LINK", label: "Broken internal link" },
    STALE_DOC: { id: "STALE_DOC", label: "Stale review" },
    DEPRECATED_TERM: { id: "DEPRECATED_TERM", label: "Deprecated term" },
    NO_OWNER: { id: "NO_OWNER", label: "No owner" },
    DUPLICATE_TITLE: { id: "DUPLICATE_TITLE", label: "Duplicate title" },
    POLICY_CONFLICT: { id: "POLICY_CONFLICT", label: "Policy conflict" }
  };
  var ISSUE_TYPE_ORDER = [
    "BROKEN_LINK", "STALE_DOC", "DEPRECATED_TERM", "NO_OWNER", "DUPLICATE_TITLE", "POLICY_CONFLICT"
  ];
  var SEVERITIES = ["critical", "high", "medium", "low"];
  var SEVERITY_RANK = { critical: 4, high: 3, medium: 2, low: 1, none: 0 };

  // Health bands: higher score = healthier document.
  var HEALTH_BANDS = [
    { id: "HEALTHY", label: "HEALTHY", min: 90, max: 100 },
    { id: "WATCH", label: "WATCH", min: 75, max: 89 },
    { id: "AT_RISK", label: "AT RISK", min: 50, max: 74 },
    { id: "CRITICAL", label: "CRITICAL", min: 0, max: 49 }
  ];

  // Stale review thresholds (days since last_reviewed, strictly greater than).
  var STALE_THRESHOLDS = { medium: 90, high: 180, critical: 365 };

  // Deduction weights (points out of 100). Every cap is explicit so totals stay auditable.
  var DEDUCTIONS = {
    broken_link: { per: 12, cap: 36 },
    stale: { medium: 8, high: 16, critical: 25, cap: 25 },
    deprecated_term: { per: 6, cap: 18 },
    no_owner: { points: 10, cap: 10 },
    duplicate_title: { points: 10, cap: 10 },
    policy_conflict: { per: 15, cap: 30 }
  };

  // Deprecated terminology dictionary. Each entry is scanned case-insensitively over the
  // document body (including code spans) and counted per occurrence.
  var DEPRECATED_TERMS = [
    { id: "master-branch", term: "master branch", replacement: "main branch", pattern: "\\bmaster\\s+branch(?:es)?\\b" },
    { id: "tls-1-0", term: "TLS 1.0", replacement: "TLS 1.2 or later", pattern: "\\bTLS\\s*1\\.0\\b" },
    { id: "tls-1-1", term: "TLS 1.1", replacement: "TLS 1.2 or later", pattern: "\\bTLS\\s*1\\.1\\b" },
    { id: "basic-auth", term: "Basic auth", replacement: "SSO + MFA", pattern: "\\bBasic\\s+auth(?:entication)?\\b" },
    { id: "vpn-required", term: "VPN required", replacement: "Zero Trust access (ZTNA)", pattern: "\\bVPN\\s+required\\b" },
    { id: "tape-backup", term: "tape backup", replacement: "encrypted object-storage snapshots", pattern: "\\btape\\s+backups?\\b" },
    { id: "shared-mailbox-password", term: "shared mailbox password", replacement: "delegated mailbox access (no shared credentials)", pattern: "\\bshared\\s+mailbox\\s+password\\b" },
    { id: "pw-rotation-90", term: "90-day password rotation", replacement: "rotate only on compromise (NIST SP 800-63B-4)", pattern: "(?:90\\s*-?\\s*day\\s+password\\s+rotation|password\\s+rotation\\s+(?:every\\s+)?90\\s+days)" },
    { id: "v1-api", term: "v1 API", replacement: "v2 API", pattern: "\\bv1\\s+API\\b" },
    { id: "billing-portal-v1", term: "billing portal v1", replacement: "billing portal v2", pattern: "\\bbilling\\s+portal\\s+v1\\b" },
    { id: "price-list-v1", term: "Price List v1", replacement: "Price List v2", pattern: "\\bPrice\\s+List\\s+v1\\b" },
    { id: "legacy-api-token", term: "legacy API token", replacement: "scoped service token", pattern: "\\blegacy\\s+API\\s+tokens?\\b" }
  ];

  // Policy claim extractors. Each rule lists ordered patterns; the first match in the
  // document is the document's claim for that policy key. A policy key claimed with two
  // or more distinct normalized values across the wiki is reported as a POLICY_CONFLICT.
  var POLICY_RULES = [
    {
      id: "PASSWORD_ROTATION",
      label: "Password rotation",
      patterns: [
        { re: "\\bpassword\\s+rotation\\b[^.\\n]{0,24}?\\b(?:every\\s+)?(\\d+)\\s*(days?)\\b", map: function (m) { return "every " + pluralUnit(parseInt(m[1], 10), m[2]); } },
        { re: "\\bpassword\\s+rotation\\b[^.\\n]{0,24}?\\b(never|only\\s+on\\s+compromise|on\\s+compromise)\\b", map: function () { return "only on compromise"; } }
      ]
    },
    {
      id: "MFA_SCOPE",
      label: "MFA scope",
      patterns: [
        { re: "\\bMFA\\b[^.\\n]{0,40}?\\b(required\\s+for\\s+all\\s+accounts|required\\s+for\\s+employees\\s+only|all\\s+accounts|employees\\s+only|optional)\\b", map: function (m) {
          var v = m[1].toLowerCase().replace(/\s+/g, " ").trim();
          if (v.indexOf("all accounts") !== -1) return "all accounts";
          if (v.indexOf("employees only") !== -1) return "employees only";
          return "optional";
        } }
      ]
    },
    {
      id: "DATA_RETENTION_DEFAULT",
      label: "Default data retention",
      patterns: [
        { re: "\\bdefault\\s+data\\s+retention\\b[^.\\n]{0,24}?(\\d+)\\s*(days?|months?|years?)\\b", map: function (m) { return pluralUnit(parseInt(m[1], 10), m[2]); } }
      ]
    },
    {
      id: "P1_RESPONSE",
      label: "P1 response time",
      patterns: [
        { re: "\\bP1\\b[^.\\n]{0,40}?respond\\s+within\\s+(\\d+)\\s*(minutes?|hours?)\\b", map: function (m) { return pluralUnit(parseInt(m[1], 10), m[2]); } }
      ]
    },
    {
      id: "ACCESS_REVIEW",
      label: "Access review cadence",
      patterns: [
        { re: "\\baccess\\s+reviews?\\b[^.\\n]{0,30}?\\b(quarterly|monthly|annually|semi-annually|biannually)\\b", map: function (m) { return m[1].toLowerCase(); } }
      ]
    },
    {
      id: "BACKUP_FREQUENCY",
      label: "Backup frequency",
      patterns: [
        { re: "\\bbackups?\\b[^.\\n]{0,30}?\\b(hourly|daily|weekly)\\b", map: function (m) { return m[1].toLowerCase(); } }
      ]
    }
  ];

  var CSV_COLUMNS = [
    "path", "title", "team", "owner", "last_reviewed", "age_days", "health", "band", "deduction",
    "top_severity", "findings_count", "broken_links", "deprecated_terms", "duplicate_title",
    "policy_conflicts", "top_finding", "top_fix"
  ];

  var FRONT_MATTER_KEYS = ["path", "title", "team", "owner", "last_reviewed"];

  // ---------------------------------------------------------------- helpers

  function pluralUnit(n, unit) {
    var u = String(unit || "").toLowerCase().replace(/s$/, "");
    if (!u) return String(n);
    return n + " " + (n === 1 ? u : u + "s");
  }

  function escapeRegExp(s) {
    return String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function isValidDateString(s) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(s || ""))) return false;
    var p = String(s).split("-");
    var y = parseInt(p[0], 10), m = parseInt(p[1], 10), d = parseInt(p[2], 10);
    if (m < 1 || m > 12 || d < 1 || d > 31) return false;
    var dt = new Date(Date.UTC(y, m - 1, d));
    return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
  }

  function dateToUtcDays(s) {
    var p = String(s).split("-");
    return Math.round(Date.UTC(parseInt(p[0], 10), parseInt(p[1], 10) - 1, parseInt(p[2], 10)) / 86400000);
  }

  // Whole days from `from` to `to` (positive when `to` is later). Returns null if either date is invalid.
  function daysBetween(from, to) {
    if (!isValidDateString(from) || !isValidDateString(to)) return null;
    return dateToUtcDays(to) - dateToUtcDays(from);
  }

  function normalizeTitle(t) {
    return String(t || "")
      .toLowerCase()
      .replace(/&/g, " and ")
      .replace(/[^a-z0-9]+/g, " ")
      .trim()
      .replace(/\s+/g, " ");
  }

  function slugify(t) {
    return String(t || "")
      .toLowerCase()
      .replace(/&/g, " and ")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  // Canonical path: leading slash, no duplicate slashes, no . / .. segments, lowercase,
  // fragment/query removed, markdown/html suffix removed, no trailing slash.
  function normalizePath(input) {
    var p = String(input == null ? "" : input).trim();
    p = p.replace(/\\/g, "/");
    var hash = p.indexOf("#");
    if (hash !== -1) p = p.slice(0, hash);
    var q = p.indexOf("?");
    if (q !== -1) p = p.slice(0, q);
    if (!p) return "/";
    if (p.charAt(0) !== "/") p = "/" + p;
    var parts = p.split("/");
    var segs = [];
    for (var i = 0; i < parts.length; i++) {
      var seg = parts[i];
      if (!seg || seg === ".") continue;
      if (seg === "..") { segs.pop(); continue; }
      segs.push(seg);
    }
    var out = "/" + segs.join("/");
    out = out.replace(/\.(md|markdown|html?|rst|txt)$/i, "");
    if (out.length > 1) out = out.replace(/\/+$/, "");
    out = out.toLowerCase();
    return out || "/";
  }

  // Classify a link destination relative to the document that contains it.
  // Returns {kind: 'external'|'anchor'|'internal', path, fragment, raw}.
  function resolveLink(docPath, href) {
    var raw = String(href == null ? "" : href).trim();
    if (raw.charAt(0) === "<" && raw.charAt(raw.length - 1) === ">") raw = raw.slice(1, -1);
    if (/^(?:[a-z][a-z0-9+.-]*:)/i.test(raw) || raw.indexOf("//") === 0) {
      return { kind: "external", path: null, fragment: null, raw: raw };
    }
    if (raw.charAt(0) === "#") {
      return { kind: "anchor", path: normalizePath(docPath), fragment: raw.slice(1), raw: raw };
    }
    var fragment = null;
    var clean = raw;
    var h = clean.indexOf("#");
    if (h !== -1) { fragment = clean.slice(h + 1); clean = clean.slice(0, h); }
    var q = clean.indexOf("?");
    if (q !== -1) clean = clean.slice(0, q);
    if (!clean) return { kind: "anchor", path: normalizePath(docPath), fragment: fragment, raw: raw };
    var joined;
    if (clean.charAt(0) === "/") {
      joined = clean;
    } else {
      var base = normalizePath(docPath);
      var dir = base.replace(/\/[^/]*$/, "");
      joined = (dir || "") + "/" + clean;
    }
    return { kind: "internal", path: normalizePath(joined), fragment: fragment, raw: raw };
  }

  function stripInlineCode(line) {
    return line.replace(/(`+)([^`]*?)\1/g, function (m) { return new Array(m.length + 1).join(" "); });
  }

  // Extract Markdown links (inline links and reference definitions). Fenced code blocks and
  // inline code spans are skipped. Each link: {text, raw, line, kind, path, fragment, reference}
  function extractLinks(content) {
    var text = String(content == null ? "" : content).replace(/\r\n/g, "\n");
    var lines = text.split("\n");
    var links = [];
    var inFence = false;
    var fenceChar = "";
    var inlineRe = /\[([^\]\n]*)\]\(\s*(<[^>\n]*>|[^)\s]+)(?:\s+(?:"[^"\n]*"|'[^'\n]*'|\([^)\n]*\)))?\s*\)/g;
    var refDefRe = /^\s{0,3}\[([^\]]+)\]:\s*(<[^\s>]+>|\S+)(?:\s+.*)?$/;
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i];
      var t = line.trim();
      if (/^(```|~~~)/.test(t)) {
        var ch = t.slice(0, 3);
        if (!inFence) { inFence = true; fenceChar = ch; }
        else if (ch === fenceChar) { inFence = false; fenceChar = ""; }
        continue;
      }
      if (inFence) continue;
      var scan = stripInlineCode(line);
      var m;
      inlineRe.lastIndex = 0;
      while ((m = inlineRe.exec(scan)) !== null) {
        // Skip images: ![alt](src)
        if (m.index > 0 && scan.charAt(m.index - 1) === "!") continue;
        var dest = m[2];
        if (dest.charAt(0) === "<" && dest.charAt(dest.length - 1) === ">") dest = dest.slice(1, -1);
        links.push({ text: m[1], raw: dest, line: i + 1, reference: false });
      }
      var rd = refDefRe.exec(scan);
      if (rd) {
        var dest2 = rd[2];
        if (dest2.charAt(0) === "<" && dest2.charAt(dest2.length - 1) === ">") dest2 = dest2.slice(1, -1);
        links.push({ text: rd[1], raw: dest2, line: i + 1, reference: true });
      }
    }
    // Resolve kinds relative to the owning doc when known (docPath passed separately by caller).
    return links;
  }

  function tokenSet(path) {
    var seen = {};
    var parts = normalizePath(path).split(/[\/\-_]+/);
    for (var i = 0; i < parts.length; i++) {
      if (parts[i]) seen[parts[i]] = true;
    }
    return Object.keys(seen);
  }

  function jaccard(a, b) {
    var sa = tokenSet(a), sb = tokenSet(b);
    if (!sa.length || !sb.length) return 0;
    var setB = {};
    sb.forEach(function (x) { setB[x] = true; });
    var inter = 0;
    sa.forEach(function (x) { if (setB[x]) inter++; });
    var union = sa.length + sb.length - inter;
    return union === 0 ? 0 : inter / union;
  }

  // Closest existing document for a broken link path (Jaccard overlap of path tokens >= 0.5).
  function suggestTarget(brokenPath, docs) {
    var best = null;
    for (var i = 0; i < docs.length; i++) {
      var d = docs[i];
      if (normalizePath(d.path) === normalizePath(brokenPath)) continue;
      var s = jaccard(brokenPath, d.path);
      if (s >= 0.5) {
        if (!best || s > best.score || (s === best.score && d.path < best.path)) {
          best = { path: d.path, title: d.title, score: Math.round(s * 100) / 100 };
        }
      }
    }
    return best;
  }

  function findDeprecatedTerms(content) {
    var text = String(content == null ? "" : content);
    var out = [];
    for (var i = 0; i < DEPRECATED_TERMS.length; i++) {
      var d = DEPRECATED_TERMS[i];
      var re = new RegExp(d.pattern, "gi");
      var count = 0;
      var m;
      while ((m = re.exec(text)) !== null) {
        count++;
        if (m[0].length === 0) re.lastIndex++;
      }
      if (count > 0) {
        out.push({ id: d.id, term: d.term, replacement: d.replacement, count: count });
      }
    }
    return out;
  }

  function extractPolicyClaims(content) {
    var text = String(content == null ? "" : content).replace(/\r\n/g, "\n");
    var out = [];
    for (var i = 0; i < POLICY_RULES.length; i++) {
      var rule = POLICY_RULES[i];
      for (var j = 0; j < rule.patterns.length; j++) {
        var p = rule.patterns[j];
        var re = new RegExp(p.re, "i");
        var m = re.exec(text);
        if (m) {
          var lineNo = text.slice(0, m.index).split("\n").length;
          var before = text.lastIndexOf("\n", m.index);
          var lineStart = before === -1 ? 0 : before + 1;
          var lineEnd = text.indexOf("\n", m.index);
          var rawLine = text.slice(lineStart, lineEnd === -1 ? text.length : lineEnd).trim();
          out.push({ policy: rule.id, label: rule.label, value: p.map(m), raw: rawLine, line: lineNo });
          break;
        }
      }
    }
    return out;
  }

  // ---------------------------------------------------------------- parsing

  function stripQuotes(v) {
    var s = String(v == null ? "" : v).trim();
    if (s.length >= 2 && ((s.charAt(0) === '"' && s.charAt(s.length - 1) === '"') || (s.charAt(0) === "'" && s.charAt(s.length - 1) === "'"))) {
      return s.slice(1, -1).trim();
    }
    return s;
  }

  function isFrontMatterStart(lines, i) {
    if (i + 1 >= lines.length) return false;
    if (lines[i].trim() !== "---") return false;
    var m = /^([A-Za-z_][A-Za-z0-9_]*)\s*:\s*(.*)$/.exec(lines[i + 1].trim());
    if (!m) return false;
    return FRONT_MATTER_KEYS.indexOf(m[1].toLowerCase()) !== -1;
  }

  function makeDoc(fields, body, label, errors, seen) {
    var title = String(fields.title == null ? "" : fields.title).trim();
    if (!title) {
      errors.push(label + ": missing required \"title\" field - rejected");
      return null;
    }
    var rawPath = String(fields.path == null ? "" : fields.path).trim();
    var path = normalizePath(rawPath || ("/" + slugify(title)));
    if (path === "/" || path === "") {
      errors.push(label + ": invalid \"path\" - rejected");
      return null;
    }
    if (seen[path]) {
      errors.push(label + ": duplicate path \"" + path + "\" - rejected");
      return null;
    }
    var lr = String(fields.last_reviewed == null ? "" : fields.last_reviewed).trim();
    if (lr !== "" && !isValidDateString(lr)) {
      errors.push(label + ": invalid last_reviewed \"" + lr + "\" (expected YYYY-MM-DD) - rejected");
      return null;
    }
    seen[path] = true;
    var team = String(fields.team == null ? "" : fields.team).trim();
    var owner = String(fields.owner == null ? "" : fields.owner).trim();
    return {
      path: path,
      title: title,
      team: team || "Unassigned",
      owner: owner,
      last_reviewed: lr,
      content: String(body == null ? "" : body).trim()
    };
  }

  // Markdown bundle: one or more front-matter blocks separated by a line "---".
  // A document starts at a "---" line whose next line is a known front-matter key.
  function parseMarkdownBundle(text) {
    var src = String(text == null ? "" : text).replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").replace(/\r/g, "\n");
    var lines = src.split("\n");
    var errors = [];
    var docs = [];
    var seen = {};
    var i = 0;
    while (i < lines.length) {
      if (!isFrontMatterStart(lines, i)) { i++; continue; }
      var startLine = i + 1;
      var j = i + 1;
      var fm = {};
      var closed = false;
      while (j < lines.length) {
        var t = lines[j].trim();
        if (t === "---") { closed = true; break; }
        var m = /^([A-Za-z_][A-Za-z0-9_]*)\s*:\s*(.*)$/.exec(t);
        if (m) fm[m[1].toLowerCase()] = stripQuotes(m[2]);
        j++;
      }
      if (!closed) {
        errors.push("Doc at line " + startLine + ": front matter block is not closed with --- - rejected");
        break;
      }
      var k = j + 1;
      var body = [];
      while (k < lines.length && !isFrontMatterStart(lines, k)) { body.push(lines[k]); k++; }
      var doc = makeDoc(fm, body.join("\n"), "Doc at line " + startLine, errors, seen);
      if (doc) docs.push(doc);
      i = k;
    }
    if (lines.length && docs.length === 0 && errors.length === 0) {
      errors.push("No front matter blocks found. Each document must start with a --- block containing at least title (and optionally path, team, owner, last_reviewed).");
    }
    return { format: "markdown", docs: docs, errors: errors };
  }

  // RFC 4180 style CSV parser -> array of rows (arrays of strings).
  function splitCsvRows(text) {
    var src = String(text == null ? "" : text).replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").replace(/\r/g, "\n");
    var rows = [];
    var row = [];
    var field = "";
    var inQuotes = false;
    var i = 0;
    while (i < src.length) {
      var ch = src.charAt(i);
      if (inQuotes) {
        if (ch === '"') {
          if (src.charAt(i + 1) === '"') { field += '"'; i += 2; continue; }
          inQuotes = false; i++; continue;
        }
        field += ch; i++; continue;
      }
      if (ch === '"' && field === "") { inQuotes = true; i++; continue; }
      if (ch === ",") { row.push(field); field = ""; i++; continue; }
      if (ch === "\n") { row.push(field); rows.push(row); row = []; field = ""; i++; continue; }
      field += ch; i++;
    }
    if (field !== "" || row.length > 0) { row.push(field); rows.push(row); }
    return rows;
  }

  function parseCsv(text) {
    var rows = splitCsvRows(text);
    var errors = [];
    var docs = [];
    if (!rows.length) {
      return { format: "csv", docs: [], errors: ["CSV is empty."] };
    }
    var header = rows[0].map(function (h) { return String(h).trim().toLowerCase(); });
    var idx = {};
    for (var c = 0; c < header.length; c++) idx[header[c]] = c;
    if (idx.title === undefined) {
      header = rows[0].map(function (h) { return String(h).trim().toLowerCase().replace(/^\uFEFF/, ""); });
      for (c = 0; c < header.length; c++) idx[header[c]] = c;
    }
    if (idx.title === undefined) {
      return { format: "csv", docs: [], errors: ["CSV header must include a title column (path,title,team,owner,last_reviewed,content)."] };
    }
    var seen = {};
    for (var r = 1; r < rows.length; r++) {
      var row = rows[r];
      if (row.length === 1 && row[0].trim() === "") continue;
      var fields = {
        path: idx.path !== undefined ? row[idx.path] : "",
        title: row[idx.title],
        team: idx.team !== undefined ? row[idx.team] : "",
        owner: idx.owner !== undefined ? row[idx.owner] : "",
        last_reviewed: idx.last_reviewed !== undefined ? row[idx.last_reviewed] : ""
      };
      var body = idx.content !== undefined && row[idx.content] !== undefined ? row[idx.content] : "";
      var doc = makeDoc(fields, body, "CSV row " + (r + 1), errors, seen);
      if (doc) docs.push(doc);
    }
    if (!docs.length && !errors.length) errors.push("CSV has a header but no data rows.");
    return { format: "csv", docs: docs, errors: errors };
  }

  function detectFormat(text) {
    var t = String(text == null ? "" : text).replace(/^\uFEFF/, "");
    if (/^\s*---\s*\n\s*[A-Za-z_][A-Za-z0-9_]*\s*:/.test(t)) return "markdown";
    var lines = t.split(/\r?\n/);
    for (var i = 0; i < lines.length; i++) {
      if (lines[i].trim() === "") continue;
      var first = lines[i];
      if (first.indexOf(",") !== -1 && /(^|,)\s*"?(path|title)"?\s*(,|$)/i.test(first)) return "csv";
      break;
    }
    return "unknown";
  }

  function parseAny(text) {
    var format = detectFormat(text);
    if (format === "markdown") return parseMarkdownBundle(text);
    if (format === "csv") return parseCsv(text);
    return {
      format: "unknown",
      docs: [],
      errors: ["Could not detect format. Paste a Markdown bundle that starts with --- front matter, or a CSV whose header includes path and title."]
    };
  }

  // ---------------------------------------------------------------- scoring

  function bandForScore(score) {
    var s = Math.max(0, Math.min(100, Math.round(Number(score) || 0)));
    for (var i = 0; i < HEALTH_BANDS.length; i++) {
      if (s >= HEALTH_BANDS[i].min) return HEALTH_BANDS[i].id;
    }
    return "CRITICAL";
  }

  function bandLabel(id) {
    for (var i = 0; i < HEALTH_BANDS.length; i++) {
      if (HEALTH_BANDS[i].id === id) return HEALTH_BANDS[i].label;
    }
    return id;
  }

  function severityRank(s) { return SEVERITY_RANK[s] || 0; }

  function compareFindings(a, b) {
    var d = severityRank(b.severity) - severityRank(a.severity);
    if (d !== 0) return d;
    d = ISSUE_TYPE_ORDER.indexOf(a.type) - ISSUE_TYPE_ORDER.indexOf(b.type);
    if (d !== 0) return d;
    if (a.title < b.title) return -1;
    if (a.title > b.title) return 1;
    return 0;
  }

  function normalizeDocInput(d) {
    return {
      path: normalizePath(d && d.path),
      title: String(d && d.title != null ? d.title : "").trim(),
      team: String(d && d.team != null && String(d.team).trim() !== "" ? d.team : "Unassigned").trim(),
      owner: String(d && d.owner != null ? d.owner : "").trim(),
      last_reviewed: String(d && d.last_reviewed != null ? d.last_reviewed : "").trim(),
      content: String(d && d.content != null ? d.content : "")
    };
  }

  function analyzeWiki(docs, options) {
    var opts = options || {};
    var asOf = opts.asOf || DEFAULT_AS_OF;
    var list = (docs || []).map(normalizeDocInput);

    // Title groups (normalized) for duplicate detection.
    var titleGroups = {};
    list.forEach(function (d, i) {
      var key = normalizeTitle(d.title);
      if (!key) return;
      if (!titleGroups[key]) titleGroups[key] = [];
      titleGroups[key].push(i);
    });

    // Policy claims across the corpus.
    var claims = [];
    list.forEach(function (d, i) {
      extractPolicyClaims(d.content).forEach(function (c) {
        claims.push({ docIndex: i, docPath: d.path, docTitle: d.title, policy: c.policy, label: c.label, value: c.value, raw: c.raw, line: c.line });
      });
    });
    var claimsByPolicy = {};
    claims.forEach(function (c) {
      if (!claimsByPolicy[c.policy]) claimsByPolicy[c.policy] = [];
      claimsByPolicy[c.policy].push(c);
    });
    var conflictPolicies = {};
    var conflictRecords = [];
    Object.keys(claimsByPolicy).forEach(function (pid) {
      var cs = claimsByPolicy[pid];
      var distinct = [];
      cs.forEach(function (c) { if (distinct.indexOf(c.value) === -1) distinct.push(c.value); });
      if (distinct.length > 1) {
        conflictPolicies[pid] = distinct;
        conflictRecords.push({ policy: pid, label: cs[0].label, values: distinct, claims: cs });
      }
    });
    conflictRecords.sort(function (a, b) { return a.policy < b.policy ? -1 : a.policy > b.policy ? 1 : 0; });

    var analyzed = list.map(function (d, i) {
      var findings = [];
      // 1. Links
      var links = { internal: 0, anchors: 0, external: 0, ok: 0, broken: 0 };
      var brokenByRaw = {};
      var brokenList = [];
      extractLinks(d.content).forEach(function (l) {
        var r = resolveLink(d.path, l.raw);
        if (r.kind === "external") { links.external++; return; }
        if (r.kind === "anchor") { links.anchors++; return; }
        links.internal++;
        if (list.some(function (x) { return x.path === r.path; })) {
          links.ok++;
          return;
        }
        links.broken++;
        if (!brokenByRaw[r.raw]) {
          brokenByRaw[r.raw] = true;
          brokenList.push({ raw: r.raw, path: r.path, line: l.line, text: l.text });
        }
      });
      brokenList.forEach(function (b) {
        var sug = suggestTarget(b.path, list);
        var detail = "Link target resolves to " + b.path + " (line " + b.line + "); no document with that path exists.";
        var fix;
        if (sug) {
          detail += " Closest match: \"" + sug.title + "\" at " + sug.path + " (token overlap " + Math.round(sug.score * 100) + "%).";
          fix = "In `" + d.path + "`, replace the link target `" + b.raw + "` with `" + sug.path + "` (closest match: \"" + sug.title + "\", overlap " + Math.round(sug.score * 100) + "%).";
        } else {
          detail += " No close match among existing documents.";
          fix = "In `" + d.path + "`, either create the missing page `" + b.path + "` or remove the link `[" + b.text + "](" + b.raw + ")` (line " + b.line + ").";
        }
        findings.push({
          type: "BROKEN_LINK",
          severity: "high",
          title: "Broken link: " + b.raw,
          detail: detail,
          fix: fix,
          evidence: "[" + b.text + "](" + b.raw + ")",
          line: b.line,
          suggestion: sug
        });
      });

      // 2. Stale review
      var age = null;
      var stalePts = 0;
      if (d.last_reviewed === "" || !isValidDateString(d.last_reviewed)) {
        stalePts = DEDUCTIONS.stale.critical;
        findings.push({
          type: "STALE_DOC",
          severity: "critical",
          title: "Missing review date",
          detail: "No valid last_reviewed date is set. Treated as older than 365 days (critical).",
          fix: "Add `last_reviewed: " + asOf + "` (the date of the last factual review) to the front matter of `" + d.path + "`.",
          evidence: "last_reviewed: (empty)"
        });
      } else {
        age = daysBetween(d.last_reviewed, asOf);
        if (age === null) age = 0;
        if (age > STALE_THRESHOLDS.critical) {
          stalePts = DEDUCTIONS.stale.critical;
          findings.push({
            type: "STALE_DOC",
            severity: "critical",
            title: "Stale review: " + age + " days since last review",
            detail: "last_reviewed " + d.last_reviewed + " is " + age + " days before " + asOf + " (>365d = critical).",
            fix: "Confirm the page is still accurate, then set `last_reviewed: " + asOf + "` in the front matter of `" + d.path + "`.",
            evidence: "last_reviewed: " + d.last_reviewed
          });
        } else if (age > STALE_THRESHOLDS.high) {
          stalePts = DEDUCTIONS.stale.high;
          findings.push({
            type: "STALE_DOC",
            severity: "high",
            title: "Stale review: " + age + " days since last review",
            detail: "last_reviewed " + d.last_reviewed + " is " + age + " days before " + asOf + " (>180d = high).",
            fix: "Confirm the page is still accurate, then set `last_reviewed: " + asOf + "` in the front matter of `" + d.path + "`.",
            evidence: "last_reviewed: " + d.last_reviewed
          });
        } else if (age > STALE_THRESHOLDS.medium) {
          stalePts = DEDUCTIONS.stale.medium;
          findings.push({
            type: "STALE_DOC",
            severity: "medium",
            title: "Stale review: " + age + " days since last review",
            detail: "last_reviewed " + d.last_reviewed + " is " + age + " days before " + asOf + " (>90d = medium).",
            fix: "Confirm the page is still accurate, then set `last_reviewed: " + asOf + "` in the front matter of `" + d.path + "`.",
            evidence: "last_reviewed: " + d.last_reviewed
          });
        }
      }

      // 3. Deprecated terms
      var termHits = findDeprecatedTerms(d.content);
      var termCount = 0;
      termHits.forEach(function (t) {
        termCount += t.count;
        findings.push({
          type: "DEPRECATED_TERM",
          severity: "medium",
          title: "Deprecated term: \"" + t.term + "\"",
          detail: "Found " + t.count + " occurrence" + (t.count === 1 ? "" : "s") + ". Use \"" + t.replacement + "\" instead.",
          fix: "In `" + d.path + "`, replace \"" + t.term + "\" with \"" + t.replacement + "\" (" + t.count + " occurrence" + (t.count === 1 ? "" : "s") + ").",
          evidence: t.term,
          count: t.count
        });
      });

      // 4. Missing owner
      var noOwner = d.owner === "" || /^(tbd|unassigned|none|n\/a|-)$/i.test(d.owner);
      if (noOwner) {
        findings.push({
          type: "NO_OWNER",
          severity: "medium",
          title: "No owner assigned",
          detail: "The owner field is " + (d.owner === "" ? "empty" : "\"" + d.owner + "\"") + ". Nobody is accountable for keeping this page current.",
          fix: "Add `owner: <team-or-role>` to the front matter of `" + d.path + "` (for example `owner: " + (d.team !== "Unassigned" ? slugify(d.team) + "-team" : "team-name") + "`).",
          evidence: "owner: " + (d.owner || "(empty)")
        });
      }

      // 5. Duplicate title
      var titleKey = normalizeTitle(d.title);
      var dupOthers = [];
      if (titleKey && titleGroups[titleKey] && titleGroups[titleKey].length > 1) {
        titleGroups[titleKey].forEach(function (idx) {
          if (idx !== i) dupOthers.push(list[idx]);
        });
      }
      var isDuplicate = dupOthers.length > 0;
      if (isDuplicate) {
        var otherPaths = dupOthers.map(function (o) { return o.path; });
        findings.push({
          type: "DUPLICATE_TITLE",
          severity: "medium",
          title: "Duplicate title: \"" + d.title + "\"",
          detail: "The same title is also used by " + otherPaths.join(", ") + ".",
          fix: "Merge or rename: give `" + d.path + "` a unique title (for example \"" + d.title + " (legacy)\") or redirect it to " + otherPaths[0] + ".",
          evidence: "title: " + d.title
        });
      }

      // 6. Policy conflicts
      var myClaims = claims.filter(function (c) { return c.docIndex === i; });
      var seenPolicy = {};
      var myConflictCount = 0;
      myClaims.forEach(function (c) {
        if (!conflictPolicies[c.policy]) return;
        if (seenPolicy[c.policy]) return;
        seenPolicy[c.policy] = true;
        myConflictCount++;
        var others = claimsByPolicy[c.policy].filter(function (o) { return o.docIndex !== i && o.value !== c.value; });
        var otherDesc = others.map(function (o) { return o.docPath + " says \"" + o.value + "\""; });
        var uniqOther = [];
        otherDesc.forEach(function (s) { if (uniqOther.indexOf(s) === -1) uniqOther.push(s); });
        findings.push({
          type: "POLICY_CONFLICT",
          severity: "high",
          title: "Policy conflict: " + c.label,
          detail: "This document says \"" + c.value + "\" while " + uniqOther.join("; ") + ".",
          fix: "Align " + c.label + " across docs: this page says \"" + c.value + "\" and " + uniqOther[0] + ". Pick one canonical value, update the other page, and link to the authoritative policy.",
          evidence: c.raw,
          policy: c.policy,
          value: c.value,
          line: c.line
        });
      });

      findings.sort(compareFindings);

      // Deduction breakdown (always 6 rows, sum <= 100)
      var brokenUnique = brokenList.length;
      var brokenPts = Math.min(DEDUCTIONS.broken_link.cap, brokenUnique * DEDUCTIONS.broken_link.per);
      var termPts = Math.min(DEDUCTIONS.deprecated_term.cap, termCount * DEDUCTIONS.deprecated_term.per);
      var noOwnerPts = noOwner ? DEDUCTIONS.no_owner.points : 0;
      var dupPts = isDuplicate ? DEDUCTIONS.duplicate_title.points : 0;
      var conflictPts = Math.min(DEDUCTIONS.policy_conflict.cap, myConflictCount * DEDUCTIONS.policy_conflict.per);
      var breakdown = [
        { key: "broken_link", label: "Broken links", points: brokenPts, max: DEDUCTIONS.broken_link.cap, detail: brokenUnique + " broken link" + (brokenUnique === 1 ? "" : "s") + " x " + DEDUCTIONS.broken_link.per + " (cap " + DEDUCTIONS.broken_link.cap + ")" },
        { key: "stale", label: "Stale review", points: stalePts, max: DEDUCTIONS.stale.cap, detail: age === null ? "review date missing (treated >365d)" : (age + " days since last review" + (stalePts ? "" : " (<=90d)")) },
        { key: "deprecated_term", label: "Deprecated terms", points: termPts, max: DEDUCTIONS.deprecated_term.cap, detail: termCount + " term occurrence" + (termCount === 1 ? "" : "s") + " x " + DEDUCTIONS.deprecated_term.per + " (cap " + DEDUCTIONS.deprecated_term.cap + ")" },
        { key: "no_owner", label: "No owner", points: noOwnerPts, max: DEDUCTIONS.no_owner.cap, detail: noOwner ? "owner field is empty" : "owner set" },
        { key: "duplicate_title", label: "Duplicate title", points: dupPts, max: DEDUCTIONS.duplicate_title.cap, detail: isDuplicate ? ("also used by " + dupOthers.length + " other page" + (dupOthers.length === 1 ? "" : "s")) : "unique title" },
        { key: "policy_conflict", label: "Policy conflicts", points: conflictPts, max: DEDUCTIONS.policy_conflict.cap, detail: myConflictCount + " conflicting policy claim" + (myConflictCount === 1 ? "" : "s") + " x " + DEDUCTIONS.policy_conflict.per + " (cap " + DEDUCTIONS.policy_conflict.cap + ")" }
      ];
      var rawDeduction = 0;
      breakdown.forEach(function (x) { rawDeduction += x.points; });
      var deduction = Math.min(100, rawDeduction);
      var health = 100 - deduction;
      var band = bandForScore(health);
      var topSeverity = findings.length ? findings[0].severity : "none";
      var types = [];
      findings.forEach(function (f) { if (types.indexOf(f.type) === -1) types.push(f.type); });
      types.sort(function (a, b) { return ISSUE_TYPE_ORDER.indexOf(a) - ISSUE_TYPE_ORDER.indexOf(b); });

      return {
        path: d.path,
        title: d.title,
        team: d.team,
        owner: d.owner,
        last_reviewed: d.last_reviewed,
        age_days: age,
        health: health,
        band: band,
        band_label: bandLabel(band),
        deduction: deduction,
        breakdown: breakdown,
        findings: findings,
        top_severity: topSeverity,
        issue_types: types,
        links: links,
        claims: myClaims.map(function (c) { return { policy: c.policy, label: c.label, value: c.value }; }),
        content_chars: d.content.length
      };
    });

    var summary = summarize(analyzed);
    summary.conflicting_policies = conflictRecords.length;
    return { version: VERSION, asOf: asOf, docs: analyzed, summary: summary, conflicts: conflictRecords };
  }

  function summarize(analyzed) {
    var s = {
      total_docs: analyzed.length,
      avg_health: 0,
      healthy: 0, watch: 0, at_risk: 0, critical: 0,
      total_findings: 0,
      by_severity: { critical: 0, high: 0, medium: 0, low: 0 },
      by_type: {},
      broken_links: 0, stale_docs: 0, deprecated_hits: 0, no_owner: 0, duplicate_titles: 0, policy_conflicts: 0,
      docs_with_findings: 0,
      internal_links: 0, external_links: 0, anchors: 0, ok_links: 0,
      conflicting_policies: 0
    };
    ISSUE_TYPE_ORDER.forEach(function (t) { s.by_type[t] = 0; });
    var sum = 0;
    analyzed.forEach(function (d) {
      sum += d.health;
      if (d.band === "HEALTHY") s.healthy++;
      else if (d.band === "WATCH") s.watch++;
      else if (d.band === "AT_RISK") s.at_risk++;
      else if (d.band === "CRITICAL") s.critical++;
      if (d.findings.length) s.docs_with_findings++;
      s.internal_links += d.links.internal;
      s.external_links += d.links.external;
      s.anchors += d.links.anchors;
      s.ok_links += d.links.ok;
      d.findings.forEach(function (f) {
        s.total_findings++;
        if (s.by_severity[f.severity] !== undefined) s.by_severity[f.severity]++;
        if (s.by_type[f.type] !== undefined) s.by_type[f.type]++;
        if (f.type === "BROKEN_LINK") s.broken_links++;
      });
      if (d.issue_types.indexOf("STALE_DOC") !== -1) s.stale_docs++;
      if (d.issue_types.indexOf("DEPRECATED_TERM") !== -1) s.deprecated_hits++;
      if (d.issue_types.indexOf("NO_OWNER") !== -1) s.no_owner++;
      if (d.issue_types.indexOf("DUPLICATE_TITLE") !== -1) s.duplicate_titles++;
      if (d.issue_types.indexOf("POLICY_CONFLICT") !== -1) s.policy_conflicts++;
    });
    s.avg_health = analyzed.length ? Math.round((sum / analyzed.length) * 10) / 10 : 0;
    return s;
  }

  // ---------------------------------------------------------------- filter / sort

  function filterDocs(docs, filters) {
    var f = filters || {};
    var severity = f.severity || "all";
    var team = f.team || "all";
    var issueType = f.issueType || "all";
    var q = String(f.search || "").trim().toLowerCase();
    return (docs || []).filter(function (d) {
      if (severity !== "all" && !d.findings.some(function (x) { return x.severity === severity; })) return false;
      if (team !== "all" && d.team !== team) return false;
      if (issueType !== "all" && d.issue_types.indexOf(issueType) === -1) return false;
      if (q) {
        var hay = [d.title, d.path, d.team, d.owner, d.band].join(" ") + " " +
          d.findings.map(function (x) { return x.title + " " + x.detail; }).join(" ");
        if (hay.toLowerCase().indexOf(q) === -1) return false;
      }
      return true;
    });
  }

  // sortKey: 'health' | 'title' | 'reviewed' | 'team'; dir: 'asc' | 'desc'
  function sortDocs(docs, sortKey, dir) {
    var key = sortKey || "health";
    var mul = dir === "desc" ? -1 : 1;
    var arr = (docs || []).slice();
    function cmp(a, b) {
      var r = 0;
      if (key === "health") r = a.health - b.health;
      else if (key === "title") r = cmpStr(normalizeTitle(a.title), normalizeTitle(b.title));
      else if (key === "reviewed") r = cmpStr(a.last_reviewed || "", b.last_reviewed || "");
      else if (key === "team") r = cmpStr(a.team.toLowerCase(), b.team.toLowerCase());
      if (r !== 0) return r * mul;
      r = cmpStr(normalizeTitle(a.title), normalizeTitle(b.title));
      if (r !== 0) return r;
      return cmpStr(a.path, b.path);
    }
    arr.sort(cmp);
    return arr;
  }

  function cmpStr(a, b) {
    if (a < b) return -1;
    if (a > b) return 1;
    return 0;
  }

  function exportOrder(docs) {
    return (docs || []).slice().sort(function (a, b) {
      if (a.health !== b.health) return a.health - b.health;
      return cmpStr(a.path, b.path);
    });
  }

  // ---------------------------------------------------------------- exports

  function csvEscape(v) {
    var s = v == null ? "" : String(v);
    if (/[",\n\r]/.test(s)) return "\"" + s.replace(/"/g, "\"\"") + "\"";
    return s;
  }

  function toCsv(analysis) {
    var docs = exportOrder(analysis && analysis.docs);
    var lines = [CSV_COLUMNS.join(",")];
    docs.forEach(function (d) {
      var top = d.findings.length ? d.findings[0] : null;
      var row = [
        d.path,
        d.title,
        d.team,
        d.owner,
        d.last_reviewed,
        d.age_days === null ? "" : d.age_days,
        d.health,
        d.band,
        d.deduction,
        d.top_severity,
        d.findings.length,
        d.links.broken,
        countTermOccurrences(d),
        d.issue_types.indexOf("DUPLICATE_TITLE") !== -1 ? "true" : "false",
        d.findings.filter(function (f) { return f.type === "POLICY_CONFLICT"; }).length,
        top ? top.title : "",
        top ? top.fix : ""
      ];
      lines.push(row.map(csvEscape).join(","));
    });
    return lines.join("\n") + "\n";
  }

  function countTermOccurrences(d) {
    var n = 0;
    d.findings.forEach(function (f) { if (f.type === "DEPRECATED_TERM") n += (f.count || 1); });
    return n;
  }

  function buildExport(analysis, meta) {
    var m = meta || {};
    return {
      meta: {
        tool: "DocPrune",
        engine_version: VERSION,
        as_of: analysis.asOf,
        mode: "SIMULATED / CLIENT-SIDE ONLY",
        source: m.source || "sample",
        format: m.format || "markdown",
        filename: m.filename || "",
        note: "Parsed and scored locally in the browser. No links were crawled or fetched."
      },
      summary: analysis.summary,
      conflicts: analysis.conflicts.map(function (c) {
        return { policy: c.policy, label: c.label, values: c.values, claims: c.claims.map(function (x) { return { path: x.docPath, value: x.value, line: x.line }; }) };
      }),
      documents: exportOrder(analysis.docs).map(function (d) {
        return {
          path: d.path, title: d.title, team: d.team, owner: d.owner,
          last_reviewed: d.last_reviewed, age_days: d.age_days,
          health: d.health, band: d.band, deduction: d.deduction,
          top_severity: d.top_severity, issue_types: d.issue_types,
          links: d.links, claims: d.claims,
          breakdown: d.breakdown,
          findings: d.findings.map(function (f) {
            return { type: f.type, severity: f.severity, title: f.title, detail: f.detail, fix: f.fix, evidence: f.evidence || "" };
          })
        };
      })
    };
  }

  function toJson(analysis, meta) {
    return JSON.stringify(buildExport(analysis, meta), null, 2) + "\n";
  }

  return {
    VERSION: VERSION,
    DEFAULT_AS_OF: DEFAULT_AS_OF,
    ISSUE_TYPES: ISSUE_TYPES,
    ISSUE_TYPE_ORDER: ISSUE_TYPE_ORDER,
    SEVERITIES: SEVERITIES,
    SEVERITY_RANK: SEVERITY_RANK,
    HEALTH_BANDS: HEALTH_BANDS,
    STALE_THRESHOLDS: STALE_THRESHOLDS,
    DEDUCTIONS: DEDUCTIONS,
    DEPRECATED_TERMS: DEPRECATED_TERMS,
    POLICY_RULES: POLICY_RULES,
    CSV_COLUMNS: CSV_COLUMNS,
    // helpers
    escapeRegExp: escapeRegExp,
    isValidDateString: isValidDateString,
    daysBetween: daysBetween,
    normalizeTitle: normalizeTitle,
    slugify: slugify,
    normalizePath: normalizePath,
    resolveLink: resolveLink,
    extractLinks: extractLinks,
    suggestTarget: suggestTarget,
    findDeprecatedTerms: findDeprecatedTerms,
    extractPolicyClaims: extractPolicyClaims,
    bandForScore: bandForScore,
    bandLabel: bandLabel,
    // parsing
    parseMarkdownBundle: parseMarkdownBundle,
    parseCsv: parseCsv,
    detectFormat: detectFormat,
    parseAny: parseAny,
    // analysis
    analyzeWiki: analyzeWiki,
    filterDocs: filterDocs,
    sortDocs: sortDocs,
    exportOrder: exportOrder,
    toCsv: toCsv,
    buildExport: buildExport,
    toJson: toJson
  };
});
