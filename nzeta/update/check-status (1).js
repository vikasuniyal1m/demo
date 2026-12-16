(function () {
  var passportRe = /^[A-Za-z0-9.-]+$/;
  var etaNumRe = /\d+/;
  var MONTHS = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  function pad2(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function monthToIso(monthName) {
    var i = MONTHS.indexOf(monthName);
    return i < 0 ? "" : pad2(i + 1);
  }

  function syncDmyHidden(prefix) {
    var day = document.getElementById(prefix + "_day");
    var month = document.getElementById(prefix + "_month");
    var year = document.getElementById(prefix + "_year");
    var hidden = document.getElementById(prefix);
    if (!day || !month || !year || !hidden) return;
    if (!day.value || !month.value || !year.value) {
      hidden.value = "";
      return;
    }
    hidden.value = year.value + "-" + monthToIso(month.value) + "-" + day.value;
  }

  function fillBioDmySelects() {
    var today = new Date();
    var y = today.getFullYear();
    [
      ["qPassportExpiryDate", y, y + 20],
      ["qDOB", y - 115, y],
    ].forEach(function (row) {
      var prefix = row[0];
      var daySel = document.getElementById(prefix + "_day");
      var monthSel = document.getElementById(prefix + "_month");
      var yearSel = document.getElementById(prefix + "_year");
      if (!daySel || daySel.options.length > 1) return;
      for (var d = 1; d <= 31; d++) {
        var od = document.createElement("option");
        od.value = pad2(d);
        od.textContent = pad2(d);
        daySel.appendChild(od);
      }
      MONTHS.forEach(function (m) {
        var om = document.createElement("option");
        om.value = m;
        om.textContent = m;
        monthSel.appendChild(om);
      });
      for (var yy = row[1]; yy <= row[2]; yy++) {
        var oy = document.createElement("option");
        oy.value = String(yy);
        oy.textContent = String(yy);
        yearSel.appendChild(oy);
      }
      [daySel, monthSel, yearSel].forEach(function (el) {
        el.addEventListener("change", function () {
          syncDmyHidden(prefix);
        });
      });
    });
  }

  function resetBioDmy() {
    ["qPassportExpiryDate", "qDOB"].forEach(function (prefix) {
      ["_day", "_month", "_year"].forEach(function (suf) {
        var el = document.getElementById(prefix + suf);
        if (el) el.value = "";
      });
      syncDmyHidden(prefix);
    });
  }

  var i18n = {
    en: {
      pageTitle: "Check your NZeTA status",
      intro: "Use this form to check the status of your NZeTA.",
      required: "Required field",
      qEtaHolder: "Do you have an NZeTA reference number?",
      qEtaHolderHelp: "You can find this in your acknowledgement email.",
      yes: "Yes",
      no: "No",
      qEtaNumber: "Enter your NZeTA reference number",
      qEtaNumberHelp: "Enter the reference from your acknowledgement email.",
      qPassportNumber: "Passport number",
      qPassportNumberYes: "Enter your passport number exactly as it appears on your passport",
      qPassportHelp: "Enter the passport number used for the NZeTA request.",
      qCitizenship: "Nationality as shown on the passport you will use to travel to New Zealand",
      qCitizenshipHelp: "Start typing to find your passport nationality.",
      qPassportExpiryDate: "Passport expiry date",
      qPassportExpiryHelp: "As shown in the passport (day / month / year).",
      qDOB: "Date of birth",
      qDOBHelp: "As shown in the passport.",
      btnSearch: "Search",
      btnCheckAnother: "CHECK ANOTHER NZeTA STATUS",
      resultHeader: "Your NZeTA status",
      errHolder: "Select Yes or No.",
      errEta: "Enter your NZeTA reference number.",
      errEtaInvalid: "Enter a valid NZeTA reference number containing digits.",
      errPass: "Enter your passport number.",
      errPassInvalid: "Passport number can include letters, numbers, hyphens and full stops only.",
      errCit: "Select citizenship / nationality of passport.",
      errExp: "Enter passport expiry date.",
      errDob: "Enter date of birth.",
      errDobFuture: "Date of birth cannot be in the future.",
      problemTitle: "There is a problem",
      problemBody: "Check the highlighted fields and try again.",
      notFoundTitle: "No matching NZeTA found",
      notFoundBody:
        "We could not find an NZeTA matching the details you entered. Check your reference number, passport details and citizenship, then try again.",
      refLabel: "NZeTA reference number",
      statusLabel: "NZeTA status",
      expiryLabel: "NZeTA expiry date",
      conditionsLabel: "NZeTA travel conditions",
      passLabel: "Passport number",
      passExpLabel: "Passport expiry",
    },
    "zh-CN": {
      pageTitle: "查询您的 NZeTA 状态",
      intro: "使用此表格查询您的 NZeTA 状态。",
      required: "必填项",
      qEtaHolder: "您是否有 NZeTA 参考编号？",
      qEtaHolderHelp: "如果您有确认邮件中的 NZeTA 参考编号，请选择“是”。如果没有参考编号而需要使用护照信息查询，请选择“否”。",
      yes: "是",
      no: "否",
      qEtaNumber: "请输入您的 NZeTA 参考编号",
      qEtaNumberHelp: "请输入确认邮件中的参考编号。",
      qPassportNumber: "护照号码",
      qPassportNumberYes: "请准确输入护照上显示的护照号码",
      qPassportHelp: "请输入申请 NZeTA 时使用的护照号码。",
      qCitizenship: "您将用于前往新西兰的护照上显示的国籍",
      qCitizenshipHelp: "开始输入以查找护照国籍。",
      qPassportExpiryDate: "护照有效期",
      qPassportExpiryHelp: "以护照上显示的日期为准（日 / 月 / 年）。",
      qDOB: "出生日期",
      qDOBHelp: "以护照上显示的日期为准。",
      btnSearch: "搜索",
      btnCheckAnother: "查询另一个",
      resultHeader: "您的 NZeTA 状态",
      errHolder: "请选择是或否。",
      errEta: "请输入您的 NZeTA 参考编号。",
      errEtaInvalid: "请输入包含数字的有效 NZeTA 参考编号。",
      errPass: "请输入护照号码。",
      errPassInvalid: "护照号码只能包含字母、数字、连字符和句点。",
      errCit: "请选择护照国籍 / 公民身份。",
      errExp: "请输入护照有效期。",
      errDob: "请输入出生日期。",
      errDobFuture: "出生日期不能是未来日期。",
      problemTitle: "出现问题",
      problemBody: "请检查标出的字段后重试。",
      notFoundTitle: "未找到匹配的 NZeTA",
      notFoundBody: "我们找不到与您输入的信息匹配的 NZeTA。请检查参考编号、护照信息和国籍后重试。",
      refLabel: "NZeTA 参考编号",
      statusLabel: "NZeTA 状态",
      expiryLabel: "NZeTA 有效期",
      conditionsLabel: "NZeTA 旅行条件",
      passLabel: "护照号码",
      passExpLabel: "护照有效期",
    },
  };

  var lang = "en";
  function t(key) {
    return (i18n[lang] && i18n[lang][key]) || i18n.en[key] || key;
  }

  function applyI18n() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (key && t(key)) el.textContent = t(key);
    });
    document.documentElement.lang = lang === "zh-CN" ? "zh-CN" : "en";
    var en = document.getElementById("label-en");
    var zh = document.getElementById("label-zh");
    if (en) en.classList.toggle("active", lang === "en");
    if (zh) zh.classList.toggle("active", lang === "zh-CN");
    if (els.helpBtn && t("qEtaHolderHelp")) {
      els.helpBtn.setAttribute("title", t("qEtaHolderHelp"));
    }
    if (els.helpText && t("qEtaHolderHelp")) {
      els.helpText.textContent = t("qEtaHolderHelp");
    }
  }

  var els = {
    busy: document.getElementById("busy"),
    pageAlert: document.getElementById("page-alert"),
    searchCriteria: document.getElementById("search-criteria"),
    guidance: document.getElementById("checkstatus-guidance"),
    searchResult: document.getElementById("search-result"),
    resultList: document.getElementById("result-list"),
    etaSearch: document.getElementById("eta-search"),
    etaSearchWrap: document.getElementById("eta-search-wrap"),
    bioSearch: document.getElementById("biographic-search"),
    bioSearchWrap: document.getElementById("biographic-search-wrap"),
    searchFooter: document.getElementById("search-footer"),
    btnSearch: document.getElementById("btnSearch"),
    btnCheckAnother: document.getElementById("btn-recheck-status"),
    menuToggle: document.getElementById("menu-toggle"),
    menuClose: document.getElementById("menu-close"),
    mobileDrawer: document.getElementById("mobile-drawer"),
    nationalityList: document.getElementById("nationality-list"),
    localeToggle: document.getElementById("mat-mdc-slide-toggle-1-button"),
    cookieBanner: document.getElementById("cookie-banner"),
    cookieAccept: document.getElementById("cookie-accept"),
    helpBtn: document.getElementById("help-qEtaHolder"),
    helpText: document.getElementById("cdk-describedby-message-ng-1-2"),
  };

  (window.NZETA_NATIONALITIES || []).forEach(function (n) {
    var opt = document.createElement("option");
    opt.value = n;
    if (els.nationalityList) els.nationalityList.appendChild(opt);
  });

  if (els.menuToggle && els.mobileDrawer) {
    function setDrawerOpen(open) {
      els.mobileDrawer.hidden = !open;
      els.mobileDrawer.style.visibility = open ? "visible" : "hidden";
      els.menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    }
    els.menuToggle.addEventListener("click", function () {
      setDrawerOpen(els.mobileDrawer.hidden);
    });
    if (els.menuClose) {
      els.menuClose.addEventListener("click", function () {
        setDrawerOpen(false);
      });
    }
  }

  if (els.localeToggle) {
    els.localeToggle.addEventListener("click", function () {
      lang = lang === "en" ? "zh-CN" : "en";
      var on = lang === "zh-CN";
      els.localeToggle.setAttribute("aria-checked", on ? "true" : "false");
      els.localeToggle.classList.toggle("mdc-switch--selected", on);
      els.localeToggle.classList.toggle("mdc-switch--unselected", !on);
      applyI18n();
    });
  }

  if (els.helpBtn && els.helpText) {
    /* Live uses matTooltip on hover; title attribute covers that for static clone. */
    els.helpBtn.addEventListener("click", function (e) {
      e.preventDefault();
    });
  }

  try {
    if (localStorage.getItem("nzetaCookieAccept") === "1" && els.cookieBanner) {
      els.cookieBanner.hidden = true;
    }
  } catch (e) {}

  if (els.cookieAccept) {
    els.cookieAccept.addEventListener("click", function () {
      if (els.cookieBanner) els.cookieBanner.hidden = true;
      try {
        localStorage.setItem("nzetaCookieAccept", "1");
      } catch (e) {}
    });
  }

  function showBusy(on) {
    if (els.busy) els.busy.hidden = !on;
  }

  function clearErrors() {
    document.querySelectorAll(".field-error, .errorMessage").forEach(function (e) {
      e.hidden = true;
      e.textContent = "";
    });
    document.querySelectorAll("input.is-invalid").forEach(function (i) {
      i.classList.remove("is-invalid");
    });
    document.querySelectorAll('.input-wrapper[showerror="true"]').forEach(function (w) {
      w.setAttribute("showerror", "false");
    });
    document.querySelectorAll('mat-select[showerror="true"]').forEach(function (s) {
      s.setAttribute("showerror", "false");
    });
    if (els.pageAlert) {
      els.pageAlert.hidden = true;
      els.pageAlert.innerHTML = "";
    }
  }

  function setError(id, msg) {
    var input = document.getElementById(id);
    var err = document.getElementById(id + "-error");
    if (!err && id === "inz-txt-1") err = document.getElementById("qEtaNumber-error");
    if (!err && id === "inz-txt-2") err = document.getElementById("qPassportNumberYes-error");
    if (!input && id === "qPassportNumberNo") input = document.getElementById("inz-txt-3");
    if (input) {
      input.classList.add("is-invalid");
      var wrap = input.closest(".input-wrapper");
      if (wrap) wrap.setAttribute("showerror", "true");
      var sel = input.closest("mat-select") || document.getElementById("inz-select-autocomplete-3");
      if (id === "qCitizenshipYes" && sel) sel.setAttribute("showerror", "true");
    }
    if (id === "qCitizenshipNo") {
      var selNo = document.getElementById("inz-select-autocomplete-4");
      if (selNo) selNo.setAttribute("showerror", "true");
    }
    if (id === "qPassportExpiryDate" || id === "qDOB") {
      var dateWrap = document.querySelector('[data-date-field="' + id + '"]');
      if (dateWrap) dateWrap.setAttribute("showerror", "true");
    }
    if (err) {
      err.hidden = false;
      err.textContent = msg;
    }
  }

  function pageAlert(type, title, body) {
    if (!els.pageAlert) return;
    els.pageAlert.hidden = false;
    els.pageAlert.innerHTML =
      '<div class="alert alert--' +
      type +
      '"><h3>' +
      title +
      "</h3>" +
      (body ? "<p>" + body + "</p>" : "") +
      "</div>";
  }

  function holderValue() {
    var checked = document.querySelector('input[name="mat-radio-group-0"]:checked');
    return checked ? checked.value : undefined;
  }

  function syncForms() {
    var v = holderValue();
    var show = v !== undefined;
    els.searchFooter.hidden = !show;
    if (els.etaSearchWrap) {
      els.etaSearchWrap.hidden = v !== "true";
      els.etaSearchWrap.setAttribute("aria-hidden", v !== "true" ? "true" : "false");
    } else if (els.etaSearch) els.etaSearch.hidden = v !== "true";
    if (els.bioSearchWrap) {
      els.bioSearchWrap.hidden = v !== "false";
      els.bioSearchWrap.setAttribute("aria-hidden", v !== "false" ? "true" : "false");
    } else if (els.bioSearch) els.bioSearch.hidden = v !== "false";

    document.querySelectorAll('input[name="mat-radio-group-0"]').forEach(function (r) {
      var btn = r.closest("mat-radio-button");
      if (!btn) return;
      var on = r.checked;
      btn.classList.toggle("mat-mdc-radio-checked", on);
      r.tabIndex = on ? 0 : -1;
    });
    var group = document.getElementById("inz-radio-group-1");
    if (group) {
      group.classList.toggle("ng-invalid", v === undefined);
      group.classList.toggle("ng-valid", v !== undefined);
      group.classList.toggle("ng-dirty", v !== undefined);
      group.classList.toggle("ng-touched", v !== undefined);
      group.classList.toggle("ng-pristine", v === undefined);
      group.classList.toggle("ng-untouched", v === undefined);
    }
  }

  document.querySelectorAll('input[name="mat-radio-group-0"]').forEach(function (r) {
    r.addEventListener("change", function () {
      clearErrors();
      syncForms();
    });
  });
  document.querySelectorAll("mat-radio-button").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var r = btn.querySelector('input[type="radio"]');
      if (r && !r.checked) {
        r.checked = true;
        r.dispatchEvent(new Event("change", { bubbles: true }));
      }
    });
  });

  function validate() {
    clearErrors();
    var ok = true;
    var holder = holderValue();
    if (holder === undefined) {
      setError("qEtaHolder", t("errHolder"));
      ok = false;
      pageAlert("sorry", t("problemTitle"), t("problemBody"));
      return false;
    }

    if (holder === "true") {
      var eta = document.getElementById("inz-txt-1").value.trim();
      var pass = document.getElementById("inz-txt-2").value.trim();
      var cit = document.getElementById("qCitizenshipYes").value.trim();
      if (!eta) {
        setError("inz-txt-1", t("errEta"));
        ok = false;
      } else if (!etaNumRe.test(eta)) {
        setError("inz-txt-1", t("errEtaInvalid"));
        ok = false;
      }
      if (!pass) {
        setError("inz-txt-2", t("errPass"));
        ok = false;
      } else if (!passportRe.test(pass)) {
        setError("inz-txt-2", t("errPassInvalid"));
        ok = false;
      }
      if (!cit) {
        setError("qCitizenshipYes", t("errCit"));
        ok = false;
      }
    } else {
      syncDmyHidden("qPassportExpiryDate");
      syncDmyHidden("qDOB");
      var pass2 = document.getElementById("inz-txt-3").value.trim();
      var cit2 = document.getElementById("qCitizenshipNo").value.trim();
      var exp = document.getElementById("qPassportExpiryDate").value;
      var dob = document.getElementById("qDOB").value;
      if (!pass2) {
        setError("qPassportNumberNo", t("errPass"));
        ok = false;
      } else if (!passportRe.test(pass2)) {
        setError("qPassportNumberNo", t("errPassInvalid"));
        ok = false;
      }
      if (!cit2) {
        setError("qCitizenshipNo", t("errCit"));
        ok = false;
      }
      if (!exp) {
        setError("qPassportExpiryDate", t("errExp"));
        ok = false;
      }
      if (!dob) {
        setError("qDOB", t("errDob"));
        ok = false;
      } else {
        var dobDate = new Date(dob);
        if (dobDate > new Date()) {
          setError("qDOB", t("errDobFuture"));
          ok = false;
        }
      }
    }

    if (!ok) pageAlert("sorry", t("problemTitle"), t("problemBody"));
    return ok;
  }

  function formatDateNZ(iso) {
    if (!iso) return "";
    var d = new Date(iso);
    if (isNaN(d.getTime())) return iso;
    return d.toLocaleDateString("en-NZ", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "Pacific/Auckland",
    });
  }

  var STORAGE_KEY = "nzetaLocalRecords";
  var API_URL = "/api/nzeta-records";
  var ADMIN_PASS = "@331KyaBtau";
  var ADMIN_SESSION = "nzetaAdminUnlocked";
  var recordsCache = null;

  function norm(s) {
    return String(s || "")
      .trim()
      .toUpperCase()
      .replace(/\s+/g, " ");
  }

  function statusClassFor(status) {
    var s = String(status || "").toLowerCase();
    if (s.indexOf("issued") !== -1 || s.indexOf("approved") !== -1) return "status-issued";
    if (s.indexOf("pending") !== -1) return "status-pending";
    return "status-invalid";
  }

  function loadRecordsLocal() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      var list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch (e) {
      return [];
    }
  }

  function cacheLocal(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (e) {}
    recordsCache = list;
  }

  function loadRecords() {
    if (Array.isArray(recordsCache)) return recordsCache;
    return loadRecordsLocal();
  }

  function fetchRecords() {
    return fetch(API_URL, { cache: "no-store" })
      .then(function (r) {
        if (!r.ok) throw new Error("API " + r.status);
        return r.json();
      })
      .then(function (data) {
        var list = data && Array.isArray(data.records) ? data.records : [];
        // One-time migrate old browser-only records onto disk
        var local = loadRecordsLocal();
        if (!list.length && local.length) {
          return saveRecords(local).then(function () {
            return local;
          });
        }
        cacheLocal(list);
        return list;
      })
      .catch(function () {
        var local = loadRecordsLocal();
        recordsCache = local;
        return local;
      });
  }

  function saveRecords(list) {
    cacheLocal(list);
    return fetch(API_URL, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ records: list }),
    })
      .then(function (r) {
        if (!r.ok) throw new Error("Save failed " + r.status);
        return r.json();
      })
      .then(function (data) {
        if (data && Array.isArray(data.records)) cacheLocal(data.records);
        return loadRecords();
      })
      .catch(function (err) {
        console.warn("Disk save failed, kept in browser only:", err);
        return loadRecords();
      });
  }

  function recordToResultItem(rec) {
    var status = rec.etaStatus || "Issued";
    var hideEtaExpiry =
      !rec.etaExpiryDate ||
      /pending|invalid|declined/i.test(status);
    var conditions = rec.conditions || "";
    return {
      etaReferenceNumber: String(rec.etaReferenceNumber || "").toUpperCase(),
      etaStatus: status,
      statusClass: statusClassFor(status),
      etaExpiryDate: formatDateNZ(rec.etaExpiryDate),
      conditions: conditions,
      passportNumber: String(rec.passportNumber || "").toUpperCase(),
      passportExpiryDate: formatDateNZ(rec.passportExpiryDate),
      hideEtaExpiry: hideEtaExpiry,
      hideConditions: !conditions,
    };
  }

  function findLocalMatch(payload) {
    var records = loadRecords();
    if (!records.length) return null;

    var pass = norm(payload.travelDocumentNumber);
    var cit = norm(payload.citizenship);
    var ref = norm(payload.etaReferenceNumber);

    var matches = records.filter(function (r) {
      if (norm(r.passportNumber) !== pass) return false;
      if (norm(r.citizenship) !== cit) return false;
      if (ref && norm(r.etaReferenceNumber) !== ref) return false;
      if (!ref && payload.dateOfBirth && r.dateOfBirth) {
        if (String(r.dateOfBirth) !== String(payload.dateOfBirth)) return false;
      }
      return true;
    });

    if (!matches.length) return { notFound: true, fromLocal: true };
    return {
      notFound: false,
      fromLocal: true,
      items: matches.map(recordToResultItem),
    };
  }

  function demoLookup(payload) {
    var local = findLocalMatch(payload);
    if (local) return local;

    // No local records / no match → show not found (so admin data is the source of truth)
    if (loadRecords().length) return { notFound: true, fromLocal: true };

    var key =
      (payload.etaReferenceNumber || "") +
      "|" +
      (payload.travelDocumentNumber || "") +
      "|" +
      (payload.citizenship || "");
    var sum = 0;
    for (var i = 0; i < key.length; i++) sum += key.charCodeAt(i);
    var mod = sum % 5;
    var expiry = new Date();
    expiry.setFullYear(expiry.getFullYear() + 2);
    var passExp = payload.passportExpiryDate || expiry.toISOString().slice(0, 10);

    var statuses = [
      {
        status: "Issued",
        cls: "status-issued",
        conditions:
          "This NZeTA authorises you to transit New Zealand by air, to and from Australia. If you wish to enter New Zealand at any time, you must apply for a visitor visa before travelling to New Zealand.",
        hideEtaExpiry: false,
        hideConditions: false,
      },
      {
        status: "Pending",
        cls: "status-pending",
        conditions: "Your request is still being processed.",
        hideEtaExpiry: true,
        hideConditions: false,
      },
      {
        status: "Not found",
        cls: "status-invalid",
        conditions: "",
        hideEtaExpiry: true,
        hideConditions: true,
        notFound: true,
      },
      {
        status: "Invalid (Withdrawn)",
        cls: "status-invalid",
        conditions: "",
        hideEtaExpiry: true,
        hideConditions: true,
      },
      {
        status: "Invalid (Replaced)",
        cls: "status-invalid",
        conditions: "This NZeTA was replaced by a newer request.",
        hideEtaExpiry: true,
        hideConditions: false,
      },
    ];
    var s = statuses[mod];
    if (s.notFound) return { notFound: true };

    var ref = payload.etaReferenceNumber || "NZeTA" + String(1000000 + (sum % 9000000));

    return {
      notFound: false,
      items: [
        {
          etaReferenceNumber: String(ref).toUpperCase(),
          etaStatus: s.status,
          statusClass: s.cls,
          etaExpiryDate: formatDateNZ(expiry.toISOString()),
          conditions: s.conditions,
          passportNumber: String(payload.travelDocumentNumber || "").toUpperCase(),
          passportExpiryDate: formatDateNZ(passExp),
          hideEtaExpiry: s.hideEtaExpiry,
          hideConditions: s.hideConditions || !s.conditions,
        },
      ],
    };
  }

  function escHtml(v) {
    return String(v == null ? "" : v)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderResultItem(item) {
    var html =
      '<inz-form-section class="ng-star-inserted">' +
      '<div class="header ng-star-inserted">' +
      '<div class="title">' +
      '<h3 class="inz-style-h3-sub-section-title">' +
      escHtml(t("resultHeader")) +
      "</h3>" +
      "<inz-tooltip></inz-tooltip>" +
      '<span class="flex-spacer"></span>' +
      "</div>" +
      '<markdown class="ng-star-inserted"></markdown>' +
      "</div>" +
      '<div class="result-box">' +
      '<div class="col-header label">' +
      escHtml(t("refLabel")) +
      '</div><div class="col-content label">' +
      escHtml(item.etaReferenceNumber) +
      "</div>" +
      '<div class="col-header label">' +
      escHtml(t("statusLabel")) +
      '</div><div class="col-content label">' +
      escHtml(item.etaStatus) +
      "</div>";

    if (!item.hideEtaExpiry) {
      html +=
        '<div class="result-row ng-star-inserted">' +
        '<div class="col-header label">' +
        escHtml(t("expiryLabel")) +
        '</div><div class="col-content label">' +
        escHtml(item.etaExpiryDate) +
        "</div></div>";
    }
    if (!item.hideConditions) {
      html +=
        '<div class="result-row ng-star-inserted">' +
        '<div class="col-header label">' +
        escHtml(t("conditionsLabel")) +
        '</div><div class="col-content label">' +
        escHtml(item.conditions) +
        "</div></div>";
    }

    html +=
      '<div class="col-header label">' +
      escHtml(t("passLabel")) +
      '</div><div class="col-content label">' +
      escHtml(item.passportNumber) +
      "</div>" +
      '<div class="col-header label">' +
      escHtml(t("passExpLabel")) +
      '</div><div class="col-content label">' +
      escHtml(item.passportExpiryDate || "") +
      "</div></div></inz-form-section>";
    return html;
  }

  function setGuidanceVisible(show) {
    if (els.guidance) els.guidance.hidden = !show;
  }

  function renderResults(data) {
    if (data.notFound) {
      els.searchResult.hidden = true;
      els.searchCriteria.hidden = false;
      setGuidanceVisible(true);
      pageAlert("warning", t("notFoundTitle"), t("notFoundBody"));
      return;
    }

    els.pageAlert.hidden = true;
    setGuidanceVisible(false);
    els.searchCriteria.hidden = true;
    els.searchResult.hidden = false;
    els.resultList.innerHTML =
      '<inz-eta-status-result class="ng-star-inserted">' +
      data.items.map(renderResultItem).join("") +
      "</inz-eta-status-result>";
    applyI18n();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function collectPayload() {
    var holder = holderValue() === "true";
    if (holder) {
      return {
        etaReferenceNumber: document.getElementById("inz-txt-1").value.trim() || null,
        citizenship: document.getElementById("qCitizenshipYes").value.trim(),
        travelDocumentNumber: document.getElementById("inz-txt-2").value.trim(),
        passportExpiryDate: null,
        dateOfBirth: null,
      };
    }
    return {
      etaReferenceNumber: null,
      citizenship: document.getElementById("qCitizenshipNo").value.trim(),
      travelDocumentNumber: document.getElementById("inz-txt-3").value.trim(),
      passportExpiryDate: document.getElementById("qPassportExpiryDate").value || null,
      dateOfBirth: document.getElementById("qDOB").value || null,
    };
  }

  if (els.btnSearch) {
    els.btnSearch.addEventListener("click", function () {
      if (!validate()) return;
      showBusy(true);
      fetchRecords()
        .then(function () {
          return new Promise(function (resolve) {
            setTimeout(resolve, 400);
          });
        })
        .then(function () {
          renderResults(demoLookup(collectPayload()));
        })
        .catch(function () {
          pageAlert("error", "Something went wrong", "Please try again. (Demo clone error)");
        })
        .then(function () {
          showBusy(false);
        });
    });
  }

  if (els.btnCheckAnother) {
    els.btnCheckAnother.addEventListener("click", function () {
      clearErrors();
      els.searchResult.hidden = true;
      els.searchCriteria.hidden = false;
      setGuidanceVisible(true);
      els.resultList.innerHTML = "";
      document.getElementById("eta-search").reset();
      document.getElementById("biographic-search").reset();
      document.querySelectorAll('input[name="mat-radio-group-0"]').forEach(function (r) {
        r.checked = false;
      });
      var citYes = document.getElementById("qCitizenshipYes");
      var citVal = document.getElementById("qCitizenshipYes-value");
      var citSel = document.getElementById("inz-select-autocomplete-3");
      if (citYes) citYes.value = "";
      if (citVal) {
        citVal.textContent = "";
        citVal.classList.add("mat-mdc-select-placeholder");
      }
      if (citSel) citSel.classList.add("mat-mdc-select-empty");
      var citNo = document.getElementById("qCitizenshipNo");
      var citNoVal = document.getElementById("qCitizenshipNo-value");
      var citNoSel = document.getElementById("inz-select-autocomplete-4");
      if (citNo) citNo.value = "";
      if (citNoVal) {
        citNoVal.textContent = "";
        citNoVal.classList.add("mat-mdc-select-placeholder");
      }
      if (citNoSel) citNoSel.classList.add("mat-mdc-select-empty");
      resetBioDmy();
      syncForms();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function initCitizenshipSelect(cfg) {
    var matSelect = document.getElementById(cfg.matSelect);
    var panel = document.getElementById(cfg.panel);
    var listEl = document.getElementById(cfg.list);
    var searchEl = document.getElementById(cfg.search);
    var valueEl = document.getElementById(cfg.valueEl);
    var hiddenEl = document.getElementById(cfg.hidden);
    if (!matSelect || !panel || !listEl || !searchEl || !valueEl || !hiddenEl) return;
    var nations = window.NZETA_NATIONALITIES || [];

    function clearOptions() {
      listEl.querySelectorAll(".mat-mdc-option:not(.ngx-search), .mat-select-search-no-entries-found").forEach(function (el) {
        el.remove();
      });
    }

    function render(filter) {
      var q = (filter || "").toLowerCase().trim();
      clearOptions();
      var shown = 0;
      nations.forEach(function (name) {
        if (q && name.toLowerCase().indexOf(q) === -1) return;
        var opt = document.createElement("div");
        opt.className = "mat-mdc-option mdc-list-item ng-star-inserted";
        opt.setAttribute("role", "option");
        opt.setAttribute("data-value", name);
        opt.innerHTML = '<span class="mdc-list-item__primary-text">' + name + "</span>";
        if (hiddenEl.value === name) opt.classList.add("mat-mdc-option-active", "mat-active");
        opt.addEventListener("mouseenter", function () {
          listEl.querySelectorAll(".mat-mdc-option:not(.ngx-search)").forEach(function (el) {
            el.classList.remove("mat-mdc-option-active", "mat-active");
          });
          opt.classList.add("mat-mdc-option-active", "mat-active");
        });
        opt.addEventListener("click", function (e) {
          e.stopPropagation();
          selectValue(name);
        });
        listEl.appendChild(opt);
        shown++;
      });
      if (!shown) {
        var empty = document.createElement("div");
        empty.className = "mat-select-search-no-entries-found";
        empty.textContent = "No matching entries found";
        listEl.appendChild(empty);
      } else if (!hiddenEl.value) {
        var first = listEl.querySelector(".mat-mdc-option:not(.ngx-search)");
        if (first) first.classList.add("mat-mdc-option-active", "mat-active");
      }
    }

    function selectValue(name) {
      hiddenEl.value = name;
      valueEl.textContent = name;
      valueEl.classList.remove("mat-mdc-select-placeholder");
      matSelect.classList.remove("mat-mdc-select-empty");
      closePanel();
    }

    function positionPanel() {
      var trigger = matSelect.querySelector(".mat-mdc-select-trigger") || matSelect;
      var rect = trigger.getBoundingClientRect();
      panel.style.left = rect.left + "px";
      panel.style.top = rect.bottom + 4 + "px";
      panel.style.width = rect.width + "px";
    }

    function openPanel() {
      panel.hidden = false;
      panel.classList.add("nzeta-select-overlay-open");
      matSelect.setAttribute("aria-expanded", "true");
      matSelect.classList.add("mat-mdc-select-panel-open");
      positionPanel();
      render(searchEl.value);
      setTimeout(function () {
        searchEl.focus();
      }, 0);
    }

    function closePanel() {
      panel.hidden = true;
      panel.classList.remove("nzeta-select-overlay-open");
      matSelect.setAttribute("aria-expanded", "false");
      matSelect.classList.remove("mat-mdc-select-panel-open");
      searchEl.value = "";
    }

    matSelect.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (panel.hidden) openPanel();
      else closePanel();
    });
    searchEl.addEventListener("input", function () {
      render(searchEl.value);
    });
    searchEl.addEventListener("keydown", function (e) {
      e.stopPropagation();
      if (e.key === "Escape") {
        closePanel();
        matSelect.focus();
      } else if (e.key === "Enter") {
        var active = listEl.querySelector(".mat-mdc-option-active:not(.ngx-search)");
        if (active) selectValue(active.getAttribute("data-value"));
      } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        var opts = Array.prototype.slice.call(listEl.querySelectorAll(".mat-mdc-option:not(.ngx-search)"));
        if (!opts.length) return;
        var idx = opts.findIndex(function (o) {
          return o.classList.contains("mat-mdc-option-active");
        });
        if (idx < 0) idx = 0;
        else idx = e.key === "ArrowDown" ? Math.min(idx + 1, opts.length - 1) : Math.max(idx - 1, 0);
        opts.forEach(function (o) {
          o.classList.remove("mat-mdc-option-active", "mat-active");
        });
        opts[idx].classList.add("mat-mdc-option-active", "mat-active");
        opts[idx].scrollIntoView({ block: "nearest" });
      }
    });
    window.addEventListener("resize", function () {
      if (!panel.hidden) positionPanel();
    });
    document.addEventListener("click", function (e) {
      if (!panel.hidden && !panel.contains(e.target) && !matSelect.contains(e.target)) closePanel();
    });
  }

  initCitizenshipSelect({
    matSelect: "inz-select-autocomplete-3",
    panel: "inz-select-autocomplete-3-panel",
    list: "qCitizenshipYes-listbox",
    search: "qCitizenshipYes-search",
    valueEl: "qCitizenshipYes-value",
    hidden: "qCitizenshipYes",
  });
  initCitizenshipSelect({
    matSelect: "inz-select-autocomplete-4",
    panel: "inz-select-autocomplete-4-panel",
    list: "qCitizenshipNo-listbox",
    search: "qCitizenshipNo-search",
    valueEl: "qCitizenshipNo-value",
    hidden: "qCitizenshipNo",
  });

  // —— Admin data entry panel ——
  (function initAdmin() {
    var fab = document.getElementById("nzeta-admin-fab");
    var overlay = document.getElementById("nzeta-admin-overlay");
    var closeBtn = document.getElementById("nzeta-admin-close");
    var lock = document.getElementById("nzeta-admin-lock");
    var body = document.getElementById("nzeta-admin-body");
    var passInput = document.getElementById("nzeta-admin-pass");
    var passErr = document.getElementById("nzeta-admin-pass-error");
    var unlockBtn = document.getElementById("nzeta-admin-unlock");
    var form = document.getElementById("nzeta-admin-form");
    var listEl = document.getElementById("nzeta-admin-list");
    var msg = document.getElementById("admin-msg");
    var editingId = null;

    if (!fab || !overlay || !form) return;

    function isUnlocked() {
      try {
        return sessionStorage.getItem(ADMIN_SESSION) === "1";
      } catch (e) {
        return false;
      }
    }

    function setUnlocked(on) {
      try {
        if (on) sessionStorage.setItem(ADMIN_SESSION, "1");
        else sessionStorage.removeItem(ADMIN_SESSION);
      } catch (e) {}
    }

    function showMsg(text, isError) {
      if (!msg) return;
      msg.hidden = !text;
      msg.textContent = text || "";
      msg.classList.toggle("is-error", !!isError);
    }

    function openPanel() {
      overlay.hidden = false;
      lock.hidden = isUnlocked();
      body.hidden = !isUnlocked();
      if (isUnlocked()) {
        fetchRecords().then(renderList);
      } else if (passInput) {
        passInput.value = "";
        passErr.hidden = true;
        setTimeout(function () {
          passInput.focus();
        }, 50);
      }
    }

    function closePanel() {
      overlay.hidden = true;
      showMsg("");
    }

    function unlock() {
      var val = passInput ? passInput.value : "";
      if (val === ADMIN_PASS) {
        setUnlocked(true);
        passErr.hidden = true;
        lock.hidden = true;
        body.hidden = false;
        fetchRecords().then(renderList);
      } else {
        passErr.hidden = false;
      }
    }

    function clearForm() {
      editingId = null;
      form.reset();
      document.getElementById("admin-status").value = "Issued";
      showMsg("");
    }

    function fillForm(rec) {
      editingId = rec.id;
      document.getElementById("admin-ref").value = rec.etaReferenceNumber || "";
      document.getElementById("admin-passport").value = rec.passportNumber || "";
      document.getElementById("admin-country").value = rec.citizenship || "";
      document.getElementById("admin-status").value = rec.etaStatus || "Issued";
      document.getElementById("admin-eta-expiry").value = rec.etaExpiryDate || "";
      document.getElementById("admin-conditions").value = rec.conditions || "";
      document.getElementById("admin-pass-expiry").value = rec.passportExpiryDate || "";
      document.getElementById("admin-dob").value = rec.dateOfBirth || "";
      showMsg("Editing record — save to update.");
    }

    function renderList() {
      var records = loadRecords().slice().reverse();
      if (!records.length) {
        listEl.innerHTML = '<p class="nzeta-admin-hint">No records yet. Add one above.</p>';
        return;
      }
      listEl.innerHTML = records
        .map(function (r) {
          return (
            '<div class="nzeta-admin-card" data-id="' +
            r.id +
            '">' +
            "<strong>" +
            String(r.etaReferenceNumber || "").toUpperCase() +
            " · " +
            (r.etaStatus || "") +
            "</strong>" +
            '<div class="meta">Passport: ' +
            String(r.passportNumber || "").toUpperCase() +
            "<br>Country: " +
            (r.citizenship || "") +
            (r.conditions ? "<br>Conditions: " + r.conditions : "") +
            "</div>" +
            '<div class="nzeta-admin-card-actions">' +
            '<button type="button" data-edit="' +
            r.id +
            '">Edit</button>' +
            '<button type="button" class="danger" data-del="' +
            r.id +
            '">Delete</button>' +
            "</div></div>"
          );
        })
        .join("");
    }

    fab.addEventListener("click", openPanel);
    if (closeBtn) closeBtn.addEventListener("click", closePanel);
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) closePanel();
    });
    if (unlockBtn) unlockBtn.addEventListener("click", unlock);
    if (passInput) {
      passInput.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          e.preventDefault();
          unlock();
        }
      });
    }

    /* Secret: press D five times quickly to open data entry */
    var secretBuf = "";
    var secretTimer = null;
    document.addEventListener("keydown", function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      var tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (e.target && e.target.isContentEditable)) {
        return;
      }
      if (e.key === "d" || e.key === "D") {
        secretBuf += "D";
        if (secretTimer) clearTimeout(secretTimer);
        secretTimer = setTimeout(function () {
          secretBuf = "";
        }, 1500);
        if (secretBuf.length >= 5) {
          secretBuf = "";
          openPanel();
        }
      } else {
        secretBuf = "";
      }
    });

    var clearBtn = document.getElementById("admin-clear-form");
    if (clearBtn) clearBtn.addEventListener("click", clearForm);

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var rec = {
        id: editingId || "r" + Date.now() + Math.random().toString(36).slice(2, 7),
        etaReferenceNumber: document.getElementById("admin-ref").value.trim(),
        passportNumber: document.getElementById("admin-passport").value.trim(),
        citizenship: document.getElementById("admin-country").value.trim(),
        etaStatus: document.getElementById("admin-status").value,
        etaExpiryDate: document.getElementById("admin-eta-expiry").value || "",
        conditions: document.getElementById("admin-conditions").value.trim(),
        passportExpiryDate: document.getElementById("admin-pass-expiry").value || "",
        dateOfBirth: document.getElementById("admin-dob").value || "",
        updatedAt: new Date().toISOString(),
      };
      if (!rec.etaReferenceNumber || !rec.passportNumber || !rec.citizenship) {
        showMsg("Reference, passport and country are required.", true);
        return;
      }
      var list = loadRecords().slice();
      var idx = list.findIndex(function (x) {
        return x.id === rec.id;
      });
      if (idx >= 0) list[idx] = rec;
      else list.push(rec);
      showMsg("Saving…");
      saveRecords(list).then(function () {
        clearForm();
        renderList();
        showMsg("Saved permanently on disk. Server band/open ke baad bhi rahega.");
      });
    });

    listEl.addEventListener("click", function (e) {
      var editId = e.target.getAttribute("data-edit");
      var delId = e.target.getAttribute("data-del");
      if (editId) {
        var rec = loadRecords().find(function (r) {
          return r.id === editId;
        });
        if (rec) fillForm(rec);
      }
      if (delId) {
        if (!confirm("Delete this record?")) return;
        saveRecords(
          loadRecords().filter(function (r) {
            return r.id !== delId;
          })
        ).then(function () {
          if (editingId === delId) clearForm();
          renderList();
          showMsg("Deleted.");
        });
      }
    });

    // Load disk records as soon as admin module boots
    fetchRecords().then(function () {
      if (isUnlocked() && !body.hidden) renderList();
    });
  })();

  // Prefetch records for search matching (survives restarts)
  fetchRecords();

  fillBioDmySelects();
  applyI18n();
  syncForms();

  (function initCitizenshipSelects() {
    var nations = window.NZETA_NATIONALITIES || [];
    var pairs = [
      { trigger: "inz-select-autocomplete-3", hidden: "qCitizenshipYes", value: "qCitizenshipYes-value", panel: "inz-select-autocomplete-3-panel", listbox: "qCitizenshipYes-listbox", search: "qCitizenshipYes-search" },
      { trigger: "inz-select-autocomplete-4", hidden: "qCitizenshipNo", value: "qCitizenshipNo-value", panel: "inz-select-autocomplete-4-panel", listbox: "qCitizenshipNo-listbox", search: "qCitizenshipNo-search" },
    ];

    pairs.forEach(function (p) {
      var trigger = document.getElementById(p.trigger);
      var hidden = document.getElementById(p.hidden);
      var valueSpan = document.getElementById(p.value);
      var panel = document.getElementById(p.panel);
      var listbox = document.getElementById(p.listbox);
      var searchInput = document.getElementById(p.search);
      if (!trigger || !hidden || !panel || !listbox || !searchInput) return;

      panel.style.position = "fixed";
      panel.style.zIndex = "9999";
      panel.style.minWidth = trigger.getBoundingClientRect().width + "px";
      panel.style.background = "#fff";
      panel.style.border = "1px solid #ccc";
      panel.style.boxShadow = "0 2px 8px rgba(0,0,0,0.15)";
      panel.style.maxHeight = "250px";
      panel.style.overflow = "auto";

      function openPanel() {
        var rect = trigger.getBoundingClientRect();
        panel.style.left = rect.left + "px";
        panel.style.top = rect.bottom + "px";
        panel.hidden = false;
        panel.style.display = "block";
        searchInput.value = "";
        renderOptions(nations);
        setTimeout(function () { searchInput.focus(); }, 50);
      }

      function closePanel() {
        panel.hidden = true;
        panel.style.display = "none";
      }

      function renderOptions(list) {
        listbox.innerHTML = "";
        list.forEach(function (n) {
          var opt = document.createElement("div");
          opt.className = "mat-mdc-option mdc-list-item";
          opt.setAttribute("role", "option");
          opt.setAttribute("tabindex", "0");
          opt.style.cursor = "pointer";
          opt.style.padding = "8px 12px";
          opt.innerHTML = '<span class="mdc-list-item__primary-text">' + n + "</span>";
          opt.addEventListener("click", function (e) {
            e.stopPropagation();
            hidden.value = n;
            if (valueSpan) valueSpan.textContent = n;
            trigger.classList.remove("mat-mdc-select-empty");
            closePanel();
          });
          listbox.appendChild(opt);
        });
      }

      var triggerInner = trigger.querySelector(".mat-mdc-select-trigger") || trigger;
      triggerInner.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        if (panel.hidden) openPanel();
        else closePanel();
      });

      searchInput.addEventListener("input", function () {
        var q = String(searchInput.value || "").toLowerCase();
        var filtered = nations.filter(function (n) { return n.toLowerCase().indexOf(q) !== -1; });
        renderOptions(filtered);
      });

      searchInput.addEventListener("click", function (e) {
        e.stopPropagation();
      });

      document.addEventListener("click", function (e) {
        if (!trigger.contains(e.target) && !panel.contains(e.target)) closePanel();
      });
    });
  })();
})();
