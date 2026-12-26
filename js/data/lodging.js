/**
 * Pre-structured data for the future Lodging Section.
 * Activate by setting window.SITE_CONFIG.features.lodgingEnabled = true.
 */
window.LODGING_DATA = {
  checkInTime: "12:00 PM",
  checkOutTime: "11:00 AM",
  rooms: [
    {
      id: "room-standard",
      name: "Standard Non-AC Room",
      pricePerNight: 1200,
      maxGuests: 2,
      availability: "Available",
      icon: "🛏️",
      description: "Clean, quiet room with comfortable bedding, attached bath, and drinking water.",
      amenities: ["Attached Bath", "Free Wi-Fi", "24x7 Water", "TV"]
    },
    {
      id: "room-deluxe",
      name: "Deluxe AC Room",
      pricePerNight: 1850,
      maxGuests: 2,
      availability: "Available",
      icon: "❄️",
      description: "Air-conditioned room with seating area, clean linens, and restaurant room service.",
      amenities: ["Air Conditioned", "Free Wi-Fi", "Attached Bath", "Room Service"]
    },
    {
      id: "room-family",
      name: "Family Suite (AC)",
      pricePerNight: 2600,
      maxGuests: 4,
      availability: "Limited",
      icon: "👨‍👩‍👧‍👦",
      description: "Spacious room suited for families traveling together with extra comfort.",
      amenities: ["Up to 4 Guests", "Air Conditioned", "Family Seating", "Free Wi-Fi"]
    }
  ]
};