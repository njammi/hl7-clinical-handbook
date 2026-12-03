(function () {
  "use strict";

  function ready(fn) {
    if (document.readyState !== "loading") {
      fn();
    } else {
      document.addEventListener("DOMContentLoaded", fn);
    }
  }

  ready(function () {
    var toggleBtn = document.querySelector(".nav-toggle button");
    var sidebar = document.querySelector(".sidebar");
    var scrim = document.querySelector(".sidebar-scrim");

    if (!toggleBtn || !sidebar || !scrim) {
      return;
    }

    function openNav() {
      sidebar.classList.add("is-open");
      scrim.classList.add("is-open");
      toggleBtn.setAttribute("aria-expanded", "true");
    }

    function closeNav() {
      sidebar.classList.remove("is-open");
      scrim.classList.remove("is-open");
      toggleBtn.setAttribute("aria-expanded", "false");
    }

    toggleBtn.addEventListener("click", function () {
      if (sidebar.classList.contains("is-open")) {
        closeNav();
      } else {
        openNav();
      }
    });

    scrim.addEventListener("click", closeNav);

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeNav();
      }
    });

    sidebar.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeNav);
    });
  });
})();
