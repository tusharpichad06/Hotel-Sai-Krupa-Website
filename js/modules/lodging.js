(function initLodgingModule() {
  const cfg = window.SITE_CONFIG;
  const data = window.LODGING_DATA;
  if (!cfg || !data) return;

  const sectionEl = document.getElementById("lodging-section");
  const navLinkEl = document.getElementById("nav-lodging-link");
  const contentEl = document.getElementById("lodging-dynamic-content");
  const modalEl = document.getElementById("lodging-modal");
  const modalContentEl = document.getElementById("lodging-modal-content");

  if (!cfg.features || !cfg.features.lodgingEnabled) {
    return;
  }

  if (sectionEl) sectionEl.classList.remove("hidden");
  if (navLinkEl) navLinkEl.classList.remove("hidden");

  function openBookingModal(room) {
    if (!modalEl || !modalContentEl) return;

    modalContentEl.innerHTML = `
      <span class="modal__tag">Room Booking Enquiry</span>
      <h3 id="lodging-modal-title">${room.name} (₹${room.pricePerNight.toLocaleString("en-IN")}/night)</h3>
      <p>Check-in: ${data.checkInTime} • Check-out: ${data.checkOutTime}</p>
      <form class="booking-form" id="room-booking-form">
        <label>
          Guest Name
          <input type="text" name="guestName" required placeholder="Your full name" />
        </label>
        <label>
          Check-in Date
          <input type="date" name="checkIn" required />
        </label>
        <label>
          Number of Guests (Max ${room.maxGuests})
          <input type="number" name="guests" min="1" max="${room.maxGuests}" value="2" required />
        </label>
        <button type="submit" class="btn btn--whatsapp">Send Room Request on WhatsApp</button>
      </form>
    `;

    modalEl.hidden = false;

    const form = document.getElementById("room-booking-form");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const msg =
        `Hello ${cfg.businessName}, I would like to book *${room.name}*.\n` +
        `Guest: ${fd.get("guestName")}\n` +
        `Check-in: ${fd.get("checkIn")}\n` +
        `Guests: ${fd.get("guests")}`;
      window.open(window.buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
      modalEl.hidden = true;
    });
  }

  if (contentEl) {
    contentEl.innerHTML = `
      <div class="lodging-grid">
        ${data.rooms
          .map(
            (room) => `
              <article class="room-card">
                <div class="room-card__banner"><span aria-hidden="true">${room.icon}</span></div>
                <div class="room-card__body">
                  <div class="room-card__meta">
                    <strong>${room.name}</strong>
                    <span class="room-status ${room.availability !== "Available" ? "room-status--limited" : ""}">
                      ${room.availability}
                    </span>
                  </div>
                  <p class="menu-item__desc">${room.description}</p>
                  <div class="room-card__price">₹${room.pricePerNight.toLocaleString("en-IN")} <span>/ night</span></div>
                  <ul class="room-amenities">
                    ${room.amenities.map((a) => `<li>${a}</li>`).join("")}
                  </ul>
                  <button type="button" class="btn btn--primary btn--sm" data-book-room="${room.id}">
                    Request Booking
                  </button>
                </div>
              </article>
            `
          )
          .join("")}
      </div>
    `;

    contentEl.querySelectorAll("[data-book-room]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const selected = data.rooms.find((r) => r.id === btn.dataset.bookRoom);
        if (selected) openBookingModal(selected);
      });
    });
  }
})();