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
 * 3. Hero photo stack: clicking (or pressing Enter/Space on) the stack sends
 *    the top photo to the back of the pile, in a loop, and updates the caption,
 *    counter and screen-reader status.
 */
(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     Hero photo stack
     ------------------------------------------------------------------------ */
  function initHeroStack() {
    var stack = document.querySelector("[data-photo-stack]");
    var trigger = document.querySelector("[data-photo-next]");
    var cards = stack ? Array.prototype.slice.call(stack.querySelectorAll("[data-photo-card]")) : [];
    var label = document.querySelector("[data-photo-label]");
    var place = document.querySelector("[data-photo-place]");
    var count = document.querySelector("[data-photo-count]");
    var status = document.querySelector("#hero-photo-status");

    if (!stack || !trigger || cards.length < 2) return;

    var order = cards.slice();
    var isAnimating = false;
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    var animationDuration = 440;

    function render() {
      order.forEach(function (card, index) {
        card.setAttribute("data-stack-position", String(index));
        card.setAttribute("aria-hidden", index === 0 ? "false" : "true");
      });
    }

    function updateDetails(card) {
      var photoNumber = cards.indexOf(card) + 1;

      if (label && card.dataset.caption) label.textContent = card.dataset.caption;
      if (place && card.dataset.place) place.textContent = card.dataset.place;
      if (count) count.textContent = photoNumber + " / " + cards.length;
      if (status) {
        status.textContent =
          "Photo " +
          photoNumber +
          " of " +
          cards.length +
          ": " +
          (card.dataset.description || card.dataset.caption || "");
      }
    }

    render();
    updateDetails(order[0]);

    trigger.addEventListener("click", function () {
      if (isAnimating) return;

      var outgoing = order[0];
      order = order.slice(1).concat(outgoing);
      render();
      updateDetails(order[0]);

      isAnimating = true;
      window.setTimeout(
        function () {
          isAnimating = false;
        },
        reduceMotion.matches ? 0 : animationDuration
      );
    });
  }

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

  initHeroStack();
  initActivityFilter();
  initMobileNav();
})();
