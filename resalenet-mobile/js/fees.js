/*!
 * ResaleNet fee engine v1.0.0
 * Deterministic, offline fee math for U.S. sellers on eBay, Poshmark, Mercari, Depop and Vinted.
 * No network calls, no dependencies. Runs in the browser (window.ResaleNetFees) and in Node (module.exports).
 *
 * Fee rules were checked against the platforms' own pages on 2026-12-22 (RULES_CHECKED).
 * Sources and the exact wording of each rule are in SOURCES below and in store/LISTING.md.
 * Rates change. Anything not confirmed on an official page is marked in the notes as an estimate.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.ResaleNetFees = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var RULES_CHECKED = '2026-12-22';
  var ENGINE_VERSION = '1.0.0';
  var PLATFORM_ORDER = ['poshmark', 'ebay', 'mercari', 'depop', 'vinted'];

  /* ------------------------------------------------------------------ *
   * Sources (all read on RULES_CHECKED)
   * ------------------------------------------------------------------ */
  var SOURCES = {
    ebay: {
      key: 'ebay',
      name: 'eBay',
      url: 'https://www.ebay.com/help/selling/fees-credits-invoices/fee-tables?id=4822',
      urlLabel: 'eBay — Selling fees',
      effective: 'Fee table as published on 2026-12-22 (rates for sellers without a Store subscription)',
      checked: RULES_CHECKED,
      headline: '13.6% + $0.40 per order (most categories)',
      rule: 'Final value fee is a percentage of the total amount of the sale (item price, handling, shipping collected from the buyer, and sales tax) plus a per-order fee: $0.30 for orders of $10.00 or less, $0.40 for orders over $10.00. Most categories 13.6% up to $7,500 per item, then 2.35%. Category rates and tiers differ (see EBAY_CATEGORIES).'
    },
    poshmark: {
      key: 'poshmark',
      name: 'Poshmark',
      url: 'https://www.poshmark.com/terms#fee-policy',
      urlLabel: 'Poshmark — Fee Policy (v1.7)',
      effective: 'U.S. Fee Policy v1.7, effective November 25, 2024',
      checked: RULES_CHECKED,
      headline: '$2.95 under $15, then 20%',
      rule: 'Seller fee on the final order price: $2.95 flat for sales under $15; 20% for sales of $15 and above (you keep 80%). Shipping and sales tax are paid by the buyer and are not part of the fee. Poshmark traces the current text to poshmark.com/terms#fee-policy and poshmark.com/posh_guide/get_started_on_poshmark.'
    },
    mercari: {
      key: 'mercari',
      name: 'Mercari',
      url: 'https://www.mercari.com/us/help_center/article/169/',
      urlLabel: 'Mercari — Fees on Mercari',
      effective: 'Selling fee effective January 6, 2025 (help page updated October 23, 2026)',
      checked: RULES_CHECKED,
      headline: '10% of item + buyer-paid shipping',
      rule: 'A 10% selling fee is charged on the combined item price and buyer-paid shipping. No separate payment processing fee applies to listings created or updated on or after January 6, 2025. Buyers pay a 3.6% Buyer Protection fee. Direct deposit cash-out is $0; Instant Pay is $3.'
    },
    depop: {
      key: 'depop',
      name: 'Depop',
      url: 'https://depophelp.zendesk.com/hc/en-gb/articles/360001791127-Seller-fees-and-charges',
      urlLabel: 'Depop — Seller fees and charges',
      effective: 'U.S. sellers; boosted-listing rate for new listings from March 23, 2026',
      checked: RULES_CHECKED,
      headline: 'No selling fee · 3.3% + $0.45 processing',
      rule: 'No Depop selling fee is charged to U.S. sellers. Depop Payments (Stripe) processing fee: 3.3% + $0.45 on the item sale price plus shipping costs and any applicable taxes. Boosted listings: 12% of the item price (and shipping if you did not use a Depop label). Buyers pay a marketplace fee of up to 5% + up to $1.'
    },
    vinted: {
      key: 'vinted',
      name: 'Vinted',
      url: 'https://www.vinted.com/pricelist',
      urlLabel: 'Vinted — Price List (U.S.)',
      effective: 'Price List last updated October 8, 2026',
      checked: RULES_CHECKED,
      headline: 'No seller fee · buyer pays 5% + $0.70',
      rule: 'There are no selling fees on Vinted in the U.S. — you keep 100% of the item price. Buyers pay the Vinted fee (usually 5% + $0.70) and shipping (vinted.com/help/26, vinted.com/how_it_works). Optional item bumps are paid by the seller.'
    }
  };

  /* ------------------------------------------------------------------ *
   * eBay U.S. category table (fees page, checked 2026-12-22)
   * tiers: [upper bound of the portion, rate], applied to the total amount of the sale.
   * ------------------------------------------------------------------ */
  var EBAY_CATEGORIES = {
    most: {
      key: 'most',
      label: 'Most categories',
      rateLabel: '13.6%',
      tiers: [[7500, 0.136], [Infinity, 0.0235]],
      perOrder: true
    },
    books: {
      key: 'books',
      label: 'Books, movies & TV, music',
      rateLabel: '15.3%',
      tiers: [[7500, 0.153], [Infinity, 0.0235]],
      perOrder: true
    },
    collectibles: {
      key: 'collectibles',
      label: 'Trading cards, comics, collectibles',
      rateLabel: '13.25%',
      tiers: [[7500, 0.1325], [Infinity, 0.0235]],
      perOrder: true
    },
    coins: {
      key: 'coins',
      label: 'Coins & paper money (not bullion)',
      rateLabel: '13.25%',
      tiers: [[7500, 0.1325], [Infinity, 0.0235]],
      perOrder: true
    },
    womens_bags: {
      key: 'womens_bags',
      label: "Women's bags & handbags",
      rateLabel: '15% / 9%',
      tiers: [[2000, 0.15], [Infinity, 0.09]],
      perOrder: true
    },
    jewelry: {
      key: 'jewelry',
      label: 'Jewelry (not watches)',
      rateLabel: '15% / 9%',
      tiers: [[5000, 0.15], [Infinity, 0.09]],
      perOrder: true
    },
    watches: {
      key: 'watches',
      label: 'Watches, parts & accessories',
      rateLabel: '15% / 6.5% / 3%',
      tiers: [[1000, 0.15], [7500, 0.065], [Infinity, 0.03]],
      perOrder: true
    },
    guitars: {
      key: 'guitars',
      label: 'Guitars & basses',
      rateLabel: '6.7%',
      tiers: [[7500, 0.067], [Infinity, 0.0235]],
      perOrder: true
    },
    athletic_shoes: {
      key: 'athletic_shoes',
      label: 'Athletic shoes',
      rateLabel: '8% at $150+',
      athleticShoes: true,
      perOrder: true
    }
  };

  /* ------------------------------------------------------------------ *
   * Small numeric helpers (all money is rounded to whole cents)
   * ------------------------------------------------------------------ */
  function round2(x) {
    if (!Number.isFinite(x)) return 0;
    return Math.round(Number((x * 100).toFixed(6))) / 100;
  }
  function round1(x) {
    if (!Number.isFinite(x)) return 0;
    return Math.round(x * 10) / 10;
  }
  function floor2(x) {
    if (!Number.isFinite(x)) return 0;
    return Math.floor(x * 100 + 1e-7) / 100;
  }
  function num(v) {
    if (typeof v === 'number') return Number.isFinite(v) ? v : 0;
    if (v == null) return 0;
    var n = parseFloat(String(v).replace(/[^0-9.\-]/g, ''));
    return Number.isFinite(n) ? n : 0;
  }
  function nonNeg(v) {
    v = round2(num(v));
    return v > 0 ? v : 0;
  }

  function formatUSD(n) {
    n = Number.isFinite(n) ? n : 0;
    var neg = n < -0.004;
    var parts = Math.abs(n).toFixed(2).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (neg ? '-$' : '$') + parts[0] + '.' + parts[1];
  }
  function formatPct(n) {
    if (!Number.isFinite(n)) return '—';
    return (Math.round(n * 10) / 10).toFixed(1) + '%';
  }

  /* ------------------------------------------------------------------ *
   * eBay helpers
   * ------------------------------------------------------------------ */
  function ebayTiered(amount, tiers) {
    var fee = 0;
    var prev = 0;
    for (var i = 0; i < tiers.length; i++) {
      var cap = tiers[i][0];
      var rate = tiers[i][1];
      var top = Math.min(amount, cap);
      if (top > prev) fee += (top - prev) * rate;
      if (amount <= cap) break;
      prev = cap;
    }
    return fee;
  }

  function ebayPerOrder(total) {
    return total <= 10 ? 0.30 : 0.40;
  }

  /* Net payout for an eBay order with no seller-paid costs. Used for threshold hints. */
  function ebayNetAtTotal(total, categoryKey, international) {
    total = round2(total);
    var cat = EBAY_CATEGORIES[categoryKey] || EBAY_CATEGORIES.most;
    var fvf;
    var perOrder;
    if (cat.athleticShoes) {
      if (total >= 150) {
        fvf = round2(total * 0.08);
        perOrder = 0;
      } else {
        fvf = round2(total * 0.136);
        perOrder = ebayPerOrder(total);
      }
    } else {
      fvf = round2(ebayTiered(total, cat.tiers));
      perOrder = ebayPerOrder(total);
    }
    var intl = international ? round2(total * 0.0165) : 0;
    return round2(total - fvf - perOrder - intl);
  }

  /* ------------------------------------------------------------------ *
   * Poshmark $15 step helpers
   * ------------------------------------------------------------------ */
  function poshmarkFeeAt(price) {
    price = round2(num(price));
    if (price <= 0) return 0;
    return price < 15 ? 2.95 : round2(price * 0.20);
  }
  function poshmarkNetAt(price) {
    price = round2(num(price));
    if (price <= 0) return 0;
    return round2(price - poshmarkFeeAt(price));
  }
  function poshmarkCliff(price) {
    price = round2(num(price));
    var net1499 = poshmarkNetAt(14.99);
    var net1500 = poshmarkNetAt(15.00);
    var first = null;
    for (var c = 1500; c <= 2000; c++) {
      if (poshmarkNetAt(c / 100) > net1499) {
        first = c / 100;
        break;
      }
    }
    return {
      threshold: 15,
      netAt14_99: net1499,
      netAt15_00: net1500,
      firstPriceToBeat: first,
      netAtFirstPriceToBeat: first == null ? null : poshmarkNetAt(first),
      inCliffBand: price >= 15 && first != null && price < first,
      nearBelow: price >= 14 && price < 15,
      netAtPrice: poshmarkNetAt(price)
    };
  }

  /* ------------------------------------------------------------------ *
   * Input normalisation
   * ------------------------------------------------------------------ */
  function normalizeTarget(t) {
    t = t || {};
    var type = t.type === 'margin' || t.type === 'profit' ? t.type : 'roi';
    var value = num(t.value);
    if (!(value > 0)) value = type === 'roi' ? 30 : (type === 'margin' ? 25 : 10);
    return { type: type, value: value };
  }

  function normalizeInput(input) {
    input = input || {};
    var platform = SOURCES[input.platform] ? input.platform : 'ebay';
    var price = nonNeg(input.price);
    var buyerShipping = nonNeg(input.buyerShipping);
    var taxRate = Math.max(0, num(input.taxRate));
    var taxAmount;
    if (taxRate > 0) {
      taxAmount = round2((price + buyerShipping) * taxRate / 100);
    } else {
      taxAmount = nonNeg(input.taxAmount);
    }
    var categoryKey = EBAY_CATEGORIES[input.category] ? input.category : 'most';
    var custom = input.customFee && input.customFee.enabled ? input.customFee : null;
    return {
      platform: platform,
      price: price,
      buyerShipping: buyerShipping,
      taxRate: taxRate,
      taxAmount: taxAmount,
      category: categoryKey,
      international: !!input.international,
      boosted: !!input.boosted,
      usesPlatformLabel: input.usesPlatformLabel !== false,
      sellerShipping: nonNeg(input.sellerShipping),
      packaging: nonNeg(input.packaging),
      otherCost: nonNeg(input.otherCost),
      sourcingCost: nonNeg(input.sourcingCost),
      target: normalizeTarget(input.target),
      customFee: custom
    };
  }

  /* Base the platform fee is normally charged on (also used for a custom override). */
  function feeBaseFor(platform, n) {
    switch (platform) {
      case 'ebay': return round2(n.price + n.buyerShipping + n.taxAmount);
      case 'poshmark': return n.price;
      case 'mercari': return round2(n.price + n.buyerShipping);
      case 'depop': return round2(n.price + n.buyerShipping + n.taxAmount);
      case 'vinted': return n.price;
      default: return n.price;
    }
  }

  /* Money the seller receives before fees (what is in their payout). */
  function payoutBaseFor(platform, n) {
    switch (platform) {
      case 'ebay':
      case 'mercari':
        return round2(n.price + n.buyerShipping);
      case 'depop':
        return round2(n.price + (n.usesPlatformLabel ? 0 : n.buyerShipping));
      case 'poshmark':
      case 'vinted':
        return n.price;
      default:
        return n.price;
    }
  }

  /* ------------------------------------------------------------------ *
   * Core fee computation for one sale
   * ------------------------------------------------------------------ */
  function computeCore(n) {
    var platform = n.platform;
    var price = n.price;
    var lines = [];
    var notes = [];
    var buyerFee = 0;
    var buyerFeeNote = '';
    var buyerFeeIsEstimate = false;
    var detail = {};

    if (n.customFee && price > 0) {
      var base = feeBaseFor(platform, n);
      var pct = Math.max(0, num(n.customFee.pct));
      var fixed = nonNeg(n.customFee.fixed);
      var customAmount = round2(round2(base * pct / 100) + fixed);
      lines.push({
        key: 'custom',
        label: SOURCES[platform].name + ' fee (custom override)',
        amount: customAmount,
        detail: pct + '% + ' + formatUSD(fixed) + ' on ' + formatUSD(base)
      });
    } else if (price > 0) {
      if (platform === 'ebay') {
        var cat = EBAY_CATEGORIES[n.category] || EBAY_CATEGORIES.most;
        var total = round2(price + n.buyerShipping + n.taxAmount);
        var fvf, perOrder = 0, fvfDetail;
        if (cat.athleticShoes) {
          if (total >= 150) {
            fvf = round2(total * 0.08);
            perOrder = 0;
            fvfDetail = '8% of ' + formatUSD(total) + ' (athletic shoes, $150+ total: 8%, no per-order fee)';
          } else {
            fvf = round2(total * 0.136);
            perOrder = ebayPerOrder(total);
            fvfDetail = '13.6% of ' + formatUSD(total) + ' (athletic shoes under $150 total)';
          }
        } else {
          fvf = round2(ebayTiered(total, cat.tiers));
          perOrder = cat.perOrder === false ? 0 : ebayPerOrder(total);
          fvfDetail = cat.rateLabel + ' of ' + formatUSD(total) + ' total amount of the sale (item + shipping + tax)';
        }
        lines.push({ key: 'ebay_fvf', label: 'Final value fee (' + cat.rateLabel + ')', amount: fvf, detail: fvfDetail });
        if (perOrder > 0) {
          lines.push({
            key: 'ebay_per_order',
            label: 'Per-order fee',
            amount: perOrder,
            detail: total <= 10 ? '$0.30 for orders of $10.00 or less' : '$0.40 for orders over $10.00'
          });
        }
        if (n.international) {
          var intl = round2(total * 0.0165);
          lines.push({ key: 'ebay_international', label: 'International fee (1.65%)', amount: intl, detail: 'Buyer outside the U.S. and not using eBay International Shipping' });
        }
        detail.totalSale = total;
        detail.category = cat.key;
        detail.perOrder = perOrder;
        buyerFeeNote = 'Buyer pays the item price, shipping and sales tax. eBay charges its fee on all of it, including tax.';
      } else if (platform === 'poshmark') {
        var pfee = poshmarkFeeAt(price);
        lines.push({
          key: 'poshmark_fee',
          label: price < 15 ? 'Poshmark flat fee (under $15)' : 'Poshmark fee (20%)',
          amount: pfee,
          detail: price < 15 ? '$2.95 flat on sales under $15' : '20% of the sale price — you keep 80%'
        });
        buyerFeeNote = 'Buyer pays the PoshPost label ($6.49 up to 5 lb) and sales tax. Neither is part of your fee.';
        if (n.buyerShipping > 0) notes.push('Poshmark buyers pay shipping through a Poshmark label. Buyer-paid shipping is not part of your payout.');
      } else if (platform === 'mercari') {
        var mbase = round2(price + n.buyerShipping);
        var mfee = round2(mbase * 0.10);
        lines.push({
          key: 'mercari_fee',
          label: 'Mercari selling fee (10%)',
          amount: mfee,
          detail: '10% of item price + buyer-paid shipping (' + formatUSD(mbase) + ')'
        });
        buyerFee = round2(mbase * 0.036);
        buyerFeeNote = 'Buyer pays a 3.6% Buyer Protection fee (' + formatUSD(buyerFee) + ') at checkout. Direct deposit cash-out is $0; Instant Pay is $3.';
      } else if (platform === 'depop') {
        var dbase = round2(price + n.buyerShipping + n.taxAmount);
        var processing = round2(round2(dbase * 0.033) + 0.45);
        lines.push({
          key: 'depop_processing',
          label: 'Depop Payments processing fee',
          amount: processing,
          detail: '3.3% + $0.45 on item, shipping and tax (' + formatUSD(dbase) + ') · no Depop selling fee for U.S. sellers'
        });
        if (n.boosted) {
          var boostBase = round2(price + (n.usesPlatformLabel ? 0 : n.buyerShipping));
          var boost = round2(boostBase * 0.12);
          lines.push({
            key: 'depop_boost',
            label: 'Boosted listing fee (12%)',
            amount: boost,
            detail: '12% of ' + formatUSD(boostBase) + ' (item price' + (n.usesPlatformLabel ? '' : ' + shipping') + ')'
          });
        }
        buyerFee = round2(price * 0.05 + 1);
        buyerFeeIsEstimate = true;
        buyerFeeNote = 'Buyer pays a marketplace fee of up to 5% + $1 (up to about ' + formatUSD(buyerFee) + ' here).';
        if (n.buyerShipping > 0 && n.usesPlatformLabel) notes.push('You are using a Depop label, so the buyer\'s shipping payment goes to the label, not your payout. The processing fee still includes shipping.');
      } else if (platform === 'vinted') {
        lines.push({ key: 'vinted_fee', label: 'Vinted selling fee', amount: 0, detail: 'No seller fee in the U.S. — you keep 100% of the item price' });
        buyerFee = round2(0.70 + price * 0.05);
        buyerFeeNote = 'Buyer pays the Vinted fee: $0.70 + 5% of the item price (about ' + formatUSD(buyerFee) + ' here), plus shipping.';
        if (n.buyerShipping > 0) notes.push('Vinted buyers pay shipping through prepaid labels. Buyer-paid shipping is not part of your payout.');
      }
    }

    var totalFees = 0;
    for (var i = 0; i < lines.length; i++) totalFees += lines[i].amount;
    totalFees = round2(totalFees);

    var payoutBase = payoutBaseFor(platform, n);
    var netPayout = round2(payoutBase - totalFees);

    return {
      platform: platform,
      price: price,
      buyerShipping: n.buyerShipping,
      taxRate: n.taxRate,
      taxAmount: n.taxAmount,
      payoutBase: payoutBase,
      feeLines: lines,
      totalFees: totalFees,
      netPayout: netPayout,
      buyerFee: buyerFee,
      buyerFeeIsEstimate: buyerFeeIsEstimate,
      buyerFeeNote: buyerFeeNote,
      notes: notes,
      detail: detail
    };
  }

  /* ------------------------------------------------------------------ *
   * Max buy price (reverse calculation from the sale price)
   * ------------------------------------------------------------------ */
  function maxBuyFromCore(core, costs, target) {
    var nonSourcing = round2(costs.sellerShipping + costs.packaging + costs.otherCost);
    var raw;
    var targetText;
    if (target.type === 'roi') {
      var r = target.value / 100;
      if (1 + r <= 0) {
        raw = -1;
      } else {
        raw = core.netPayout / (1 + r) - nonSourcing;
      }
      targetText = formatPct(target.value) + ' ROI';
    } else if (target.type === 'margin') {
      raw = core.netPayout - nonSourcing - (target.value / 100) * core.price;
      targetText = formatPct(target.value) + ' margin';
    } else {
      raw = core.netPayout - nonSourcing - target.value;
      targetText = formatUSD(target.value) + ' profit';
    }
    if (core.price <= 0) raw = -1; // no sale, no max buy
    var feasible = raw >= 0;
    return {
      maxBuy: feasible ? floor2(raw) : 0,
      raw: round2(raw),
      feasible: feasible,
      breakevenBuy: Math.max(0, floor2(core.netPayout - nonSourcing)),
      targetType: target.type,
      targetValue: target.value,
      targetText: targetText,
      nonSourcingCosts: nonSourcing
    };
  }

  /* ------------------------------------------------------------------ *
   * Warnings
   * ------------------------------------------------------------------ */
  function buildWarnings(core, n, costs, maxBuy) {
    var out = [];
    var platform = core.platform;

    if (platform === 'poshmark' && !(n.customFee && core.price > 0)) {
      var cliff = poshmarkCliff(core.price);
      if (cliff.inCliffBand) {
        out.push({
          code: 'poshmark-cliff',
          level: 'warning',
          title: 'Poshmark $15 step',
          message: 'At ' + formatUSD(core.price) + ' you keep ' + formatUSD(cliff.netAtPrice) + '. $14.99 keeps ' + formatUSD(cliff.netAt14_99) +
            '. Raise the price to ' + formatUSD(cliff.firstPriceToBeat) + ' to keep ' + formatUSD(cliff.netAtFirstPriceToBeat) + '.'
        });
      } else if (cliff.nearBelow) {
        out.push({
          code: 'poshmark-cliff',
          level: 'info',
          title: 'Poshmark $15 step',
          message: 'Poshmark takes $2.95 under $15 and 20% from $15. $14.99 keeps ' + formatUSD(cliff.netAt14_99) + '; $15.00 keeps ' + formatUSD(cliff.netAt15_00) +
            '; ' + formatUSD(cliff.firstPriceToBeat) + ' is the first price that beats $14.99.'
        });
      }
    }

    if (platform === 'ebay' && !(n.customFee && core.price > 0) && core.price > 0) {
      var cat = EBAY_CATEGORIES[n.category] || EBAY_CATEGORIES.most;
      var total = core.detail.totalSale;
      if (cat.athleticShoes) {
        if (total >= 140 && total < 150) {
          var net14999 = ebayNetAtTotal(149.99, 'athletic_shoes', false);
          var net150 = ebayNetAtTotal(150, 'athletic_shoes', false);
          out.push({
            code: 'ebay-shoes-step',
            level: 'info',
            title: 'Athletic shoes: $150 step',
            message: 'At a $150.00 total (item + shipping + tax) the fee drops to 8% with no per-order fee. A $150.00 total nets ' +
              formatUSD(net150) + ' vs ' + formatUSD(net14999) + ' at $149.99. This sale is ' + formatUSD(round2(150 - total)) + ' below the step.'
          });
        }
      } else if (total > 10) {
        var netAt10 = ebayNetAtTotal(10, cat.key, false);
        var firstBeat = null;
        for (var c = 1001; c <= 1300; c++) {
          if (ebayNetAtTotal(c / 100, cat.key, false) > netAt10) {
            firstBeat = c / 100;
            break;
          }
        }
        if (firstBeat != null && total < firstBeat) {
          out.push({
            code: 'ebay-order-step',
            level: 'info',
            title: 'eBay per-order fee step',
            message: 'Orders over $10.00 pay a $0.40 per-order fee instead of $0.30. A $10.00 order nets ' + formatUSD(netAt10) +
              '; a $10.01 order nets ' + formatUSD(ebayNetAtTotal(10.01, cat.key, false)) + '. ' + formatUSD(firstBeat) + ' is the first total that beats $10.00.'
          });
        }
      }
    }

    if (core.price > 0 && core.netPayout < 0) {
      out.push({
        code: 'negative-payout',
        level: 'warning',
        title: 'Fees exceed the sale price',
        message: 'After fees this sale leaves ' + formatUSD(core.netPayout) + '. Raise the price or sell elsewhere.'
      });
    }

    var netProfit = round2(core.netPayout - maxBuy.nonSourcingCosts - costs.sourcingCost);
    var invested = round2(maxBuy.nonSourcingCosts + costs.sourcingCost);
    if (costs.sourcingCost > 0 && netProfit < 0) {
      out.push({
        code: 'negative-profit',
        level: 'warning',
        title: 'Loss at this price',
        message: 'At ' + formatUSD(costs.sourcingCost) + ' cost you lose ' + formatUSD(Math.abs(netProfit)) +
          '. Your break-even purchase price is ' + formatUSD(maxBuy.breakevenBuy) + '.'
      });
    } else if (costs.sourcingCost > 0 && maxBuy.feasible && costs.sourcingCost > maxBuy.maxBuy && netProfit >= 0) {
      out.push({
        code: 'above-target',
        level: 'warning',
        title: 'Above your target',
        message: 'At ' + formatUSD(costs.sourcingCost) + ' cost you are above the ' + formatUSD(maxBuy.maxBuy) + ' max for ' + maxBuy.targetText + '.'
      });
    }
    if (!maxBuy.feasible && core.price > 0) {
      out.push({
        code: 'target-unreachable',
        level: 'info',
        title: 'No room for that target',
        message: 'At this sale price, fees and selling costs leave nothing for a ' + maxBuy.targetText + ' at any purchase price.'
      });
    }

    return out;
  }

  /* ------------------------------------------------------------------ *
   * Public: calculate one sale in full
   * ------------------------------------------------------------------ */
  function calculate(input) {
    var n = normalizeInput(input);
    var core = computeCore(n);
    var costs = {
      sellerShipping: n.sellerShipping,
      packaging: n.packaging,
      otherCost: n.otherCost,
      sourcingCost: n.sourcingCost
    };
    var nonSourcing = round2(costs.sellerShipping + costs.packaging + costs.otherCost);
    var invested = round2(nonSourcing + costs.sourcingCost);
    var netProfit = round2(core.netPayout - nonSourcing - costs.sourcingCost);
    var roiPct = invested > 0 ? round1((netProfit / invested) * 100) : null;
    var marginPct = core.price > 0 ? round1((netProfit / core.price) * 100) : null;
    var maxBuy = maxBuyFromCore(core, costs, n.target);
    var warnings = buildWarnings(core, n, costs, maxBuy);

    return {
      platform: core.platform,
      platformName: SOURCES[core.platform].name,
      price: core.price,
      buyerShipping: core.buyerShipping,
      taxRate: core.taxRate,
      taxAmount: core.taxAmount,
      payoutBase: core.payoutBase,
      feeLines: core.feeLines,
      totalFees: core.totalFees,
      netPayout: core.netPayout,
      buyerFee: core.buyerFee,
      buyerFeeIsEstimate: core.buyerFeeIsEstimate,
      buyerFeeNote: core.buyerFeeNote,
      notes: core.notes,
      costs: costs,
      nonSourcingCosts: nonSourcing,
      invested: invested,
      netProfit: netProfit,
      roiPct: roiPct,
      marginPct: marginPct,
      target: n.target,
      maxBuy: maxBuy,
      breakevenBuy: maxBuy.breakevenBuy,
      warnings: warnings,
      source: SOURCES[core.platform],
      rulesChecked: RULES_CHECKED,
      engineVersion: ENGINE_VERSION
    };
  }

  /* ------------------------------------------------------------------ *
   * Public: max buy price only
   * ------------------------------------------------------------------ */
  function maxBuyPrice(input) {
    var n = normalizeInput(input);
    var core = computeCore(n);
    var costs = { sellerShipping: n.sellerShipping, packaging: n.packaging, otherCost: n.otherCost, sourcingCost: 0 };
    return maxBuyFromCore(core, costs, n.target);
  }

  /* ------------------------------------------------------------------ *
   * Public: lowest price to accept for the target
   * ------------------------------------------------------------------ */
  function meetsTarget(res, target) {
    if (res.price <= 0) return false;
    if (target.type === 'roi') {
      if (res.invested <= 0) return res.netProfit >= 0;
      return res.netProfit >= (target.value / 100) * res.invested - 1e-9;
    }
    if (target.type === 'margin') {
      return res.netProfit >= (target.value / 100) * res.price - 1e-9;
    }
    return res.netProfit >= target.value - 1e-9;
  }

  function searchMinPrice(baseInput, target, loCents, hiCents) {
    function ok(c) {
      return meetsTarget(calculate(Object.assign({}, baseInput, { price: c / 100 })), target);
    }
    if (!ok(hiCents)) return null;
    var lo = loCents;
    var hi = hiCents;
    while (lo < hi) {
      var mid = Math.floor((lo + hi) / 2);
      if (ok(mid)) hi = mid; else lo = mid + 1;
    }
    return lo / 100;
  }

  function minimumAcceptPrice(input) {
    var n = normalizeInput(input);
    var target = n.target;
    var base = Object.assign({}, input, { platform: n.platform });

    function findFrom(startCents) {
      var hi = startCents;
      for (var k = 0; k < 24; k++) {
        hi *= 2;
        if (hi > 100000000) return null;
        var found = searchMinPrice(base, target, startCents, hi);
        if (found != null) return found;
      }
      return null;
    }

    if (n.platform === 'poshmark' && !(n.customFee && n.customFee.enabled)) {
      // Two increasing stretches: under $15 (flat fee) and from the first price above the $15 step.
      var cliff = poshmarkCliff(15);
      var startAbove = cliff.firstPriceToBeat ? Math.round(cliff.firstPriceToBeat * 100) : 1506;
      var belowFound = null;
      if (meetsTarget(calculate(Object.assign({}, base, { price: 14.99 })), target)) {
        belowFound = searchMinPrice(base, target, 1, 1499);
      }
      var aboveFound = null;
      if (meetsTarget(calculate(Object.assign({}, base, { price: startAbove / 100 })), target)) {
        aboveFound = searchMinPrice(base, target, startAbove, 149999);
      } else {
        aboveFound = findFrom(startAbove);
      }
      var candidates = [belowFound, aboveFound].filter(function (v) { return v != null; });
      if (!candidates.length) return { found: false, price: null, target: target };
      var min = Math.min.apply(null, candidates);
      return { found: true, price: min, target: target };
    }

    var found = findFrom(1);
    return { found: found != null, price: found, target: target };
  }

  /* ------------------------------------------------------------------ *
   * Public: compare the same sale across all five platforms
   * ------------------------------------------------------------------ */
  function comparePlatforms(input) {
    input = input || {};
    var results = PLATFORM_ORDER.map(function (p) {
      var r = calculate(Object.assign({}, input, { platform: p }));
      return {
        platform: p,
        platformName: r.platformName,
        totalFees: r.totalFees,
        netPayout: r.netPayout,
        netProfit: r.netProfit,
        roiPct: r.roiPct,
        marginPct: r.marginPct,
        maxBuy: r.maxBuy.maxBuy,
        warnings: r.warnings
      };
    });
    var ranked = results.slice().sort(function (a, b) {
      if (b.netPayout !== a.netPayout) return b.netPayout - a.netPayout;
      return PLATFORM_ORDER.indexOf(a.platform) - PLATFORM_ORDER.indexOf(b.platform);
    });
    return { results: results, ranked: ranked, best: ranked[0] };
  }

  /* ------------------------------------------------------------------ *
   * Public: separate sales vs one bundle
   * ------------------------------------------------------------------ */
  function compareBundle(input) {
    input = input || {};
    var platform = SOURCES[input.platform] ? input.platform : 'poshmark';
    var rawItems = Array.isArray(input.items) ? input.items : [];
    var items = rawItems.map(function (it) {
      return typeof it === 'number' ? { price: it } : { price: num(it && it.price) };
    }).filter(function (it) { return it.price > 0; });
    if (!items.length) return null;

    var common = {
      platform: platform,
      buyerShipping: nonNeg(input.buyerShipping),
      taxRate: Math.max(0, num(input.taxRate)),
      taxAmount: nonNeg(input.taxAmount),
      category: input.category,
      international: !!input.international,
      boosted: !!input.boosted,
      usesPlatformLabel: input.usesPlatformLabel !== false
    };

    var separateFees = 0;
    var separateNet = 0;
    var separateRevenue = 0;
    var sepLines = [];
    for (var i = 0; i < items.length; i++) {
      var r = computeCore(normalizeInput(Object.assign({}, common, { price: items[i].price })));
      separateFees += r.totalFees;
      separateNet += r.netPayout;
      separateRevenue += r.price;
      sepLines.push({ price: r.price, fees: r.totalFees, netPayout: r.netPayout });
    }
    var bundle = computeCore(normalizeInput(Object.assign({}, common, { price: nonNeg(input.bundlePrice), buyerShipping: 0 })));
    var res = {
      platform: platform,
      platformName: SOURCES[platform].name,
      items: sepLines,
      separate: {
        revenue: round2(separateRevenue),
        fees: round2(separateFees),
        netPayout: round2(separateNet)
      },
      bundle: {
        revenue: bundle.price,
        fees: bundle.totalFees,
        netPayout: bundle.netPayout
      },
      difference: round2(bundle.netPayout - separateNet),
      winner: 'tie',
      note: ''
    };
    if (res.difference > 0.004) res.winner = 'bundle';
    else if (res.difference < -0.004) res.winner = 'separate';
    if (platform === 'ebay') {
      res.note = 'eBay charges one per-order fee per checkout. Separate sales here assume separate orders; a bundle bought in one checkout pays the per-order fee once.';
    } else if (platform === 'vinted') {
      res.note = 'Vinted has no seller fee, so bundling does not change your payout. It saves the buyer one shipping fee.';
    } else if (platform === 'depop') {
      res.note = 'Depop charges one 3.3% + $0.45 processing fee per payment. Separate sales here assume separate payments; a bundle paid once pays the $0.45 once.';
    } else if (platform === 'mercari') {
      res.note = 'Mercari charges 10% per sale. Separate sales here assume separate orders.';
    }
    return res;
  }

  /* ------------------------------------------------------------------ *
   * Public: parse a price out of page text ("US $38.00", "$1,299.50")
   * ------------------------------------------------------------------ */
  function parseMoney(text) {
    if (typeof text === 'number') return Number.isFinite(text) ? round2(text) : null;
    if (!text) return null;
    var s = String(text).replace(/\u00a0/g, ' ').replace(/[^\d.,\-]/g, ' ').replace(/\s+/g, ' ').trim();
    // Take the first numeric token.
    var m = s.match(/-?\d[\d,.\s]*/);
    if (!m) return null;
    // U.S. format: commas are thousands separators.
    var token = m[0].replace(/[\s,]/g, '');
    var v = parseFloat(token);
    if (!Number.isFinite(v)) return null;
    return round2(v);
  }

  return {
    RULES_CHECKED: RULES_CHECKED,
    ENGINE_VERSION: ENGINE_VERSION,
    PLATFORM_ORDER: PLATFORM_ORDER,
    SOURCES: SOURCES,
    EBAY_CATEGORIES: EBAY_CATEGORIES,
    calculate: calculate,
    maxBuyPrice: maxBuyPrice,
    minimumAcceptPrice: minimumAcceptPrice,
    comparePlatforms: comparePlatforms,
    compareBundle: compareBundle,
    poshmarkCliff: poshmarkCliff,
    poshmarkFeeAt: poshmarkFeeAt,
    poshmarkNetAt: poshmarkNetAt,
    ebayNetAtTotal: ebayNetAtTotal,
    parseMoney: parseMoney,
    formatUSD: formatUSD,
    formatPct: formatPct,
    round2: round2,
    num: num
  };
});
