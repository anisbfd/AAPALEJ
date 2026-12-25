/**
 * Aapalej Timezrit — site interactions.
 *
 * Classic browser script (no modules, no build step): works when the page is
 * opened directly from disk or served by any static server.
 *
 * 1. Activity filter (activities.html): chips toggle `aria-pressed`; cards are
 *    shown/hidden by their `data-category`, and the change is announced via
 *    `#filter-status`.
 * 2. Mobile navigation: the toggle button shows/hides `#mobile-menu`.
 *    The menu closes on link click, Escape (focus returns to the toggle) and
 *    when the viewport grows to the desktop layout.
 * 3. Hero photo stack: clicking (or pressing Enter/Space on) the stack sends
 *    the top photo to the back of the pile, in a loop, and updates the caption,
 *    counter and screen-reader status.
 * 4. Gallery albums (gallery.html): chips filter the photo grid by event, update the live
 *    photo count, refresh localized alt text when the language changes and honour album
 *    deep links such as /gallery#festival.
 * 5. Join us form (join.html): validates the personal-information fields with localized
 *    messages, shows a confirmation panel on success and refreshes visible errors when
 *    the language changes.
 *
 * Dynamic labels and announcements come from window.AapalejI18n (js/i18n.js)
 * and are refreshed when the page dispatches a `languagechange` event.
 */
