/* Styleora reveal-on-scroll and gentle entrance motion */
(function () {
  "use strict";
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function prepareMotion() {
    var selectors = [
      "main > section", "main .so-page-banner", "main .so-filter",
      "main .so-category", "main .so-product-card", "main .so-trust-bar",
      "main .so-gallery-main", "main .so-newsletter", "footer"
    ];
    var nodes = document.querySelectorAll(selectors.join(","));
    nodes.forEach(function (node, index) {
      if (node.classList.contains("so-hero") || node.closest(".so-hero")) return;
      if (!node.classList.contains("so-reveal")) node.classList.add("so-reveal");
      if (node.classList.contains("so-category") || node.classList.contains("so-product-card")) {
        node.style.setProperty("--so-delay", (index % 4) * 75 + "ms");
      }
    });

    if (reduceMotion || !("IntersectionObserver" in window)) {
      document.querySelectorAll(".so-reveal, .so-reveal-left, .so-reveal-right")
        .forEach(function (node) { node.classList.add("so-visible"); });
      return;
    }

    var observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("so-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

    document.querySelectorAll(".so-reveal, .so-reveal-left, .so-reveal-right")
      .forEach(function (node) { observer.observe(node); });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", prepareMotion);
  } else {
    prepareMotion();
  }
})();