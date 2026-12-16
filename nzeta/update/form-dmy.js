(function (global) {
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

  function padDay(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function fillDaySelect(select) {
    if (!select || select.options.length > 2) return;
    for (var d = 1; d <= 31; d++) {
      var opt = document.createElement("option");
      opt.value = padDay(d);
      opt.textContent = padDay(d);
      select.appendChild(opt);
    }
  }

  function fillMonthSelect(select) {
    if (!select || select.options.length > 2) return;
    for (var i = 0; i < MONTHS.length; i++) {
      var opt = document.createElement("option");
      opt.value = MONTHS[i];
      opt.textContent = MONTHS[i];
      select.appendChild(opt);
    }
  }

  function fillYearSelect(select, from, to) {
    if (!select || select.options.length > 2) return;
    for (var y = from; y <= to; y++) {
      var opt = document.createElement("option");
      opt.value = String(y);
      opt.textContent = String(y);
      select.appendChild(opt);
    }
  }

  global.initChangeRequestDmySelects = function () {
    fillDaySelect(document.getElementById("f_pk487o1_day"));
    fillMonthSelect(document.getElementById("f_pk487o1_month"));
    fillYearSelect(document.getElementById("f_pk487o1_year"), 2023, 2040);

    fillDaySelect(document.getElementById("f_rdnj4q5_day"));
    fillMonthSelect(document.getElementById("f_rdnj4q5_month"));
    fillYearSelect(document.getElementById("f_rdnj4q5_year"), 1900, 2040);

    fillDaySelect(document.getElementById("f_rw4axNB_day"));
    fillMonthSelect(document.getElementById("f_rw4axNB_month"));
    fillYearSelect(document.getElementById("f_rw4axNB_year"), 1910, 2040);
  };
})(typeof window !== "undefined" ? window : globalThis);
