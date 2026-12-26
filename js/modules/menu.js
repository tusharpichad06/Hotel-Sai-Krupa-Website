(function initMenuModule() {
  const data = window.MENU_DATA;
  if (!data) return;

  const tabsContainer = document.getElementById("menu-category-tabs");
  const itemsContainer = document.getElementById("menu-items-container");
  const searchInput = document.getElementById("menu-search-input");

  let activeCategory = "All";
  let searchTerm = "";

  function formatINR(amount) {
    return `₹${Number(amount).toLocaleString("en-IN")}`;
  }

  function renderTabs() {
    tabsContainer.innerHTML = data.categories
      .map((category) => {
        const isActive = category === activeCategory;
        return `
          <button
            type="button"
            role="tab"
            aria-selected="${isActive}"
            class="tab-btn ${isActive ? "is-active" : ""}"
            data-category="${category}"
          >
            ${category}
          </button>
        `;
      })
      .join("");

    tabsContainer.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.category;
        renderTabs();
        renderItems();
      });
    });
  }

  function renderItems() {
    const query = searchTerm.trim().toLowerCase();
    const filtered = data.items.filter((item) => {
      const matchesCategory = activeCategory === "All" || item.category === activeCategory;
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });

    if (!filtered.length) {
      itemsContainer.innerHTML = `
        <p class="menu-item__desc">No dishes matched your filter. Try clearing the search or choosing another category.</p>
      `;
      return;
    }

    itemsContainer.innerHTML = filtered
      .map(
        (item) => `
          <article class="menu-item">
            <div>
              <div class="menu-item__top">
                <span class="veg-symbol" aria-label="Pure Veg"><span></span></span>
                <h3 class="menu-item__title">${item.name}</h3>
                ${item.badge ? `<span class="menu-item__badge">${item.badge}</span>` : ""}
              </div>
              <p class="menu-item__desc">${item.description}</p>
            </div>
            <div class="menu-item__price">${formatINR(item.price)}</div>
          </article>
        `
      )
      .join("");
  }

  searchInput.addEventListener("input", (event) => {
    searchTerm = event.target.value;
    renderItems();
  });

  renderTabs();
  renderItems();
})();