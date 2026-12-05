(() => {
  const grid = document.getElementById("drink-grid");
  const input = document.getElementById("drink-search");
  const filterBar = document.getElementById("drink-filters");
  const moreButton = document.getElementById("drink-more");
  const status = document.getElementById("drink-results");
  if (!grid || !input || !filterBar || !moreButton || !status) return;

  const pageSize = 24;
  let products = [];
  let activeFilter = "all";
  let expanded = false;

  const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[char]);

  function belongsToFilter(item) {
    const category = String(item.category || "");
    const name = String(item.name || "");
    if (activeFilter === "soft") return /Softgetränke/i.test(category);
    if (activeFilter === "fruit") return /Fruchtgetränke|Säfte|Trinkpäckchen/i.test(category);
    if (activeFilter === "energy") return item.group === "Energy";
    if (activeFilter === "water") return item.group === "Wasser & Sport" || /Wasser|Sportgetränk/i.test(category + " " + name);
    return true;
  }

  function render() {
    const query = input.value.trim().toLocaleLowerCase("de-DE");
    const filtered = products.filter(item => belongsToFilter(item) &&
      (!query || String(item.name || "").toLocaleLowerCase("de-DE").includes(query) ||
        String(item.category || "").toLocaleLowerCase("de-DE").includes(query)));
    const visible = expanded || query || activeFilter !== "all" ? filtered : filtered.slice(0, pageSize);
    status.textContent = filtered.length + (filtered.length === 1 ? " Getränk" : " Getränke") + " in der Auswahl";
    grid.innerHTML = visible.length ? visible.map(item =>
      '<article class="drink-card"><div class="drink-card-top"><span class="drink-chip">' +
      escapeHtml(item.category || item.group || "Getränk") +
      '</span><span class="drink-card-dot" aria-hidden="true"></span></div><h3>' +
      escapeHtml(item.name || "Getränk") +
      '</h3><span class="drink-card-note">Im Kiosk erhältlich · solange der Vorrat reicht</span></article>'
    ).join("") : '<p class="drink-empty">Dazu haben wir gerade keinen Treffer. Probiere einen anderen Suchbegriff.</p>';
    moreButton.hidden = Boolean(query) || activeFilter !== "all" || filtered.length <= pageSize || expanded;
  }

  filterBar.addEventListener("click", event => {
    const button = event.target.closest("[data-drink-filter]");
    if (!button) return;
    activeFilter = button.dataset.drinkFilter;
    expanded = false;
    filterBar.querySelectorAll("[data-drink-filter]").forEach(item =>
      item.setAttribute("aria-pressed", String(item === button)));
    render();
  });
  input.addEventListener("input", () => { expanded = false; render(); });
  moreButton.addEventListener("click", () => { expanded = true; render(); });

  fetch("/assets/products.json", { headers: { Accept: "application/json" } })
    .then(response => { if (!response.ok) throw new Error("catalog"); return response.json(); })
    .then(data => {
      products = (Array.isArray(data.items) ? data.items : []).filter(item =>
        ["Getränke", "Energy", "Wasser & Sport"].includes(item.group) &&
        !item.ageRestricted);
      render();
    })
    .catch(() => {
      status.textContent = "Die Getränkeliste ist gerade nicht verfügbar.";
      grid.innerHTML = '<p class="drink-empty">Schau bei uns im Kiosk vorbei oder wähle einen Bestellweg.</p>';
      moreButton.hidden = true;
    });
})();
