(function () {
  var DATA = window.STACKCOST;
  if (!DATA) return;
  var listEl = document.getElementById('app-list');
  if (!listEl) return;
  var state = { volume: 1000, cat: 'all', q: '', fee: 'all' };
  var cards = Array.prototype.slice.call(listEl.querySelectorAll('.app-card'));
  var volBtns = document.querySelectorAll('[data-vol]');
  var catBtns = document.querySelectorAll('[data-cat-filter]');
  var feeBtns = document.querySelectorAll('[data-fee-filter]');
  var search = document.getElementById('app-search');
  var countEl = document.getElementById('result-count');
  var volLabel = document.querySelectorAll('.vol-label');
  var bySlug = {};
  DATA.apps.forEach(function (a) { bySlug[a.slug] = a; });

  function money(v) {
    if (v === null || v === undefined) return 'Custom quote';
    var n = Number(v);
    if (Math.abs(n - Math.round(n)) < 1e-9) return '$' + Math.round(n).toLocaleString('en-US');
    return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function apply() {
    volBtns.forEach(function (b) {
      var v = parseInt(b.getAttribute('data-vol'), 10);
      b.classList.toggle('active', v === state.volume);
      b.setAttribute('aria-pressed', v === state.volume ? 'true' : 'false');
    });
    catBtns.forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-cat-filter') === state.cat);
    });
    feeBtns.forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-fee-filter') === state.fee);
    });
    volLabel.forEach(function (el) { el.textContent = DATA.labels[String(state.volume)]; });

    var q = state.q.trim().toLowerCase();
    var visible = [];
    cards.forEach(function (card) {
      var slug = card.getAttribute('data-slug');
      var app = bySlug[slug];
      var okCat = state.cat === 'all' || card.getAttribute('data-cat') === state.cat;
      var okQ = !q || (app.name + ' ' + app.tagline + ' ' + app.categoryName).toLowerCase().indexOf(q) !== -1;
      var fee = card.getAttribute('data-fees') || '';
      var isCustom = card.getAttribute('data-custom') === '1';
      var okFee = state.fee === 'all'
        || (state.fee === 'any' && (card.getAttribute('data-fee-count') || '0') !== '0')
        || (state.fee === 'tier_jump' && fee.indexOf('tier_jump') !== -1)
        || (state.fee === 'addon' && fee.indexOf('addon') !== -1)
        || (state.fee === 'annual' && fee.indexOf('annual') !== -1)
        || (state.fee === 'quote' && isCustom);
      var show = okCat && okQ && okFee;
      card.classList.toggle('hidden', !show);
      if (show) visible.push(card);
    });

    visible.sort(function (a, b) {
      var va = bySlug[a.getAttribute('data-slug')].tco[String(state.volume)];
      var vb = bySlug[b.getAttribute('data-slug')].tco[String(state.volume)];
      if (va === null && vb === null) return a.getAttribute('data-name').localeCompare(b.getAttribute('data-name'));
      if (va === null) return 1;
      if (vb === null) return -1;
      if (va !== vb) return va - vb;
      return a.getAttribute('data-name').localeCompare(b.getAttribute('data-name'));
    });
    visible.forEach(function (card) { listEl.appendChild(card); });
    cards.forEach(function (card) { if (card.classList.contains('hidden')) listEl.appendChild(card); });

    var numericRank = 0;
    visible.forEach(function (card) {
      var app = bySlug[card.getAttribute('data-slug')];
      var v = app.tco[String(state.volume)];
      var rankEl = card.querySelector('.rank');
      if (v === null) {
        rankEl.textContent = 'Quote';
        card.classList.add('is-custom');
      } else {
        numericRank += 1;
        rankEl.textContent = '#' + numericRank + ' by cost';
        card.classList.remove('is-custom');
      }
      card.querySelector('.price-now').textContent = money(v);
      card.querySelector('.price-sub').textContent = v === null
        ? 'Pricing is not published — ' + app.pricing_status + ' status'
        : 'monthly list price at ' + DATA.labels[String(state.volume)] + ' orders/mo';
      card.querySelectorAll('.tco-cell').forEach(function (cell) {
        cell.classList.toggle('active', cell.getAttribute('data-bracket') === String(state.volume));
      });
    });

    if (countEl) {
      countEl.textContent = 'Showing ' + visible.length + ' of ' + cards.length + ' apps at ' + DATA.labels[String(state.volume)] + ' orders/month · USD, monthly list prices checked ' + DATA.checked_at + '.' + (state.fee === 'all' ? '' : ' Hidden-fee filter: ' + state.fee + '.');
    }
  }

  volBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      state.volume = parseInt(b.getAttribute('data-vol'), 10);
      apply();
    });
  });
  catBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      state.cat = b.getAttribute('data-cat-filter');
      apply();
    });
  });
  feeBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      state.fee = b.getAttribute('data-fee-filter');
      apply();
    });
  });
  if (search) {
    search.addEventListener('input', function () {
      state.q = search.value;
      apply();
    });
  }
  apply();
})();

(function () {
  var DATA = window.STACKCOST;
  if (!DATA || !DATA.apps) return;
  document.querySelectorAll('[data-compare-picker]').forEach(function (sel) {
    var a = sel.getAttribute('data-a');
    var b = sel.getAttribute('data-b');
    var cells = document.querySelectorAll('[data-cmp-slug]');
    function render() {
      var v = sel.value;
      cells.forEach(function (cell) {
        var app = DATA.apps.filter(function (x) { return x.slug === cell.getAttribute('data-cmp-slug'); })[0];
        var val = app ? app.tco[v] : null;
        cell.textContent = val === null || val === undefined ? 'Custom quote' : (Math.abs(val - Math.round(val)) < 1e-9 ? '$' + Math.round(val).toLocaleString('en-US') : '$' + Number(val).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
      });
      var lbl = document.querySelectorAll('.cmp-vol-label');
      lbl.forEach(function (el) { el.textContent = DATA.labels[v]; });
    }
    sel.addEventListener('change', render);
    render();
  });
})();
