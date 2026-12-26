/**
 * Central configuration for Hotel Sai Krupa Pure Veg.
 * Update contact details, URLs, and feature flags here without touching UI logic.
 */
window.SITE_CONFIG = {
  businessName: "Hotel Sai Krupa Pure Veg",
  shortName: "Hotel Sai Krupa",
  tagline: "Pure Veg Restaurant",
  siteUrl: "https://hotelsaikrupapureveg.in/",
  phoneDisplay: "+91 98765 43210",
  phoneHref: "tel:+919876543210",
  whatsappNumber: "919876543210", // Country code + number without '+' or spaces
  defaultWhatsappMessage:
    "Namaste Hotel Sai Krupa Pure Veg! I would like to enquire about food/table details.",
  email: "contact@hotelsaikrupapureveg.in",
  address: "Main Highway Road, Near Bus Stand, Maharashtra, India",
  openingHours: "Open Daily • 7:00 AM – 10:30 PM",
  googleMapsUrl: "https://maps.app.goo.gl/CFV6f1JyaeQGKJA57",
  googleReviewsUrl: "https://maps.app.goo.gl/CFV6f1JyaeQGKJA57",
  socials: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/"
  },
  features: {
    // Flip to true when launching the Lodging Section in Phase 2
    lodgingEnabled: false
  }
};

window.buildWhatsAppUrl = function buildWhatsAppUrl(customMessage) {
  const cfg = window.SITE_CONFIG;
  const text = encodeURIComponent(customMessage || cfg.defaultWhatsappMessage);
  return `https://wa.me/${cfg.whatsappNumber}?text=${text}`;
};