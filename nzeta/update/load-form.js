(function () {
  if (window.__inzChangeRequestFormLoading) return;
  window.__inzChangeRequestFormLoading = true;

  var mount = document.getElementById("change-request-form-mount");
  if (!mount) return;

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = src;
      s.onload = resolve;
      s.onerror = reject;
      document.body.appendChild(s);
    });
  }

  function populateNationalitySelect() {
    var select = document.getElementById("f_RN927N3");
    var list = window.INZ_CHANGE_NATIONALITY_OPTIONS;
    if (!select || !list || !list.length) return;
    for (var i = 0; i < list.length; i++) {
      var item = list[i];
      var opt = document.createElement("option");
      opt.value = item.value;
      opt.textContent = item.label || item.value;
      select.appendChild(opt);
    }
  }

  function populateCountryBirthSelect() {
    var select = document.getElementById("f_pQE4vKe");
    var list = window.INZ_CHANGE_COUNTRY_BIRTH_OPTIONS;
    if (!select || !list || !list.length) return;
    for (var i = 0; i < list.length; i++) {
      var item = list[i];
      var opt = document.createElement("option");
      opt.value = item.value;
      opt.textContent = item.label || item.value;
      select.appendChild(opt);
    }
  }

  function setFieldRowVisible(row, show) {
    if (!row) return;
    row.style.display = show ? "block" : "none";
    row.removeAttribute("hidden");

    var wrappers = row.querySelectorAll(".obj_form_field, .dmy_container");
    for (var w = 0; w < wrappers.length; w++) {
      if (show) wrappers[w].classList.remove("disable_val");
      else wrappers[w].classList.add("disable_val");
    }

    var fields = row.querySelectorAll("input, select, textarea");
    for (var i = 0; i < fields.length; i++) {
      var el = fields[i];
      if (el.type === "hidden") continue;
      if (show) {
        el.removeAttribute("disabled");
        el.classList.remove("disable_val");
        if (el.tagName === "SELECT" || el.type === "text" || el.type === "email") {
          el.setAttribute("required", "required");
        }
        if (el.id === "f_R3lm9W9") {
          el.setAttribute("pattern", "E[0-9]{5,8}");
        }
      } else {
        el.setAttribute("disabled", "disabled");
        el.classList.add("disable_val");
        el.removeAttribute("required");
        if (el.tagName === "SELECT") {
          el.selectedIndex = 0;
        } else if (el.type !== "radio" && el.type !== "checkbox") {
          el.value = "";
        }
      }
    }
  }

  function initIdentifyNzetaBranch() {
    var yes = document.getElementById("opt_f_p47A8Wx_1");
    var no = document.getElementById("opt_f_p47A8Wx_2");
    var refRow = document.getElementById("c_R3lm9W9");
    var noRefRows = [
      document.getElementById("c_pLKlv88"),
      document.getElementById("c_pk487o1"),
      document.getElementById("c_RN927N3"),
      document.getElementById("c_rdnj4q5"),
    ];

    function sync() {
      var isYes = yes && yes.checked;
      var isNo = no && no.checked;
      setFieldRowVisible(refRow, isYes);
      for (var i = 0; i < noRefRows.length; i++) {
        setFieldRowVisible(noRefRows[i], isNo);
      }
      var hidden = document.getElementById("f_r0O36KZ");
      if (hidden) {
        hidden.value = isYes || isNo ? "form_valid" : "form_invalid";
      }
    }

    var form = document.getElementById("termination_form");
    if (form) {
      form.addEventListener("change", function (e) {
        if (e.target && e.target.name === "p47A8Wx") sync();
      });
    }
    sync();
  }

  function dedupeFormActions() {
    var form = document.getElementById("termination_form");
    if (!form) return;

    var actionBlocks = form.querySelectorAll(":scope > .actions");
    for (var i = actionBlocks.length - 1; i > 0; i--) {
      actionBlocks[i].parentNode.removeChild(actionBlocks[i]);
    }

    var primaryActions = form.querySelector(".actions");
    if (!primaryActions) return;

    var submits = form.querySelectorAll('input[name="student_term_submit"]');
    for (var s = 0; s < submits.length; s++) {
      if (!primaryActions.contains(submits[s])) {
        submits[s].parentNode.removeChild(submits[s]);
      }
    }

    var resets = form.querySelectorAll("a.reset_btn");
    for (var r = 0; r < resets.length; r++) {
      if (!primaryActions.contains(resets[r])) {
        resets[r].parentNode.removeChild(resets[r]);
      }
    }
  }

  function afterFormInjected() {
    if (typeof window.initChangeRequestDmySelects === "function") {
      window.initChangeRequestDmySelects();
    }
    populateNationalitySelect();
    populateCountryBirthSelect();
    initIdentifyNzetaBranch();
    if (typeof window.initChangeRequestUpdateSection === "function") {
      window.initChangeRequestUpdateSection();
    }
    if (typeof window.initChangeRequestRecaptcha === "function") {
      window.initChangeRequestRecaptcha();
    }
    dedupeFormActions();
    if (typeof window.INZ_rewriteLocalLinks === "function") {
      window.INZ_rewriteLocalLinks();
    }
  }

  Promise.all([
    loadScript("form-dmy.js"),
    loadScript("inz-change-nationalities.js"),
    loadScript("inz-change-countries-birth.js"),
    loadScript("form-update-conditional.js"),
    loadScript("form-recaptcha.js"),
  ])
    .then(function () {
      return fetch("change-request-form.html", { credentials: "same-origin" });
    })
    .then(function (r) {
      if (!r.ok) throw new Error("form load failed");
      return r.text();
    })
    .then(function (html) {
      mount.innerHTML = html;
      afterFormInjected();
    })
    .catch(function () {
      mount.innerHTML =
        '<p class="form-load-fallback">The change request form could not be loaded locally. <a href="https://www.immigration.govt.nz/formshelp/nzeta-change-request">Open the official form</a>.</p>';
    });
})();
