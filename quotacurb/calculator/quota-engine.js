/*!
 * QuotaCurb cost engine v1.0.0
 * Pure functions shared by the browser calculator and the Node test runner.
 * No DOM, no network, no clock: every function is deterministic.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.QuotaCurbEngine = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var ENGINE_VERSION = '1.0.0';
  var DAYS_PER_MONTH = 30;
  var MINUTES_PER_DAY = 1440;
  var TOKENS_PER_MTOK = 1000000;

  var LIMITS = {
    requestsPerMonth: [0, 1000000000],
    inputTokens: [0, 2000000],
    outputTokens: [0, 1000000],
    cacheHitRate: [0, 100],
    peakMultiplier: [1, 100]
  };

  function isNumber(v) {
    return typeof v === 'number' && isFinite(v);
  }

  function roundTo(x, digits) {
    var m = Math.pow(10, digits);
    return Math.floor(x * m + 0.5) / m;
  }

  function round2(x) { return roundTo(x, 2); }
  function round6(x) { return roundTo(x, 6); }

  function toScenario(input) {
    var s = input || {};
    return {
      requestsPerMonth: Number(s.requestsPerMonth),
      inputTokens: Number(s.inputTokens),
      outputTokens: Number(s.outputTokens),
      cacheHitRate: Number(s.cacheHitRate),
      peakMultiplier: Number(s.peakMultiplier === undefined ? 1 : s.peakMultiplier)
    };
  }

  function validateScenario(input) {
    var errors = [];
    var s = toScenario(input);
    var keys = ['requestsPerMonth', 'inputTokens', 'outputTokens', 'cacheHitRate', 'peakMultiplier'];
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      var v = s[k];
      if (!isNumber(v)) {
        errors.push(k + ': must be a number');
        continue;
      }
      if (v < LIMITS[k][0] || v > LIMITS[k][1]) {
        errors.push(k + ': must be between ' + LIMITS[k][0] + ' and ' + LIMITS[k][1]);
      }
      if ((k === 'requestsPerMonth' || k === 'inputTokens' || k === 'outputTokens') && Math.floor(v) !== v) {
        errors.push(k + ': must be a whole number');
      }
    }
    return { ok: errors.length === 0, errors: errors };
  }

  function getModelById(models, id) {
    for (var i = 0; i < models.length; i++) {
      if (models[i].id === id) { return models[i]; }
    }
    return null;
  }

  /* Cost of one request for one model. */
  function perRequestCost(model, input) {
    var s = toScenario(input);
    var cachedTokens = s.inputTokens * s.cacheHitRate / 100;
    var uncachedTokens = s.inputTokens - cachedTokens;
    var cachedPriced = model.cached_input_per_mtok !== null && model.cached_input_per_mtok !== undefined;
    var cachedRate = cachedPriced ? model.cached_input_per_mtok : model.input_per_mtok;
    var inputCost = uncachedTokens / TOKENS_PER_MTOK * model.input_per_mtok;
    var cachedCost = cachedTokens / TOKENS_PER_MTOK * cachedRate;
    var outputCost = s.outputTokens / TOKENS_PER_MTOK * model.output_per_mtok;
    var total = inputCost + cachedCost + outputCost;
    return {
      cachedTokens: cachedTokens,
      uncachedTokens: uncachedTokens,
      cachedPriced: cachedPriced,
      cachedRate: cachedRate,
      inputCost: inputCost,
      cachedCost: cachedCost,
      outputCost: outputCost,
      total: total
    };
  }

  /* Monthly cost for one model in one scenario. */
  function monthlyCost(model, input) {
    var s = toScenario(input);
    var pr = perRequestCost(model, s);
    var req = s.requestsPerMonth;
    var inputMonthly = pr.inputCost * req;
    var cachedMonthly = pr.cachedCost * req;
    var outputMonthly = pr.outputCost * req;
    var total = pr.total * req;
    var noCachePerRequest = s.inputTokens / TOKENS_PER_MTOK * model.input_per_mtok + s.outputTokens / TOKENS_PER_MTOK * model.output_per_mtok;
    var noCacheTotal = noCachePerRequest * req;
    var cacheSavings = noCacheTotal - total;
    var tokensPerMonth = (s.inputTokens + s.outputTokens) * req;
    var blendedPerMtok = tokensPerMonth > 0 ? total / tokensPerMonth * TOKENS_PER_MTOK : 0;
    return {
      modelId: model.id,
      provider: model.provider,
      provider_id: model.provider_id,
      model: model.model,
      price_band: model.price_band,
      cachedPricing: model.cached_pricing,
      cachedPriced: pr.cachedPriced,
      perRequest: pr.total,
      inputCost: inputMonthly,
      cachedCost: cachedMonthly,
      outputCost: outputMonthly,
      total: total,
      noCacheTotal: noCacheTotal,
      cacheSavings: cacheSavings,
      cacheSavingsPct: noCacheTotal > 0 ? cacheSavings / noCacheTotal * 100 : 0,
      blendedPerMtok: blendedPerMtok,
      annual: total * 12
    };
  }

  /* Compare every model for a scenario. Sorted by total asc, ties by model id asc. */
  function compareModels(models, input) {
    var s = toScenario(input);
    var results = [];
    for (var i = 0; i < models.length; i++) {
      results.push(monthlyCost(models[i], s));
    }
    results.sort(function (a, b) {
      if (a.total < b.total) { return -1; }
      if (a.total > b.total) { return 1; }
      if (a.modelId < b.modelId) { return -1; }
      if (a.modelId > b.modelId) { return 1; }
      return 0;
    });
    var minTotal = results[0].total;
    var maxTotal = results[results.length - 1].total;
    for (var j = 0; j < results.length; j++) {
      var r = results[j];
      r.rank = j + 1;
      r.deltaVsCheapest = r.total - minTotal;
      r.deltaPctVsCheapest = minTotal > 0 ? r.deltaVsCheapest / minTotal * 100 : 0;
      r.shareOfPriciest = maxTotal > 0 ? r.total / maxTotal * 100 : 0;
    }
    return {
      results: results,
      count: results.length,
      cheapestId: results.length ? results[0].modelId : null,
      priciestId: results.length ? results[results.length - 1].modelId : null,
      minTotal: minTotal,
      maxTotal: maxTotal,
      spread: maxTotal - minTotal
    };
  }

  function averageRpm(requestsPerMonth) {
    return requestsPerMonth / (DAYS_PER_MONTH * MINUTES_PER_DAY);
  }

  function peakRpm(requestsPerMonth, peakMultiplier) {
    var m = peakMultiplier === undefined ? 1 : peakMultiplier;
    return averageRpm(requestsPerMonth) * m;
  }

  function requestsPerDay(requestsPerMonth) {
    return requestsPerMonth / DAYS_PER_MONTH;
  }

  function tokensPerMinute(input) {
    var s = toScenario(input);
    return (s.inputTokens + s.outputTokens) * averageRpm(s.requestsPerMonth);
  }

  function formatNumber(n) {
    var neg = n < 0;
    var v = Math.abs(n);
    var whole = Math.floor(v);
    var frac = v - whole;
    var digits = frac > 0 ? 2 : 0;
    if (digits === 0) {
      var str = String(whole);
      var out = '';
      while (str.length > 3) { out = ',' + str.slice(-3) + out; str = str.slice(0, -3); }
      return (neg ? '-' : '') + str + out;
    }
    var s2 = v.toFixed(2);
    var parts = s2.split('.');
    var ip = parts[0];
    var o2 = '';
    while (ip.length > 3) { o2 = ',' + ip.slice(-3) + o2; ip = ip.slice(0, -3); }
    return (neg ? '-' : '') + ip + o2 + '.' + parts[1];
  }

  function formatUsd(x) {
    var v = (x === null || x === undefined || !isFinite(x)) ? 0 : x;
    var neg = v < 0;
    var s = Math.abs(v).toFixed(2);
    var parts = s.split('.');
    var ip = parts[0];
    var out = '';
    while (ip.length > 3) { out = ',' + ip.slice(-3) + out; ip = ip.slice(0, -3); }
    return (neg ? '-$' : '$') + ip + out + '.' + parts[1];
  }

  function formatUsdPerRequest(x) {
    var v = (x === null || x === undefined || !isFinite(x)) ? 0 : x;
    return '$' + v.toFixed(4);
  }

  function csvCell(v) {
    var s = String(v);
    if (s.indexOf(',') !== -1 || s.indexOf('"') !== -1 || s.indexOf('\n') !== -1) {
      return '"' + s.replace(/"/g, '""') + '"';
    }
    return s;
  }

  function csvExport(comparison, input) {
    var s = toScenario(input);
    var lines = [];
    lines.push(['rank', 'model_id', 'provider', 'model', 'monthly_usd', 'per_request_usd', 'input_usd', 'cached_input_usd',
      'output_usd', 'blended_per_mtok_usd', 'cache_savings_usd', 'cached_price_published',
      'requests_per_month', 'input_tokens', 'output_tokens', 'cache_hit_rate'].join(','));
    for (var i = 0; i < comparison.results.length; i++) {
      var r = comparison.results[i];
      lines.push([
        r.rank, csvCell(r.modelId), csvCell(r.provider), csvCell(r.model),
        round6(r.total).toFixed(6), round6(r.perRequest).toFixed(6), round6(r.inputCost).toFixed(6),
        round6(r.cachedCost).toFixed(6), round6(r.outputCost).toFixed(6), round6(r.blendedPerMtok).toFixed(6),
        round6(r.cacheSavings).toFixed(6), r.cachedPriced ? 'yes' : 'no',
        s.requestsPerMonth, s.inputTokens, s.outputTokens, s.cacheHitRate
      ].join(','));
    }
    return lines.join('\n') + '\n';
  }

  function exportPayload(comparison, input, snapshotDate) {
    var s = toScenario(input);
    return {
      meta: {
        generator: 'QuotaCurb',
        engine_version: ENGINE_VERSION,
        snapshot_date: snapshotDate || '2026-12-30',
        currency: 'USD',
        price_tier: 'standard short-context list price per 1M tokens',
        status: 'live'
      },
      scenario: {
        requests_per_month: s.requestsPerMonth,
        input_tokens_per_request: s.inputTokens,
        output_tokens_per_request: s.outputTokens,
        cache_hit_rate_pct: s.cacheHitRate,
        peak_multiplier: s.peakMultiplier,
        avg_rpm: round6(averageRpm(s.requestsPerMonth)),
        peak_rpm: round6(peakRpm(s.requestsPerMonth, s.peakMultiplier))
      },
      summary: {
        model_count: comparison.count,
        cheapest_model_id: comparison.cheapestId,
        cheapest_monthly_usd: round6(comparison.minTotal),
        most_expensive_model_id: comparison.priciestId,
        most_expensive_monthly_usd: round6(comparison.maxTotal),
        spread_usd: round6(comparison.spread)
      },
      results: comparison.results.map(function (r) {
        return {
          rank: r.rank, model_id: r.modelId, provider: r.provider, model: r.model,
          monthly_usd: round6(r.total), annual_usd: round6(r.annual), per_request_usd: round6(r.perRequest),
          input_usd: round6(r.inputCost), cached_input_usd: round6(r.cachedCost), output_usd: round6(r.outputCost),
          blended_per_mtok_usd: round6(r.blendedPerMtok), cache_savings_usd: round6(r.cacheSavings),
          cached_price_published: r.cachedPriced
        };
      })
    };
  }

  return {
    ENGINE_VERSION: ENGINE_VERSION,
    LIMITS: LIMITS,
    roundTo: roundTo,
    round2: round2,
    round6: round6,
    toScenario: toScenario,
    validateScenario: validateScenario,
    getModelById: getModelById,
    perRequestCost: perRequestCost,
    monthlyCost: monthlyCost,
    compareModels: compareModels,
    averageRpm: averageRpm,
    peakRpm: peakRpm,
    requestsPerDay: requestsPerDay,
    tokensPerMinute: tokensPerMinute,
    formatNumber: formatNumber,
    formatUsd: formatUsd,
    formatUsdPerRequest: formatUsdPerRequest,
    csvExport: csvExport,
    exportPayload: exportPayload
  };
}));
