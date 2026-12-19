/**
 * Aapalej Timezrit — site interactions.
 *
 * Classic browser script (no modules, no build step): works when the page is
 * opened directly from disk or served by any static server.
 *
 * 1. Activity filter: chips toggle `aria-pressed`; cards are shown/hidden by
 *    their `data-category`, and the change is announced via `#filter-status`.
 * 2. Mobile navigation: the toggle button shows/hides `#mobile-menu`.
 *    The menu closes on link click, Escape (focus returns to the toggle) and
 *    when the viewport grows to the desktop layout.
 */
(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     Activity filter
     ------------------------------------------------------------------------ */
  function initActivityFilter() {
    var filterButtons = Array.prototype.slice.call(document.querySelectorAll("[data-filter]"));
    var cards = Array.prototype.slice.call(document.querySelectorAll(".activity-card"));
    var status = document.querySelector("#filter-status");

    if (!filterButtons.length || !cards.length) return;

    function applyFilter(activeButton) {
      var filter = activeButton.dataset.filter;
      var visibleCount = 0;

      cards.forEach(function (card) {
        var matches = filter === "all" || card.dataset.category === filter;
        card.hidden = !matches;
        if (matches) visibleCount += 1;
      });

      if (status) {
        status.textContent = "Showing " + visibleCount + " of " + cards.length + " activities.";
      }
    }

    filterButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        filterButtons.forEach(function (candidate) {
          candidate.setAttribute("aria-pressed", String(candidate === button));
        });
        applyFilter(button);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Mobile navigation
     ------------------------------------------------------------------------ */
  function initMobileNav() {
    var toggle = document.querySelector("[data-mobile-nav-toggle]");
    var menu = document.querySelector("[data-mobile-nav-menu]");
    if (!toggle || !menu) return;

    var openIcon = toggle.querySelector('[data-icon="open"]');
    var closeIcon = toggle.querySelector('[data-icon="close"]');

    function setOpen(isOpen) {
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
      menu.hidden = !isOpen;
      if (openIcon) openIcon.hidden = isOpen;
      if (closeIcon) closeIcon.hidden = !isOpen;
    }

    toggle.addEventListener("click", function () {
      var isOpen = toggle.getAttribute("aria-expanded") === "true";
      setOpen(!isOpen);
    });

    menu.addEventListener("click", function (event) {
      if (event.target.closest("a")) setOpen(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });

    var desktopQuery = window.matchMedia("(min-width: 768px)");
    var onBreakpointChange = function (event) {
      if (event.matches) setOpen(false);
    };

    if (typeof desktopQuery.addEventListener === "function") {
      desktopQuery.addEventListener("change", onBreakpointChange);
    } else if (typeof desktopQuery.addListener === "function") {
      // Older Safari / Edge
      desktopQuery.addListener(onBreakpointChange);
    }
  }

  initActivityFilter();
  initMobileNav();
})();
