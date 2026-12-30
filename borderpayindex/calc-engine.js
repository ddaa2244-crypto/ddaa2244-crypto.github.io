/* FreeToolBay BorderPayIndex - shared pure calculation engine (includes the 10-country comparison UI helpers).
 * No DOM, no storage, no network. Loaded by the tool pages, the comparison page and the test harness.
 * Basis: 2026 employer statutory rates for US, UK, DE, JP, CA, AU, NL, SG, FR, and 2027 rates for KR
 * (official sources listed on the pages). FX snapshot: ECB euro reference rates, 29 December 2026.
 */
(function (root) {
  'use strict';

  var FX_DEFAULT = { USD: 1, EUR: 0.93791, GBP: 0.78236, JPY: 162.79, CAD: 1.43838, AUD: 1.53677, SGD: 1.30032, KRW: 1331.27 };

  var COUNTRIES = {
    US: {
      code: 'US', name: 'United States', currency: 'USD', salaryDefault: 100000,
      setupDefault: 2500, maintenanceDefault: 6500,
      headline: 'FICA 7.65% + FUTA 0.6% (net)'
    },
    UK: {
      code: 'UK', name: 'United Kingdom', currency: 'GBP', salaryDefault: 70000,
      setupDefault: 800, maintenanceDefault: 3500,
      headline: 'Employer NIC 15% + pension 3% min.'
    },
    DE: {
      code: 'DE', name: 'Germany', currency: 'EUR', salaryDefault: 76000,
      setupDefault: 2500, maintenanceDefault: 6000,
      headline: 'Social insurance ~21-24% (capped)'
    },
    JP: {
      code: 'JP', name: 'Japan', currency: 'JPY', salaryDefault: 7000000,
      setupDefault: 500000, maintenanceDefault: 900000,
      headline: 'Social insurance ~15-16% (capped)'
    },
    CA: {
      code: 'CA', name: 'Canada', currency: 'CAD', salaryDefault: 90000,
      setupDefault: 2000, maintenanceDefault: 5000,
      headline: 'CPP 5.95% + CPP2 4% + EI 2.282%'
    },
    AU: {
      code: 'AU', name: 'Australia', currency: 'AUD', salaryDefault: 120000,
      setupDefault: 1500, maintenanceDefault: 4000,
      headline: 'Super 12% + workers comp ~1.3% [ESTIMATE]'
    },
    NL: {
      code: 'NL', name: 'Netherlands', currency: 'EUR', salaryDefault: 70000,
      setupDefault: 2000, maintenanceDefault: 5500,
      headline: 'Employer social premiums ~17.8% (capped)'
    },
    SG: {
      code: 'SG', name: 'Singapore', currency: 'SGD', salaryDefault: 90000,
      setupDefault: 1200, maintenanceDefault: 3500,
      headline: 'CPF 17% (age band) + SDL'
    },
    FR: {
      code: 'FR', name: 'France', currency: 'EUR', salaryDefault: 70000,
      setupDefault: 2500, maintenanceDefault: 6000,
      headline: 'Employer contributions ~41%'
    },
    KR: {
      code: 'KR', name: 'South Korea', currency: 'KRW', salaryDefault: 60000000,
      setupDefault: 3000000, maintenanceDefault: 8000000, rateYear: '2027',
      headline: 'Social insurance ~11.8% (2027 rates)'
    }
  };

  var COUNTRY_ORDER = ['US', 'UK', 'DE', 'JP', 'CA', 'AU', 'NL', 'SG', 'FR', 'KR'];

  var RATE_YEAR = '2026';

  var RATES = {
    US: {
      oasdiRate: 0.062, oasdiCap: 184500,
      medicareRate: 0.0145,
      futaRate: 0.006, futaCap: 7000
    },
    UK: {
      nicRate: 0.15, secondaryThreshold: 5000,
      employmentAllowance: 10500,
      pensionRate: 0.03, pensionLower: 6240, pensionUpper: 50270,
      apprenticeshipRate: 0.005, apprenticeshipThreshold: 3000000, apprenticeshipAllowance: 15000
    },
    DE: {
      pensionRate: 0.093, unemploymentRate: 0.013, pensionUlCap: 101400,
      healthRate: 0.0875, careRate: 0.018, healthCap: 69750,
      insolvencyRate: 0.0015
    },
    JP: {
      healthRate: 0.04925, careRate: 0.0081, supportLevyRate: 0.00115, healthCap: 16680000,
      pensionRate: 0.0915, childcareRate: 0.0036, pensionCap: 7800000,
      employmentRate: 0.0085, workersCompRate: 0.003
    },
    CA: {
      cppRate: 0.0595, cppMin: 3500, cppMax: 74600,
      cpp2Rate: 0.04, cpp2Max: 85000,
      eiRate: 0.02282, eiMax: 68900
    },
    AU: {
      sgRate: 0.12, sgCap: 270830,
      workersCompRate: 0.013,
      payrollTaxRate: 0.0545, payrollTaxThreshold: 1200000
    },
    NL: {
      aofRate: 0.0627, awfRate: 0.0274, wkoRate: 0.0050, ufoRate: 0.0068,
      whkRate: 0.0152, zvwRate: 0.0610, premiumCap: 79409
    },
    SG: {
      cpfRates: { le55: 0.17, b55_60: 0.16, b60_65: 0.125, b65_70: 0.09, gt70: 0.075 },
      cpfAnnualBase: 96000, annualWageCeiling: 102000,
      sdlRate: 0.0025, sdlMax: 135, sdlMin: 24, sdlWageCap: 54000
    },
    FR: {
      pass: 48060, fourPass: 192240, eightPass: 384480,
      maladieRate: 0.13, csaRate: 0.003,
      vieillesseCappedRate: 0.0855, vieillesseUncappedRate: 0.0211,
      afRate: 0.0525, dialogueRate: 0.00016,
      chomageRate: 0.04, agsRate: 0.0025,
      fnalRate: 0.001,
      agircT1Rate: 0.0601, agircT2Rate: 0.1457, cetRate: 0.0021,
      formationSmall: 0.0055, formationLarge: 0.01, taxeApprentissageRate: 0.0068,
      smallFirmLimit: 11
    },
    KR: {
      pensionRate: 0.05, pensionCap: 79080000,
      healthRate: 0.03595, ltcRate: 0.00499705,
      unemploymentRate: 0.01,
      stabilityRates: { lt150: 0.0025, b150_999: 0.0045, b1000: 0.0065, b1000gov: 0.0085 },
      wciRate: 0.0147
    }
  };

  var SG_BAND_LABELS = {
    le55: '55 and below',
    b55_60: 'above 55 to 60',
    b60_65: 'above 60 to 65',
    b65_70: 'above 65 to 70',
    gt70: 'above 70'
  };
  var KR_BAND_LABELS = {
    lt150: 'under 150 employees',
    b150_999: '150 to 999 employees',
    b1000: '1,000 or more employees',
    b1000gov: '1,000 or more incl. state and local government'
  };

  /* ---------- numeric helpers ---------- */
  function isNum(v) {
    return typeof v === 'number' && isFinite(v);
  }
  function toNum(v, fallback) {
    if (isNum(v)) return v;
    if (typeof v === 'string') {
      var cleaned = v.replace(/,/g, '').trim();
      if (cleaned === '') return fallback;
      var n = Number(cleaned);
      return isFinite(n) ? n : fallback;
    }
    return fallback;
  }
  function clamp(v, lo, hi) {
    if (!isNum(v)) return lo;
    return v < lo ? lo : (v > hi ? hi : v);
  }
  function r2(v) {
    if (!isNum(v)) return 0;
    var s = v < 0 ? -1 : 1;
    return s * Math.floor(Math.abs(v) * 100 + 0.5 + 1e-9) / 100;
  }
  function rInt(v) {
    if (!isNum(v)) return 0;
    var s = v < 0 ? -1 : 1;
    return s * Math.floor(Math.abs(v) + 0.5 + 1e-9);
  }
  function maxZero(v) { return v > 0 ? v : 0; }

  /* ---------- employer statutory contributions (per employee, per year, local currency) ---------- */
  function employerStatutory(country, gross, opts) {
    opts = opts || {};
    var g = maxZero(toNum(gross, 0));
    var items = [];
    var total = 0;
    function add(key, label, base, rate, amount) {
      amount = maxZero(amount);
      items.push({ key: key, label: label, base: r2(base), rate: rate, amount: r2(amount) });
      total += amount;
    }

    if (country === 'US') {
      var r = RATES.US;
      var oasdiBase = Math.min(g, r.oasdiCap);
      add('oasdi', 'Social Security (OASDI)', oasdiBase, r.oasdiRate, r.oasdiRate * oasdiBase);
      add('medicare', 'Medicare (HI)', g, r.medicareRate, r.medicareRate * g);
      var futaBase = Math.min(g, r.futaCap);
      add('futa', 'Federal unemployment (FUTA, net of max credit)', futaBase, r.futaRate, r.futaRate * futaBase);
    } else if (country === 'UK') {
      var u = RATES.UK;
      add('nic', 'Employer National Insurance (secondary)', maxZero(g - u.secondaryThreshold), u.nicRate, u.nicRate * maxZero(g - u.secondaryThreshold));
      var pensionBase = maxZero(Math.min(g, u.pensionUpper) - u.pensionLower);
      add('pension', 'Workplace pension (auto-enrolment minimum)', pensionBase, u.pensionRate, u.pensionRate * pensionBase);
    } else if (country === 'DE') {
      var d = RATES.DE;
      var rvBase = Math.min(g, d.pensionUlCap);
      add('pension', 'Statutory pension (Rentenversicherung)', rvBase, d.pensionRate, d.pensionRate * rvBase);
      add('unemployment', 'Unemployment insurance (Arbeitslosenversicherung)', rvBase, d.unemploymentRate, d.unemploymentRate * rvBase);
      var kvBase = Math.min(g, d.healthCap);
      add('health', 'Statutory health insurance (incl. half of average additional contribution)', kvBase, d.healthRate, d.healthRate * kvBase);
      add('care', 'Long-term care insurance (Pflegeversicherung)', kvBase, d.careRate, d.careRate * kvBase);
      add('insolvency', 'Insolvency levy (Insolvenzgeldumlage)', g, d.insolvencyRate, d.insolvencyRate * g);
    } else if (country === 'JP') {
      var j = RATES.JP;
      var healthBase = Math.min(g, j.healthCap);
      add('health', 'Health insurance (Kyokai Kenpo, Tokyo rate / 2)', healthBase, j.healthRate, j.healthRate * healthBase);
      if (opts.careInsurance) {
        add('care', 'Long-term care insurance (age 40-64)', healthBase, j.careRate, j.careRate * healthBase);
      }
      add('supportLevy', 'Child-rearing support levy (from April 2026)', healthBase, j.supportLevyRate, j.supportLevyRate * healthBase);
      var jpPensionBase = Math.min(g, j.pensionCap);
      add('pension', 'Employees pension insurance (Kosei Nenkin)', jpPensionBase, j.pensionRate, j.pensionRate * jpPensionBase);
      add('childcare', 'Childcare contribution (employer only)', jpPensionBase, j.childcareRate, j.childcareRate * jpPensionBase);
      add('employment', 'Employment insurance (general business)', g, j.employmentRate, j.employmentRate * g);
      add('workersComp', 'Workers compensation (office / other business)', g, j.workersCompRate, j.workersCompRate * g);
    } else if (country === 'CA') {
      var c = RATES.CA;
      var cppBase = maxZero(Math.min(g, c.cppMax) - c.cppMin);
      add('cpp', 'Canada Pension Plan (CPP) base + first additional', cppBase, c.cppRate, c.cppRate * cppBase);
      var cpp2Base = maxZero(Math.min(g, c.cpp2Max) - c.cppMax);
      add('cpp2', 'CPP second additional (CPP2)', cpp2Base, c.cpp2Rate, c.cpp2Rate * cpp2Base);
      var eiBase = Math.min(g, c.eiMax);
      add('ei', 'Employment Insurance (1.4 x employee rate)', eiBase, c.eiRate, c.eiRate * eiBase);
    } else if (country === 'AU') {
      var a = RATES.AU;
      var sgBase = Math.min(g, a.sgCap);
      add('super', 'Superannuation Guarantee', sgBase, a.sgRate, a.sgRate * sgBase);
      add('workersComp', "Workers' compensation (NSW average rate, ESTIMATE)", g, a.workersCompRate, a.workersCompRate * g);
    } else if (country === 'NL') {
      var nl = RATES.NL;
      var nlBase = Math.min(g, nl.premiumCap);
      add('aof', 'Aof premium - work incapacity insurance (WIA), low rate', nlBase, nl.aofRate, nl.aofRate * nlBase);
      add('awf', 'Awf premium - unemployment insurance (WW), low rate', nlBase, nl.awfRate, nl.awfRate * nlBase);
      add('wko', 'Wko surcharge (childcare)', nlBase, nl.wkoRate, nl.wkoRate * nlBase);
      add('ufo', 'Ufo premium (public sector fund)', nlBase, nl.ufoRate, nl.ufoRate * nlBase);
      add('whk', 'Whk premium (work disability, sector average, ESTIMATE)', nlBase, nl.whkRate, nl.whkRate * nlBase);
      add('zvw', 'Werkgeversheffing Zvw (employer health levy)', nlBase, nl.zvwRate, nl.zvwRate * nlBase);
    } else if (country === 'SG') {
      var s = RATES.SG;
      var band = (opts.sgAgeBand && s.cpfRates[opts.sgAgeBand] !== undefined) ? opts.sgAgeBand : 'le55';
      var cpfRate = s.cpfRates[band];
      var cpfBase = Math.min(g, s.cpfAnnualBase);
      add('cpf', 'CPF employer contribution (age ' + SG_BAND_LABELS[band] + ')', cpfBase, cpfRate, cpfRate * cpfBase);
      var sdlBase = Math.min(g, s.sdlWageCap);
      var sdlAmount = g > 0 ? Math.min(s.sdlMax, Math.max(s.sdlMin, s.sdlRate * sdlBase)) : 0;
      add('sdl', 'Skills Development Levy (SDL: 0.25% of first SGD 4,500 a month, min SGD 2, max SGD 11.25 a month)', sdlBase, s.sdlRate, sdlAmount);
    } else if (country === 'FR') {
      var f = RATES.FR;
      add('maladie', 'Health insurance (maladie-maternite)', g, f.maladieRate, f.maladieRate * g);
      add('csa', 'Contribution solidarite autonomie (CSA)', g, f.csaRate, f.csaRate * g);
      var passBase = Math.min(g, f.pass);
      add('vieillesseCapped', 'Old-age insurance (capped at PASS)', passBase, f.vieillesseCappedRate, f.vieillesseCappedRate * passBase);
      add('vieillesseUncapped', 'Old-age insurance (uncapped)', g, f.vieillesseUncappedRate, f.vieillesseUncappedRate * g);
      add('af', 'Family allowances (allocations familiales)', g, f.afRate, f.afRate * g);
      add('dialogue', 'Social dialogue contribution', g, f.dialogueRate, f.dialogueRate * g);
      var fourBase = Math.min(g, f.fourPass);
      add('chomage', 'Unemployment insurance', fourBase, f.chomageRate, f.chomageRate * fourBase);
      add('ags', 'AGS wage guarantee', fourBase, f.agsRate, f.agsRate * fourBase);
      add('fnal', 'Fnal (employer under 50 employees)', passBase, f.fnalRate, f.fnalRate * passBase);
      add('agircT1', 'AGIRC-ARRCO T1 incl. CEG (up to PASS)', passBase, f.agircT1Rate, f.agircT1Rate * passBase);
      var t2Base = maxZero(Math.min(g, f.eightPass) - f.pass);
      add('agircT2', 'AGIRC-ARRCO T2 incl. CEG (PASS to 8 PASS)', t2Base, f.agircT2Rate, f.agircT2Rate * t2Base);
      var cetBase = g > f.pass ? g : 0;
      add('cet', 'Contribution d equilibre technique (CET, salary above PASS)', cetBase, f.cetRate, f.cetRate * cetBase);
      var hc = toNum(opts.headcount, 1);
      var formRate = (hc >= f.smallFirmLimit ? f.formationLarge : f.formationSmall) + f.taxeApprentissageRate;
      add('formation', 'Vocational training and apprenticeship contribution', g, formRate, formRate * g);
    } else if (country === 'KR') {
      var k = RATES.KR;
      var krPensionBase = Math.min(g, k.pensionCap);
      add('pension', 'National Pension (employer half, 2027 rate)', krPensionBase, k.pensionRate, k.pensionRate * krPensionBase);
      add('health', 'National Health Insurance (employer half, 2027 rate)', g, k.healthRate, k.healthRate * g);
      add('ltc', 'Long-term care insurance (13.90% of health premium, employer half)', g, k.ltcRate, k.ltcRate * g);
      add('unemployment', 'Employment insurance - unemployment benefit (2027 rate)', g, k.unemploymentRate, k.unemploymentRate * g);
      var krBand = (opts.krStabilityBand && k.stabilityRates[opts.krStabilityBand] !== undefined) ? opts.krStabilityBand : 'lt150';
      add('stability', 'Employment stability and skills development levy (' + KR_BAND_LABELS[krBand] + ')', g, k.stabilityRates[krBand], k.stabilityRates[krBand] * g);
      add('wci', 'Industrial accident compensation insurance (average rate, ESTIMATE/PENDING)', g, k.wciRate, k.wciRate * g);
    } else {
      throw new Error('Unknown country: ' + country);
    }

    total = r2(total);
    return {
      country: country,
      gross: r2(g),
      items: items,
      total: total,
      burdenPct: g > 0 ? r2(total / g * 100) : 0
    };
  }

  /* ---------- scenario calculation ---------- */
  function normalizeFx(fx) {
    var out = {};
    for (var i = 0; i < COUNTRY_ORDER.length; i++) {
      var code = COUNTRY_ORDER[i];
      var cur = COUNTRIES[code].currency;
      var v = fx && isNum(fx[cur]) ? fx[cur] : (fx && isNum(toNum(fx[cur], NaN)) ? toNum(fx[cur], NaN) : FX_DEFAULT[cur]);
      if (!isNum(v) || v <= 0) v = FX_DEFAULT[cur];
      out[cur] = clamp(v, 0.0001, 100000);
    }
    out.USD = 1;
    return out;
  }

  function calcScenario(input) {
    input = input || {};
    var country = COUNTRIES[input.country] ? input.country : 'US';
    var meta = COUNTRIES[country];
    var fx = normalizeFx(input.fx);

    var headcount = clamp(rInt(toNum(input.headcount, 10)), 1, 50);
    var months = clamp(rInt(toNum(input.months, 24)), 6, 36);
    var years = months / 12;
    var salary = clamp(toNum(input.salary, meta.salaryDefault), 0, 1000000000);
    var setupCost = clamp(toNum(input.setupCost, meta.setupDefault), 0, 100000000);
    var maintenance = clamp(toNum(input.annualMaintenance, meta.maintenanceDefault), 0, 100000000);
    var feeMonthly = clamp(toNum(input.eorFeeMonthly, 599), 0, 10000);
    var careInsurance = country === 'JP' ? !!input.careInsurance : false;
    var ukAllowance = country === 'UK' ? (input.includeUKAllowance !== false) : false;
    var sgAgeBand = country === 'SG' ? (RATES.SG.cpfRates[input.sgAgeBand] !== undefined ? input.sgAgeBand : 'le55') : null;
    var krStabilityBand = country === 'KR' ? (RATES.KR.stabilityRates[input.krStabilityBand] !== undefined ? input.krStabilityBand : 'lt150') : null;

    var stat = employerStatutory(country, salary, {
      careInsurance: careInsurance, headcount: headcount,
      sgAgeBand: sgAgeBand, krStabilityBand: krStabilityBand
    });
    var employmentCost = salary + stat.total;

    var totalSalary = salary * headcount * years;
    var totalStatutory = stat.total * headcount * years;
    var totalEmploymentCost = totalSalary + totalStatutory;
    var eorFeesUsd = feeMonthly * headcount * months;
    var eorFeesLocal = eorFeesUsd * fx[meta.currency];

    /* Australia: payroll tax is a company-level statutory cost (NSW defaults, ESTIMATE) paid under both routes */
    function auPayrollTaxAt(n) {
      if (country !== 'AU') return 0;
      var a = RATES.AU;
      return maxZero(salary * n - a.payrollTaxThreshold) * a.payrollTaxRate * years;
    }
    var payrollTax = auPayrollTaxAt(headcount);
    var eorTotal = totalEmploymentCost + payrollTax + eorFeesLocal;

    /* company-level items: UK PAYE scheme items belong to the local entity route */
    function ukItemsAt(n) {
      if (country !== 'UK') return { allowance: 0, levy: 0 };
      var u = RATES.UK;
      var nicTotal = u.nicRate * maxZero(salary - u.secondaryThreshold) * n * years;
      var allowance = ukAllowance ? Math.min(u.employmentAllowance * years, nicTotal) : 0;
      var payBill = salary * n;
      var levy = payBill > u.apprenticeshipThreshold ? maxZero(u.apprenticeshipRate * payBill - u.apprenticeshipAllowance) * years : 0;
      return { allowance: allowance, levy: levy };
    }
    function entityTotalAt(n) {
      var uk = ukItemsAt(n);
      return employmentCost * n * years + auPayrollTaxAt(n) + setupCost + maintenance * years + uk.levy - uk.allowance;
    }

    var ukAtHeadcount = ukItemsAt(headcount);
    var ukAllowanceApplied = ukAtHeadcount.allowance;
    var apprenticeshipLevy = ukAtHeadcount.levy;
    var entityMaintenance = maintenance * years;
    var entityFixed = setupCost + entityMaintenance + apprenticeshipLevy - ukAllowanceApplied;
    var entityTotal = entityTotalAt(headcount);

    var difference = r2(eorTotal - entityTotal);
    var cheaper = 'tie';
    if (difference > 0.004) cheaper = 'entity';
    else if (difference < -0.004) cheaper = 'eor';

    /* breakeven headcount: smallest N in 1..1000 where the local entity route costs the same or less */
    var breakeven = null;
    for (var n = 1; n <= 1000; n++) {
      var eorAtN = (employmentCost + feeMonthly * 12 * fx[meta.currency]) * n * years + auPayrollTaxAt(n);
      if (entityTotalAt(n) <= eorAtN + 1e-6) { breakeven = n; break; }
    }

    var salaryUsd = salary / fx[meta.currency];
    var employmentCostUsd = employmentCost / fx[meta.currency];

    var result = {
      country: country,
      countryName: meta.name,
      currency: meta.currency,
      rateYear: meta.rateYear || RATE_YEAR,
      fxLocalPerUsd: fx[meta.currency],
      headcount: headcount,
      months: months,
      years: years,
      salary: r2(salary),
      salaryUsd: r2(salaryUsd),
      statutory: stat,
      employmentCost: r2(employmentCost),
      employmentCostUsd: r2(employmentCostUsd),
      totalSalary: r2(totalSalary),
      totalStatutory: r2(totalStatutory),
      totalEmploymentCost: r2(totalEmploymentCost),
      payrollTax: r2(payrollTax),
      eorFeeMonthlyUsd: r2(feeMonthly),
      eorFeeAnnualPerEmployeeUsd: r2(feeMonthly * 12),
      eorFeesUsd: r2(eorFeesUsd),
      eorFeesLocal: r2(eorFeesLocal),
      eorTotal: r2(eorTotal),
      eorTotalUsd: r2(eorTotal / fx[meta.currency]),
      setupCost: r2(setupCost),
      annualMaintenance: r2(maintenance),
      entityMaintenance: r2(entityMaintenance),
      ukAllowanceApplied: r2(ukAllowanceApplied),
      apprenticeshipLevy: r2(apprenticeshipLevy),
      entityFixed: r2(entityFixed),
      entityTotal: r2(entityTotal),
      entityTotalUsd: r2(entityTotal / fx[meta.currency]),
      difference: difference,
      differenceUsd: r2(difference / fx[meta.currency]),
      cheaper: cheaper,
      savingsPctOfEor: eorTotal > 0 ? r2(Math.abs(difference) / eorTotal * 100) : 0,
      eorCostPerEmployeeMonth: r2(eorTotal / headcount / months),
      entityCostPerEmployeeMonth: r2(entityTotal / headcount / months),
      breakevenHeadcount: breakeven,
      careInsurance: careInsurance,
      includeUKAllowance: ukAllowance,
      sgAgeBand: sgAgeBand,
      krStabilityBand: krStabilityBand
    };
    return result;
  }

  /* ---------- cross-country comparison at the same USD-equivalent salary ---------- */
  function compareCountries(usdSalary, fx) {
    var f = normalizeFx(fx);
    var rows = [];
    for (var i = 0; i < COUNTRY_ORDER.length; i++) {
      var code = COUNTRY_ORDER[i];
      var meta = COUNTRIES[code];
      var localSalary = maxZero(usdSalary) * f[meta.currency];
      var stat = employerStatutory(code, localSalary, { careInsurance: false });
      var totalLocal = localSalary + stat.total;
      rows.push({
        country: code,
        name: meta.name,
        currency: meta.currency,
        rateYear: meta.rateYear || RATE_YEAR,
        fxLocalPerUsd: f[meta.currency],
        salaryLocal: r2(localSalary),
        statutoryLocal: stat.total,
        totalLocal: r2(totalLocal),
        salaryUsd: r2(localSalary / f[meta.currency]),
        statutoryUsd: r2(stat.total / f[meta.currency]),
        totalUsd: r2(totalLocal / f[meta.currency]),
        burdenPct: stat.burdenPct
      });
    }
    return rows;
  }

  /* ---------- formatting ---------- */
  function groupNumber(value, decimals) {
    var v = isNum(value) ? value : 0;
    var neg = v < 0;
    var fixed = Math.abs(v).toFixed(decimals);
    var parts = fixed.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (neg ? '-' : '') + parts.join('.');
  }
  function decimalsFor(currency) {
    return (currency === 'JPY' || currency === 'KRW') ? 0 : 2;
  }
  function formatMoney(value, currency) {
    var d = decimalsFor(currency);
    var v = d === 0 ? rInt(value) : r2(value);
    return currency + ' ' + groupNumber(v, d);
  }
  function formatMoneyUsd(value) {
    return 'USD ' + groupNumber(r2(value), 2);
  }
  function formatPct(value) {
    return groupNumber(r2(value), 2) + '%';
  }

  /* ---------- CSV helpers ---------- */
  function csvCell(v) {
    var s = v === null || v === undefined ? '' : String(v);
    if (/[",\n\r]/.test(s)) s = '"' + s.replace(/"/g, '""') + '"';
    return s;
  }
  function csvRows(rows) {
    return rows.map(function (r) { return r.map(csvCell).join(','); }).join('\n') + '\n';
  }

  function buildCalculatorCsv(input, result, comparison) {
    var rows = [];
    rows.push(['section', 'label', 'detail', 'amount', 'currency', 'pct']);
    rows.push(['summary', 'Country', result.countryName, '', result.currency, '']);
    rows.push(['summary', 'Rate basis', 'employer statutory rate year ' + result.rateYear, '', result.currency, '']);
    rows.push(['summary', 'Headcount', '', result.headcount, '', '']);
    rows.push(['summary', 'Contract months', '', result.months, '', '']);
    rows.push(['summary', 'Annual gross salary per employee', '', result.salary.toFixed(2), result.currency, '']);
    rows.push(['summary', 'FX local units per USD', 'ECB reference rate, 29 Dec 2026 (editable)', groupNumber(result.fxLocalPerUsd, 5), '', '']);
    rows.push(['summary', 'EOR fee per employee per month', 'USD', result.eorFeeMonthlyUsd.toFixed(2), 'USD', '']);
    rows.push(['summary', 'Entity setup cost', '', result.setupCost.toFixed(2), result.currency, '']);
    rows.push(['summary', 'Entity annual maintenance', '', result.annualMaintenance.toFixed(2), result.currency, '']);
    if (result.sgAgeBand) rows.push(['summary', 'CPF age band (Singapore)', result.sgAgeBand, '', result.currency, '']);
    if (result.krStabilityBand) rows.push(['summary', 'Employment stability band (South Korea)', result.krStabilityBand, '', result.currency, '']);
    for (var i = 0; i < result.statutory.items.length; i++) {
      var it = result.statutory.items[i];
      rows.push(['statutory', it.label, 'rate ' + (it.rate * 100).toFixed(3) + '% on base ' + it.base.toFixed(2), it.amount.toFixed(2), result.currency, '']);
    }
    rows.push(['statutory', 'Total employer statutory contributions per employee per year', '', result.statutory.total.toFixed(2), result.currency, result.statutory.burdenPct.toFixed(2)]);
    rows.push(['route', 'EOR - salary and statutory (contract total)', '', result.totalEmploymentCost.toFixed(2), result.currency, '']);
    if (result.country === 'AU') rows.push(['route', 'EOR - Australian payroll tax (NSW, ESTIMATE)', 'company-level cost, included in both routes', result.payrollTax.toFixed(2), result.currency, '']);
    rows.push(['route', 'EOR - service fees (contract total, USD)', result.headcount + ' x ' + result.months + ' x ' + result.eorFeeMonthlyUsd.toFixed(2) + ' USD', result.eorFeesUsd.toFixed(2), 'USD', '']);
    rows.push(['route', 'EOR - service fees converted to local currency', 'at FX ' + result.fxLocalPerUsd, result.eorFeesLocal.toFixed(2), result.currency, '']);
    rows.push(['route', 'EOR - total', '', result.eorTotal.toFixed(2), result.currency, '']);
    rows.push(['route', 'Local entity - salary and statutory (contract total)', '', result.totalEmploymentCost.toFixed(2), result.currency, '']);
    if (result.country === 'AU') rows.push(['route', 'Local entity - Australian payroll tax (NSW, ESTIMATE)', 'company-level cost, included in both routes', result.payrollTax.toFixed(2), result.currency, '']);
    rows.push(['route', 'Local entity - setup cost', '', result.setupCost.toFixed(2), result.currency, '']);
    rows.push(['route', 'Local entity - maintenance (contract total)', '', result.entityMaintenance.toFixed(2), result.currency, '']);
    rows.push(['route', 'Local entity - UK Employment Allowance applied', 'entity route only', result.ukAllowanceApplied.toFixed(2), result.currency, '']);
    rows.push(['route', 'Local entity - UK Apprenticeship Levy', '', result.apprenticeshipLevy.toFixed(2), result.currency, '']);
    rows.push(['route', 'Local entity - total', '', result.entityTotal.toFixed(2), result.currency, '']);
    rows.push(['outcome', 'Cheaper route', result.cheaper, Math.abs(result.difference).toFixed(2), result.currency, result.savingsPctOfEor.toFixed(2)]);
    rows.push(['outcome', 'Breakeven headcount', 'smallest headcount at which the local entity route costs the same or less', result.breakevenHeadcount === null ? 'none up to 1000' : String(result.breakevenHeadcount), '', '']);
    for (var j = 0; j < comparison.length; j++) {
      var c = comparison[j];
      rows.push(['comparison', c.name, 'same USD-equivalent salary; gross ' + c.salaryLocal.toFixed(2) + ' ' + c.currency, c.totalUsd.toFixed(2), 'USD', c.burdenPct.toFixed(2)]);
    }
    rows.push(['disclaimer', 'Not legal, tax or accounting advice', 'Verify rates and vendor quotes before relying on any figure', '', '', '']);
    return csvRows(rows);
  }

  /* ---------- contractor vs EOR risk checklist ---------- */
  var RISK_QUESTIONS = [
    { id: 'q1', cat: 'Control', text: 'The company decides when the contractor works (schedules, daily deadlines or full-time availability).', short: 'Company controls working time' },
    { id: 'q2', cat: 'Control', text: 'The company tells the contractor how to do the work (methods, processes, scripts or step-by-step instructions).', short: 'Company directs how the work is done' },
    { id: 'q3', cat: 'Control', text: 'The contractor must work from a company-specified location or during fixed office hours.', short: 'Fixed place of work or office hours' },
    { id: 'q4', cat: 'Exclusivity', text: 'The contractor works only (or almost only) for the company and cannot take other clients.', short: 'Exclusivity / no other clients' },
    { id: 'q5', cat: 'Pay', text: 'The contractor is paid a fixed monthly amount regardless of work volume, like a salary.', short: 'Fixed monthly pay like a salary' },
    { id: 'q6', cat: 'Equipment', text: 'The company provides the equipment, laptop, software licences or tools used for the work.', short: 'Company provides equipment and tools' },
    { id: 'q7', cat: 'Equipment', text: 'The company reimburses the contractor\'s business expenses.', short: 'Company reimburses expenses' },
    { id: 'q8', cat: 'Substitution', text: 'The contractor cannot subcontract the work or send a substitute.', short: 'No right to subcontract or substitute' },
    { id: 'q9', cat: 'Substitution', text: 'The contractor cannot refuse work assignments the company offers.', short: 'Cannot refuse offered work' },
    { id: 'q10', cat: 'Risk', text: 'The contractor takes no financial risk: no own investment and no chance of a loss.', short: 'No financial risk or own investment' },
    { id: 'q11', cat: 'Integration', text: 'The contractor is integrated into the company (team meetings, internal email, org chart, one manager, same reporting as employees).', short: 'Integrated into the organisation' },
    { id: 'q12', cat: 'Integration', text: 'The contractor receives employee-type benefits (paid leave, pension, health insurance or bonus) from the company.', short: 'Receives employee-type benefits' },
    { id: 'q13', cat: 'Integration', text: 'The engagement is open-ended or has run continuously for a long time with the same single client.', short: 'Open-ended or long continuous engagement' },
    { id: 'q14', cat: 'Integration', text: 'The contractor\'s work is a core part of the company\'s regular business and the company presents it as its own.', short: 'Work is core to the business' }
  ];

  var RISK_CATEGORIES = ['Control', 'Exclusivity', 'Pay', 'Equipment', 'Substitution', 'Risk', 'Integration'];

  var RISK_WEIGHTS = {
    US: [5, 5, 4, 3, 4, 3, 4, 3, 2, 4, 4, 4, 3, 4],
    UK: [5, 5, 4, 4, 4, 2, 3, 5, 4, 3, 3, 2, 4, 3],
    DE: [4, 5, 4, 4, 4, 3, 3, 3, 3, 5, 5, 4, 4, 3],
    JP: [5, 5, 5, 4, 4, 3, 2, 4, 5, 4, 3, 3, 4, 2],
    CA: [5, 5, 4, 3, 4, 5, 4, 4, 3, 5, 4, 4, 3, 4],
    AU: [5, 5, 4, 3, 4, 4, 3, 5, 3, 5, 4, 3, 4, 3],
    NL: [5, 5, 4, 4, 4, 3, 3, 4, 3, 5, 5, 3, 4, 3],
    SG: [5, 5, 4, 4, 4, 4, 3, 4, 5, 4, 4, 3, 4, 3],
    FR: [5, 5, 5, 4, 4, 3, 3, 3, 3, 4, 5, 4, 4, 3],
    KR: [5, 5, 5, 4, 5, 4, 3, 5, 4, 4, 4, 4, 4, 2]
  };

  var RISK_GRADES = [
    { key: 'low', label: 'Low', min: 0, max: 24 },
    { key: 'moderate', label: 'Moderate', min: 25, max: 49 },
    { key: 'elevated', label: 'Elevated', min: 50, max: 74 },
    { key: 'high', label: 'High', min: 75, max: 100 }
  ];

  var RISK_ANSWERS = ['yes', 'unsure', 'no'];
  var RISK_FACTORS = { yes: 1, unsure: 0.5, no: 0 };

  function riskGrade(score) {
    for (var i = 0; i < RISK_GRADES.length; i++) {
      if (score >= RISK_GRADES[i].min && score <= RISK_GRADES[i].max) return RISK_GRADES[i];
    }
    return RISK_GRADES[3];
  }

  function scoreRisk(country, answers) {
    var c = RISK_WEIGHTS[country] ? country : 'US';
    var w = RISK_WEIGHTS[c];
    answers = answers || {};
    var maxW = 0;
    var weighted = 0;
    var yesCount = 0;
    var unsureCount = 0;
    var noCount = 0;
    var items = [];
    var catTotals = {};
    var catMax = {};
    for (var k = 0; k < RISK_CATEGORIES.length; k++) { catTotals[RISK_CATEGORIES[k]] = 0; catMax[RISK_CATEGORIES[k]] = 0; }

    for (var i = 0; i < RISK_QUESTIONS.length; i++) {
      var q = RISK_QUESTIONS[i];
      var a = answers[q.id];
      if (a !== 'yes' && a !== 'unsure' && a !== 'no') a = 'unsure';
      var f = RISK_FACTORS[a];
      var wi = w[i];
      maxW += wi;
      weighted += wi * f;
      if (a === 'yes') yesCount++;
      else if (a === 'unsure') unsureCount++;
      else noCount++;
      catTotals[q.cat] += wi * f;
      catMax[q.cat] += wi;
      items.push({
        id: q.id, text: q.text, short: q.short, cat: q.cat,
        weight: wi, answer: a, factor: f,
        points: r2(wi * f),
        sharePct: 0
      });
    }
    for (var s = 0; s < items.length; s++) {
      items[s].sharePct = maxW > 0 ? r2(items[s].points / maxW * 100) : 0;
    }

    var score = maxW > 0 ? clamp(rInt(weighted / maxW * 100), 0, 100) : 0;
    var grade = riskGrade(score);

    var order = RISK_QUESTIONS.map(function (x) { return x.id; });
    var ranked = items.slice().sort(function (a, b) {
      if (b.points !== a.points) return b.points - a.points;
      return order.indexOf(a.id) - order.indexOf(b.id);
    });
    var topFactors = [];
    for (var t = 0; t < ranked.length && topFactors.length < 3; t++) {
      if (ranked[t].points <= 0) break;
      topFactors.push({
        id: ranked[t].id, text: ranked[t].text, short: ranked[t].short, cat: ranked[t].cat,
        weight: ranked[t].weight, answer: ranked[t].answer, points: ranked[t].points,
        contributionPct: r2(ranked[t].points / maxW * 100)
      });
    }

    var categories = [];
    for (var c2 = 0; c2 < RISK_CATEGORIES.length; c2++) {
      var cat = RISK_CATEGORIES[c2];
      if (catMax[cat] <= 0) continue;
      categories.push({
        cat: cat,
        pct: r2(catTotals[cat] / catMax[cat] * 100),
        points: r2(catTotals[cat]),
        max: catMax[cat]
      });
    }

    return {
      country: c,
      score: score,
      grade: grade.label,
      gradeKey: grade.key,
      yesCount: yesCount,
      unsureCount: unsureCount,
      noCount: noCount,
      answeredCount: RISK_QUESTIONS.length - unsureCount,
      weighted: r2(weighted),
      maxWeight: maxW,
      topFactors: topFactors,
      categories: categories,
      items: items
    };
  }

  function buildRiskCsv(result, checklist) {
    checklist = checklist || [];
    var rows = [];
    rows.push(['section', 'item', 'country', 'weight', 'answer', 'weighted_points', 'notes']);
    rows.push(['summary', 'Country', result.country, '', '', '', '']);
    rows.push(['summary', 'Risk score (0-100)', result.country, '', result.score, '', '']);
    rows.push(['summary', 'Risk grade', result.country, '', result.grade, '', 'Low 0-24 / Moderate 25-49 / Elevated 50-74 / High 75-100']);
    rows.push(['summary', 'Yes answers', result.country, '', result.yesCount, '', '']);
    rows.push(['summary', 'Not sure answers', result.country, '', result.unsureCount, '', '']);
    rows.push(['summary', 'No answers', result.country, '', result.noCount, '', '']);
    for (var i = 0; i < result.items.length; i++) {
      var it = result.items[i];
      rows.push(['question', it.id + ' ' + it.short, result.country, it.weight, it.answer, it.points, it.cat]);
    }
    for (var j = 0; j < result.topFactors.length; j++) {
      var tf = result.topFactors[j];
      rows.push(['top_factor', tf.id + ' ' + tf.short, result.country, tf.weight, tf.answer, tf.points, tf.contributionPct + '% of max']);
    }
    for (var k = 0; k < checklist.length; k++) {
      rows.push(['documentation', checklist[k].label, result.country, '', checklist[k].done ? 'yes' : 'no', '', '']);
    }
    rows.push(['disclaimer', 'Not legal or tax advice', result.country, '', '', '', 'Confirm with the official sources and a local lawyer or tax adviser']);
    return csvRows(rows);
  }


  /* ================= 10-country comparison UI (pure helpers) ================= */
  var COMPARE_MONTHS = 24;
  var COMPARE_SALARY_MIN = 60000;
  var COMPARE_SALARY_MAX = 250000;
  var COMPARE_HEADCOUNT_MIN = 1;
  var COMPARE_HEADCOUNT_MAX = 15;
  var COMPARE_FEE_CHIPS = [499, 599, 699];
  var COMPARE_REGIONS = ['All', 'Americas', 'Europe', 'APAC'];
  var COUNTRY_REGION = {
    US: 'Americas', CA: 'Americas',
    UK: 'Europe', DE: 'Europe', NL: 'Europe', FR: 'Europe',
    JP: 'APAC', AU: 'APAC', SG: 'APAC', KR: 'APAC'
  };
  /* Status of announced 2027 rates or thresholds, verified on 2026-12-30 (same notes as the calculator page). */
  var CHANGE_2027 = {
    US: { changed: true, status: 'changed', summary: 'OASDI cap USD 192,300 (rate 6.2% each)' },
    UK: { changed: false, status: 'not_published', summary: '2027/28 figures not published yet' },
    DE: { changed: false, status: 'not_confirmed', summary: '2027 rates not confirmed in an official source on the check date' },
    JP: { changed: true, status: 'changed', summary: 'Pension cap JPY 680,000 from Sept 2027 (then 750,000 by 2029)' },
    CA: { changed: true, status: 'changed', summary: 'YMPE CAD 76,700; CPP 5.75%; CPP2 to CAD 87,400; EI 1.64% to CAD 70,800' },
    AU: { changed: false, status: 'unchanged', summary: 'Super guarantee 12.00% continues from 1 July 2027' },
    NL: { changed: true, status: 'changed', summary: 'Werkgeversheffing Zvw 6.27% (was 6.10%); maximum contribution wage EUR 82,543 (2027); other rates not yet checked' },
    SG: { changed: false, status: 'not_announced', summary: 'CPF rates from 1 January 2026 apply; 2027 rates not announced yet' },
    FR: { changed: false, status: 'not_published', summary: '2027 figures not published in an official source on the check date' },
    KR: { changed: true, status: 'changed', summary: 'Used by this calculator: pension 10.0% (5.0% each), health 7.19% frozen, long-term care 13.90% of the health premium, unemployment 2.0% (1.0% each), stability levy unchanged; industrial accident 1.47% draft' }
  };
  var COMPARE_CHANGE_LABELS = {
    changed: 'CHANGED',
    unchanged: 'UNCHANGED',
    not_published: 'NOT PUBLISHED',
    not_confirmed: 'NOT CONFIRMED',
    not_announced: 'NOT ANNOUNCED'
  };
  var COMPARE_SORTS = [
    { key: 'burden', label: 'Burden % (low to high)' },
    { key: 'eorTotal', label: 'Total EOR cost (low to high)' },
    { key: 'entityTotal', label: 'Total entity cost (low to high)' },
    { key: 'breakeven', label: 'Breakeven headcount (low to high)' },
    { key: 'riskWeight', label: 'Risk max weight (high to low)' },
    { key: 'change2027', label: '2027 change (changed first)' }
  ];

  function countryRegion(code) { return COUNTRY_REGION[code] || ''; }

  function regionCountries(region) {
    var out = [];
    for (var i = 0; i < COUNTRY_ORDER.length; i++) {
      if (!region || region === 'All' || COUNTRY_REGION[COUNTRY_ORDER[i]] === region) out.push(COUNTRY_ORDER[i]);
    }
    return out;
  }

  function riskMaxWeight(country) {
    var w = RISK_WEIGHTS[country] || [];
    var s = 0;
    for (var i = 0; i < w.length; i++) s += w[i];
    return s;
  }

  /* One row per country for the comparison UI. Fixed 24-month contract; setup and maintenance defaults are ESTIMATE. */
  function compareAtSalary(opts) {
    opts = opts || {};
    var fx = normalizeFx(opts.fx);
    var salaryUsd = clamp(toNum(opts.salaryUsd, 100000), COMPARE_SALARY_MIN, COMPARE_SALARY_MAX);
    var headcount = clamp(rInt(toNum(opts.headcount, 10)), COMPARE_HEADCOUNT_MIN, COMPARE_HEADCOUNT_MAX);
    var fee = clamp(toNum(opts.eorFeeMonthly, 599), 0, 10000);
    var months = COMPARE_MONTHS;
    var rows = [];
    for (var i = 0; i < COUNTRY_ORDER.length; i++) {
      var code = COUNTRY_ORDER[i];
      var meta = COUNTRIES[code];
      var cur = meta.currency;
      var rate = fx[cur];
      var localSalary = salaryUsd * rate;
      var stat = employerStatutory(code, localSalary, { careInsurance: false });
      var sc = calcScenario({
        country: code, headcount: headcount, salary: localSalary, months: months,
        setupCost: meta.setupDefault, annualMaintenance: meta.maintenanceDefault,
        eorFeeMonthly: fee, fx: fx, careInsurance: false,
        includeUKAllowance: true, sgAgeBand: 'le55', krStabilityBand: 'lt150'
      });
      var ch = CHANGE_2027[code];
      rows.push({
        country: code,
        name: meta.name,
        currency: cur,
        region: COUNTRY_REGION[code],
        rateYear: meta.rateYear || RATE_YEAR,
        fxLocalPerUsd: rate,
        salaryUsd: r2(salaryUsd),
        salaryLocal: r2(localSalary),
        statutoryLocal: r2(stat.total),
        statutoryUsd: r2(stat.total / rate),
        burdenPct: r2(stat.burdenPct),
        eorTotalLocal: sc.eorTotal,
        eorTotalUsd: sc.eorTotalUsd,
        entityTotalLocal: sc.entityTotal,
        entityTotalUsd: sc.entityTotalUsd,
        differenceUsd: sc.differenceUsd,
        cheaper: sc.cheaper,
        breakevenHeadcount: sc.breakevenHeadcount,
        riskMaxWeight: riskMaxWeight(code),
        change2027: !!ch.changed,
        changeStatus: ch.status,
        change2027Label: COMPARE_CHANGE_LABELS[ch.status] || ch.status,
        change2027Note: ch.summary,
        setupLocal: meta.setupDefault,
        maintenanceLocal: meta.maintenanceDefault,
        eorFeeMonthlyUsd: r2(fee),
        headcount: headcount,
        months: months,
        eorCostPerEmployeeMonthUsd: r2(sc.eorTotalUsd / headcount / months)
      });
    }
    return rows;
  }

  function filterCompareRows(rows, selected, region) {
    var out = [];
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      if (selected && selected.length && selected.indexOf(r.country) < 0) continue;
      if (region && region !== 'All' && r.region !== region) continue;
      out.push(r);
    }
    return out;
  }

  function sortCompareRows(rows, sortKey) {
    var out = rows.slice();
    function order(code) { return COUNTRY_ORDER.indexOf(code); }
    out.sort(function (a, b) {
      var d = 0;
      if (sortKey === 'eorTotal') d = a.eorTotalUsd - b.eorTotalUsd;
      else if (sortKey === 'entityTotal') d = a.entityTotalUsd - b.entityTotalUsd;
      else if (sortKey === 'breakeven') {
        var av = a.breakevenHeadcount === null ? 100000 : a.breakevenHeadcount;
        var bv = b.breakevenHeadcount === null ? 100000 : b.breakevenHeadcount;
        d = av - bv;
      } else if (sortKey === 'riskWeight') d = b.riskMaxWeight - a.riskMaxWeight;
      else if (sortKey === 'change2027') d = (a.change2027 ? 0 : 1) - (b.change2027 ? 0 : 1);
      else d = a.burdenPct - b.burdenPct;
      if (d === 0) d = order(a.country) - order(b.country);
      return d;
    });
    return out;
  }

  function compareHighlights(rows) {
    var out = {
      lowestBurden: [], highestBurden: [],
      lowestEor: [], highestEor: [],
      lowestEntity: [], highestEntity: [],
      lowestBreakeven: [],
      lowestRisk: [], highestRisk: [],
      changed2027: []
    };
    if (!rows || !rows.length) return out;
    function pick(key, mode, target) {
      var best = null;
      for (var i = 0; i < rows.length; i++) {
        var v = rows[i][key];
        if (v === null || v === undefined) continue;
        if (best === null || (mode === 'min' ? v < best : v > best)) best = v;
      }
      if (best === null) return;
      for (var j = 0; j < rows.length; j++) {
        if (rows[j][key] === best) target.push(rows[j].country);
      }
    }
    pick('burdenPct', 'min', out.lowestBurden);
    pick('burdenPct', 'max', out.highestBurden);
    pick('eorTotalUsd', 'min', out.lowestEor);
    pick('eorTotalUsd', 'max', out.highestEor);
    pick('entityTotalUsd', 'min', out.lowestEntity);
    pick('entityTotalUsd', 'max', out.highestEntity);
    pick('breakevenHeadcount', 'min', out.lowestBreakeven);
    pick('riskMaxWeight', 'min', out.lowestRisk);
    pick('riskMaxWeight', 'max', out.highestRisk);
    for (var k = 0; k < rows.length; k++) if (rows[k].change2027) out.changed2027.push(rows[k].country);
    return out;
  }

  function buildCompareCsv(rows, params) {
    params = params || {};
    var out = [];
    out.push(['meta', 'parameter', 'value']);
    out.push(['meta', 'as_of', '2026-12-30']);
    out.push(['meta', 'dataset', 'BorderPayIndex / FreeToolBay 10-country EOR compare']);
    out.push(['meta', 'salary_usd', toNum(params.salaryUsd, 100000).toFixed(2)]);
    out.push(['meta', 'headcount', String(rInt(toNum(params.headcount, 10)))]);
    out.push(['meta', 'eor_fee_monthly_usd', toNum(params.eorFeeMonthly, 599).toFixed(2)]);
    out.push(['meta', 'contract_months', String(COMPARE_MONTHS)]);
    out.push(['meta', 'region', params.region || 'All']);
    out.push(['meta', 'sort', params.sort || 'burden']);
    out.push(['meta', 'selected_countries', (params.selected || []).join('|')]);
    out.push(['meta', 'fx_snapshot', 'ECB euro reference rates 29 December 2026']);
    out.push(['meta', 'disclaimer', 'Not legal, tax or accounting advice. Verify rates and vendor quotes before relying on any figure.']);
    out.push(['']);
    out.push(['rank', 'country', 'name', 'region', 'currency', 'rate_year', 'salary_usd', 'salary_local',
      'employer_statutory_local', 'employer_statutory_usd', 'employer_statutory_burden_pct',
      'eor_total_local', 'eor_total_usd', 'entity_total_local', 'entity_total_usd', 'cheaper_route',
      'breakeven_headcount', 'risk_max_weight', 'change_2027', 'change_2027_status', 'change_2027_note']);
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      out.push([String(i + 1), r.country, r.name, r.region, r.currency, r.rateYear,
        r.salaryUsd.toFixed(2), r.salaryLocal.toFixed(2), r.statutoryLocal.toFixed(2), r.statutoryUsd.toFixed(2),
        r.burdenPct.toFixed(2), r.eorTotalLocal.toFixed(2), r.eorTotalUsd.toFixed(2),
        r.entityTotalLocal.toFixed(2), r.entityTotalUsd.toFixed(2), r.cheaper,
        r.breakevenHeadcount === null ? 'none_up_to_1000' : String(r.breakevenHeadcount),
        String(r.riskMaxWeight), r.change2027 ? 'yes' : 'no', r.changeStatus, r.change2027Note]);
    }
    out.push(['']);
    out.push(['disclaimer', 'Not legal, tax or accounting advice', 'Estimates use 2026 employer statutory rates (2027 for South Korea) and the ECB reference rates of 29 December 2026.']);
    return csvRows(out);
  }

  function buildCompareJson(rows, params) {
    params = params || {};
    var doc = {
      dataset: 'BorderPayIndex / FreeToolBay 10-country EOR compare',
      asOf: '2026-12-30',
      disclaimer: 'Not legal, tax or accounting advice. Planning estimates only; verify with the official sources and a qualified local adviser.',
      params: {
        salaryUsd: r2(toNum(params.salaryUsd, 100000)),
        headcount: rInt(toNum(params.headcount, 10)),
        eorFeeMonthlyUsd: r2(toNum(params.eorFeeMonthly, 599)),
        contractMonths: COMPARE_MONTHS,
        region: params.region || 'All',
        sort: params.sort || 'burden',
        selectedCountries: params.selected || []
      },
      fxSnapshot: 'ECB euro reference rates 29 December 2026',
      count: rows.length,
      rows: rows
    };
    return JSON.stringify(doc, null, 2) + '\n';
  }

  var api = {
    FX_DEFAULT: FX_DEFAULT,
    COUNTRIES: COUNTRIES,
    COUNTRY_ORDER: COUNTRY_ORDER,
    RATE_YEAR: RATE_YEAR,
    RATES: RATES,
    SG_BAND_LABELS: SG_BAND_LABELS,
    KR_BAND_LABELS: KR_BAND_LABELS,
    RISK_QUESTIONS: RISK_QUESTIONS,
    RISK_CATEGORIES: RISK_CATEGORIES,
    RISK_WEIGHTS: RISK_WEIGHTS,
    RISK_GRADES: RISK_GRADES,
    RISK_ANSWERS: RISK_ANSWERS,
    isNum: isNum,
    toNum: toNum,
    clamp: clamp,
    r2: r2,
    rInt: rInt,
    employerStatutory: employerStatutory,
    calcScenario: calcScenario,
    compareCountries: compareCountries,
    normalizeFx: normalizeFx,
    groupNumber: groupNumber,
    decimalsFor: decimalsFor,
    formatMoney: formatMoney,
    formatMoneyUsd: formatMoneyUsd,
    formatPct: formatPct,
    csvCell: csvCell,
    csvRows: csvRows,
    buildCalculatorCsv: buildCalculatorCsv,
    riskGrade: riskGrade,
    scoreRisk: scoreRisk,
    buildRiskCsv: buildRiskCsv,
    COMPARE_MONTHS: COMPARE_MONTHS,
    COMPARE_SALARY_MIN: COMPARE_SALARY_MIN,
    COMPARE_SALARY_MAX: COMPARE_SALARY_MAX,
    COMPARE_HEADCOUNT_MIN: COMPARE_HEADCOUNT_MIN,
    COMPARE_HEADCOUNT_MAX: COMPARE_HEADCOUNT_MAX,
    COMPARE_FEE_CHIPS: COMPARE_FEE_CHIPS,
    COMPARE_REGIONS: COMPARE_REGIONS,
    COUNTRY_REGION: COUNTRY_REGION,
    CHANGE_2027: CHANGE_2027,
    COMPARE_CHANGE_LABELS: COMPARE_CHANGE_LABELS,
    COMPARE_SORTS: COMPARE_SORTS,
    countryRegion: countryRegion,
    regionCountries: regionCountries,
    riskMaxWeight: riskMaxWeight,
    compareAtSalary: compareAtSalary,
    filterCompareRows: filterCompareRows,
    sortCompareRows: sortCompareRows,
    compareHighlights: compareHighlights,
    buildCompareCsv: buildCompareCsv,
    buildCompareJson: buildCompareJson
  };

  root.FTBEOR = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
