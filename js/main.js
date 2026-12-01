(function () {
  var modelScroll = document.getElementById("model-scroll");
  var modelCopy = document.querySelector(".model-copy");
  var processItems = document.querySelectorAll(".process-item");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function syncOverlayLabels() {
    if (!modelCopy || !modelScroll) return;
    var vh = window.innerHeight || document.documentElement.clientHeight;
    var stageBox = modelScroll.getBoundingClientRect();
    var stageVisible = stageBox.top < vh * 0.85 && stageBox.bottom > vh * 0.2;
    modelCopy.classList.toggle("is-visible", stageVisible);
  }

  function syncProcessScroll() {
    if (!processItems.length) return;
    if (reduceMotion) {
      processItems.forEach(function (item) {
        item.style.setProperty("--p", "1");
      });
      return;
    }
    var vh = window.innerHeight || document.documentElement.clientHeight;
    var start = vh * 0.92;
    var end = vh * 0.38;
    var span = start - end || 1;
    processItems.forEach(function (item) {
      var top = item.getBoundingClientRect().top;
      var p = (start - top) / span;
      if (p < 0) p = 0;
      else if (p > 1) p = 1;
      item.style.setProperty("--p", p.toFixed(3));
    });
  }

  function onScrollFrame() {
    syncOverlayLabels();
    syncProcessScroll();
  }

  syncOverlayLabels();
  syncProcessScroll();
  window.addEventListener("scroll", onScrollFrame, { passive: true });
  window.addEventListener("resize", onScrollFrame);

  var menuToggle = document.getElementById("menu-toggle");
  var mobileNav = document.getElementById("site-menu");

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", function () {
      var open = mobileNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
      menuToggle.textContent = open ? "Close" : "Menu";
    });

    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mobileNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "Menu";
      });
    });
  }

  var moreButton = document.getElementById("view-more");
  var extraWork = document.getElementById("work-extra");

  if (moreButton && extraWork) {
    var extraItems = Array.prototype.slice.call(extraWork.querySelectorAll(".work-more-item"));
    var batchSize = 6;
    var shown = 0;

    function revealBatch() {
      var next = Math.min(shown + batchSize, extraItems.length);
      for (var i = shown; i < next; i++) extraItems[i].classList.add("is-visible");
      shown = next;
      extraWork.classList.add("is-open");
      var done = shown >= extraItems.length;
      if (done) {
        moreButton.style.display = "none";
        moreButton.setAttribute("aria-expanded", "true");
      } else {
        moreButton.style.display = "";
        moreButton.disabled = false;
        moreButton.textContent = "Show more";
        moreButton.setAttribute("aria-expanded", "false");
      }
    }

    moreButton.addEventListener("click", function () {
      if (shown < extraItems.length) revealBatch();
    });
  }

  var quoteForm = document.getElementById("quote-form");
  var emailFallback = document.getElementById("form-email-fallback");

  if (quoteForm && emailFallback) {
    var emailFields = [
      ["Name", "name"],
      ["Address", "address"],
      ["Phone", "phone"],
      ["Email", "email"],
      ["Short description", "description"],
    ];
    var emailSubject = "Quote request - Precision Christmas Lighting";
    var emailRecipient = "admin@precisionmobiledetailing.info";

    function updateEmailFallback() {
      var body = emailFields
        .map(function (field) {
          return field[0] + ": " + document.getElementById(field[1]).value.trim();
        })
        .join("\n");

      var composeUrl = new URL("https://mail.google.com/mail/");
      composeUrl.searchParams.set("view", "cm");
      composeUrl.searchParams.set("fs", "1");
      composeUrl.searchParams.set("to", emailRecipient);
      composeUrl.searchParams.set("su", emailSubject);
      composeUrl.searchParams.set("body", body);
      emailFallback.href = composeUrl.href;
    }

    updateEmailFallback();
    quoteForm.addEventListener("input", updateEmailFallback);
  }

})();
