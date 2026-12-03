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

  ready(function () {
    var notes = document.querySelectorAll(".note");
    if (!notes.length) {
      return;
    }

    function closeAllNotes(except) {
      notes.forEach(function (note) {
        if (note !== except) {
          note.classList.remove("is-open");
          var btn = note.querySelector(".note-term");
          if (btn) {
            btn.setAttribute("aria-expanded", "false");
          }
        }
      });
    }

    notes.forEach(function (note) {
      var btn = note.querySelector(".note-term");
      if (!btn) {
        return;
      }
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        var isOpen = note.classList.contains("is-open");
        closeAllNotes(isOpen ? null : note);
        note.classList.toggle("is-open", !isOpen);
        btn.setAttribute("aria-expanded", String(!isOpen));
      });
    });

    document.addEventListener("click", function () {
      closeAllNotes(null);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeAllNotes(null);
      }
    });
  });
})();