(function () {
  "use strict";

  var i18n = window.AapalejI18n;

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
      var captionText = card.dataset.captionKey ? i18n.t(card.dataset.captionKey) : "";
      var placeText = card.dataset.placeKey ? i18n.t(card.dataset.placeKey) : "";
      var descriptionText = card.dataset.descriptionKey ? i18n.t(card.dataset.descriptionKey) : captionText;

      if (label && captionText) label.textContent = captionText;
      if (place && placeText) place.textContent = placeText;
      if (count) count.textContent = photoNumber + " / " + cards.length;
      if (status) {
        status.textContent = i18n.t("hero.photoStatus", {
          current: photoNumber,
          total: cards.length,
          description: descriptionText,
        });
      }
    }

    function updateButtonLabel() {
      trigger.setAttribute("aria-label", i18n.t("hero.nextPhoto"));
    }

    render();
    updateDetails(order[0]);
    updateButtonLabel();

    document.addEventListener("languagechange", function () {
      updateDetails(order[0]);
      updateButtonLabel();
    });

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

    var hasAppliedFilter = false;

    function updateStatus() {
      if (!status || !hasAppliedFilter) return;
      var visibleCount = cards.filter(function (card) {
        return !card.hidden;
      }).length;
      status.textContent = i18n.t("activities.status", {
        visible: visibleCount,
        total: cards.length,
      });
    }

    function applyFilter(activeButton) {
      var filter = activeButton.dataset.filter;

      cards.forEach(function (card) {
        var matches = filter === "all" || card.dataset.category === filter;
        card.hidden = !matches;
      });

      hasAppliedFilter = true;
      updateStatus();
    }

    filterButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        filterButtons.forEach(function (candidate) {
          candidate.setAttribute("aria-pressed", String(candidate === button));
        });
        applyFilter(button);
      });
    });

    document.addEventListener("languagechange", updateStatus);
  }

  /* ------------------------------------------------------------------------
     Gallery album filter
     ------------------------------------------------------------------------ */
  function initGallery() {
    var filterButtons = Array.prototype.slice.call(document.querySelectorAll("[data-gallery-filter]"));
    var figures = Array.prototype.slice.call(
      document.querySelectorAll(".gallery-grid--photos .gallery-item[data-gallery]")
    );
    var status = document.querySelector("[data-gallery-status]");

    if (!filterButtons.length || !figures.length) return;

    var activeFilter = "all";
    var totals = {};

    figures.forEach(function (figure) {
      var album = figure.dataset.gallery;
      totals[album] = (totals[album] || 0) + 1;
    });

    function updateAlts() {
      var seen = {};
      figures.forEach(function (figure) {
        var album = figure.dataset.gallery;
        var img = figure.querySelector("img[data-gallery-photo]");
        seen[album] = (seen[album] || 0) + 1;
        if (!img || !img.dataset.albumKey) return;
        img.alt = i18n.t("gallery.alt", {
          album: i18n.t(img.dataset.albumKey),
          current: seen[album],
          total: totals[album],
        });
      });
    }

    function updateStatus() {
      if (!status) return;
      if (activeFilter === "all") {
        status.textContent = i18n.t("gallery.status.all", { total: figures.length });
        return;
      }
      var visibleCount = figures.filter(function (figure) {
        return !figure.hidden;
      }).length;
      status.textContent = i18n.t("gallery.status.filtered", {
        visible: visibleCount,
        album: i18n.t("gallery.filter." + activeFilter),
      });
    }

    function applyFilter(filter) {
      activeFilter = filter;
      figures.forEach(function (figure) {
        figure.hidden = !(filter === "all" || figure.dataset.gallery === filter);
      });
      filterButtons.forEach(function (button) {
        button.setAttribute("aria-pressed", String(button.dataset.galleryFilter === filter));
      });
      updateStatus();
    }

    function applyHashFilter() {
      var hash = window.location.hash.replace(/^#/, "");
      if (!hash) return;
      try {
        hash = decodeURIComponent(hash);
      } catch (error) {
        return;
      }
      var matches = filterButtons.some(function (button) {
        return button.dataset.galleryFilter === hash;
      });
      if (matches) applyFilter(hash);
    }

    filterButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        applyFilter(button.dataset.galleryFilter);
      });
    });

    document.addEventListener("languagechange", function () {
      updateAlts();
      updateStatus();
    });

    window.addEventListener("hashchange", applyHashFilter);

    updateAlts();
    applyHashFilter();
    updateStatus();
  }

  /* ------------------------------------------------------------------------
     Join us personal information form
     ------------------------------------------------------------------------ */
  function initJoinForm() {
    var form = document.querySelector("[data-join-form]");
    if (!form) return;

    var success = document.querySelector("[data-join-success]");
    var successTitle = document.querySelector("[data-join-success-title]");
    var successBody = document.querySelector("[data-join-success-body]");
    var formHeader = document.querySelector("[data-join-form-header]");
    var another = document.querySelector("[data-join-another]");

    var fields = {
      name: form.querySelector("#join-name"),
      dob: form.querySelector("#join-dob"),
      phone: form.querySelector("#join-phone"),
      email: form.querySelector("#join-email"),
      location: form.querySelector("#join-location"),
      gender: form.querySelector("#join-gender"),
      interests: form.querySelector(".form-fieldset"),
      consent: form.querySelector("#join-consent"),
    };

    var errorElements = {
      name: form.querySelector("#join-name-error"),
      dob: form.querySelector("#join-dob-error"),
      phone: form.querySelector("#join-phone-error"),
      email: form.querySelector("#join-email-error"),
      location: form.querySelector("#join-location-error"),
      gender: form.querySelector("#join-gender-error"),
      interests: form.querySelector("#join-interests-error"),
      consent: form.querySelector("#join-consent-error"),
    };

    var validatedFields = ["name", "dob", "phone", "email", "location", "gender", "interests", "consent"];
    var submittedName = "";

    function pad2(value) {
      return value < 10 ? "0" + value : String(value);
    }

    function todayIso() {
      var now = new Date();
      return now.getFullYear() + "-" + pad2(now.getMonth() + 1) + "-" + pad2(now.getDate());
    }

    if (fields.dob) fields.dob.setAttribute("max", todayIso());

    function setError(name, key) {
      var field = fields[name];
      var error = errorElements[name];
      if (!field || !error) return;

      if (key) {
        error.textContent = i18n.t(key);
        error.setAttribute("data-error-key", key);
        error.hidden = false;
        field.setAttribute("aria-invalid", "true");
      } else {
        error.textContent = "";
        error.removeAttribute("data-error-key");
        error.hidden = true;
        field.removeAttribute("aria-invalid");
      }
    }

    function validateField(name) {
      var field = fields[name];
      var key = "";
      if (!field) return true;

      if (name === "name" || name === "location") {
        if (!field.value || !field.value.trim()) key = "join.error.required";
      } else if (name === "dob") {
        var date = field.value ? new Date(field.value + "T00:00:00") : null;
        if (!field.value) key = "join.error.required";
        else if (field.value > todayIso() || !date || isNaN(date.getTime()) || date.getFullYear() < 1900) {
          key = "join.error.date";
        }
      } else if (name === "phone") {
        var rawPhone = field.value.trim();
        var digits = rawPhone.replace(/[^0-9]/g, "");
        if (!rawPhone) key = "join.error.required";
        else if (!/^[+0-9()\s.-]+$/.test(rawPhone) || digits.length < 8 || digits.length > 15) {
          key = "join.error.phone";
        }
      } else if (name === "email") {
        var email = field.value.trim();
        if (!email) key = "join.error.required";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) key = "join.error.email";
      } else if (name === "gender") {
        if (!field.value) key = "join.error.required";
      } else if (name === "interests") {
        if (!form.querySelectorAll('input[name="interests"]:checked').length) {
          key = "join.error.interests";
        }
      } else if (name === "consent") {
        if (!field.checked) key = "join.error.consent";
      }

      setError(name, key);
      return !key;
    }

    function updateSuccess() {
      if (successTitle) {
        successTitle.textContent = i18n.t("join.success.title", { name: submittedName });
      }
      if (successBody) successBody.textContent = i18n.t("join.success.body");
    }

    function clearErrors() {
      validatedFields.forEach(function (name) {
        setError(name, "");
      });
    }

    validatedFields.forEach(function (name) {
      var field = fields[name];
      if (!field) return;

      if (name === "interests") {
        Array.prototype.forEach.call(form.querySelectorAll('input[name="interests"]'), function (box) {
          box.addEventListener("change", function () {
            var error = errorElements.interests;
            if (error && !error.hidden) validateField("interests");
          });
        });
        return;
      }

      if (field.type === "checkbox") {
        field.addEventListener("change", function () {
          validateField(name);
        });
        return;
      }

      if (field.tagName === "SELECT") {
        field.addEventListener("change", function () {
          validateField(name);
        });
        field.addEventListener("blur", function () {
          validateField(name);
        });
        return;
      }

      field.addEventListener("blur", function () {
        validateField(name);
      });
      field.addEventListener("input", function () {
        var error = errorElements[name];
        if (error && !error.hidden) validateField(name);
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var firstInvalidName = "";
      validatedFields.forEach(function (name) {
        if (!validateField(name) && !firstInvalidName) firstInvalidName = name;
      });

      if (firstInvalidName) {
        var focusTarget =
          firstInvalidName === "interests"
            ? form.querySelector('input[name="interests"]')
            : fields[firstInvalidName];
        if (focusTarget) focusTarget.focus();
        return;
      }

      submittedName = fields.name.value.trim();
      updateSuccess();
      if (formHeader) formHeader.hidden = true;
      form.hidden = true;
      if (success) {
        success.hidden = false;
        success.focus();
      }
    });

    form.addEventListener("reset", function () {
      window.setTimeout(clearErrors, 0);
    });

    if (another) {
      another.addEventListener("click", function () {
        if (success) success.hidden = true;
        form.hidden = false;
        if (formHeader) formHeader.hidden = false;
        form.reset();
        clearErrors();
        if (fields.name) fields.name.focus();
      });
    }

    document.addEventListener("languagechange", function () {
      validatedFields.forEach(function (name) {
        var error = errorElements[name];
        if (error && !error.hidden && error.hasAttribute("data-error-key")) {
          error.textContent = i18n.t(error.getAttribute("data-error-key"));
        }
      });
      if (success && !success.hidden) updateSuccess();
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
      toggle.setAttribute("aria-label", i18n.t(isOpen ? "nav.closeMenu" : "nav.openMenu"));
      menu.hidden = !isOpen;
      if (openIcon) openIcon.hidden = isOpen;
      if (closeIcon) closeIcon.hidden = !isOpen;
    }

    setOpen(false);

    document.addEventListener("languagechange", function () {
      var isOpen = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-label", i18n.t(isOpen ? "nav.closeMenu" : "nav.openMenu"));
    });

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
  initGallery();
  initJoinForm();
  initMobileNav();
})();
