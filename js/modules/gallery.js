(function initGalleryModule() {
  const items = window.GALLERY_DATA || [];
  const filtersEl = document.getElementById("gallery-filters");
  const gridEl = document.getElementById("gallery-grid");
  const modalEl = document.getElementById("lightbox-modal");

  if (!items.length || !filtersEl || !gridEl || !modalEl) return;

  const categories = ["All", ...new Set(items.map((item) => item.category))];
  let currentCategory = "All";

  function openLightbox(item) {
    const visual = document.getElementById("lightbox-visual");
    visual.style.background = item.gradient;
    visual.textContent = item.emoji;

    document.getElementById("lightbox-category").textContent = item.category;
    document.getElementById("lightbox-title").textContent = item.title;
    document.getElementById("lightbox-caption").textContent = item.caption;

    modalEl.hidden = false;
  }

  function renderFilters() {
    filtersEl.innerHTML = categories
      .map(
        (cat) => `
          <button
            type="button"
            class="tab-btn ${cat === currentCategory ? "is-active" : ""}"
            data-gallery-filter="${cat}"
          >
            ${cat}
          </button>
        `
      )
      .join("");

    filtersEl.querySelectorAll("[data-gallery-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentCategory = btn.dataset.galleryFilter;
        renderFilters();
        renderGrid();
      });
    });
  }

  function renderGrid() {
    const visible =
      currentCategory === "All"
        ? items
        : items.filter((item) => item.category === currentCategory);

    gridEl.innerHTML = visible
      .map(
        (item) => `
          <button
            type="button"
            class="gallery-card"
            data-gallery-id="${item.id}"
            aria-label="View ${item.title}"
          >
            <div class="gallery-card__thumb" style="background: ${item.gradient}">
              <span aria-hidden="true">${item.emoji}</span>
            </div>
            <div class="gallery-card__body">
              <span class="gallery-card__cat">${item.category}</span>
              <h3 class="gallery-card__title">${item.title}</h3>
            </div>
          </button>
        `
      )
      .join("");

    gridEl.querySelectorAll("[data-gallery-id]").forEach((card) => {
      card.addEventListener("click", () => {
        const selected = items.find((i) => i.id === card.dataset.galleryId);
        if (selected) openLightbox(selected);
      });
    });
  }

  renderFilters();
  renderGrid();
})();