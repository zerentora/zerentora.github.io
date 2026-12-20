(function () {
  document.querySelectorAll("[data-accordion]").forEach((container) => {
    const items = window.ZL_DATA?.faq || [];
    if (container.children.length === 0 && items.length) {
      container.innerHTML = items.map((item, idx) =>
        '<div class="accordion__item">' +
          '<button class="accordion__trigger" type="button" aria-expanded="false" aria-controls="faq-panel-' + idx + '" id="faq-btn-' + idx + '">' +
            '<span>' + item.q + '</span><span class="mono" aria-hidden="true">+</span>' +
          '</button>' +
          '<div class="accordion__panel" id="faq-panel-' + idx + '" role="region" aria-labelledby="faq-btn-' + idx + '" hidden><p>' + item.a + '</p></div>' +
        '</div>'
      ).join("");
    }
    container.addEventListener("click", (e) => {
      const btn = e.target.closest(".accordion__trigger");
      if (!btn) return;
      const expanded = btn.getAttribute("aria-expanded") === "true";
      const panel = document.getElementById(btn.getAttribute("aria-controls"));
      btn.setAttribute("aria-expanded", String(!expanded));
      const sign = btn.querySelector("span:last-child");
      if (sign) sign.textContent = expanded ? "+" : "−";
      if (panel) panel.hidden = expanded;
    });
  });

  const filterBar = document.querySelector("[data-catalog-filters]");
  const catalogGrid = document.querySelector("[data-catalog-grid]");
  if (filterBar && catalogGrid && window.ZL_DATA?.products) {
    const render = (cat) => {
      const list = cat === "all" ? window.ZL_DATA.products : window.ZL_DATA.products.filter((p) => p.category === cat);
      catalogGrid.innerHTML = list.map((p) =>
        '<article class="card">' +
          '<div class="card__meta"><span>' + p.categoryLabel + '</span><span class="badge badge--' + p.status + '">' + p.statusLabel + '</span></div>' +
          '<h3>' + p.title + '</h3><p>' + p.benefit + '</p>' +
          '<p class="mono" style="font-size:0.75rem;color:var(--zl-gray-text);">Formato: ' + p.format + ' · ' + p.audience + '</p>' +
          '<div style="margin-top:auto;padding-top:0.5rem;"><a class="btn btn--secondary" href="./product-template.html?id=' + encodeURIComponent(p.id) + '">' + p.ctaLabel + '</a></div>' +
        '</article>'
      ).join("");
    };
    filterBar.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-filter]");
      if (!btn) return;
      filterBar.querySelectorAll("[data-filter]").forEach((b) => b.setAttribute("aria-pressed", "false"));
      btn.setAttribute("aria-pressed", "true");
      render(btn.getAttribute("data-filter"));
    });
    render("all");
  }
})();
