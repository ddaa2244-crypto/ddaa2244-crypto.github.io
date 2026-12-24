/* ==========================================================================
   PAGE FORTY-ONE · THE HARBOR LEDGER VAULT
   Vanilla JS · no fetch/XHR · progress stored in localStorage only
   ========================================================================== */
(function () {
  "use strict";

  var STORAGE_KEY = "pf41-vault-v1";
  var CORRECT = { "1": "C", "2": "C", "3": "A" };
  var TOTAL = 3;

  var state = loadState();

  function loadState() {
    var blank = { solved: {}, clues: {} };
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return blank;
      var parsed = JSON.parse(raw);
      var clean = { solved: {}, clues: {} };
      if (parsed && parsed.solved && typeof parsed.solved === "object") {
        ["1", "2", "3"].forEach(function (id) {
          if (parsed.solved[id] === true) clean.solved[id] = true;
        });
      }
      if (parsed && parsed.clues && typeof parsed.clues === "object") {
        Object.keys(parsed.clues).forEach(function (key) {
          if (/^1[ABC]$/.test(key) && parsed.clues[key] === true) clean.clues[key] = true;
        });
      }
      return clean;
    } catch (err) {
      return blank;
    }
  }

  function saveState() {
    try {
      if (Object.keys(state.solved).length === 0 && Object.keys(state.clues).length === 0) {
        window.localStorage.removeItem(STORAGE_KEY);
      } else {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      }
    } catch (err) {
      /* Storage can be blocked; the vault still works for this visit. */
    }
  }

  function solvedCount() {
    return Object.keys(state.solved).filter(function (id) {
      return state.solved[id] === true;
    }).length;
  }

  function qsa(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  }

  /* ------------------------------------------------------------------ progress */

  function updateProgress() {
    var count = solvedCount();
    var complete = count >= TOTAL;
    var progressText = document.getElementById("progressText");
    var chip = document.getElementById("progressChip");
    var fill = document.getElementById("progressFill");
    var bar = document.getElementById("progressBar");
    var label = document.getElementById("caseProgressLabel");
    var hint = document.getElementById("caseProgressHint");
    var unlocked = document.getElementById("caseUnlocked");

    if (progressText) {
      progressText.textContent = count + "/" + TOTAL + " · " + (complete ? "CASE FILE UNLOCKED" : "CASE FILE LOCKED");
    }
    if (chip) chip.classList.toggle("is-complete", complete);
    if (fill) fill.style.width = (count / TOTAL) * 100 + "%";
    if (bar) bar.setAttribute("aria-valuenow", String(count));
    if (label) label.textContent = count + " of " + TOTAL + " closed";
    if (hint) {
      if (complete) {
        hint.textContent = "All three dossiers closed. The case file is unlocked.";
      } else if (count === 0) {
        hint.textContent = "Solve all three to unlock the case file.";
      } else {
        var left = TOTAL - count;
        hint.textContent = left + (left === 1 ? " dossier" : " dossiers") + " left before the case file unlocks.";
      }
    }
    if (unlocked) unlocked.hidden = !complete;
  }

  /* ------------------------------------------------------------------ dialogs */

  function openDialog(id) {
    var dialog = document.getElementById(id);
    if (!dialog) return;
    if (typeof dialog.showModal === "function") {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
  }

  function closeDialog(dialog) {
    if (!dialog) return;
    if (typeof dialog.close === "function") {
      if (dialog.open) dialog.close();
    } else {
      dialog.removeAttribute("open");
    }
  }

  function bindDialogs() {
    qsa("[data-dialog]").forEach(function (button) {
      button.addEventListener("click", function () {
        openDialog(button.getAttribute("data-dialog"));
      });
    });

    qsa("dialog.solution-modal").forEach(function (dialog) {
      qsa("[data-close-dialog]", dialog).forEach(function (button) {
        button.addEventListener("click", function () {
          closeDialog(dialog);
        });
      });
      dialog.addEventListener("click", function (event) {
        if (event.target === dialog) closeDialog(dialog);
      });
    });
  }

  /* ------------------------------------------------------------------ dossiers */

  function applyDossierSolved(id) {
    var dossier = document.getElementById("dossier-" + id);
    if (!dossier) return;
    dossier.classList.add("is-solved");

    qsa('.dossier__status[data-dossier-status="' + id + '"]', dossier).forEach(function (node) {
      node.textContent = "Case closed";
    });
    qsa('.index-status[data-index-status="' + id + '"]').forEach(function (node) {
      node.textContent = "Closed";
      node.classList.add("is-solved");
    });

    var correct = CORRECT[id];
    qsa('input[name="d' + id + '-answer"]', dossier).forEach(function (input) {
      input.checked = input.value === correct;
      input.disabled = true;
    });

    var submit = dossier.querySelector(".submit-answer");
    if (submit) submit.disabled = true;

    var explanation = dossier.querySelector(".explanation-btn");
    if (explanation) explanation.hidden = false;

    var note = dossier.querySelector('[data-solved-note="' + id + '"]');
    if (note) note.hidden = false;

    var hook = dossier.querySelector('[data-hook-reveal="' + id + '"]');
    if (hook) hook.hidden = false;

    var feedback = document.getElementById("d" + id + "-feedback");
    if (feedback) {
      feedback.textContent = "";
      feedback.classList.remove("is-success");
    }
  }

  function clearDossierFeedback(id) {
    var feedback = document.getElementById("d" + id + "-feedback");
    if (!feedback) return;
    feedback.textContent = "";
    feedback.classList.remove("is-success");
  }

  function feedbackFor(id, message, success) {
    var feedback = document.getElementById("d" + id + "-feedback");
    if (!feedback) return;
    feedback.textContent = message;
    feedback.classList.toggle("is-success", Boolean(success));
  }

  function bundleFor(id, dossier) {
    var radios = qsa('input[name="d' + id + '-answer"]', dossier);
    var checked = radios.filter(function (input) { return input.checked; })[0];
    return checked ? checked.value : "";
  }

  function bindDossiers() {
    qsa(".submit-answer").forEach(function (button) {
      button.addEventListener("click", function () {
        var id = button.getAttribute("data-dossier");
        var dossier = document.getElementById("dossier-" + id);
        if (!dossier || state.solved[id]) return;

        var picked = bundleFor(id, dossier);
        if (!picked) {
          var prompts = {
            "1": "Choose a signature first.",
            "2": "Choose a ledger line first.",
            "3": "Choose a receipt first."
          };
          feedbackFor(id, prompts[id] || "Choose an answer first.", false);
          return;
        }

        if (picked !== CORRECT[id]) {
          var misses = {
            "1": "Not quite. Compare the ink and the groove before you choose.",
            "2": "That line still balances at +50%. Check the arithmetic again.",
            "3": "Both slips are $65 — but only one belongs to the torn day."
          };
          feedbackFor(id, misses[id] || "Not quite.", false);
          return;
        }

        var hits = {
          "1": "Correct — Signature C. Case closed.",
          "2": "Correct — Line C breaks the rule. Case closed.",
          "3": "Correct — Receipt #0413. Case closed."
        };

        state.solved[id] = true;
        saveState();
        applyDossierSolved(id);
        updateProgress();
        feedbackFor(id, hits[id] || "Correct. Case closed.", true);
        openDialog("dialog-" + id);
      });
    });

    qsa('input[type="radio"][name^="d"]').forEach(function (input) {
      input.addEventListener("change", function () {
        var match = /^d(\d)-answer$/.exec(input.name);
        if (match) clearDossierFeedback(match[1]);
      });
    });
  }

  /* ------------------------------------------------------------------ guestbook */

  function bindMagnifiers() {
    qsa("[data-inspect]").forEach(function (button) {
      var target = document.getElementById(button.getAttribute("data-inspect"));
      if (!target) return;
      var entry = button.closest(".entry");
      var label = button.querySelector("span");

      button.addEventListener("click", function () {
        var willOpen = target.hidden;
        target.hidden = !willOpen;
        button.setAttribute("aria-expanded", willOpen ? "true" : "false");
        if (entry) entry.classList.toggle("is-open", willOpen);
        if (label) label.textContent = willOpen ? "Close" : "Inspect";
      });
    });

    qsa(".clue-item").forEach(function (check) {
      var key = check.getAttribute("data-clue");
      check.checked = state.clues[key] === true;
      check.addEventListener("change", function () {
        if (check.checked) {
          state.clues[key] = true;
        } else {
          delete state.clues[key];
        }
        saveState();
      });
    });
  }

  /* ------------------------------------------------------------------ appraisal */

  var selectedRow = null;
  var checkOn = false;

  function renderRowChecks() {
    qsa(".ledger-row").forEach(function (row) {
      var span = row.querySelector("[data-row-check]");
      if (!span) return;
      span.hidden = !checkOn;
      if (!checkOn) {
        span.textContent = "";
        span.className = "row-check";
        return;
      }
      var cost = Number(row.getAttribute("data-cost"));
      var appraised = Number(row.getAttribute("data-appraised"));
      var expected = cost * 1.5;
      var gap = appraised - expected;
      if (gap === 0) {
        span.textContent = "50% ✓";
        span.className = "row-check row-check--ok";
      } else {
        span.textContent = "+$" + gap + " over";
        span.className = "row-check row-check--alert";
      }
    });
  }

  function renderCalc() {
    var selectedLabel = document.getElementById("calcSelected");
    var costOut = document.getElementById("calcCost");
    var appraisedOut = document.getElementById("calcAppraised");
    var expectedOut = document.getElementById("calcExpected");
    var gapOut = document.getElementById("calcGap");
    if (!selectedLabel || !costOut || !appraisedOut || !expectedOut || !gapOut) return;

    expectedOut.classList.remove("is-positive", "is-neutral");
    gapOut.classList.remove("is-positive", "is-neutral");

    if (!selectedRow) {
      selectedLabel.textContent = "Select a line";
      costOut.textContent = "—";
      appraisedOut.textContent = "—";
      expectedOut.textContent = "—";
      gapOut.textContent = "—";
      return;
    }

    var letter = selectedRow.getAttribute("data-row");
    var item = selectedRow.getAttribute("data-item");
    var cost = Number(selectedRow.getAttribute("data-cost"));
    var appraised = Number(selectedRow.getAttribute("data-appraised"));
    selectedLabel.textContent = "Line " + letter + " · " + item;
    costOut.textContent = "$" + cost;
    appraisedOut.textContent = "$" + appraised;

    if (!checkOn) {
      expectedOut.textContent = "—";
      gapOut.textContent = "—";
      return;
    }

    var expected = cost * 1.5;
    var gap = appraised - expected;
    expectedOut.textContent = "$" + expected;
    if (gap === 0) {
      gapOut.textContent = "$0";
      gapOut.classList.add("is-neutral");
    } else {
      gapOut.textContent = "+$" + gap;
      gapOut.classList.add("is-positive");
    }
  }

  function bindAppraisal() {
    var rows = qsa(".ledger-row");
    var toggle = document.getElementById("check-toggle");

    rows.forEach(function (row) {
      row.addEventListener("click", function () {
        rows.forEach(function (other) {
          other.setAttribute("aria-pressed", "false");
        });
        row.setAttribute("aria-pressed", "true");
        selectedRow = row;
        renderCalc();
      });
    });

    if (toggle) {
      toggle.addEventListener("click", function () {
        checkOn = !checkOn;
        toggle.setAttribute("aria-pressed", checkOn ? "true" : "false");
        toggle.textContent = checkOn ? "Hide the 50% check" : "Run the 50% check";
        renderRowChecks();
        renderCalc();
      });
    }

    renderRowChecks();
    renderCalc();
  }

  /* ------------------------------------------------------------------ page 41 */

  function bindPage41() {
    var receipts = qsa(".receipt");
    var readout = document.getElementById("receiptReadout");
    var reconcileToggle = document.getElementById("reconcile-toggle");
    var reconcileDrawer = document.getElementById("reconcile-drawer");

    receipts.forEach(function (receipt) {
      receipt.addEventListener("click", function () {
        receipts.forEach(function (other) {
          other.setAttribute("aria-pressed", "false");
        });
        receipt.setAttribute("aria-pressed", "true");
        if (readout) {
          readout.textContent = "Holding slip #" + receipt.getAttribute("data-receipt") +
            " — " + receipt.getAttribute("data-day") + " · $" + receipt.getAttribute("data-amount") +
            " · “" + receipt.getAttribute("data-item") + "”. Compare the day and amount with the torn row.";
        }
      });
    });

    if (reconcileToggle && reconcileDrawer) {
      reconcileToggle.addEventListener("click", function () {
        var open = reconcileDrawer.hidden;
        reconcileDrawer.hidden = !open;
        reconcileToggle.setAttribute("aria-expanded", open ? "true" : "false");
        reconcileToggle.textContent = open ? "Hide the reconciliation" : "Reconcile the page total";
      });
    }
  }

  /* ------------------------------------------------------------------ waitlist */

  function bindWaitlist() {
    var form = document.getElementById("waitlistForm");
    var email = document.getElementById("waitlistEmail");
    var error = document.getElementById("emailError");
    var demo = document.getElementById("formDemo");
    var demoMessage = document.getElementById("formDemoMessage");
    if (!form || !email || !error || !demo || !demoMessage) return;

    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    var demoText = "Static preview — no email transmitted. Connect {{ESP_FORM_ACTION}} before launch.";

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var value = email.value.trim();
      var valid = value.length > 0 && value.length <= 254 && emailPattern.test(value);

      if (!valid) {
        error.hidden = false;
        email.setAttribute("aria-invalid", "true");
        demo.hidden = true;
        email.focus();
        return;
      }

      error.hidden = true;
      email.removeAttribute("aria-invalid");
      demoMessage.textContent = demoText;
      demo.hidden = false;
    });

    email.addEventListener("input", function () {
      if (email.getAttribute("aria-invalid") === "true") {
        email.removeAttribute("aria-invalid");
        error.hidden = true;
      }
      if (!demo.hidden) demo.hidden = true;
    });
  }

  /* ------------------------------------------------------------------ reset */

  function resetProgress() {
    state = { solved: {}, clues: {} };
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch (err) {
      /* ignore blocked storage */
    }

    qsa("dialog.solution-modal").forEach(closeDialog);

    qsa(".dossier").forEach(function (dossier) {
      dossier.classList.remove("is-solved");
      qsa("input[type='radio']", dossier).forEach(function (input) {
        input.checked = false;
        input.disabled = false;
      });
      qsa(".submit-answer", dossier).forEach(function (button) {
        button.disabled = false;
      });
      qsa(".explanation-btn", dossier).forEach(function (button) {
        button.hidden = true;
      });
      qsa("[data-solved-note]", dossier).forEach(function (note) {
        note.hidden = true;
      });
      qsa("[data-hook-reveal]", dossier).forEach(function (hook) {
        hook.hidden = true;
      });
      qsa(".feedback", dossier).forEach(function (feedback) {
        feedback.textContent = "";
        feedback.classList.remove("is-success");
      });
      qsa(".entry", dossier).forEach(function (entry) {
        entry.classList.remove("is-open");
      });
      qsa("[data-inspect]", dossier).forEach(function (button) {
        button.setAttribute("aria-expanded", "false");
        var label = button.querySelector("span");
        if (label) label.textContent = "Inspect";
      });
      qsa(".zoom-panel", dossier).forEach(function (panel) {
        panel.hidden = true;
      });
    });

    qsa(".clue-item").forEach(function (check) {
      check.checked = false;
    });

    qsa('.dossier__status[data-dossier-status]').forEach(function (node) {
      node.textContent = "Unsolved";
    });
    qsa('.index-status[data-index-status]').forEach(function (node) {
      node.textContent = "Open";
      node.classList.remove("is-solved");
    });

    selectedRow = null;
    checkOn = false;
    qsa(".ledger-row").forEach(function (row) {
      row.setAttribute("aria-pressed", "false");
    });
    var checkToggle = document.getElementById("check-toggle");
    if (checkToggle) {
      checkToggle.setAttribute("aria-pressed", "false");
      checkToggle.textContent = "Run the 50% check";
    }
    renderRowChecks();
    renderCalc();

    qsa(".receipt").forEach(function (receipt) {
      receipt.setAttribute("aria-pressed", "false");
    });
    var readout = document.getElementById("receiptReadout");
    if (readout) readout.textContent = "Tap a receipt slip to compare its day and amount.";
    var reconcileToggle = document.getElementById("reconcile-toggle");
    var reconcileDrawer = document.getElementById("reconcile-drawer");
    if (reconcileToggle && reconcileDrawer) {
      reconcileToggle.setAttribute("aria-expanded", "false");
      reconcileToggle.textContent = "Reconcile the page total";
      reconcileDrawer.hidden = true;
    }

    updateProgress();
  }

  function bindReset() {
    var button = document.getElementById("resetProgress");
    if (!button) return;
    button.addEventListener("click", resetProgress);
  }

  /* ------------------------------------------------------------------ init */

  function init() {
    if (!document.getElementById("vault")) return;

    bindDialogs();
    bindDossiers();
    bindMagnifiers();
    bindAppraisal();
    bindPage41();
    bindWaitlist();
    bindReset();

    ["1", "2", "3"].forEach(function (id) {
      if (state.solved[id]) applyDossierSolved(id);
    });
    updateProgress();

    window.PF41 = {
      reset: resetProgress,
      storageKey: STORAGE_KEY
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
