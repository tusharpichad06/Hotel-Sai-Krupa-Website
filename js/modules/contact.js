(function initContactModule() {
  const cfg = window.SITE_CONFIG;
  if (!cfg) return;

  const detailsList = document.getElementById("contact-details-list");
  const socialContainer = document.getElementById("social-links-container");
  const mapAddressText = document.getElementById("map-address-text");
  const mapOpenLink = document.getElementById("map-open-link");

  if (detailsList) {
    detailsList.innerHTML = `
      <li>
        <strong>Address</strong>
        <span>${cfg.address}</span>
      </li>
      <li>
        <strong>Phone</strong>
        <a href="${cfg.phoneHref}">${cfg.phoneDisplay}</a>
      </li>
      <li>
        <strong>Opening Hours</strong>
        <span>${cfg.openingHours}</span>
      </li>
    `;
  }

  if (socialContainer) {
    const links = [];
    if (cfg.socials && cfg.socials.instagram) {
      links.push(`
        <a class="social-pill" href="${cfg.socials.instagram}" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
          <span>📷</span><span>Instagram</span>
        </a>
      `);
    }
    if (cfg.socials && cfg.socials.facebook) {
      links.push(`
        <a class="social-pill" href="${cfg.socials.facebook}" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
          <span>👍</span><span>Facebook</span>
        </a>
      `);
    }
    links.push(`
      <a class="social-pill" href="${window.buildWhatsAppUrl()}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
        <span>💬</span><span>WhatsApp</span>
      </a>
    `);
    socialContainer.innerHTML = links.join("");
  }

  if (mapAddressText) {
    mapAddressText.textContent = cfg.address;
  }

  if (mapOpenLink) {
    mapOpenLink.href = cfg.googleMapsUrl;
  }

  const directionButtons = [
    document.getElementById("hero-directions-btn"),
    document.getElementById("contact-directions-btn")
  ];
  directionButtons.forEach((btn) => {
    if (btn) btn.href = cfg.googleMapsUrl;
  });

  const whatsappUrl = window.buildWhatsAppUrl();
  const whatsappButtons = [
    document.getElementById("nav-whatsapp-btn"),
    document.getElementById("hero-whatsapp-btn"),
    document.getElementById("contact-whatsapp-btn"),
    document.getElementById("floating-whatsapp-btn")
  ];
  whatsappButtons.forEach((btn) => {
    if (btn) btn.href = whatsappUrl;
  });
})();