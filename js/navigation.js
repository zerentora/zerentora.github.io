(function () {
  const toggle = document.querySelector("[data-nav-toggle]");
  const mobileNav = document.querySelector("[data-nav-mobile]");
  if (toggle && mobileNav) {
    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      mobileNav.classList.toggle("is-open", !expanded);
    });
  }
  document.querySelectorAll("[data-wa-link]").forEach((el) => {
    el.setAttribute("href", window.ZL_buildWhatsAppUrl(el.getAttribute("data-wa-message") || ""));
  });
  document.querySelectorAll("[data-gforms-pilot]").forEach((el) => {
    const url = window.ZL_CONFIG?.googleForms?.pilotCohortUrl || "";
    el.setAttribute("href", !url || url.startsWith("[") ? "./contact.html#piloto" : url);
  });
  document.querySelectorAll("[data-gforms-contact]").forEach((el) => {
    const url = window.ZL_CONFIG?.googleForms?.contactFormUrl || "";
    el.setAttribute("href", !url || url.startsWith("[") ? "./contact.html#piloto" : url);
  });
  const mods = window.ZL_CONFIG?.modules || {};
  document.querySelectorAll("[data-module]").forEach((el) => {
    const key = el.getAttribute("data-module");
    if (Object.prototype.hasOwnProperty.call(mods, key) && mods[key] === false) {
      el.setAttribute("data-module-enabled", "false");
    }
  });
})();
