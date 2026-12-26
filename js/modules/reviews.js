(function initReviewsModule() {
  const data = window.REVIEWS_DATA;
  const cfg = window.SITE_CONFIG;
  if (!data) return;

  const summaryEl = document.getElementById("google-rating-card");
  const gridEl = document.getElementById("reviews-grid");
  const allBtn = document.getElementById("view-all-reviews-btn");
  const heroRatingEl = document.getElementById("hero-rating-val");

  if (heroRatingEl) {
    heroRatingEl.textContent = `${data.rating} ★`;
  }

  if (summaryEl) {
    summaryEl.innerHTML = `
      <div class="rating-summary-card__score">${data.rating} ★ / 5</div>
      <div class="review-card__meta">${data.totalReviewsLabel}</div>
    `;
  }

  if (gridEl) {
    gridEl.innerHTML = data.highlights
      .map(
        (rev) => `
          <article class="review-card">
            <div class="review-card__stars" aria-label="${rev.rating} out of 5 stars">
              ${"★".repeat(rev.rating)}${"☆".repeat(5 - rev.rating)}
            </div>
            <p class="review-card__quote">“${rev.comment}”</p>
            <div class="review-card__author">${rev.author}</div>
            <div class="review-card__meta">${rev.source}</div>
          </article>
        `
      )
      .join("");
  }

  if (allBtn && cfg) {
    allBtn.href = cfg.googleReviewsUrl || cfg.googleMapsUrl;
  }
})();