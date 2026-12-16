(function () {
  var btn = document.getElementById("back_to_top");
  if (!btn) return;

  function sync() {
    if (window.scrollY > 400) {
      btn.style.display = "inline-block";
      btn.classList.remove("hidden");
    } else {
      btn.style.display = "none";
      btn.classList.add("hidden");
    }
  }

  btn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("scroll", sync, { passive: true });
  sync();
})();
