/* ARKA journal: same dark/white theme as the rest of the site (shared
   localStorage key), applied before paint; the toggle wires up on load. */
(function (d) {
  var t;
  try {
    t = new URLSearchParams(location.search).get("theme");
    if (t !== "light" && t !== "dark") t = localStorage.getItem("arka-theme");
  } catch (e) {}
  var paint = function (v) {
    d.setAttribute("data-t", v);
    var m = document.querySelector('meta[name="theme-color"]'), c = document.querySelector('meta[name="color-scheme"]');
    if (m) m.setAttribute("content", v === "light" ? "#f5f6f8" : "#000000");
    if (c) c.setAttribute("content", v);
  };
  paint(t === "light" ? "light" : "dark");
  document.addEventListener("DOMContentLoaded", function () {
    var b = document.querySelector(".b-tgl");
    if (!b) return;
    var label = function () {
      b.setAttribute("aria-label", d.getAttribute("data-t") === "light" ? "Switch to dark theme" : "Switch to white theme");
    };
    label();
    b.addEventListener("click", function () {
      var next = d.getAttribute("data-t") === "light" ? "dark" : "light";
      try { localStorage.setItem("arka-theme", next); } catch (e) {}
      var go = function () { paint(next); label(); };
      if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return go();
      var r = b.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
      var far = Math.ceil(Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)));
      d.classList.add("t-swap");
      var vt = document.startViewTransition(go);
      vt.ready.then(function () {
        d.animate({ clipPath: ["circle(0px at " + x + "px " + y + "px)", "circle(" + far + "px at " + x + "px " + y + "px)"] }, { duration: 680, easing: "cubic-bezier(.45, 0, .15, 1)", fill: "both", pseudoElement: "::view-transition-new(root)" });
      }).catch(function () {});
      vt.finished.finally(function () { d.classList.remove("t-swap"); });
    });
    var sync = function () {
      var s = null;
      try { s = localStorage.getItem("arka-theme"); } catch (e) {}
      if ((s === "light" || s === "dark") && s !== d.getAttribute("data-t")) { paint(s); label(); }
    };
    addEventListener("pageshow", function (e) { if (e.persisted) sync(); });
    addEventListener("storage", function (e) { if (e.key === "arka-theme") sync(); });
  });
})(document.documentElement);
