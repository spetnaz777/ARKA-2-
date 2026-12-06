/* ARKA journal: same dark/white theme as the rest of the site (shared
   localStorage key), applied before paint; the toggle wires up on load. */
(function (d) {
  var t;
  try {
    t = new URLSearchParams(location.search).get("theme");
    if (t !== "light" && t !== "dark") t = localStorage.getItem("arka-theme");
  } catch (e) {}
  d.setAttribute("data-t", t === "light" ? "light" : "dark");
  document.addEventListener("DOMContentLoaded", function () {
    var b = document.querySelector(".b-tgl");
    if (!b) return;
    var label = function () {
      b.setAttribute("aria-label", d.getAttribute("data-t") === "light" ? "Switch to dark theme" : "Switch to white theme");
    };
    label();
    b.addEventListener("click", function () {
      var next = d.getAttribute("data-t") === "light" ? "dark" : "light";
      d.setAttribute("data-t", next);
      try { localStorage.setItem("arka-theme", next); } catch (e) {}
      label();
    });
  });
})(document.documentElement);
