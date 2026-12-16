(function (global) {
  var CHECKBOX_ROW = {
    "Passport number": "c_bJMnOLo",
    "Passport expiry date": "c_RP8vEBx",
    "Family name (last name)": "c_p5ZVEdE",
    "Given names": ["c_RZjBaL3", "c_RyeLzP3"],
    Gender: "c_rjJW9vL",
    "Country of birth": "c_pQE4vKe",
    "Place of birth": "c_r1nLKNL",
    "Date of birth": "c_rw4axNB",
    "National identity number": "c_RYwV3gL",
  };

  var ALL_UPDATE_ROWS = [
    "c_pxQ3zNE",
    "c_bJMnOLo",
    "c_RP8vEBx",
    "c_p5ZVEdE",
    "c_RZjBaL3",
    "c_RyeLzP3",
    "c_rw4axNB",
    "c_rjJW9vL",
    "c_pQE4vKe",
    "c_r1nLKNL",
    "c_RYwV3gL",
    "c_bq471mQ",
    "c_pegMa92",
    "c_pxQ3zG5",
  ];

  function rowEl(id) {
    return document.getElementById(id);
  }

  function setRowVisible(row, show, requireFields) {
    if (!row) return;
    row.style.display = show ? "" : "none";
    if (show) row.removeAttribute("hidden");
    else row.setAttribute("hidden", "hidden");

    var fields = row.querySelectorAll("input, select, textarea");
    for (var i = 0; i < fields.length; i++) {
      var el = fields[i];
      if (el.type === "hidden") continue;
      if (show) {
        el.removeAttribute("disabled");
        el.classList.remove("disable_val");
        if (requireFields && el.type !== "radio") {
          el.setAttribute("required", "required");
        }
      } else {
        el.setAttribute("disabled", "disabled");
        el.classList.add("disable_val");
        el.removeAttribute("required");
        if (el.type === "checkbox" || el.type === "radio") {
          el.checked = false;
        } else if (el.tagName === "SELECT") {
          el.selectedIndex = 0;
        } else {
          el.value = "";
        }
      }
    }
  }

  function selectedUpdateType() {
    var passport = document.getElementById("opt_f_pegMa4Y_1");
    var small = document.getElementById("opt_f_pegMa4Y_2");
    var email = document.getElementById("opt_f_pegMa4Y_3");
    if (passport && passport.checked) return "Passport details";
    if (small && small.checked) return "Small error";
    if (email && email.checked) return "Email address";
    return "";
  }

  function hideAllUpdateBranches() {
    for (var i = 0; i < ALL_UPDATE_ROWS.length; i++) {
      setRowVisible(rowEl(ALL_UPDATE_ROWS[i]), false, false);
    }
  }

  function syncCheckboxes() {
    var type = selectedUpdateType();
    var checkRow = rowEl("c_pxQ3zNE");
    if (type !== "Passport details" && type !== "Small error") {
      return;
    }

    var passportNum = document.getElementById("cb_f_pxQ3zNE_1");
    var showLost = passportNum && passportNum.checked && type === "Passport details";
    setRowVisible(rowEl("c_pegMa92"), showLost, showLost);

    var boxes = checkRow ? checkRow.querySelectorAll('input[type="checkbox"][name="pxQ3zNE"]') : [];
    for (var i = 0; i < boxes.length; i++) {
      var cb = boxes[i];
      var map = CHECKBOX_ROW[cb.value];
      var ids = map ? (Array.isArray(map) ? map : [map]) : [];
      for (var j = 0; j < ids.length; j++) {
        setRowVisible(rowEl(ids[j]), cb.checked, cb.checked);
      }
    }
  }

  function syncUpdateType() {
    hideAllUpdateBranches();
    var type = selectedUpdateType();
    if (type === "Passport details") {
      setRowVisible(rowEl("c_pxQ3zNE"), true, false);
      var checkRow = rowEl("c_pxQ3zNE");
      if (checkRow) {
        var boxes = checkRow.querySelectorAll('input[type="checkbox"]');
        for (var i = 0; i < boxes.length; i++) {
          boxes[i].removeAttribute("disabled");
          boxes[i].classList.remove("disable_val");
        }
      }
      syncCheckboxes();
    } else if (type === "Small error") {
      setRowVisible(rowEl("c_pxQ3zNE"), true, false);
      setRowVisible(rowEl("c_pxQ3zG5"), true, true);
      var checkRow2 = rowEl("c_pxQ3zNE");
      if (checkRow2) {
        var boxes2 = checkRow2.querySelectorAll('input[type="checkbox"]');
        for (var k = 0; k < boxes2.length; k++) {
          boxes2[k].removeAttribute("disabled");
          boxes2[k].classList.remove("disable_val");
        }
      }
      syncCheckboxes();
    } else if (type === "Email address") {
      setRowVisible(rowEl("c_bq471mQ"), true, true);
    }
  }

  global.initChangeRequestUpdateSection = function () {
    var form = document.getElementById("termination_form");
    if (!form) return;

    form.addEventListener("change", function (e) {
      var t = e.target;
      if (!t || !t.name) return;
      if (t.name === "pegMa4Y") syncUpdateType();
      if (t.name === "pxQ3zNE") syncCheckboxes();
    });

    syncUpdateType();
  };
})(typeof window !== "undefined" ? window : globalThis);
