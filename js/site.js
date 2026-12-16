(function () {
  function qs(sel, root) {
    return (root || document).querySelector(sel);
  }
  function qsa(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  // Mega menus — live Immigration NZ mega-nav behaviour
  (function initMegaNav() {
    var overlay = qs("#mega-nav-overlay") || qs(".overlay--mega-nav");

    function panels() {
      return qsa(".mega-nav__holder, .mega-panel");
    }

    function closeAll() {
      qsa("[data-mega]").forEach(function (item) {
        item.classList.remove("nav__item--active");
        var btn = qs(".nav__link, .nav__button", item);
        if (btn) btn.setAttribute("aria-expanded", "false");
      });
      panels().forEach(function (p) {
        p.classList.remove("mega-nav--active");
        p.hidden = true;
      });
      if (overlay) {
        overlay.classList.remove("overlay--active");
        overlay.hidden = true;
      }
      document.body.classList.remove("mega-nav-is-open");
    }

    function openItem(item) {
      var btn = qs(".nav__link, .nav__button", item);
      var panel =
        qs(".mega-nav__holder", item) || qs(".mega-panel", item);
      if (!btn || !panel) return;
      closeAll();
      item.classList.add("nav__item--active");
      btn.setAttribute("aria-expanded", "true");
      panel.hidden = false;
      panel.classList.add("mega-nav--active");
      if (overlay) {
        overlay.hidden = false;
        overlay.classList.add("overlay--active");
      }
      document.body.classList.add("mega-nav-is-open");
    }

    qsa("[data-mega]").forEach(function (item) {
      var btn = qs(".nav__link, .nav__button", item);
      if (!btn) return;
      if (!btn.getAttribute("aria-controls")) {
        var panel = qs(".mega-nav__holder", item);
        if (panel && panel.id) btn.setAttribute("aria-controls", panel.id);
      }
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        var open = btn.getAttribute("aria-expanded") === "true";
        if (open) closeAll();
        else openItem(item);
      });
      var closeBtn = qs(".mega-nav__close", item);
      if (closeBtn) {
        closeBtn.addEventListener("click", function (e) {
          e.preventDefault();
          e.stopPropagation();
          closeAll();
          btn.focus();
        });
      }
    });

    if (overlay) {
      overlay.addEventListener("click", closeAll);
    }
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeAll();
    });

    // Ensure panels start closed (matches live)
    closeAll();

    // Mark current primary section from URL path
    (function markCurrentNav() {
      var path = (location.pathname || "").toLowerCase();
      var map = [
        { key: "/visit", label: "Visit" },
        { key: "/study", label: "Study" },
        { key: "/work", label: "Work" },
        { key: "/live", label: "Live" },
        { key: "/about-us", label: "About us" },
      ];
      var match = map.find(function (m) {
        return path.indexOf(m.key) !== -1;
      });
      if (!match) return;
      qsa("[data-mega]").forEach(function (item) {
        var title = qs(".navigation--primary", item);
        if (!title) return;
        var text = (title.textContent || "").trim();
        if (text === match.label) {
          item.classList.add("nav__item--current");
        }
      });
    })();
    document.addEventListener("click", function (e) {
      if (!e.target.closest("[data-mega]") && !e.target.closest(".mega-nav__holder")) {
        closeAll();
      }
    });
  })();

  function bindToggle(openSel, closeSel, modalId) {
    var modal = qs(modalId);
    if (!modal) return;
    qsa(openSel).forEach(function (el) {
      el.addEventListener("click", function () {
        modal.hidden = false;
      });
    });
    qsa(closeSel).forEach(function (el) {
      el.addEventListener("click", function () {
        modal.hidden = true;
      });
    });
    modal.addEventListener("click", function (e) {
      if (e.target === modal) modal.hidden = true;
    });
  }

  bindToggle("[data-open-search]", "[data-close-search]", "#search-modal");
  bindToggle("[data-open-menu]", "[data-close-menu]", "#mobile-drawer");

  // Login decision tree (mirrors live Immigration NZ splash login)
  (function initLoginTree() {
    var modal = qs("#login-modal");
    var root = qs("#login-tree-root");
    var pathwayEl = qs("#login-pathway");
    if (!modal || !root) return;

    var tree = null;
    var pathway = []; // [{answerId, title, stepId}]
    var currentStepId = null;
    var prefix = window.CLONE_PREFIX || "";
    var loginOutsideHandler = null;

    function loadTree() {
      if (tree) return Promise.resolve(tree);
      return fetch(prefix + "js/login-tree.json")
        .then(function (r) {
          return r.json();
        })
        .then(function (data) {
          tree = data;
          return tree;
        });
    }

    function mapCloneUrl(url) {
      if (!url) return url;
      var u = String(url).toLowerCase();
      // Never open live RealMe / apply / NZeTA – stay inside this clone
      // Flow: Immigration NZ → RealMe login → NZeTA check-status (clone pages only)
      if (u.indexOf("nzeta.immigration.govt.nz") !== -1) {
        return "/nzeta/check-status/";
      }
      if (
        u.indexOf("realme.govt.nz") !== -1 ||
        u.indexOf("account.home.realme") !== -1 ||
        u.indexOf("login.realme.govt.nz") !== -1 ||
        u.indexOf("apply.immigration.govt.nz") !== -1 ||
        u.indexOf("online.immigration.govt.nz") !== -1 ||
        u.indexOf("onlineservices.immigration.govt.nz") !== -1 ||
        u.indexOf("visaview.immigration.govt.nz") !== -1
      ) {
        return (
          "/realme/login/?return=" +
          encodeURIComponent("/nzeta/check-status/")
        );
      }
      if (u.indexOf("formshelp/parent-resident") !== -1) {
        return prefix + "process-to-apply/";
      }
      if (u.indexOf("formshelp/smc-eoi") !== -1) {
        return prefix + "process-to-apply/";
      }
      if (u.indexOf("http") === 0) {
        // any other absolute external login/service CTA → RealMe clone → NZeTA
        return (
          "/realme/login/?return=" +
          encodeURIComponent("/nzeta/check-status/")
        );
      }
      return url;
    }

    function cleanContent(html) {
      if (!html) return "";
      var tmp = document.createElement("div");
      tmp.innerHTML = html;
      qsa("glossary-tooltip", tmp).forEach(function (el) {
        var text = el.getAttribute("button-text") || "What is RealMe?";
        var a = document.createElement("a");
        a.href = prefix ? prefix.replace(/\/?$/, "/") + "realme/" : "/realme/";
        a.textContent = text;
        a.className = "glossary-inline";
        el.parentNode.replaceChild(a, el);
      });
      qsa("a[href]", tmp).forEach(function (a) {
        a.setAttribute("href", mapCloneUrl(a.getAttribute("href")));
        a.removeAttribute("target");
        a.removeAttribute("rel");
      });
      return tmp.innerHTML;
    }

    function renderPathway() {
      if (!pathway.length) {
        pathwayEl.hidden = true;
        pathwayEl.innerHTML = "";
        return;
      }
      pathwayEl.hidden = false;
      pathwayEl.innerHTML =
        '<ol class="decisiontree-pathway__list">' +
        pathway
          .map(function (p, i) {
            return (
              '<li><button type="button" class="decisiontree-pathway__item" data-pathway-index="' +
              i +
              '">' +
              escapeHtml(p.title) +
              "</button></li>"
            );
          })
          .join("") +
        "</ol>" +
        '<button type="button" class="step-button--restart" data-login-restart>Start again?</button>';
    }

    function escapeHtml(s) {
      return String(s)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    var chevronSvg =
      '<span class="ls__chevron" aria-hidden="true"><svg width="12" height="9" viewBox="0 0 12 9" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M9.004 5.228 6.008 8.5 3.004 5.22A412.023 412.023 0 0 1 0 1.92c0-.01.289-.333.642-.719L1.284.5l2.358 2.575a255.804 255.804 0 0 0 2.374 2.576c.01 0 1.072-1.153 2.363-2.562L10.724.527l.638.696c.35.384.638.705.638.715 0 .01-1.348 1.49-2.996 3.29Z"/></svg></span>';

    function buildOptionsHtml(step) {
      var answers = (step.Answers || []).slice().sort(function (a, b) {
        return (a.Sort || 0) - (b.Sort || 0);
      });
      return answers
        .map(function (a) {
          return (
            '<li class="ls__option" role="option" tabindex="-1" data-answer="' +
            a.ID +
            '" data-next="' +
            a.ResultingStepID +
            '">' +
            escapeHtml(a.Title) +
            "</li>"
          );
        })
        .join("");
    }

    function buildQuestionBlock(step, selectedTitle, depth, isFirst) {
      var labelId = "login-step-label-" + depth;
      var hasValue = selectedTitle != null;
      var valueText = hasValue ? selectedTitle : "Select option";
      var valueClass = hasValue ? "ls__value" : "ls__value ls__placeholder";
      return (
        '<div class="step step--question' +
        (isFirst ? " step--first" : "") +
        '">' +
        (step.Title
          ? '<label class="step-title" id="' + labelId + '">' + escapeHtml(step.Title) + "</label>"
          : "") +
        '<div class="step-form">' +
        '<div class="login-select" data-login-select data-depth="' +
        depth +
        '" data-step-id="' +
        step.ID +
        '">' +
        '<div class="ls__toggle" role="combobox" tabindex="0" aria-haspopup="listbox" aria-expanded="false"' +
        (step.Title ? ' aria-labelledby="' + labelId + '"' : ' aria-label="Select option"') +
        '><span class="' +
        valueClass +
        '">' +
        escapeHtml(valueText) +
        "</span>" +
        chevronSvg +
        "</div>" +
        '<ul class="ls__menu" role="listbox" hidden>' +
        buildOptionsHtml(step) +
        "</ul>" +
        "</div>" +
        "</div></div>"
      );
    }

    function buildResultBlock(step) {
      var isRealme = step.CTAResultLinkType === "btn-realme";
      var btnClass = isRealme
        ? "btn decisiontree__result-link btn-realme"
        : "btn decisiontree__result-link btn--login-cta";
      var ctaHref = mapCloneUrl(step.CTAResultLink);
      var targetAttrs = isRealme
        ? ' target="_blank" rel="noopener noreferrer"'
        : "";
      return (
        '<div class="step step--result">' +
        (step.Title ? '<h3 class="step-title">' + escapeHtml(step.Title) + "</h3>" : "") +
        '<div class="step-content">' +
        cleanContent(step.Content || "") +
        "</div>" +
        (ctaHref
          ? '<div class="decisiontree__result-link-wrapper"><a class="' +
            btnClass +
            '" href="' +
            escapeHtml(ctaHref) +
            '"' +
            targetAttrs +
            (isRealme ? ' data-not-external-icon' : "") +
            ">" +
            escapeHtml(step.CTAResultLinkTitle || "Log in") +
            "</a></div>"
          : "") +
        '<p><button type="button" class="step-button--restart" data-login-restart>' +
        escapeHtml(step.RestartButtonText || "Start again?") +
        "</button></p>" +
        "</div>"
      );
    }

    function getPathwayFromUrl() {
      try {
        var raw = new URLSearchParams(window.location.search).get("decisionpathway");
        if (!raw) return [];
        return String(raw)
          .split(",")
          .map(function (s) {
            return Number(String(s).trim());
          })
          .filter(function (n) {
            return n && !isNaN(n);
          });
      } catch (e) {
        return [];
      }
    }

    function syncPathwayUrl() {
      try {
        var url = new URL(window.location.href);
        if (!pathway.length) {
          url.searchParams.delete("decisionpathway");
        } else {
          // Live stores newest answer first: 418,378
          var ids = pathway
            .map(function (p) {
              return p.answerId;
            })
            .slice()
            .reverse()
            .join(",");
          url.searchParams.set("decisionpathway", ids);
        }
        window.history.pushState(null, "", url.pathname + url.search + url.hash);
      } catch (e) {
        /* ignore */
      }
    }

    function findAnswerInStep(step, answerId) {
      if (!step || !step.Answers) return null;
      for (var i = 0; i < step.Answers.length; i++) {
        if (Number(step.Answers[i].ID) === Number(answerId)) return step.Answers[i];
      }
      return null;
    }

    /** Restore pathway from URL answer IDs (newest-first, like live). */
    function restorePathwayFromIds(newestFirstIds) {
      pathway = [];
      currentStepId = tree.firstStepId || 388;
      var chronological = newestFirstIds.slice().reverse();
      for (var i = 0; i < chronological.length; i++) {
        var step = tree.steps[String(currentStepId)] || tree.steps[currentStepId];
        if (!step || step.Type === "Result") break;
        var ans = findAnswerInStep(step, chronological[i]);
        if (!ans) break;
        pathway.push({
          answerId: Number(ans.ID),
          title: ans.Title,
          stepId: Number(currentStepId),
          nextId: Number(ans.ResultingStepID),
        });
        currentStepId = Number(ans.ResultingStepID);
      }
    }

    function scrollToResultSmooth() {
      var el = qs(".step--result", root);
      if (!el) return;
      setTimeout(function () {
        el.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }, 50);
    }

    function closeSelect(wrap) {
      wrap.classList.remove("is-open");
      var t = qs(".ls__toggle", wrap);
      if (t) t.setAttribute("aria-expanded", "false");
      var m = qs(".ls__menu", wrap);
      if (m) m.hidden = true;
    }

    function wireSelect(wrap) {
      var toggle = qs(".ls__toggle", wrap);
      var menu = qs(".ls__menu", wrap);
      var optionEls = menu ? menu.querySelectorAll(".ls__option") : [];

      function openMenu() {
        qsa(".login-select.is-open", root).forEach(function (w) {
          if (w !== wrap) closeSelect(w);
        });
        wrap.classList.add("is-open");
        toggle.setAttribute("aria-expanded", "true");
        menu.hidden = false;
      }
      function closeMenu() {
        closeSelect(wrap);
      }
      function choose(li) {
        var depth = Number(wrap.getAttribute("data-depth"));
        var stepId = Number(wrap.getAttribute("data-step-id"));
        var answerId = Number(li.getAttribute("data-answer"));
        var nextId = Number(li.getAttribute("data-next"));
        pathway = pathway.slice(0, depth);
        pathway.push({
          answerId: answerId,
          title: li.textContent,
          stepId: stepId,
          nextId: nextId,
        });
        currentStepId = nextId;
        syncPathwayUrl();
        render();
      }

      toggle.addEventListener("click", function () {
        wrap.classList.contains("is-open") ? closeMenu() : openMenu();
      });
      toggle.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") {
          e.preventDefault();
          openMenu();
          if (optionEls.length) optionEls[0].focus();
        } else if (e.key === "Escape") {
          closeMenu();
        }
      });
      [].forEach.call(optionEls, function (li) {
        li.addEventListener("click", function () {
          choose(li);
        });
        li.addEventListener("mouseenter", function () {
          li.classList.add("is-active");
        });
        li.addEventListener("mouseleave", function () {
          li.classList.remove("is-active");
        });
        li.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            choose(li);
          } else if (e.key === "ArrowDown") {
            e.preventDefault();
            (li.nextElementSibling || menu.firstElementChild).focus();
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            (li.previousElementSibling || menu.lastElementChild).focus();
          } else if (e.key === "Escape") {
            closeMenu();
            toggle.focus();
          }
        });
      });
    }

    function render() {
      if (!tree) return;
      var html = "";
      pathway.forEach(function (entry, i) {
        var qstep = tree.steps[String(entry.stepId)] || tree.steps[entry.stepId];
        if (qstep) html += buildQuestionBlock(qstep, entry.title, i, i === 0);
      });
      var cur = tree.steps[String(currentStepId)] || tree.steps[currentStepId];
      if (!cur) {
        html += "<p>Step not found.</p>";
      } else if (cur.Type === "Result") {
        html += buildResultBlock(cur);
      } else {
        html += buildQuestionBlock(cur, null, pathway.length, pathway.length === 0);
      }
      root.innerHTML = html;

      pathwayEl.hidden = true;
      pathwayEl.innerHTML = "";

      qsa(".login-select", root).forEach(wireSelect);

      if (loginOutsideHandler) document.removeEventListener("mousedown", loginOutsideHandler);
      loginOutsideHandler = function (e) {
        qsa(".login-select.is-open", root).forEach(function (w) {
          if (!w.contains(e.target)) closeSelect(w);
        });
      };
      document.addEventListener("mousedown", loginOutsideHandler);

      if (cur && cur.Type === "Result") scrollToResultSmooth();
    }

    function renderStep(stepId) {
      currentStepId = stepId;
      render();
    }

    function isLoginOpen() {
      return modal.hasAttribute("open") || modal.classList.contains("modal--open");
    }

    function openLogin(opts) {
      opts = opts || {};
      modal.hidden = false;
      document.body.classList.add("modal-is-open");
      document.body.style.overflow = "hidden";
      // Must use showModal() so <dialog> is :modal (UA otherwise keeps display:none)
      if (typeof modal.showModal === "function") {
        try {
          if (!modal.open) modal.showModal();
        } catch (e) {
          modal.setAttribute("open", "");
        }
      } else {
        modal.setAttribute("open", "");
      }
      modal.classList.add("modal--open");
      loadTree()
        .then(function () {
          var fromUrl = opts.pathwayIds || getPathwayFromUrl();
          if (fromUrl.length) {
            restorePathwayFromIds(fromUrl);
            render();
          } else {
            pathway = [];
            renderStep(tree.firstStepId || 388);
          }
        })
        .catch(function (err) {
          root.innerHTML = "<p>Could not load login options. Please try again.</p>";
          console.error(err);
        });
    }

    function closeLogin() {
      modal.removeAttribute("open");
      modal.classList.remove("modal--open");
      document.body.classList.remove("modal-is-open");
      document.body.style.overflow = "";
      if (typeof modal.close === "function") {
        try {
          modal.close();
        } catch (e) {
          /* ignore */
        }
      }
      // Clear pathway query when closing (live clears via restart / close)
      try {
        var url = new URL(window.location.href);
        if (url.searchParams.has("decisionpathway")) {
          url.searchParams.delete("decisionpathway");
          window.history.replaceState(null, "", url.pathname + url.search + url.hash);
        }
      } catch (e) {
        /* ignore */
      }
    }

    qsa("[data-open-login]").forEach(function (el) {
      el.addEventListener("click", function (e) {
        e.preventDefault();
        openLogin();
      });
    });
    qsa("[data-close-login]").forEach(function (el) {
      el.addEventListener("click", closeLogin);
    });
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeLogin();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && isLoginOpen()) closeLogin();
    });

    root.addEventListener("click", function (e) {
      var restart = e.target.closest("[data-login-restart]");
      if (restart) {
        pathway = [];
        syncPathwayUrl();
        renderStep(tree.firstStepId || 388);
      }
    });
    pathwayEl.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-pathway-index]");
      if (!btn) return;
      var idx = Number(btn.getAttribute("data-pathway-index"));
      // Jump back to that question step
      var item = pathway[idx];
      pathway = pathway.slice(0, idx);
      syncPathwayUrl();
      renderStep(item.stepId);
    });

    // Deep-link: ?decisionpathway=418,378 → open modal + restore steps + smooth scroll
    if (getPathwayFromUrl().length) {
      openLogin({ pathwayIds: getPathwayFromUrl() });
    }
  })();

  // Visa lookup (legacy native select fallback)
  var visaSelect = qs("select#visa-lookup-input");
  if (visaSelect) {
    visaSelect.addEventListener("change", function () {
      if (visaSelect.value) window.location.href = visaSelect.value;
    });
  }

  // Find a visa form routing
  var intent = qs("#visa-intent");
  var findForm = qs(".visa-find-block__form");
  if (findForm && intent) {
    var destinations = {
      visit: "visit/",
      study: "study/",
      work: "work/",
      live: "live/",
    };
    var resultLink = qs("#visa-find-block-result-link");
    var prefix = window.CLONE_PREFIX || "";
    function updateVisaResult() {
      if (!resultLink) return;
      var destination = destinations[intent.value];
      resultLink.setAttribute("href", destination ? prefix + destination : "#");
      resultLink.classList.toggle(
        "visa-find-block__listing-link--active",
        Boolean(destination)
      );
    }

    intent.addEventListener("change", updateVisaResult);
    findForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var destination = destinations[intent.value];
      if (destination) window.location.href = prefix + destination;
    });
    updateVisaResult();
  }

  // Site banner close — persist so it stays closed across pages (like live)
  (function initSiteBanners() {
    var KEY = "inz-banner-closed-";
    qsa(".site-banner").forEach(function (banner, i) {
      if (!banner.getAttribute("data-id")) {
        banner.setAttribute("data-id", banner.id || String(i + 1));
      }
      var id = banner.getAttribute("data-id");
      if (localStorage.getItem(KEY + id) === "1") {
        banner.hidden = true;
        banner.classList.add("site-banner--hidden");
        banner.setAttribute("aria-hidden", "true");
      }
    });
    qsa("[data-close-banner]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var banner = btn.closest(".site-banner");
        if (!banner) return;
        var id =
          btn.getAttribute("data-id") ||
          banner.getAttribute("data-id") ||
          banner.id;
        if (id) localStorage.setItem(KEY + id, "1");
        banner.hidden = true;
        banner.classList.add("site-banner--hidden");
        banner.setAttribute("aria-hidden", "true");
      });
    });
  })();

  // Cookies
  var cookieBanner = qs("#cookie-banner");
  if (cookieBanner && !localStorage.getItem("inz-cookies")) {
    cookieBanner.hidden = false;
  }
  function setCookies(val) {
    localStorage.setItem("inz-cookies", val);
    if (cookieBanner) cookieBanner.hidden = true;
  }
  qsa("[data-accept-cookies]").forEach(function (b) {
    b.addEventListener("click", function () {
      setCookies("all");
    });
  });
  qsa("[data-decline-cookies]").forEach(function (b) {
    b.addEventListener("click", function () {
      setCookies("essential");
    });
  });
  qsa("[data-cookie-prefs]").forEach(function (b) {
    b.addEventListener("click", function (e) {
      e.preventDefault();
      if (cookieBanner) cookieBanner.hidden = false;
    });
  });

  // Content-page left sibling menu (Vue <sibling-menu> does not hydrate locally)
  (function initSiblingMenu() {
    var CHEVRON =
      '<svg aria-hidden="true" focusable="false" width="12" height="9" viewBox="0 0 12 9" xmlns="http://www.w3.org/2000/svg"><path d="M9.004 5.228 6.008 8.5 3.004 5.22A412.023 412.023 0 0 1 0 1.92c0-.01.289-.333.642-.719L1.284.5l2.358 2.575a255.804 255.804 0 0 0 2.374 2.576c.01 0 1.072-1.153 2.363-2.562L10.724.527l.638.696c.35.384.638.705.638.715 0 .01-1.348 1.49-2.996 3.29Z"></path></svg>';

    function depthPrefix() {
      var path = (location.pathname || "").replace(/\\/g, "/");
      var parts = path.split("/").filter(Boolean);
      // drop index.html if present
      if (parts.length && /\.html?$/i.test(parts[parts.length - 1])) parts.pop();
      // if served from file or nested folder, count segments under site root
      // Prefer CLONE_PREFIX when set by page
      if (typeof window.CLONE_PREFIX === "string") return window.CLONE_PREFIX;
      return parts.length ? "../".repeat(parts.length) : "";
    }

    function localHref(link) {
      if (!link) return "#";
      if (/^https?:\/\//i.test(link)) return link;
      // Live JSON links are root-absolute (/visit/...). Keep them that way —
      // re-prefixing with CLONE_PREFIX caused /visit/visit/... 404s.
      if (String(link).charAt(0) === "/") return link;
      var prefix = depthPrefix();
      return prefix + String(link).replace(/^\//, "");
    }

    function parseData(el) {
      var names = [
        ":sibling-menu-initial-data",
        "sibling-menu-initial-data",
        "data-sibling-menu-initial-data",
      ];
      for (var i = 0; i < names.length; i++) {
        var raw = el.getAttribute(names[i]);
        if (!raw) continue;
        try {
          return JSON.parse(
            raw
              .replace(/&quot;/g, '"')
              .replace(/&#39;/g, "'")
              .replace(/&amp;/g, "&")
          );
        } catch (err) {}
      }
      return null;
    }

    function itemHtml(sib) {
      var id = sib.ID;
      var isCurrent = sib.LinkingMode === "current";
      var hasChildren = !!sib.HasChildren;
      var classes = "sidebar__list-item";
      if (hasChildren) classes += " sidebar__list-item--children";
      if (isCurrent) classes += " sidebar__list-item--current";

      if (isCurrent) {
        return (
          '<li id="sidebar-list-item-' +
          id +
          '" class="' +
          classes +
          '" aria-current="page"><span>' +
          sib.Title +
          "</span></li>"
        );
      }

      if (hasChildren) {
        return (
          '<li id="sidebar-list-item-' +
          id +
          '" class="' +
          classes +
          '"><div><div class="sidebar__list-item-wrapper">' +
          '<a href="' +
          localHref(sib.Link) +
          '" class="sidebar__item-link"><span class="sidebar__list-item-title">' +
          sib.Title +
          "</span></a>" +
          '<button type="button" class="sidebar__sub-nav-button" aria-expanded="false" aria-controls="sidebar__sub-list-' +
          id +
          '" aria-label="Toggle sub pages of ' +
          sib.Title +
          '">' +
          CHEVRON +
          "</button></div></div></li>"
        );
      }

      return (
        '<li id="sidebar-list-item-' +
        id +
        '" class="' +
        classes +
        '"><a href="' +
        localHref(sib.Link) +
        '" class="sidebar__item-link">' +
        sib.Title +
        "</a></li>"
      );
    }

    function render(data) {
      var title = (data.Parent && data.Parent.Title) || "About us";
      var items = (data.Siblings || []).map(itemHtml).join("");
      return (
        '<nav class="sidebar" aria-labelledby="sidebar-title">' +
        '<button type="button" id="sidebar-button" class="sidebar__button" aria-expanded="false" aria-controls="sidebar-links">' +
        '<h3 id="sidebar-title-mobile" class="sidebar__heading"><span>' +
        title +
        "</span></h3>" +
        '<span class="sidebar__button-icon">' +
        CHEVRON +
        "</span></button>" +
        '<div class="sidebar__heading-wrapper"><h3 id="sidebar-title" class="sidebar__heading"><span>' +
        title +
        "</span></h3></div>" +
        '<div id="sidebar-links" role="region" class="sidebar__links-wrapper" aria-labelledby="sidebar-button">' +
        '<div class="sidebar__list-wrapper"><ul class="sidebar__list">' +
        items +
        "</ul></div></div></nav>"
      );
    }

    qsa("sibling-menu").forEach(function (el) {
      var data = parseData(el);
      if (!data) return;
      var host = el.closest(".content-page__sidebar") || el.parentNode;
      if (!host) return;
      host.innerHTML = render(data);

      var btn = qs("#sidebar-button", host);
      var links = qs("#sidebar-links", host);
      if (btn && links) {
        btn.addEventListener("click", function () {
          var open = btn.getAttribute("aria-expanded") === "true";
          btn.setAttribute("aria-expanded", open ? "false" : "true");
          host.classList.toggle("sidebar--open", !open);
        });
      }
    });

    // Unwrap inert teleport-wrapper so desktop layout works
    qsa("teleport-wrapper").forEach(function (tw) {
      var parent = tw.parentNode;
      if (!parent) return;
      while (tw.firstChild) parent.insertBefore(tw.firstChild, tw);
      parent.removeChild(tw);
    });
  })();

  // Find a visa — inline vue-select style dropdown
  qsa("[data-visa-select]").forEach(function (sel) {
    var toggle = qs(".vs__dropdown-toggle", sel);
    var input = qs(".vs__search", sel);
    var options = qsa(".vs__dropdown-option", sel);
    var link = qs("#visa-find-block-result-link");
    if (!toggle || !input) return;

    function open() {
      sel.classList.add("vs--open");
      toggle.setAttribute("aria-expanded", "true");
    }
    function close() {
      sel.classList.remove("vs--open");
      toggle.setAttribute("aria-expanded", "false");
    }
    toggle.addEventListener("click", function () {
      if (sel.classList.contains("vs--open")) close();
      else open();
    });
    var navigates = sel.hasAttribute("data-visa-nav");
    options.forEach(function (opt) {
      opt.addEventListener("click", function () {
        var href = opt.getAttribute("data-href");
        if (navigates) {
          if (href) window.location.href = href;
          return;
        }
        var text = opt.textContent.trim();
        input.value = text;
        input.size = Math.max(1, text.length);
        input.placeholder = "";
        if (link && href) {
          link.setAttribute("href", href);
          link.classList.add("visa-find-block__listing-link--active");
        }
        close();
      });
    });
    document.addEventListener("click", function (e) {
      if (!sel.contains(e.target)) close();
    });
  });
})();
