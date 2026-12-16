/* Clone: never load Google reCAPTCHA — live site key rejects localhost. */
(function (global) {
  function noop() {}

  global.rcload = noop;
  global.initChangeRequestRecaptcha = function () {
    var el = document.querySelector("#termination_form .sub-recaptcha");
    if (el) {
      el.innerHTML = "";
      el.setAttribute("hidden", "");
      el.style.display = "none";
    }
    /* Remove any badge / error iframes if a prior load left them */
    var badges = document.querySelectorAll(
      ".grecaptcha-badge, .rc-anchor, iframe[src*='recaptcha']"
    );
    for (var i = 0; i < badges.length; i++) {
      var node = badges[i];
      if (node && node.parentNode) node.parentNode.removeChild(node);
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
