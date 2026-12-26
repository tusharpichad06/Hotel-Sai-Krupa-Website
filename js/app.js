(function initApp() {
  const cfg = window.SITE_CONFIG;

  // Dynamic copyright year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Apply brand & topbar details from config
  if (cfg) {
    const topbarHours = document.getElementById("topbar-hours");
    const topbarPhone = document.getElementById("topbar-phone");
    const brandName = document.getElementById("brand-name");
    const brandTagline = document.getElementById("brand-tagline");
    const footerBrand = document.getElementById("footer-brand");

    if (topbarHours) topbarHours.textContent = cfg.openingHours;
    if (topbarPhone) {
      topbarPhone.textContent = cfg.phoneDisplay;
      topbarPhone.href = cfg.phoneHref;
    }
    if (brandName) brandName.textContent = cfg.shortName;
    if (brandTagline) brandTagline.textContent = cfg.tagline;
    if (footerBrand) footerBrand.textContent = cfg.businessName;

    // Enhance JSON-LD schema with live business configuration
    const schemaEl = document.getElementById("restaurant-jsonld");
    if (schemaEl) {
      try {
        const parsed = JSON.parse(schemaEl.textContent);
        parsed.name = cfg.businessName;
        parsed.telephone = cfg.phoneDisplay;
        parsed.url = cfg.siteUrl;
        parsed.address = {
          "@type": "PostalAddress",
          streetAddress: cfg.address,
          addressCountry: "IN"
        };
        schemaEl.textContent = JSON.stringify(parsed);
      } catch (_err) {
        // Ignore malformed schema fallback
      }
    }
  }

  // Mobile navigation toggle
  const menuToggle = document.getElementById("mobile-menu-toggle");
  const navLinks = document.getElementById("primary-nav");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      navLinks.classList.toggle("is-open", !expanded);
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        navLinks.classList.remove("is-open");
      });
    });
  }

  // Modal close handlers (backdrop, close button, Escape key)
  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", () => {
      const modalId = el.getAttribute("data-close-modal");
      const modal = document.getElementById(modalId);
      if (modal) modal.hidden = true;
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      document.querySelectorAll(".modal:not([hidden])").forEach((modal) => {
        modal.hidden = true;
      });
    }
  });
})();