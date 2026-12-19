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
    var caption = document.querySelector(".hero-caption");
    var hint = document.querySelector(".photo-stack__hint");

    if (!stack || !trigger || cards.length < 2) return;

    var order = cards.slice();
    var isAnimating = false;
    var queued = false;
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    var resetDelay = 380;
    var lockDuration = 460;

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

    function advance() {
      var outgoing = order[0];
      var animate = !reduceMotion.matches;

      if (caption) caption.classList.remove("is-swapping");
      if (hint) hint.classList.remove("is-updating");

      // Flush the removed animation classes before changing the slide, so
      // the card transition starts from its settled position in one step.
      if (animate && caption) void caption.offsetWidth;
      if (animate && hint) void hint.offsetWidth;

      order = order.slice(1).concat(outgoing);
      render();

      if (!animate) {
        updateDetails(order[0]);
        return;
      }

      outgoing.classList.add("is-leaving");
      updateDetails(order[0]);
      if (caption) caption.classList.add("is-swapping");
      if (hint) hint.classList.add("is-updating");

      isAnimating = true;

      // Once the top photo has flown away, quietly park it at the back and
      // let it fade in as the new back card.
      window.setTimeout(function () {
        outgoing.classList.add("is-returning");
        outgoing.classList.remove("is-leaving");
        void outgoing.offsetWidth;
        window.requestAnimationFrame(function () {
          outgoing.classList.remove("is-returning");
        });
      }, resetDelay);

      window.setTimeout(function () {
        isAnimating = false;
        if (queued) {
          queued = false;
          advance();
        }
      }, lockDuration);
    }

    trigger.addEventListener("click", function () {
      if (isAnimating) {
        // Keep one follow-up click from a fast double-click.
        queued = true;
        return;
      }
      advance();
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
